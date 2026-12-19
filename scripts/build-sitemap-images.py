#!/usr/bin/env python3
"""Erzeugt die Zuordnung Seite -> Bilder für die Bilder-Sitemap.

Liest die live ausgelieferte sitemap.xml, ruft jede Seite ab und sammelt die
<img>-Elemente (Next-Bildpfade /_next/image?url=... werden auf die Originaldatei
aufgelöst). Logos, Icons und SVGs bleiben draußen. Nur Bilder, die tatsächlich im
HTML der Seite stehen. Ausgabe: JSON {pfad: [bild-url, ...]}.

Aufruf: python3 -I scripts/build-sitemap-images.py <domain> <ausgabe.json> [--skip-prefix /en/ ...] [--max N]
"""
import sys, re, json, urllib.request, urllib.parse, concurrent.futures as cf
from html.parser import HTMLParser

args = sys.argv[1:]
domain, out = args[0], args[1]
skip = [args[i + 1] for i, a in enumerate(args) if a == '--skip-prefix']
maxn = int(args[args.index('--max') + 1]) if '--max' in args else 20
base = 'https://' + domain
BAD = re.compile(r'(logo|favicon|icon|/brand/|sprite|pixel|\.svg($|\?)|\.ico($|\?)|opengraph-image)', re.I)

def get(u):
    r = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 sitemap-images'})
    return urllib.request.urlopen(r, timeout=30).read().decode('utf8', 'replace')

def locs(u):
    res = []
    for l in re.findall(r'<loc>([^<]+)</loc>', get(u)):
        l = l.replace('&amp;', '&')
        res += locs(l) if l.endswith('.xml') else [l]
    return res

class P(HTMLParser):
    def __init__(s): super().__init__(); s.imgs = []
    def handle_starttag(s, t, a):
        if t == 'img':
            a = dict(a); src = a.get('src') or a.get('data-src') or ''
            if src: s.imgs.append(src)

def resolve(src, page):
    if src.startswith('data:'): return None
    u = urllib.parse.urljoin(page, src)
    p = urllib.parse.urlparse(u)
    if p.path == '/_next/image':
        q = urllib.parse.parse_qs(p.query).get('url')
        if not q: return None
        u = urllib.parse.urljoin(base + '/', q[0])
    if BAD.search(u): return None
    return u.split('#')[0]

def one(u):
    try:
        p = P(); p.feed(get(u))
    except Exception:
        return u, None
    seen, res = set(), []
    for s in p.imgs:
        r = resolve(s, u)
        if r and r not in seen:
            seen.add(r); res.append(r)
    return u, res[:maxn]

urls = [u for u in locs(base + '/sitemap.xml') if not any(urllib.parse.urlparse(u).path.startswith(x) for x in skip)]
with cf.ThreadPoolExecutor(8) as ex: data = list(ex.map(one, urls))
m = {}
for u, imgs in data:
    if imgs: m[urllib.parse.urlparse(u).path or '/'] = imgs
json.dump(dict(sorted(m.items())), open(out, 'w'), ensure_ascii=False, indent=1)
print(domain, 'seiten', len(urls), 'mit bildern', len(m), 'bilder', sum(len(v) for v in m.values()), 'fehler', sum(i is None for _, i in data))
