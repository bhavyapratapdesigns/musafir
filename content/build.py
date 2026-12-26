"""Musafir content robot, part 2: turn raw downloads (content/raw/<city>.json) into app city files
(public/data/cities/<city>.json) in exactly the format the app uses, then rebuild public/data/index.json.

Hand-written cities (auto:false in cities.json) are never overwritten.
Corrections for a city go in content/overrides/<city>.json and are applied last:
  {"city": {...fields...}, "places": {"<id>": {...fields...} or null to hide}, "food": {...}, "dishes": {"<name>": ...},
   "info": {...}, "history": {...}, "intro": [...]}
Run: python content/build.py [city ...]
"""
import json, os, re, sys, math, glob
from urllib.parse import unquote

ROOT = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(ROOT, '..', 'public')
ALL = ["solo", "couple", "family", "friends", "business"]
MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
NATIVE = {
    'kolkata': ['কলকাতা', 'bn'], 'hyderabad': ['హైదరాబాద్', 'te'], 'pune': ['पुणे', 'deva'], 'varanasi': ['वाराणसी', 'deva'],
    'amritsar': ['ਅੰਮ੍ਰਿਤਸਰ', 'pa'], 'udaipur': ['उदयपुर', 'deva'], 'jodhpur': ['जोधपुर', 'deva'], 'jaisalmer': ['जैसलमेर', 'deva'],
    'indore': ['इंदौर', 'deva'], 'panjim': ['गोंय', 'deva'], 'agra': ['आगरा', 'deva'], 'lucknow': ['लखनऊ', 'deva'],
    'mysuru': ['ಮೈಸೂರು', 'kn'], 'kochi': ['കൊച്ചി', 'ml'], 'rishikesh': ['ऋषिकेश', 'deva'], 'shimla': ['शिमला', 'deva'],
    'bhopal': ['भोपाल', 'deva'], 'darjeeling': ['दार्जिलिङ', 'deva'], 'puducherry': ['புதுச்சேரி', 'ta'], 'madurai': ['மதுரை', 'ta'], 'bhubaneswar': ['ଭୁବନେଶ୍ୱର', 'or'], 'chandigarh': ['ਚੰਡੀਗੜ੍ਹ', 'pa'],
}
RAJ = {'Rajasthan'}

# ---------- small helpers ----------
def slug(s, used):
    base = re.sub(r'[^a-z0-9]+', '', unquote(s).lower().split(',')[0].replace('&', 'and'))[:14] or 'place'
    for w in ('temple', 'mandir', 'museum', 'palace', 'fort', 'the'):
        if base.startswith(w) and len(base) > len(w) + 3:
            base = base[len(w):]
    s2, n = base, 2
    while s2 in used:
        s2 = f'{base}{n}'; n += 1
    used.add(s2)
    return s2


ABBR = re.compile(r'\b(St|Dr|Mr|Mrs|Ms|Rs|No|Ft|Mt|Jr|Sr|Lt|Col|Gen|Prof|approx|vs|ca|c|Rd|Govt)\.', re.I)


def sentences(t):
    t = re.sub(r'\s*\([^()]*\)', '', t or '')          # drop bracketed asides (pronunciations, dates)
    t = re.sub(r'^(?:[^|\n]{0,80}\|)+', '', t) if '|' in t[:120] else t   # leftover image captions
    t = re.sub(r'\s+', ' ', t).strip()
    t = re.sub(r'\s+([,;.])', r'\1', t)
    t = re.sub(r',\s*,', ',', t)
    t = ABBR.sub(lambda m: m.group(1) + '§', t)
    parts = re.split(r'(?<=[.!?])\s+(?=[A-Z0-9"‘“])', t)
    return [p.replace('§', '.').strip() for p in parts if len(p.strip()) > 2]


def short(t, n=170):
    out = ''
    for s in sentences(t):
        if not out:
            out = s
        elif len(out) + len(s) + 1 <= n:
            out += ' ' + s
        else:
            break
    if len(out) > n + 60:
        out = out[:n].rsplit(' ', 1)[0].rstrip(',;:') + '…'
    return out


def hhmm(h, m=0, ap=''):
    h = int(h); m = int(m or 0); ap = (ap or '').lower()
    if ap.startswith('p') and h < 12: h += 12
    if ap.startswith('a') and h == 12: h = 0
    return f'{h % 24:02d}:{m:02d}'


def parse_hours(s):
    """'9AM-5PM', '09:00–17:30', 'Mo-Su 06:00-21:00' -> ('09:00','17:00') or None"""
    if not s:
        return None
    s = s.replace('–', '-').replace('—', '-').replace('to', '-')
    if re.search(r'24\s*(hours|/7|h)', s, re.I):
        return ('00:00', '23:59')
    m = re.search(r'(\d{1,2})(?:[:.](\d{2}))?\s*([ap]\.?m\.?)?\s*-\s*(\d{1,2})(?:[:.](\d{2}))?\s*([ap]\.?m\.?)?', s, re.I)
    if not m:
        return None
    a1 = m.group(3) or ''; a2 = m.group(6) or ''
    if not a1 and a2 and a2.lower().startswith('p') and int(m.group(1)) < 12 and int(m.group(1)) > int(m.group(4)):
        a1 = 'am'
    o, c = hhmm(m.group(1), m.group(2), a1), hhmm(m.group(4), m.group(5), a2)
    if not a2 and not ':' in s and int(m.group(4)) < 9:   # '10-6' style
        c = hhmm(int(m.group(4)) + 12, m.group(5))
    return (o, c) if o != c else None


def parse_price(s):
    """returns (fee for Indians in ₹ or None, free flag)"""
    if not s:
        return None, False
    if re.search(r'\bfree\b', s, re.I) and not re.search(r'\d', s):
        return 0, True
    found = re.findall(r'(?:₹|rs\.?|inr)\s*(\d[\d,]*)', s, re.I) + re.findall(r'(\d[\d,]*)\s*(?:₹|rs\b|rupees|inr)', s, re.I)
    nums = [int(n.replace(',', '')) for n in found if n.replace(',', '').isdigit()]
    nums = [n for n in nums if 0 < n < 20000]
    if not nums:
        return None, bool(re.search(r'\bfree\b', s, re.I))
    return min(nums), False


# ---------- categories ----------
EXCLUDE = re.compile(r'\b(city|town|village|human settlement|census|district|neighbo|suburb|locality|ward|tehsil|taluk|metropolitan|municipal|'
                     r'railway station|metro station|bus station|airport|university|college|school|institute|hospital|company|business|hotel|'
                     r'office|court|legislat|constituency|road|street|highway|expressway|power station|ministry|government|bank|newspaper|'
                     r'residential|apartment|skyscraper|office building|organization|club|research|laboratory|state|country|region|division|'
                     r'river|canal|railway|film|television|cricket team|football club|airline|port|harbour|military|cantonment|prison|hill station|period|era|empire|dynasty|'
                     r'political party|association|society|institution|secretariat|assembly|parliament|high court|official residence|diocese|'
                     r'high-rise|tower block|residential building|software|event|festival|battle|war|siege|incident|massacre|agency)\b', re.I)
GENERIC_DISHES = {'biryani', 'samosa', 'lassi', 'gulab jamun', 'masala chai', 'tandoori chicken', 'rogan josh', 'dosa', 'puri', 'upma', 'curd rice', 'chicken tikka', 'butter chicken', 'naan', 'paratha', 'jalebi', 'pakora', 'raita', 'kheer', 'chai', 'idli', 'poori', 'halwa', 'mutton biryani', 'chicken biryani', 'dal makhani', 'paneer tikka'}
NOTSIGHT = re.compile(r'denomination|church sui iuris|eparchy|diocese|religious organi|rite of|research institute|\binstitute\b|official residence|governor|tiffin|legislat|residential|locality|neighbourhood|suburb|research institute|statistical|university|secretariat|official residence|political party|government office|company|apartment|skyscraper|film industry|high court', re.I)
CATS = [
    ('spiritual', r'temple|mandir|gurdwara|mosque|masjid|church|cathedral|basilica|dargah|shrine|ghat|monastery|stupa|jain|place of worship|religious|chapel|convent'),
    ('art', r'museum|gallery|art|theatre|cultural|library|planetarium|science centre'),
    ('experiences', r'stadium|cricket ground|cricket field|arena|amusement|water park|promenade|film city|race course|racecourse'),
    ('heritage', r'fort|palace|tomb|mausoleum|monument|haveli|stepwell|gate|tower|memorial|heritage|ruin|archaeolog|observatory|minaret|cenotaph|bridge|castle|historic|colonial|baoli|chhatri'),
    ('nature', r'lake|garden|park|zoo|beach|hill|waterfall|sanctuary|reserve|island|dune|desert|nature|botanical|forest|reservoir|valley|viewpoint|aquarium'),
    ('markets', r'market|bazaar|mall|shopping|street market'),
    ('experiences', r'square|plaza|cinema|sports|boating|cruise|show|walk'),
]


def categorise(text):
    for cat, rx in CATS:
        if re.search(rx, text, re.I):
            return cat
    return None


CAT_DEFAULT = {  # open, close, duration (min), best, steps
    'spiritual': ('06:00', '20:00', 60, 'morning'), 'art': ('10:00', '17:00', 90, 'any'), 'heritage': ('09:00', '17:30', 90, 'morning'),
    'nature': ('06:00', '19:00', 75, 'sunset'), 'markets': ('11:00', '21:00', 90, 'evening'), 'experiences': ('10:00', '20:00', 90, 'any'),
}
TIPS = {
    'spiritual': ['Dress modestly and leave shoes at the entrance.', 'Mornings are calmest; aarti times draw the biggest crowds.',
                  'Photography may be restricted inside the sanctum, so ask first.'],
    'heritage': ['Go at opening time to beat the heat and the tour groups.', 'Carry water and wear shoes you can climb in.',
                 'Hire a licensed guide at the gate for the stories behind it.'],
    'art': ['Check for a weekly closing day before you go.', 'Allow time for the café or shop if there is one.', 'Bags may need to be checked in at the entrance.'],
    'nature': ['Late afternoon light is the best for photos.', 'Carry water and a cap.', 'Weekends get busy with locals; weekdays are quieter.'],
    'markets': ['Bargain politely; start at about half the first price.', 'Evenings are liveliest, and many shops shut one day a week.',
                'Keep small change for street snacks.'],
    'experiences': ['Book ahead on weekends and holidays.', 'Evenings are the most atmospheric time.', 'Check timings locally, as they change by season.'],
}


def season_from(clim, rain):
    ok = [i for i in range(12) if clim[i][0] <= 33 and (rain[i] if rain else 0) < 120]
    if not ok:
        ok = sorted(range(12), key=lambda i: clim[i][0])[:4]
    # longest circular run
    best, cur = [], []
    for i in list(range(12)) * 2:
        if i in ok:
            cur.append(i)
            if len(cur) > len(best) and len(cur) <= 12:
                best = cur[:]
        else:
            cur = []
    if not best:
        return 'Oct–Mar'
    return MONTHS[best[0]] + '–' + MONTHS[best[-1]] if len(best) < 12 else 'All year'


# ---------- builder ----------
def photo_for(raw, image_url_or_file):
    f = unquote(image_url_or_file or '')
    m = re.search(r'Special:FilePath/(.+)$', f) or re.search(r'/commons/(?:thumb/)?[0-9a-f]/[0-9a-f]{2}/([^/]+)', f)
    name = (m.group(1) if m else f).replace('_', ' ')
    info = raw.get('commons', {}).get(name)
    if not info or not info.get('url'):
        return None
    if info.get('w') and info.get('h') and min(info['w'], info['h'] * 1.5) < 1000:
        return None   # too small to look sharp on a phone
    return {'url': info['url'], 'credit': info['credit'], 'src': info.get('page', '')}


def build_city(cfg, raw):
    cid = cfg['id']
    summaries, views = raw.get('summaries', {}), raw.get('pageviews', {})
    ents = raw.get('entities', {})
    osm = raw.get('osm_hours', {})
    used_ids, photos = set(), {}

    # --- candidate places: Wikivoyage see/do listings first (traveller-curated), then notable Wikidata sights ---
    around = {p['qid']: p for p in raw.get('around', [])}
    title_of = lambda a: unquote(a['article'].rsplit('/wiki/', 1)[1]).replace('_', ' ') if a else ''
    cands, names = [], set()
    for l in raw.get('listings', []):
        if l['kind'] not in ('see', 'do'):
            continue
        key = re.sub(r'[^a-z0-9]', '', l['name'].lower())
        if not key or key in names:
            continue
        names.add(key)
        q = l.get('wikidata') or ''
        e, a = ents.get(q, {}), around.get(q)
        insts = ' '.join(a['instances']) if a else ''
        if insts and EXCLUDE.search(insts) and not categorise(insts):
            continue
        co = (e.get('coord') or {}) if isinstance(e.get('coord'), dict) else {}
        lat = (a or {}).get('lat') or co.get('latitude') or _f(l['lat'])
        lng = (a or {}).get('lng') or co.get('longitude') or _f(l['lng'])
        if lat is None or lng is None or _dist({'lat': lat, 'lng': lng}, cfg) > cfg.get('radius', 15) * 1.6:
            continue
        cat = categorise(insts) or categorise(e.get('desc', '') + ' ' + l['name'] + ' ' + l['content']) or ('experiences' if l['kind'] == 'do' else 'heritage')
        title = e.get('enwiki') or title_of(a) or l.get('wikipedia', '')
        sm = summaries.get(title) or {}
        if NOTSIGHT.search(' '.join([e.get('desc', ''), (a or {}).get('wdesc', ''), sm.get('description', ''), ' '.join(sentences(sm.get('extract', ''))[:1])])):
            continue
        img = (a or {}).get('image') or e.get('image') or l.get('image') or (summaries.get(title) or {}).get('image', '')
        cands.append({'qid': q, 'name': l['name'], 'lat': lat, 'lng': lng, 'cat': cat, 'title': title, 'image': img,
                      'sl': (a or {}).get('sitelinks', 0), 'wdesc': e.get('desc', '') or (a or {}).get('wdesc', ''), 'insts': insts, 'wv': l,
                      'score': views.get(title, 0) + 15000 + min(len(l['content']), 600) * 10 + (a or {}).get('sitelinks', 0) * 800})
    have = {c['qid'] for c in cands if c['qid']}
    min_sl = 8 if len(cands) + len(around) > 120 else 3
    for q, a in around.items():
        insts = ' '.join(a['instances'])
        if q in have or a['sitelinks'] < min_sl or EXCLUDE.search(insts):
            continue
        cat = categorise(insts)
        if not cat or NOTSIGHT.search(a.get('wdesc', '') + ' ' + insts):
            continue
        title = title_of(a)
        cands.append({'qid': q, 'name': a['name'], 'lat': a['lat'], 'lng': a['lng'], 'cat': cat, 'title': title, 'image': a.get('image', ''),
                      'sl': a['sitelinks'], 'wdesc': a.get('wdesc', ''), 'insts': insts, 'score': views.get(title, 0) + a['sitelinks'] * 800})
    # hand-picked sights (cities.json "extraPlaces": exact Wikipedia titles); placed by the article's coordinates
    for t in cfg.get('extraPlaces', []):
        sm = summaries.get(t) or {}
        co = sm.get('coord') or {}
        lat, lng = co.get('lat'), co.get('lon')
        if not sm.get('extract') or lat is None or _dist({'lat': lat, 'lng': lng}, cfg) > cfg.get('radius', 15) * 1.6:
            continue
        nm = re.sub(r'\s*\(.*?\)$', '', sm.get('title') or t)
        nm = re.sub(r',\s*' + re.escape(cfg['name']) + r'$', '', nm)
        c = {'qid': '', 'name': nm, 'lat': lat, 'lng': lng, 'cat': categorise(sm.get('description', '') + ' ' + sm['extract'][:300]) or 'heritage',
             'title': t, 'image': sm.get('image', ''), 'sl': 0, 'wdesc': sm.get('description', ''), 'insts': '', 'score': views.get(t, 0) + 20000}
        if not any(_same_place(c, o) for o in cands):
            cands.append(c)
    for c in cands:
        if re.search(r'stadium|cricket|arena|mall\b', c['name'] + ' ' + c['insts'], re.I):
            c['score'] *= 0.25
        if re.search(r'\briver\b', c['name'], re.I) and not re.search(r'front|ghat|cruise', c['name'], re.I):
            c['score'] = -1
    cands = [c for c in cands if c['score'] >= 0 and not re.fullmatch(r'Q\d+', c['name'].strip())]
    cands.sort(key=lambda c: c['score'], reverse=True)
    picked = []
    for c in cands:
        if any(_same_place(c, o) for o in picked):
            continue
        if not c['image']:
            nk = re.sub(r'[^a-z0-9]', '', c['name'].lower())
            sm = summaries.get(c['title']) or summaries.get(f"{c['name']}, {cfg['name']}") or summaries.get(c['name']) or {}
            if not c['title'] and not re.search(re.escape(cfg['name']) + '|' + re.escape(cfg['state']), sm.get('extract', '')):
                sm = {}   # a same-named article about somewhere else
            c['image'] = sm.get('image') or raw.get('geo_images', {}).get(nk, '')
            if not c.get('title') and sm.get('extract') and re.search(re.escape(cfg['name']), sm['extract']):
                c['title'] = sm.get('title') or c['name']
        if not photo_for(raw, c['image'] or (summaries.get(c['title']) or {}).get('image', '')):
            continue
        picked.append(c)
        if len(picked) >= 30:
            break

    # hand-picked sights stay even without a photo, up to 20 places (the app shows its art tile)
    extra_t = set(cfg.get('extraPlaces', []))
    for c in cands:
        if len(picked) >= 20:
            break
        if c.get('title') in extra_t and c not in picked and not any(_same_place(c, o) for o in picked):
            picked.append(c)

    # thin cities: rather than an empty guide, keep well-described sights even without a photo (the app shows its art tile)
    if len(picked) < 15:
        for c in cands:
            if len(picked) >= 15:
                break
            if c in picked or any(_same_place(c, o) for o in picked):
                continue
            if (summaries.get(c['title']) or {}).get('extract') or len((c.get('wv') or {}).get('content', '')) > 60:
                picked.append(c)

    places = []
    unesco = {}
    uq = {u['qid']: u for u in raw.get('unesco', [])}
    for i, c in enumerate(picked):
        l = c.get('wv') or {}
        summ = summaries.get(c.get('title') or '') or {}
        o, cl, du, best = CAT_DEFAULT[c['cat']]
        hrs = parse_hours(l.get('hours')) or parse_hours(osm.get(c['qid'], ''))
        if hrs:
            o, cl = hrs
        fee, free = parse_price(l.get('price'))
        pid = slug(c['name'], used_ids)
        desc = short(summ.get('extract') or l.get('content') or c['wdesc'].capitalize() + '.', 165)
        tip_src = [s for s in sentences(l.get('content', '')) if s not in desc]
        tip = tip_src[0] if tip_src and len(tip_src[0]) < 170 else TIPS[c['cat']][i % 3]
        area = _area(l, c, cfg)
        if c['cat'] == 'nature' and re.search(r'ghat|lake|beach|sunset|river', c['name'] + c['insts'], re.I):
            best = 'sunset'
        if c['cat'] == 'heritage' and i < 3:
            du = 120
        p = {'id': pid, 'name': _nice(c['name']), 'cat': c['cat'], 'area': area, 'lat': round(c['lat'], 4), 'lng': round(c['lng'], 4),
             'open': o, 'close': cl, 'dur': du, 'best': best, 'price': 1 if not fee else (2 if fee < 300 else 3), 'fit': ALL,
             'desc': desc, 'tip': tip, 'fee': fee if fee is not None else 0}
        if fee is None and c['cat'] in ('heritage', 'art'):
            p['feeTBC'] = 1
        if re.search(r'\bfort|hill|stairs|steps\b', c['name'] + ' ' + c['insts'], re.I):
            p['steps'] = 1
        if i < 6:
            p['must'] = 1
        elif i >= max(12, len(picked) - 10):
            p['gem'] = 1
        places.append(p)
        ph = photo_for(raw, c['image'] or summ.get('image', ''))
        if ph:
            photos[f'p-{cid}-{pid}'] = ph
        if c['qid'] in uq:
            u = uq[c['qid']]
            unesco[pid] = [u['site'], u['year']]

    # --- dishes ---
    dish_rows = []
    local_txt = ' '.join(' '.join(v.get('Eat', '') + ' ' + v.get('Understand', '') for v in raw.get('sections', {}).values()) for _ in [0]).lower()
    local_txt += ' ' + ' '.join(l['content'].lower() for l in raw.get('listings', []) if l['kind'] in ('eat', 'drink'))
    city_txt = raw.get('city_article', '').lower()
    region = re.compile('|'.join(re.escape(w) for w in [cfg['name'], cfg['state']] + cfg.get('regionWords', [])), re.I)
    wd_dishes = raw.get('dishes', {})
    for title in raw.get('dish_links') or list(wd_dishes):
        d = wd_dishes.get(title, {})
        s = summaries.get(title) or {}
        desc = (s.get('description') or '').lower()
        if s.get('type') == 'disambiguation' or not s.get('extract'):
            continue
        if re.search(r'spice|species|genus|tree|grass|plant|grain|cultivar|ingredient|liquid|crop|movement|herb|seed|variety of|condiment|oil|flour|cereal|legume|bean|beverage company|brand|cuisine|cooking|technique|utensil|vessel|religio', desc):
            continue
        if title.lower() in ('curry', 'rice', 'bread', 'yogurt', 'dal', 'roti', 'tea', 'chutney', 'pickle', 'salad', 'soup', 'milk', 'butter', 'ghee') or re.search(r'\bin\b|^diet|^list|cuisine', title, re.I):
            continue
        first = ' '.join(sentences(s['extract'])[:1]).lower()
        if re.search(r'\b(city|town|village|district|battle|war|economy|region|empire|subah|province|ceremony|ritual|festival|census|municipality|island|river|dynasty|kingdom|language|people|caste|tribe|company|hills?|mountains?|geography|holiday|observance|diet|vegetarianism|veganism|day|carbohydrates?|chemicals?|compounds?|minerals?|sweeteners?|crops?|plants?|administrative)\b', desc + ' ' + first[:120]):
            continue
        if re.match(r'(geography|history|culture|economy|demographics|politics|tourism|divisions|districts) of', title, re.I) or title.lower().endswith(' day'):
            continue
        if title.lower() in ('fast food', 'noodles', 'dumpling', 'street food', 'snack', 'dessert', 'sweets', 'bread'):
            continue
        if not re.search(r'dish|sweet|dessert|snack|bread|curry|stew|beverage|drink|food|preparation|confection|rice|fish|meat|pastry|pudding|cake|roll|fritter|flatbread|delicacy|street|kebab|mithai|savoury|savory|fried|pancake|dumpling|chaat|biryani|pulao', first):
            continue
        ph = photo_for(raw, d.get('image') or s.get('image'))
        if not ph:
            continue
        nm = title.split(' (')[0].lower()
        boost = (6000 if nm in local_txt else 0) + (2500 if nm in city_txt else 0) + (8000 if region.search(s['extract']) else 0) + (1500 if title in wd_dishes else 0)
        if nm in GENERIC_DISHES and not region.search(s['extract']):
            boost -= 4000   # pan-Indian staples only if nothing more local is found
        dish_rows.append((math.sqrt(views.get(title, 0)) + boost, title, s, ph))
    if cfg.get('dishes'):
        # hand-picked dishes (cities.json "dishes": exact Wikipedia titles), in the order given
        # auto picks only fill gaps, and only ones the city's own pages mention
        dish_rows = [r for r in dish_rows if r[0] >= 6000]
        for i, title in enumerate(cfg['dishes']):
            s = summaries.get(title) or {}
            if s.get('extract') and s.get('type') != 'disambiguation':
                dish_rows.append((1e9 - i, title, s, photo_for(raw, s.get('image'))))
    dish_rows.sort(key=lambda r: r[0], reverse=True)
    seen_d = set()
    dish_rows = [r for r in dish_rows if not (r[1].split(' (')[0].lower() in seen_d or seen_d.add(r[1].split(' (')[0].lower()))]
    dishes, dish_photos = [], []
    for v, title, s, ph in dish_rows[:10]:
        ext = s['extract']
        veg = 0 if re.search(r'\b(chicken|mutton|lamb|goat|beef|pork|fish|prawn|shrimp|crab|egg|meat|seafood|hilsa|keema)\b', ext, re.I) else 1
        dishes.append({'name': _nice(title.split(' (')[0]), 'veg': veg, 'desc': short(ext, 125),
                       'where': '', 'more': short(ext, 520), 'at': []})
        dish_photos.append(ph)

    # --- food: Wikivoyage eat/drink listings ---
    food = []
    fused = set()
    eats = [l for l in raw.get('listings', []) if l['kind'] in ('eat', 'drink')]
    eats.sort(key=lambda l: (bool(_f(l['lat'])), len(l['content'])), reverse=True)
    seen_food = set()
    for l in eats:
        if len(food) >= 20:
            break
        lat, lng = _f(l['lat']), _f(l['lng'])
        key = re.sub(r'[^a-z0-9]', '', l['name'].lower())
        if lat is None or key in seen_food or _dist({'lat': lat, 'lng': lng}, cfg) > cfg.get('radius', 15) * 1.6:
            continue
        seen_food.add(key)
        if re.search(r'tiffin|catering|delivery|home ?stay|hostel|guest ?house', l['name'], re.I):
            continue
        txt = (l['name'] + ' ' + l['content'] + ' ' + l.get('section', '')).lower()
        fid = slug(l['name'], fused)
        nonveg = re.search(r'chicken|mutton|kebab|kabab|biryani|fish|prawn|meat|beef|pork|egg|non-veg|seafood|lamb|crab|haleem|nihari', txt)
        veg = re.search(r'pure veg|vegetarian|veg only|jain|no non-veg', txt)
        diet = 'veg' if veg and not nonveg else ('nonveg' if nonveg and not re.search(r'\bveg', txt) else 'both')
        if re.search(r'sweet|mithai|dessert|ice cream|kulfi|lassi|bakery|confection', txt): typ = 'Sweets'
        elif re.search(r'thali', txt): typ = 'Thali'
        elif re.search(r'caf[eé]|coffee|tea|chai', txt): typ = 'Cafe'
        elif re.search(r'street|stall|cart|chaat|dhaba|snack', txt): typ = 'Street food'
        elif re.search(r'splurge|fine dining|luxury|five-star|5-star', txt): typ = 'Fine dining'
        else: typ = 'Restaurant'
        hrs = parse_hours(l['hours']) or (('07:00', '22:00') if typ in ('Sweets', 'Cafe') else ('11:00', '23:00'))
        meals = []
        if hrs[0] <= '09:30': meals.append('breakfast')
        if hrs[0] <= '13:00' and hrs[1] >= '14:30': meals.append('lunch')
        if hrs[1] >= '20:30' or hrs[1] < hrs[0]: meals.append('dinner')
        if typ in ('Street food', 'Sweets', 'Cafe'): meals.append('snacks')
        fee, _ = parse_price(l['price'])
        sec = l.get('section', '').lower()
        price = 3 if 'splurge' in sec or (fee or 0) > 900 else 2 if 'mid' in sec or (fee or 0) > 350 else 1
        known = [d['name'] for d in dishes if d['name'].lower().split()[0] in txt]
        dish = ', '.join(known[:2]) or short(l['content'], 40).rstrip('.…') or typ
        nv = [k for k, rx in (('chicken', r'chicken|biryani|kebab|kabab'), ('mutton', r'mutton|lamb|goat|keema|haleem|nihari'), ('seafood', r'fish|prawn|crab|seafood|hilsa')) if re.search(rx, txt)]
        food.append({'id': fid, 'name': _nice(l['name']), 'area': _area(l, {}, cfg), 'lat': round(lat, 4), 'lng': round(lng, 4),
                     'hours': [list(hrs)], 'diet': diet, 'type': typ, 'meals': meals or ['lunch', 'dinner'], 'price': price,
                     'dish': dish[:60], 'nv': nv})
        # restaurant photo: the dish it is known for (free sources rarely have restaurant photos)
        for d, ph in zip(dishes, dish_photos):
            if d['name'] in known and ph:
                photos[f'f-{cid}-{fid}'] = ph; break
    for d in dishes:
        key = d['name'].lower().split()[0]
        d['at'] = [f['id'] for f in food if key in (f['dish'] + ' ' + f['name']).lower()][:4]
        d['where'] = ', '.join(f['name'] for f in food if f['id'] in d['at'])
    for i, ph in enumerate(dish_photos):
        if ph:
            photos[f'd-{cid}-{i}'] = ph

    # --- city texts ---
    secs = {}
    for page, s in raw.get('sections', {}).items():
        if page == (cfg['wv'][0] if cfg.get('wv') else ''):
            secs = s
    if not secs and raw.get('sections'):
        secs = next(iter(raw['sections'].values()))
    art = raw.get('city_article', '')
    lead = art.split('\n\n\n')[0] if art else ''
    wvlead = secs.get('_lead', '')
    understand = secs.get('Understand', '')
    def para(t):
        t = ' '.join(ln for ln in (t or '').split('\n') if len(ln) > 70)
        if '|' in t[:160]:
            t = t.rsplit('|', 1)[1] if t.count('|') < 6 else t
            i = t.find(cfg['name'])
            if 0 < i < 90:
                t = t[i:]
        return t.strip()
    intro2 = [short(para(wvlead) or lead, 260), short(para(understand) or lead[300:], 420)]
    intro2 = [re.sub(r'^(right|left|thumb|upright|center|frameless)\s+', '', x) for x in intro2]
    hist_txt = ''
    m = re.search(r'\n== History ==\n(.+?)(\n== [^=]|$)', art, re.S)
    if m:
        hist_txt = re.sub(r'\n=+[^=]+=+\n', '\n', m.group(1))
    paras = [p for p in hist_txt.split('\n') if len(p) > 120][:6]
    history = [short(p, 230) for p in paras[:4]] or [short(lead, 230)]
    tips = []
    for key in ('Respect', 'Stay safe', 'Get around', 'Cope', 'Stay healthy', 'Buy'):
        body = ' '.join(ln for ln in secs.get(key, '').split('\n') if len(ln) > 60)
        for s in sentences(body)[:8]:
            if 50 < len(s) < 190 and not re.search(r'http|above|below|\bnumber\b|operator|helpline|you will be asked|\d{3,}[- ]?\d{3,}|consulate|embassy|newspaper|wikivoyage|this article|\bdial\b', s, re.I):
                tips.append(s); break
    clim = (raw.get('climate') or {}).get('clim')
    rain = (raw.get('climate') or {}).get('rain')
    season = season_from(clim, rain) if clim else 'Oct–Mar'
    tips.insert(0, f'{season} is the most comfortable time to visit.')
    wd = raw.get('city_wd', {})
    pops = [float(x) for x in wd.get('population', []) if x]
    pop = max(pops) if pops else None
    if pop and pop < 50000:
        pop = None
    year = None
    if wd.get('inception'):
        mm = re.match(r'[+-]?0*(\d+)-', wd['inception'][0]); year = mm.group(1) if mm else None
    facts = []
    if pop:
        n = float(pop)
        facts.append([f'{n / 1e6:.1f}M' if n >= 1e6 else f'{round(n / 1e3)}K', 'People', 'Residents of the city, at the last count.', 'peach'])
    if year:
        facts.append([year, 'Founded', f'{cfg["name"]} traces its founding to {year}.', 'coral'])
    if unesco:
        facts.append(['UNESCO', 'World Heritage', ', '.join(sorted({v[0] for v in unesco.values()}))[:110] + '.', 'lav'])
    air = (raw.get('airport') or [{}])[0].get('iata', '')
    airname = (raw.get('airport') or [{}])[0].get('name', '')
    if air and len(facts) < 3:
        facts.append([air, 'Airport', short(airname, 90) + '.', 'blue'])
    if len(facts) < 4:
        facts.append([season, 'Best season', 'The cooler, drier months, best for sightseeing on foot.', 'butter'])
    facts.append([str(len(places)), 'Places to see', f'From the famous sights to {sum(1 for p in places if p.get("gem"))} quieter gems.', 'sage'])
    book = cfg.get('lang', 'hi')
    if book == 'hi' and cfg['state'] in RAJ:
        book = 'hi-raj'
    pb = json.load(open(os.path.join(ROOT, 'phrasebooks.json'), encoding='utf-8')).get(book) or {'name': 'Hindi', 'phrases': []}
    top = [p['name'] for p in places if p.get('must')][:2]
    tag = ', '.join(top) + (f' and {dishes[0]["name"].lower()}' if dishes else '')
    if places:
        photos[f'city-{cid}'] = photos.get(f'p-{cid}-{places[0]["id"]}')
    if raw.get('map'):
        photos[f'map-{cid}'] = {'file': f'map-{cid}.jpg', 'credit': '© OpenStreetMap contributors, © CARTO', 'src': 'https://www.openstreetmap.org/copyright'}

    city = {'id': cid, 'name': cfg['name'], 'state': cfg['state'], 'tag': tag, 'intro': short(para(wvlead) or lead, 200),
            'lang': cfg.get('lang', 'hi'), 'langName': pb['name'], 'places': places, 'food': food, 'dishes': dishes,
            'phrases': pb['phrases'], 'tips': tips[:5]}
    out = {'id': cid, 'auto': True, 'built': raw.get('fetched'), 'city': city,
           'info': {'alias': (wd.get('nickname') or [''])[0], 'lang': pb['name'].split(',')[0], 'season': season, 'air': air,
                    'clim': clim or [[30, 18]] * 12, 'facts': facts[:4], 'zones': []},
           'history': {'wiki': f'https://en.wikipedia.org/wiki/{(cfg.get("wp") or cfg["name"]).replace(" ", "_")}', 'history': history,
                       'today': short(lead, 200), 'old': []},
           'intro': intro2, 'map': raw.get('map'), 'unesco': unesco, 'native': NATIVE.get(cid) or cfg.get('native'),
           'photos': {k: v for k, v in photos.items() if v}}
    return apply_overrides(out, cid)


def fill_gaps(cfg, raw, path):
    """Hand-written city: keep every word, only add photos that are missing (places, dishes, food via its dish)."""
    out = json.load(open(path, encoding='utf-8'))
    cid, C, P = cfg['id'], out['city'], out['photos']
    summaries = raw.get('summaries', {})
    norm = lambda t: re.sub(r'[^a-z0-9]', '', re.sub(r'\s*\(.*?\)', '', (t or '').lower()))
    pool = []   # (normalised name, lat, lng, image)
    for a in raw.get('around', []):
        pool.append((norm(a['name']), a['lat'], a['lng'], a.get('image', '')))
    for l in raw.get('listings', []):
        if l.get('image'):
            pool.append((norm(l['name']), _f(l['lat']), _f(l['lng']), l['image']))
    for t, sm in summaries.items():
        if sm.get('image') and sm.get('type') != 'disambiguation':
            pool.append((norm(t), None, None, sm['image']))
    added = 0
    for p in C['places']:
        k = f'p-{cid}-{p["id"]}'
        if k in P:
            continue
        n = norm(p['name'])
        best = None
        for pn, la, ln, img in pool:
            if not img or not pn:
                continue
            same = pn == n or (len(n) > 6 and (pn.startswith(n) or n.startswith(pn)))
            near = la is not None and _dist({'lat': la, 'lng': ln}, p) < 0.25
            if same and (la is None or near or _dist({'lat': la, 'lng': ln}, p) < 3):
                best = img; break
        ph = photo_for(raw, best) if best else None
        if ph:
            P[k] = ph; added += 1
    dish_ph = {}
    for i, d in enumerate(C['dishes']):
        k = f'd-{cid}-{i}'
        if k in P:
            dish_ph[d['name'].lower()] = P[k]; continue
        n = norm(d['name'].split('&')[0])
        hit = next((sm['image'] for t, sm in summaries.items() if sm.get('image') and norm(t) == n), None)
        ph = photo_for(raw, hit) if hit else None
        if ph:
            P[k] = ph; dish_ph[d['name'].lower()] = ph; added += 1
    for f in C['food']:
        k = f'f-{cid}-{f["id"]}'
        if k in P:
            continue
        for dn, ph in dish_ph.items():
            if dn.split()[0] in (f.get('dish') or '').lower():
                P[k] = ph; added += 1; break
    return out, added


def prefer_local(photos, old=None):
    """Use the downloaded copy in public/photos when the robot already saved this same photo (same source page)."""
    old = old or {}
    for k, v in photos.items():
        prev = old.get(k) or {}
        if v and v.get('url') and prev.get('file') and prev.get('src') == v.get('src') and os.path.exists(os.path.join(PUB, 'photos', prev['file'])):
            v = dict(v); v['file'] = prev['file']; v.pop('url', None); photos[k] = v
    return photos


def apply_overrides(out, cid):
    path = os.path.join(ROOT, 'overrides', f'{cid}.json')
    if not os.path.exists(path):
        return out
    ov = json.load(open(path, encoding='utf-8'))
    for key in ('info', 'history'):
        if key in ov:
            out[key].update(ov[key])
    if 'intro' in ov:
        out['intro'] = ov['intro']
    if 'city' in ov:
        out['city'].update(ov['city'])
    for list_key, id_key in (('places', 'id'), ('food', 'id'), ('dishes', 'name')):
        patch = ov.get(list_key) or {}
        rows = []
        for r in out['city'][list_key]:
            if r[id_key] in patch:
                if patch[r[id_key]] is None:
                    continue
                r.update(patch[r[id_key]])
            rows.append(r)
        rows += ov.get('add_' + list_key, [])
        out['city'][list_key] = rows
    out['photos'].update(ov.get('photos', {}))
    # added restaurants: "photoDish" borrows that dish's photo; dishes list where to try them
    C = out['city']
    names = [d['name'].lower() for d in C['dishes']]
    for f in ov.get('add_food', []):
        pd = (f.get('photoDish') or '').lower()
        if pd in names and f'd-{cid}-{names.index(pd)}' in out['photos'] and f'f-{cid}-{f["id"]}' not in ov.get('photos', {}):
            out['photos'][f'f-{cid}-{f["id"]}'] = out['photos'][f'd-{cid}-{names.index(pd)}']
    for d in C['dishes']:
        key = d['name'].lower()
        extra = [f['id'] for f in ov.get('add_food', []) if key == (f.get('photoDish') or '').lower() or key in (f.get('dish', '') + ' ' + f['name']).lower()]
        if extra:
            d['at'] = list(dict.fromkeys((d.get('at') or []) + extra))[:4]
            d['where'] = ', '.join(f['name'] for f in C['food'] if f['id'] in d['at'])
    out['unesco'].update(ov.get('unesco', {}))
    return out


def _f(x):
    try:
        return float(x)
    except (TypeError, ValueError):
        return None


def _dist(a, b):
    return math.hypot((a['lat'] - b['lat']) * 111, (a['lng'] - b['lng']) * 111 * math.cos(math.radians(a['lat'])))


def _same_place(a, b):
    from difflib import SequenceMatcher
    na = re.sub(r'[^a-z]', '', re.sub(r'\b(palace|temple|mandir|fort|the|museum|ghat|lake|park)\b', '', a['name'].lower()))
    nb = re.sub(r'[^a-z]', '', re.sub(r'\b(palace|temple|mandir|fort|the|museum|ghat|lake|park)\b', '', b['name'].lower()))
    d = _dist(a, b)
    if d < 0.06:
        return True
    r = SequenceMatcher(None, na, nb).ratio() if na and nb else 0
    if na and nb and (na[:10] == nb[:10] or (d < 1.5 and r > 0.78) or (d < 6 and r > 0.9)):
        return True
    return False


def _nice(n):
    n = re.sub(r'\s+', ' ', n).strip()
    return n[0].upper() + n[1:] if n else n


def _area(l, c, cfg):
    if l.get('page') and '/' in l['page']:
        return l['page'].split('/', 1)[1].replace(' and ', ' & ')
    bad = {cfg['name'].lower(), cfg['state'].lower(), 'india', ''}
    for part in reversed([x.strip() for x in (l.get('address') or '').split(',')]):
        if part.lower() in bad or re.search(r'\d{3}|road|\brd\b|marg|street|lane|no\.|opp|near|floor|plot|block', part, re.I) or len(part) > 26:
            continue
        return part
    d = c.get('wdesc', '') if c else ''
    m = re.search(r'\bin ([A-Z][\w ]{2,24})', d)
    if m and cfg['name'] not in m.group(1):
        return m.group(1).strip()
    return cfg['name']


# ---------- index for the app ----------
def build_index(cfgs):
    path = os.path.join(PUB, 'data', 'index.json')
    old = {c['id']: c for c in json.load(open(path, encoding='utf-8'))['cities']} if os.path.exists(path) else {}
    # map pins: fit pin = a*lng+b, c*lat+d from cities that already have pins
    pts = [(c['lng'], c['lat'], o['pin']) for c in cfgs if (o := old.get(c['id'])) and o.get('pin')]
    def fit(idx, var):
        xs = [p[var] for p in pts]; ys = [p[2][idx] for p in pts]
        n = len(xs); mx = sum(xs) / n; my = sum(ys) / n
        a = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
        return a, my - a * mx
    ax, bx = fit(0, 0); ay, by = fit(1, 1)
    cities = []
    for c in cfgs:
        o = old.get(c['id'], {})
        f = os.path.join(PUB, 'data', 'cities', f'{c["id"]}.json')
        status = c.get('status', 'soon')
        if status in ('live', 'draft') and not os.path.exists(f):
            status = 'soon'
        pin = o.get('pin') or [round(ax * c['lng'] + bx), round(ay * c['lat'] + by)]
        cities.append({'id': c['id'], 'name': c['name'], 'state': c['state'], 'status': status, 'pin': pin,
                       'lat': c['lat'], 'lng': c['lng'], 'native': NATIVE.get(c['id']) or o.get('native')})
    json.dump({'version': 1, 'cities': cities}, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


def main(want):
    cfgs = json.load(open(os.path.join(ROOT, 'cities.json'), encoding='utf-8'))['cities']
    for cfg in cfgs:
        cid = cfg['id']
        if want and cid not in want:
            continue
        rp = os.path.join(ROOT, 'raw', f'{cid}.json')
        if not os.path.exists(rp):
            continue
        try:
            raw = json.load(open(rp, encoding='utf-8'))
        except ValueError:
            print(f'{cid}: raw file unreadable, skipped'); continue
        if not cfg.get('auto', True):
            path = os.path.join(PUB, 'data', 'cities', f'{cid}.json')
            if os.path.exists(path):
                out, added = fill_gaps(cfg, raw, path)
                json.dump(out, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
                print(f'{cid}: hand-written, {added} missing photos added')
            continue
        out = build_city(cfg, raw)
        dest = os.path.join(PUB, 'data', 'cities', f'{cid}.json')
        old = json.load(open(dest, encoding='utf-8')).get('photos', {}) if os.path.exists(dest) else {}
        prefer_local(out['photos'], old)
        c = out['city']
        print(f'{cid}: {len(c["places"])} places ({sum(1 for p in c["places"] if p.get("gem"))} gems), {len(c["food"])} food, '
              f'{len(c["dishes"])} dishes, {len(out["photos"])} photos')
        json.dump(out, open(os.path.join(PUB, 'data', 'cities', f'{cid}.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    build_index(cfgs)


if __name__ == '__main__':
    main(sys.argv[1:])
