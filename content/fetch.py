"""Musafir content robot, part 1: fetch raw facts and photos for a city from free open sources.

Sources: Wikivoyage (listings and travel prose), Wikidata (places, coordinates, images, UNESCO, airport),
Wikipedia (summaries, history, page views for ranking), Wikimedia Commons (photo credits),
OpenStreetMap via Overpass (opening hours), Open-Meteo (climate), CARTO/OSM tiles (city map).

Output: content/raw/<city>.json (+ public/photos/map-<city>.jpg). No AI is used anywhere.
Run: python content/fetch.py <city-id> [<city-id> ...]   (ids from content/cities.json)
"""
import json, math, os, re, sys, time, io
from urllib.parse import quote
import requests
import mwparserfromhell as mwp

ROOT = os.path.dirname(os.path.abspath(__file__))
UA = {'User-Agent': 'MusafirContentBot/1.0 (https://github.com/bhavyapratapdesigns/musafir; city guide content)'}
S = requests.Session()
S.headers.update(UA)


def get(url, params=None, tries=6, timeout=60, **kw):
    """GET with patient retries: waits on rate limits (429) and server errors, raises if it never succeeds."""
    last = None
    for i in range(tries):
        try:
            r = S.get(url, params=params, timeout=timeout, **kw)
            if r.status_code == 429 or r.status_code >= 500:
                wait = int(r.headers.get('Retry-After', '0') or 0) or 5 * 2 ** i
                last = f'HTTP {r.status_code}'
                time.sleep(min(wait, 120)); continue
            r.raise_for_status()
            return r
        except requests.RequestException as e:
            last = e
            time.sleep(4 * (i + 1))
    raise RuntimeError(f'gave up on {url}: {last}')


def safe(label, fn, default):
    try:
        return fn()
    except Exception as e:
        log(f'step failed: {label}: {e}')
        return default


def chunks(seq, n):
    for i in range(0, len(seq), n):
        yield seq[i:i + n]


def log(*a):
    print(*a, flush=True)


# ---------------- Wikivoyage ----------------
LISTING_TYPES = {'see', 'do', 'eat', 'drink', 'buy', 'sleep', 'listing', 'marker', 'go'}


def wv_wikitext(title):
    r = get('https://en.wikivoyage.org/w/api.php', {'action': 'parse', 'page': title, 'prop': 'wikitext', 'format': 'json', 'redirects': 1})
    j = r.json()
    if 'error' in j:
        return None, title
    return j['parse']['wikitext']['*'], j['parse']['title']


def clean(s):
    if s is None:
        return ''
    code = mwp.parse(str(s))
    for l in code.filter_wikilinks(recursive=False):
        if str(l.title).strip().lower().startswith(('file:', 'image:', 'category:')):
            try:
                code.remove(l)
            except ValueError:
                pass
    s = code.strip_code()
    return re.sub(r'\s+', ' ', s).strip()


def parse_listings(text, page):
    out = []
    code = mwp.parse(text)
    section = ''
    for sec in code.get_sections(levels=[2]):
        heads = sec.filter_headings()
        section = clean(heads[0].title) if heads else ''
        for t in sec.filter_templates(recursive=True):
            name = str(t.name).strip().lower()
            if name not in LISTING_TYPES:
                continue
            p = {str(x.name).strip().lower(): clean(x.value) for x in t.params}
            kind = p.get('type', name) if name in ('listing', 'marker') else name
            if not p.get('name'):
                continue
            out.append({'kind': kind, 'section': section, 'page': page, 'name': p.get('name'), 'alt': p.get('alt', ''),
                        'lat': p.get('lat', ''), 'lng': p.get('long', ''), 'address': p.get('address', ''),
                        'directions': p.get('directions', ''), 'hours': p.get('hours', ''), 'price': p.get('price', ''),
                        'content': p.get('content', '') or p.get('description', ''), 'wikidata': p.get('wikidata', ''),
                        'wikipedia': p.get('wikipedia', ''), 'image': p.get('image', ''), 'url': p.get('url', '')})
    return out


def wv_sections(text):
    code = mwp.parse(text)
    res = {}
    for sec in code.get_sections(levels=[2]):
        h = sec.filter_headings()
        if not h:
            continue
        title = clean(h[0].title)
        body = mwp.parse(str(sec)[len(str(h[0])):])
        for t in body.filter_templates(recursive=False):
            try:
                body.remove(t)
            except ValueError:
                pass
        txt = body.strip_code()
        txt = re.sub(r'\n{2,}', '\n\n', txt).strip()
        res[title] = txt[:6000]
    res['_lead'] = clean(text.split('\n==', 1)[0])[:3000]
    return res


def wv_districts(text, base):
    links = set()
    for m in re.finditer(r'\[\[(' + re.escape(base) + r'/[^\]|#]+)', text):
        links.add(m.group(1).strip())
    for m in re.finditer(r'region\d*name\s*=\s*\[\[([^\]|#]+)', text):
        links.add(m.group(1).strip())
    return sorted(links)[:14]


# ---------------- Wikidata ----------------
def wd_entities(ids):
    ents = {}
    ids = [i for i in dict.fromkeys(ids) if re.fullmatch(r'Q\d+', i or '')]
    for part in chunks(ids, 50):
        r = get('https://www.wikidata.org/w/api.php', {'action': 'wbgetentities', 'ids': '|'.join(part), 'props': 'claims|sitelinks|labels|descriptions',
                                                       'languages': 'en', 'sitefilter': 'enwiki', 'format': 'json'})
        ents.update(r.json().get('entities', {}))
        time.sleep(0.3)
    return ents


def claim(ent, pid):
    vals = []
    for c in ent.get('claims', {}).get(pid, []):
        v = c.get('mainsnak', {}).get('datavalue', {}).get('value')
        if v is not None:
            vals.append(v)
    return vals


def sparql(q):
    r = get('https://query.wikidata.org/sparql', {'query': q, 'format': 'json'}, timeout=120)
    return r.json()['results']['bindings']


def around_places(lat, lng, radius):
    q = f'''SELECT ?item ?itemLabel ?itemDescription ?coord ?img ?article ?sl (GROUP_CONCAT(DISTINCT ?instLabel; separator="|") AS ?insts) WHERE {{
  SERVICE wikibase:around {{ ?item wdt:P625 ?coord. bd:serviceParam wikibase:center "Point({lng} {lat})"^^geo:wktLiteral. bd:serviceParam wikibase:radius "{radius}". }}
  ?item wikibase:sitelinks ?sl. FILTER(?sl >= 3)
  ?article schema:about ?item; schema:isPartOf <https://en.wikipedia.org/>.
  OPTIONAL {{ ?item wdt:P18 ?img. }}
  ?item wdt:P31 ?inst. ?inst rdfs:label ?instLabel. FILTER(LANG(?instLabel)="en")
  SERVICE wikibase:label {{ bd:serviceParam wikibase:language "en". ?item rdfs:label ?itemLabel. ?item schema:description ?itemDescription. }}
}} GROUP BY ?item ?itemLabel ?itemDescription ?coord ?img ?article ?sl ORDER BY DESC(?sl) LIMIT 600'''
    out = []
    for b in sparql(q):
        m = re.match(r'Point\(([-\d.]+) ([-\d.]+)\)', b['coord']['value'])
        if not m:
            continue
        out.append({'qid': b['item']['value'].rsplit('/', 1)[1], 'name': b.get('itemLabel', {}).get('value', ''),
                    'wdesc': b.get('itemDescription', {}).get('value', ''), 'lng': float(m.group(1)), 'lat': float(m.group(2)),
                    'image': b.get('img', {}).get('value', ''), 'article': b['article']['value'], 'sitelinks': int(b['sl']['value']),
                    'instances': b.get('insts', {}).get('value', '').split('|')})
    return out


def unesco_near(lat, lng, radius):
    q = f'''SELECT ?item ?itemLabel ?site ?siteLabel ?year WHERE {{
  SERVICE wikibase:around {{ ?item wdt:P625 ?coord. bd:serviceParam wikibase:center "Point({lng} {lat})"^^geo:wktLiteral. bd:serviceParam wikibase:radius "{radius}". }}
  {{ ?item wdt:P1435 wd:Q9259. BIND(?item AS ?site) }} UNION {{ ?item wdt:P361 ?site. ?site wdt:P1435 wd:Q9259. }}
  OPTIONAL {{ ?site p:P1435 ?st. ?st ps:P1435 wd:Q9259. OPTIONAL {{ ?st pq:P580 ?d. BIND(YEAR(?d) AS ?year) }} }}
  SERVICE wikibase:label {{ bd:serviceParam wikibase:language "en". }} }}'''
    return [{'qid': b['item']['value'].rsplit('/', 1)[1], 'name': b['itemLabel']['value'], 'site': b['siteLabel']['value'],
             'year': int(b['year']['value']) if b.get('year') else None} for b in sparql(q)]


def airport_near(lat, lng):
    q = f'''SELECT ?iata ?itemLabel ?dist WHERE {{
  SERVICE wikibase:around {{ ?item wdt:P625 ?coord. bd:serviceParam wikibase:center "Point({lng} {lat})"^^geo:wktLiteral. bd:serviceParam wikibase:radius "60". bd:serviceParam wikibase:distance ?dist. }}
  ?item wdt:P238 ?iata. ?item wdt:P31/wdt:P279* wd:Q1248784.
  SERVICE wikibase:label {{ bd:serviceParam wikibase:language "en". }} }} ORDER BY ?dist LIMIT 3'''
    return [{'iata': b['iata']['value'], 'name': b['itemLabel']['value'], 'km': round(float(b['dist']['value']), 1)} for b in sparql(q)]


def dish_filter(titles):
    """Keep Wikipedia titles whose Wikidata item is a food or dish."""
    found = {}
    for part in chunks(titles, 40):
        vals = ' '.join('<https://en.wikipedia.org/wiki/' + quote(t.replace(' ', '_'), safe='()_,\'-') + '>' for t in part)
        q = f'''SELECT ?article ?item ?img WHERE {{ VALUES ?article {{ {vals} }} ?article schema:about ?item.
  ?item wdt:P31/wdt:P279* ?c. VALUES ?c {{ wd:Q746549 wd:Q2095 wd:Q40050 wd:Q1066289 wd:Q2920963 }}
  OPTIONAL {{ ?item wdt:P18 ?img. }} }}'''
        try:
            for b in sparql(q):
                t = requests.utils.unquote(b['article']['value'].rsplit('/wiki/', 1)[1]).replace('_', ' ')
                found[t] = {'qid': b['item']['value'].rsplit('/', 1)[1], 'image': b.get('img', {}).get('value', '')}
        except Exception as e:
            log('dish sparql failed', e)
        time.sleep(1)
    return found


# ---------------- Wikipedia ----------------
def wp_summaries(titles):
    out = {}
    for t in dict.fromkeys(titles):
        if not t:
            continue
        try:
            r = get('https://en.wikipedia.org/api/rest_v1/page/summary/' + quote(t.replace(' ', '_'), safe=''), tries=4)
            j = r.json()
            out[t] = {'title': j.get('title'), 'extract': j.get('extract', ''), 'description': j.get('description', ''),
                      'image': (j.get('originalimage') or {}).get('source', ''), 'type': j.get('type', ''),
                      'coord': j.get('coordinates') or None}
        except Exception as e:
            log('summary failed', t, e)
        time.sleep(0.05)
    return out


def wp_extra_places(cfg, summaries):
    """Hand-picked sights: make sure each has coordinates and a summary, searching Wikipedia when the exact title is wrong."""
    API = 'https://en.wikipedia.org/w/api.php'
    for t in cfg.get('extraPlaces', []):
        try:
            sm = summaries.get(t) or {}
            title = sm.get('title') if sm.get('extract') else None
            if not title:
                GEN = {'haveli', 'lake', 'fort', 'temple', 'palace', 'park', 'garden', 'gardens', 'museum', 'beach', 'church', 'mosque', 'hill', 'hills', 'falls', 'market', 'road', 'national', 'sanctuary', 'mandir', 'bagh', 'mahal', 'ghat', 'the', 'and', 'kund', 'river', 'dam'}
                def words(x):
                    return {w for w in re.findall(r'[a-z]+', x.lower()) if len(w) > 3 and w not in GEN and w != cfg['name'].lower()}
                want = words(t) or {w for w in re.findall(r'[a-z]+', t.lower()) if len(w) > 2}
                title = None
                for q in (t, f'{t} {cfg["name"]}'):
                    hits = get(API, {'action': 'query', 'list': 'search', 'srsearch': q, 'srlimit': 5, 'format': 'json'}).json()
                    for h in hits.get('query', {}).get('search', []):
                        if h['title'].lower() != cfg['name'].lower() and want & words(h['title']):
                            title = h['title']; break
                    if title:
                        break
                if not title:
                    log('extra place not found', t); continue
                found = wp_summaries([title]).get(title)
                if not found or not found.get('extract'):
                    log('extra place no summary', t, title); continue
                sm = summaries[t] = found
            if not sm.get('coord'):
                q = get(API, {'action': 'query', 'prop': 'coordinates', 'titles': title, 'redirects': 1, 'format': 'json'}).json()
                for pg in q.get('query', {}).get('pages', {}).values():
                    for c in pg.get('coordinates', [])[:1]:
                        sm['coord'] = {'lat': c['lat'], 'lon': c['lon']}
            log('extra place', t, '->', title, sm.get('coord'))
        except Exception as e:
            log('extra place failed', t, e)
        time.sleep(0.05)


def wp_pageviews(titles):
    out = {}
    end = time.strftime('%Y%m01')
    start = str(int(end[:4]) - 1) + end[4:]
    for t in dict.fromkeys(titles):
        if not t:
            continue
        try:
            r = get(f'https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/{quote(t.replace(" ", "_"), safe="")}/monthly/{start}00/{end}00', tries=2)
            out[t] = sum(i['views'] for i in r.json().get('items', []))
        except Exception:
            out[t] = 0
        time.sleep(0.03)
    return out


def wp_plaintext(title):
    r = get('https://en.wikipedia.org/w/api.php', {'action': 'query', 'prop': 'extracts|pageprops', 'explaintext': 1, 'titles': title, 'format': 'json', 'redirects': 1})
    pages = r.json()['query']['pages']
    p = next(iter(pages.values()))
    return p.get('extract', ''), p.get('pageprops', {}).get('wikibase_item', '')


def wp_links(title):
    links = []
    params = {'action': 'query', 'prop': 'links', 'titles': title, 'plnamespace': 0, 'pllimit': 'max', 'format': 'json', 'redirects': 1}
    while True:
        j = get('https://en.wikipedia.org/w/api.php', params).json()
        for p in j['query']['pages'].values():
            links += [l['title'] for l in p.get('links', [])]
        if 'continue' not in j:
            break
        params.update(j['continue'])
    return links


# ---------------- Commons ----------------
def commons_info(files):
    out = {}
    names = [f for f in dict.fromkeys(files) if f]
    for part in chunks(names, 40):
        r = get('https://commons.wikimedia.org/w/api.php', {'action': 'query', 'titles': '|'.join('File:' + n for n in part), 'prop': 'imageinfo',
                                                           'iiprop': 'url|extmetadata|size', 'iiurlwidth': 1280, 'format': 'json'})
        for p in r.json().get('query', {}).get('pages', {}).values():
            ii = (p.get('imageinfo') or [{}])[0]
            md = ii.get('extmetadata', {})
            artist = clean(re.sub(r'<[^>]+>', '', md.get('Artist', {}).get('value', '')))
            lic = md.get('LicenseShortName', {}).get('value', '')
            out[p['title'][5:]] = {'url': (ii.get('thumburl') or ii.get('url', '')).split('?')[0], 'page': ii.get('descriptionurl', ''),
                                   'credit': ', '.join(x for x in [artist[:80], lic, 'Wikimedia Commons'] if x),
                                   'w': ii.get('width', 0), 'h': ii.get('height', 0)}
        time.sleep(0.3)
    return out


def commons_near(lat, lng, name, radius=300):
    """A Commons photo taken within `radius` metres whose file name shares a word with the place name."""
    r = get('https://commons.wikimedia.org/w/api.php', {'action': 'query', 'list': 'geosearch', 'gsnamespace': 6, 'gscoord': f'{lat}|{lng}',
                                                       'gsradius': radius, 'gslimit': 25, 'format': 'json'}, tries=3)
    words = [w for w in re.findall(r'[a-z]{4,}', name.lower()) if w not in ('temple', 'mandir', 'road', 'market', 'park', 'garden', 'museum', 'palace', 'city', 'lake', 'india')]
    for g in r.json().get('query', {}).get('geosearch', []):
        t = g['title'][5:]
        if not re.search(r'\.(jpe?g|png)$', t, re.I):
            continue
        if words and any(w in t.lower() for w in words):
            return t
    return ''


def file_from_url(u):
    if not u:
        return ''
    u = requests.utils.unquote(u)
    m = re.search(r'Special:FilePath/(.+)$', u) or re.search(r'/commons/(?:thumb/)?[0-9a-f]/[0-9a-f]{2}/([^/]+)', u)
    return m.group(1).replace('_', ' ') if m else ''


# ---------------- OSM / climate / map ----------------
OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter']


def overpass(q):
    for i in range(4):
        try:
            r = S.post(OVERPASS[i % 2], data={'data': q}, timeout=150)
            if r.status_code == 200:
                return r.json().get('elements', [])
        except Exception as e:
            log('overpass retry', e)
        time.sleep(10 * (i + 1))
    return []


def osm_hours(lat, lng, km):
    d = km / 111
    q = f'[out:json][timeout:120];nwr["opening_hours"]["wikidata"]({lat - d},{lng - d},{lat + d},{lng + d});out tags;'
    return {e['tags']['wikidata']: e['tags'].get('opening_hours', '') for e in overpass(q) if 'wikidata' in e.get('tags', {})}


def osm_locate(listings, lat, lng, km):
    """Find coordinates (and hours) on OpenStreetMap for listings that have none, matching by name in the city."""
    need = [l for l in listings if not l.get('lat') and l['kind'] in ('eat', 'drink', 'see', 'do', 'buy')]
    if not need:
        return 0
    d = km / 111
    q = f'[out:json][timeout:150];nwr["name"]["amenity"~"restaurant|cafe|fast_food|ice_cream|bar|food_court|place_of_worship"]({lat - d},{lng - d},{lat + d},{lng + d});out tags center;'
    q2 = f'[out:json][timeout:150];nwr["name"]["tourism"]({lat - d},{lng - d},{lat + d},{lng + d});out tags center;'
    idx = {}
    for e in overpass(q) + overpass(q2):
        n = re.sub(r'[^a-z0-9]', '', e['tags'].get('name', '').lower())
        c = e.get('center') or ({'lat': e['lat'], 'lon': e['lon']} if 'lat' in e else None)
        if n and c and len(n) > 3:
            idx.setdefault(n, (c['lat'], c['lon'], e['tags'].get('opening_hours', '')))
    found = 0
    for l in need:
        n = re.sub(r'[^a-z0-9]', '', l['name'].lower())
        hit = idx.get(n) or next((v for k, v in idx.items() if len(n) > 6 and (k.startswith(n) or n.startswith(k))), None)
        if hit:
            l['lat'], l['lng'] = str(hit[0]), str(hit[1])
            l['osm'] = 1
            if not l.get('hours') and hit[2]:
                l['hours'] = hit[2]
            found += 1
    return found


def nominatim_locate(listings, cfg, lat, lng, km):
    """Restaurants and sights still without coordinates: OpenStreetMap's address search, by name within the city (1 request a second)."""
    need = [l for l in listings if not l.get('lat') and l['kind'] in ('eat', 'drink', 'see', 'do')]
    need.sort(key=lambda l: (l['kind'] not in ('eat', 'drink'), -len(l.get('content', ''))))
    d = km / 111
    found = 0
    for l in need[:70]:
        q = l['name'] + (', ' + l['address'] if l.get('address') else '') + ', ' + cfg['name']
        try:
            r = get('https://nominatim.openstreetmap.org/search', {'q': q, 'format': 'jsonv2', 'limit': 1, 'countrycodes': 'in',
                                                                   'viewbox': f'{lng - d},{lat + d},{lng + d},{lat - d}', 'bounded': 1}, tries=2)
            hits = r.json()
            if hits:
                l['lat'], l['lng'] = hits[0]['lat'], hits[0]['lon']
                l['geocoded'] = 1
                found += 1
        except Exception as e:
            log('nominatim', l['name'], e)
        time.sleep(1.1)
    return found


def climate(lat, lng):
    r = get('https://archive-api.open-meteo.com/v1/archive', {'latitude': lat, 'longitude': lng, 'start_date': '2015-01-01', 'end_date': '2024-12-31',
                                                             'daily': 'temperature_2m_max,temperature_2m_min,precipitation_sum', 'timezone': 'Asia/Kolkata'}, timeout=120)
    d = r.json()['daily']
    mx = [[] for _ in range(12)]; mn = [[] for _ in range(12)]; rain = [0.0] * 12
    for day, a, b, p in zip(d['time'], d['temperature_2m_max'], d['temperature_2m_min'], d['precipitation_sum']):
        m = int(day[5:7]) - 1
        if a is not None: mx[m].append(a)
        if b is not None: mn[m].append(b)
        if p is not None: rain[m] += p
    return {'clim': [[round(sum(mx[i]) / len(mx[i])), round(sum(mn[i]) / len(mn[i]))] for i in range(12)], 'rain': [round(r / 10) for r in rain]}


def wx(lng, z): return (lng + 180) / 360 * 256 * 2 ** z
def wy(lat, z):
    s = math.sin(lat * math.pi / 180)
    return (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * 256 * 2 ** z


def city_map(cid, pts):
    """Stitch a 720x880 retina map image covering the points, in the format MAPMETA expects."""
    from PIL import Image
    lats = sorted(p[0] for p in pts); lngs = sorted(p[1] for p in pts)
    k = max(1, len(pts) // 12)
    la0, la1, ln0, ln1 = lats[k], lats[-1 - k], lngs[k], lngs[-1 - k]
    W, H = 720, 880
    for z in range(14, 8, -1):
        if (wx(ln1, z) - wx(ln0, z)) * 2 < W * 0.86 and (wy(la0, z) - wy(la1, z)) * 2 < H * 0.86:
            break
    cx = (wx(ln0, z) + wx(ln1, z)); cy = (wy(la0, z) + wy(la1, z))   # retina px (x2) centre
    x0, y0 = int(cx - W / 2), int(cy - H / 2)
    img = Image.new('RGB', (W, H), (240, 236, 228))
    ok = 0
    for tx in range(x0 // 256, (x0 + W) // 256 + 1):
        for ty in range(y0 // 256, (y0 + H) // 256 + 1):
            url = f'https://tile.openstreetmap.org/{z + 1}/{tx}/{ty}.png'
            try:
                t = Image.open(io.BytesIO(get(url, tries=3).content)).convert('RGB')
                img.paste(t, (tx * 256 - x0, ty * 256 - y0)); ok += 1
            except Exception as e:
                log('tile failed', url, e)
            time.sleep(0.25)
    if ok < 6:
        raise RuntimeError('map tiles unavailable')
    os.makedirs(os.path.join(ROOT, '..', 'public', 'photos'), exist_ok=True)
    img.save(os.path.join(ROOT, '..', 'public', 'photos', f'map-{cid}.jpg'), 'JPEG', quality=82, optimize=True, progressive=True)
    return {'z': z, 'x0': x0, 'y0': y0, 'W': W, 'H': H}


# ---------------- main ----------------
def fetch_city(cfg):
    cid = cfg['id']
    log(f'=== {cid}')
    raw = {'id': cid, 'cfg': cfg, 'fetched': time.strftime('%Y-%m-%d')}
    lat, lng, radius = cfg['lat'], cfg['lng'], cfg.get('radius', 15)

    # Wikivoyage pages: main + districts + extras
    listings, sections = [], {}
    for title in cfg['wv']:
        text, real = wv_wikitext(title)
        if not text:
            log('no wikivoyage page', title); continue
        listings += parse_listings(text, real)
        sections[real] = wv_sections(text)
        for d in ([] if not cfg.get('auto', True) else wv_districts(text, real)):
            try:
                dt, dreal = wv_wikitext(d)
                if dt:
                    listings += parse_listings(dt, dreal)
                    sections[dreal] = wv_sections(dt)
            except Exception as e:
                log('district failed', d, e)
            time.sleep(0.3)
        time.sleep(0.3)
    raw['listings'] = listings
    raw['sections'] = sections
    log('listings', len(listings))

    # Wikidata around the city
    places = safe('wikidata places', lambda: around_places(lat, lng, radius), [])
    raw['around'] = places
    log('wikidata places', len(places))
    raw['unesco'] = safe('unesco', lambda: unesco_near(lat, lng, radius + 40), [])
    raw['airport'] = safe('airport', lambda: airport_near(lat, lng), [])

    # Entities for listings that name a Wikidata item
    ents = safe('entities', lambda: wd_entities([l['wikidata'] for l in listings if l.get('wikidata')]), {})
    raw['entities'] = {q: {'label': e.get('labels', {}).get('en', {}).get('value', ''), 'desc': e.get('descriptions', {}).get('en', {}).get('value', ''),
                           'enwiki': e.get('sitelinks', {}).get('enwiki', {}).get('title', ''),
                           'image': (claim(e, 'P18') or [''])[0], 'coord': (claim(e, 'P625') or [None])[0],
                           'heritage': [v.get('id') for v in claim(e, 'P1435') if isinstance(v, dict)]} for q, e in ents.items()}

    light = not cfg.get('auto', True)   # hand-written city: only photos are needed
    # Dishes: links in the regional cuisine articles that are foods
    links = []
    for art in ([] if light else cfg.get('cuisine', [])):
        try:
            links += wp_links(art)
        except Exception as e:
            log('cuisine links failed', art, e)
    links = [l for l in dict.fromkeys(links) if not l.startswith(('List of', 'Cuisine', 'Category'))]
    links = [l for l in links if len(l) < 40 and not re.search(r'\b(cuisine|culture|history|people|language|state|district|festival|religion|caste|river|dynasty|empire)\b', l, re.I)][:450]
    dishes = safe('dish filter', lambda: dish_filter(links), {})
    raw['dishes'] = dishes
    raw['dish_links'] = links
    log('dish candidates', len(links), 'wikidata dishes', len(dishes))

    # Wikipedia summaries and page views
    titles = [] if light else [requests.utils.unquote(p['article'].rsplit('/wiki/', 1)[1]).replace('_', ' ') for p in places]
    if not light:
        titles += [e['enwiki'] for e in raw['entities'].values() if e['enwiki']]
        titles += links
        titles += [l['wikipedia'] for l in listings if l.get('wikipedia')]
    # listings with no Wikidata link: try their names as Wikipedia titles too
    for l in ([] if light else listings):
        if l['kind'] in ('see', 'do') and not l.get('wikidata') and not l.get('wikipedia'):
            titles += [l['name'], f"{l['name']}, {cfg['name']}"]
    # hand-written cities: also look up their own places and dishes so missing photos can be filled
    own = os.path.join(ROOT, '..', 'public', 'data', 'cities', f'{cid}.json')
    if os.path.exists(own) and not cfg.get('auto', True):
        oc = json.load(open(own, encoding='utf-8'))['city']
        raw['own_names'] = [p['name'] for p in oc['places']] + [d['name'] for d in oc['dishes']]
        for n in raw['own_names']:
            base = re.sub(r'\s*\(.*?\)|,.*$', '', n).strip()
            titles += [base, f'{base}, {cfg["name"]}', f'{base} ({cfg["name"]})']
    # hand-picked dishes and extra sights from cities.json (exact Wikipedia titles)
    titles += cfg.get('dishes', []) + cfg.get('extraPlaces', [])
    titles = list(dict.fromkeys(titles))
    raw['summaries'] = wp_summaries(titles)
    if cfg.get('extraPlaces'):
        safe('extra places', lambda: wp_extra_places(cfg, raw['summaries']), None)
    raw['pageviews'] = {} if light else wp_pageviews(titles)

    if light:
        files = [file_from_url(p['image']) for p in places] + [l['image'] for l in listings if l.get('image')]
        files += [file_from_url(s['image']) for s in raw['summaries'].values() if s.get('image')]
        raw['commons'] = safe('commons', lambda: commons_info([f for f in files if f]), {})
        os.makedirs(os.path.join(ROOT, 'raw'), exist_ok=True)
        json.dump(raw, open(os.path.join(ROOT, 'raw', f'{cid}.json'), 'w', encoding='utf-8'), ensure_ascii=False)
        log('saved (photos only)', cid)
        return
    # City article: history and facts
    text, cq = safe('city article', lambda: wp_plaintext(cfg.get('wp', cfg['name'])), ('', ''))
    raw['city_article'] = text[:40000]
    cent = safe('city entity', lambda: wd_entities([cq]).get(cq, {}), {}) if cq else {}
    raw['city_wd'] = {'qid': cq, 'population': [v.get('amount') for v in claim(cent, 'P1082') if isinstance(v, dict)],
                      'inception': [v.get('time') for v in claim(cent, 'P571') if isinstance(v, dict)][:1],
                      'area': [v.get('amount') for v in claim(cent, 'P2046') if isinstance(v, dict)][:1],
                      'nickname': [v.get('text') for v in claim(cent, 'P1449') if isinstance(v, dict) and v.get('language') == 'en']}

    # Photos: credits for every image we might use
    files = [file_from_url(p['image']) for p in places]
    files += [e['image'] for e in raw['entities'].values() if e['image']]
    files += [file_from_url(d['image']) for d in dishes.values()]
    files += [file_from_url(s['image']) for s in raw['summaries'].values() if s.get('image')]
    files += [l['image'] for l in listings if l.get('image')]
    raw['osm_hours'] = safe('osm hours', lambda: osm_hours(lat, lng, radius), {})
    log('located on OSM', safe('osm locate', lambda: osm_locate(listings, lat, lng, radius), 0))
    log('located by address search', safe('nominatim', lambda: nominatim_locate(listings, cfg, lat, lng, radius), 0))
    # photos taken at the spot, for sights that have coordinates but no photo yet
    geo = {}
    cand = [(l['name'], _num(l['lat']), _num(l['lng'])) for l in listings if l['kind'] in ('see', 'do') and not l.get('image')]
    cand += [(p['name'], p['lat'], p['lng']) for p in places if not p.get('image') and p['sitelinks'] >= 3]
    for name, la, ln in cand[:120]:
        if la is None or ln is None:
            continue
        f = safe('commons near', lambda: commons_near(la, ln, name), '')
        if f:
            geo[re.sub(r'[^a-z0-9]', '', name.lower())] = f
        time.sleep(0.2)
    raw['geo_images'] = geo
    files += list(geo.values())
    log('photos found at the spot', len(geo))
    raw['commons'] = safe('commons', lambda: commons_info([f for f in files if f]), {})
    log('photos', len(raw['commons']))

    try:
        raw['climate'] = climate(lat, lng)
    except Exception as e:
        log('climate failed', e)
    pts = [(p['lat'], p['lng']) for p in places if p['sitelinks'] >= 8] or [(lat, lng)]
    try:
        raw['map'] = city_map(cid, pts)
    except Exception as e:
        log('map failed', e)

    os.makedirs(os.path.join(ROOT, 'raw'), exist_ok=True)
    json.dump(raw, open(os.path.join(ROOT, 'raw', f'{cid}.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    log('saved', cid)


def _num(x):
    try:
        return float(x)
    except (TypeError, ValueError):
        return None


if __name__ == '__main__':
    cfgs = {c['id']: c for c in json.load(open(os.path.join(ROOT, 'cities.json'), encoding='utf-8'))['cities']}
    want = sys.argv[1:] or [c for c, v in cfgs.items() if v.get('status') in ('draft', 'live') and v.get('auto', True)]
    failed = []
    for cid in want:
        try:
            fetch_city(cfgs[cid])
        except Exception as e:
            log('FAILED', cid, repr(e)); failed.append(cid)
    if failed:
        log('failed cities:', failed)
