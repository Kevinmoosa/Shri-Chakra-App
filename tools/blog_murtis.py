"""Full-figure photographs of the devīs' mūrtis, from the Amritananda Natha Saraswati blog.

The blog's page of the Khaḍgamālā (https://amritananda-natha-saraswati.blogspot.com/p/khad.html) sets a photograph
beside each name. Its files are numbered in the stotra's order ("17 - Anima.jpg" … "116 - Tripurasundari.jpg"), so the
numbered pictures are aligned with data/devis.json (also in that order) as two sequences, scored by how alike the
names are (file name and the name printed above the picture). They are the same sculptures of the Śrī Meru Nilayam as
the book's photographs, taken years earlier, before they were repainted, and whole: the book's photographs are
close-ups of the face and torso. Every pair was checked by eye; the one that is not the same mūrti is left out
(SKIP). Each kept photograph is written to assets/murti/<index>.webp (longest side 960 px) and named in devis.json as
"murti"; the app shows it when her form is tapped, and keeps the book's close-up as the small circle.

    python3 tools/blog_murtis.py <cache dir for the downloads>
"""
import difflib, html, json, os, re, sys, unicodedata, urllib.request
from urllib.parse import unquote_plus
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PAGE = 'https://amritananda-natha-saraswati.blogspot.com/p/khad.html'
SKIP = {'Śrī Śrī Mahābhaṭṭārikā'}   # the blog's "116 - Tripurasundari.jpg" is not the mūrti the book photographs


def get(url, path):
    if not os.path.exists(path):
        with urllib.request.urlopen(url, timeout=60) as r, open(path, 'wb') as f:
            f.write(r.read())
    return path


def norm(t):
    t = unicodedata.normalize('NFD', html.unescape(t)).lower()
    t = ''.join(c for c in t if not unicodedata.combining(c))
    for a, b in (('sh', 's'), ('aa', 'a'), ('ii', 'i'), ('ee', 'i'), ('ch', 'c'), ('w', 'v')):
        t = t.replace(a, b)
    return re.sub(r'(akarsin|siddh)?(e|i|a|h|m)*$', '', re.sub(r'[^a-z]', '', t))


def pictures(page):
    body = re.search(r"<div class='post-body[^>]*>(.*?)<div class='post-footer", page, re.S).group(1)
    out, last = [], ''
    for m in re.finditer(r'<a [^>]*href="([^"]+)"[^>]*>\s*<img[^>]*>|>([^<>]+)(?=<)', body, re.S):
        if m.group(1):
            f = unquote_plus(m.group(1).rsplit('/', 1)[-1]); n = re.match(r'\s*(\d+)\s*-', f)
            if n and int(n.group(1)) >= 17:   # 1–16 are the Nityās, which the app has no pages for
                out.append({'url': m.group(1), 'stem': norm(re.sub(r'^[\d\s\-]+|\.\w+$', '', f)), 'above': norm(last)})
        else:
            t = html.unescape(m.group(2)).strip()
            if re.search(r'[a-zāīūṛṁṅñṭḍṇśṣḥ]{4,}', t) and not t.startswith('('):
                last = t
    return out


def align(devis, pics, gap=-.4):
    sim = lambda d, p: max(difflib.SequenceMatcher(None, norm(d['name']), p[k]).ratio() for k in ('stem', 'above'))
    n, m = len(devis), len(pics)
    S = [[gap * (i + j) if not (i and j) else 0 for j in range(m + 1)] for i in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            S[i][j] = max(S[i - 1][j - 1] + sim(devis[i - 1], pics[j - 1]) - .5, S[i - 1][j] + gap, S[i][j - 1] + gap)
    i, j, pairs = n, m, {}
    while i and j:
        if abs(S[i][j] - (S[i - 1][j - 1] + sim(devis[i - 1], pics[j - 1]) - .5)) < 1e-9:
            pairs[i - 1] = pics[j - 1]; i, j = i - 1, j - 1
        elif abs(S[i][j] - (S[i - 1][j] + gap)) < 1e-9:
            i -= 1
        else:
            j -= 1
    return pairs


def main(cache):
    os.makedirs(cache, exist_ok=True)
    path = os.path.join(ROOT, 'data', 'devis.json'); devis = json.load(open(path))
    page = open(get(PAGE, os.path.join(cache, 'khad.html')), encoding='utf-8', errors='replace').read()
    pairs = align(devis, pictures(page))
    os.makedirs(os.path.join(ROOT, 'assets', 'murti'), exist_ok=True)
    for i, d in enumerate(devis):
        d.pop('murti', None)
        if i not in pairs or d['name'] in SKIP:
            continue
        im = Image.open(get(pairs[i]['url'], os.path.join(cache, f'{i}.jpg'))).convert('RGB')
        im.thumbnail((960, 960), Image.LANCZOS)
        d['murti'] = f'assets/murti/{i}.webp'
        im.save(os.path.join(ROOT, d['murti']), 'WEBP', quality=72, method=6)
    json.dump(devis, open(path, 'w'), ensure_ascii=False, indent=0)
    print(sum('murti' in d for d in devis), 'photographs of', len(devis), 'devīs')


if __name__ == '__main__':
    main(sys.argv[1])
