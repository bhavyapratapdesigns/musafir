"""Builds the app's UI translations: content/i18n/<code>.txt (one line per line of en.txt) -> public/i18n/<code>.json.
To add or change a UI string: edit en.txt and the same line in every language file, then run this script."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'i18n'); OUT = os.path.join(HERE, '..', 'public', 'i18n')
os.makedirs(OUT, exist_ok=True)
en = open(os.path.join(SRC, 'en.txt'), encoding='utf-8').read().rstrip('\n').split('\n')
for f in sorted(os.listdir(SRC)):
    code = f[:-4]
    if not f.endswith('.txt') or code == 'en': continue
    tr = open(os.path.join(SRC, f), encoding='utf-8').read().rstrip('\n').split('\n')
    assert len(tr) == len(en), f'{f}: {len(tr)} lines, en.txt has {len(en)}'
    exact, pats = {}, []
    for a, b in zip(en, tr):
        assert sorted(re.findall(r'\{#?\d\}', a)) == sorted(re.findall(r'\{#?\d\}', b)), f'{f}: placeholders differ in "{a}"'
        (pats.append([a, b]) if '{' in a else exact.__setitem__(a, b))
    pats.sort(key=lambda p: -len(re.sub(r'\{#?\d\}', '', p[0])))  # most specific first
    json.dump({'exact': exact, 'patterns': pats}, open(os.path.join(OUT, code + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(code, len(exact), 'strings', len(pats), 'patterns')
