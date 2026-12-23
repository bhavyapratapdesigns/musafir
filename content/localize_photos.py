"""Musafir content robot, part 3: download the Wikimedia photos that automatic cities link to,
so every photo is a file in public/photos (faster, works offline, and shows in Claude previews).
Hand-written cities' photos added by the robot are downloaded too. Credits and sources are kept.
Run on GitHub after build.py: python content/localize_photos.py"""
import glob, io, json, os, time
import requests
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(ROOT, '..', 'public')
S = requests.Session()
S.headers['User-Agent'] = 'MusafirContentBot/1.0 (https://github.com/bhavyapratapdesigns/musafir; city guide content)'

done = failed = 0
for path in sorted(glob.glob(os.path.join(PUB, 'data', 'cities', '*.json'))):
    d = json.load(open(path, encoding='utf-8'))
    changed = False
    for key, ph in d.get('photos', {}).items():
        if not ph or ph.get('file') or not ph.get('url'):
            continue
        out = os.path.join(PUB, 'photos', f'{key}.jpg')
        if not os.path.exists(out):
            for i in range(4):
                try:
                    r = S.get(ph['url'], timeout=60)
                    if r.status_code == 429 or r.status_code >= 500:
                        time.sleep(5 * (i + 1)); continue
                    r.raise_for_status()
                    im = Image.open(io.BytesIO(r.content)).convert('RGB')
                    if im.width > 1200:
                        im = im.resize((1200, round(im.height * 1200 / im.width)), Image.LANCZOS)
                    im.save(out, 'JPEG', quality=80, optimize=True, progressive=True)
                    break
                except Exception as e:
                    print('retry', key, e); time.sleep(3)
            time.sleep(0.15)
        if os.path.exists(out):
            ph['file'] = f'{key}.jpg'
            ph.pop('url', None)
            changed = True; done += 1
        else:
            failed += 1
    if changed:
        json.dump(d, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f'photos saved: {done}, failed: {failed}')
