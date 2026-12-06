"""Extract per-Devi data from 'Khadgamala Devis of Devipuram' (Tripura Tallika, 2026) PDF.
Usage: python3 tools/parse_devis.py source.pdf data/devis.json   (needs poppler's pdftotext)"""
import json, re, subprocess, sys
PDF, OUT = sys.argv[1], sys.argv[2]
RANGES = [(1,'siddhi',24,33),(1,'matrka',35,42),(1,'mudra',44,53),(2,'',56,71),(3,'',74,81),
          (4,'',86,99),(5,'',103,112),(6,'',115,124),(7,'',127,134),(8,'',137,139),(9,'',142,142)]
COLORS = r'(White|Blue|Red|Green|Yellow|Golden|Gold|Black|Pink|Orange|Grey|Gray|Purple|Saffron|Dark blue|Light blue|Dark|Copper|Brown|Silver|N/A|Multi[- ]?colou?red)'
def page(p):
    t = subprocess.run(['pdftotext','-enc','UTF-8','-layout','-f',str(p),'-l',str(p),PDF,'-'],capture_output=True,text=True).stdout
    L = [re.sub(r' {3,}',' ¦ ',l).strip(' ¦') for l in t.splitlines()]
    return [l for l in L if l and not re.fullmatch(r'[\d ¦]+',l) and not re.search(r'ĀVARAṆA$|^ART PROJECT|KHAḌGAMĀLĀ DEVĪS OF|^1ST: ',l)]
def abhiseka(p):  # the "ABHIṢEKA MŪRTI?" answer: the Yes/No word to the right of "MŪRTI?" on the same line
    t = subprocess.run(['pdftotext','-bbox','-f',str(p),'-l',str(p),PDF,'-'],capture_output=True,text=True).stdout
    W = [(float(a),float(b),float(c),w) for a,b,c,w in re.findall(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)"[^>]*>([^<]*)<', t)]
    for x0,y0,x1,w in W:
        if w == 'MŪRTI?':
            ans = [(a-x1,v) for a,b,c,v in W if v in ('Yes','No') and abs(b-y0) < 6 and a > x1]
            if ans: return min(ans)[1] == 'Yes'
    return None
def num_after(lines, key):
    for i,l in enumerate(lines):
        m = re.search(key+r'\s*(?:¦\s*)?(\d+)', l)
        if m: return int(m.group(1))
        if key in l and i+1 < len(lines):
            m = re.search(r'(?:^|¦ )(\d+)(?: |$)', lines[i+1])
            if m: return int(m.group(1))
    return None
out = []
for av, grp, a, b in RANGES:
    for p in range(a, b+1):
        L = page(p); J = '\n'.join(L)
        name = next((re.sub(r'\s*¦.*','',re.sub(r'^\d+\.\s*','',l)) for l in L if re.match(r'^\d+\.\s*\S',l)), None)
        if p == 142: name = 'Śrī Śrī Mahābhaṭṭārikā'
        q = re.search(r'“([^”]+)”', J); quote = q.group(1) if q and p != 142 else None
        c = re.search(r'COLOR\s*(?:¦\s*)?('+COLORS+r'(?:/'+COLORS+r')?)', J) or re.search(r'^('+COLORS+r'(?:/'+COLORS+r')?) ¦ HEADS', J, re.M)
        color = c.group(1) if c and c.group(1) != 'N/A' else None
        seat = cover = None
        for i,l in enumerate(L):
            m = re.search(r'SEAT\s*(?:¦\s*)?(.+)', l)
            if m and not seat:
                s = re.sub(r'\s*HANDS.*','',m.group(1)).strip(' ¦')
                if i+1 < len(L):
                    nx = [x for x in L[i+1].split(' ¦ ') if x.startswith('(')]
                    if nx and '(' not in s: s += ' ' + re.sub(r'\s*HANDS.*','',nx[0])
                seat = s or None
            m = re.search(r'COVER\s*(?:¦\s*)?(.+)', l)
            if m: cover = m.group(1).strip(' ¦')
        attrs = []
        LAB = re.compile(r'^(RH|LH)(\s*\d+)?$')
        cells = lambda l: [c.strip() for x in l.split(' ¦ ') for c in re.split(r'\s+(?=(?:RH|LH)\s*\d+\b)', x) if c.strip() and not c.strip().isdigit()]
        ai = next((i for i,l in enumerate(L) if 'Attributes held' in l), None)
        if ai is not None:
            A = L[ai+1:]
            i = 0
            while i < len(A):
                C = cells(A[i])
                if C and all(LAB.match(c) for c in C):          # item line / label line / transliteration line
                    prev = cells(A[i-1]) if i > 0 else []
                    if any(LAB.match(c) for c in prev): prev = []
                    nxt = cells(A[i+1]) if i+1 < len(A) else []
                    tr = nxt if nxt and all(c.startswith('(') for c in nxt) else []
                    for k, lab in enumerate(C):
                        it = ' '.join(x for x in ((prev[k] if k < len(prev) else ''), (tr[k] if k < len(tr) else '')) if x)
                        if it: attrs.append([lab, it])
                    i += 2 if tr else 1; continue
                for j, c in enumerate(C):
                    if LAB.match(c) and j+1 < len(C) and not LAB.match(C[j+1]): attrs.append([c, C[j+1]])
                i += 1
            attrs = [x for x in attrs if not re.fullmatch(r'[\d\s]*', x[1])]
        desc = []
        if 'Description' in L:
            for l in L[L.index('Description')+1:]:
                if l.isupper() or 'PĀDUKĀ' in l: break
                desc.append(l.replace(' ¦ ',' '))
        mi = next((i for i,l in enumerate(L) if 'PĀDUKĀ' in l), None)
        mline = []
        if mi is not None:
            k = mi-1
            while k >= 0 and L[k].isupper() and len(mline) < 3:
                if not re.search(r'SEAT|HANDS|N/A|MŪRTI|COLOR|HEADS', L[k]): mline.insert(0, L[k])
                k -= 1
        mantra = (' '.join(mline).replace(' | ',' · ') + ' ŚRĪ PĀDUKĀṀ PŪJAYĀMI TARPAYĀMI NAMAḤ').lower().replace('ṃ','ṁ') if mline else None
        pet = re.search(r'(1,000|\d+) petalled', J)
        if pet and (not seat or re.search(r'HEADS|MŪRTI|¦|petalled', seat or '')): seat = pet.group(1)+'-petalled lotus'
        if seat in ('N/AN/A','N/A ¦ Śiva ¦ HEADS ¦ 1') : seat = 'Śiva' if p == 142 else None
        if seat == 'N/A': seat = None
        if 'headed' in J and re.search(r'Three\b', J): cover = 'Three-headed snake'
        note = ' '.join(l[5:].strip() for l in L if l.startswith('NOTE:')) or None
        out.append(dict(av=av, grp=grp, page=p, name=name, quote=quote, color=color,
            heads=num_after(L,'HEADS'), hands=len(attrs) or num_after(L,'HANDS'), seat=seat, cover=cover, abhi=abhiseka(p),
            attrs=attrs, desc=' '.join(desc) or None, mantra=mantra, note=note))
FIX = {' ring ower ':' firing flower ','symbol of re ':'symbol of fire ',' ring flower':' firing flower',' a ower':' a flower','of re.':'of fire.','re ects':'reflects',' owers':' flowers',' ower ':' flower ','Ful ll':'Fulfill','Lique es':'Liquefies','In nite':'Infinite','sarvajṛmbhiṇī śakti śrī':'sarvavaśaṅkarī śakti śrī'}
Q8 = {137:'The Mistress of All Desires: the thrust of the Divine, desiring to see Itself in many forms',
      138:'The Mistress with the ability to contain the Cosmos in indestructible seed form',
      139:'The Mistress with the ability to express the infinite wealth of the Cosmos from the seed'}
ATTR = {33: [['RH 2','Trident (triśūla)'],['LH 2','Skull (kapāla)'],['RH 1','Collyrium (siddhikajjala or siddhāñjana)'],['LH 1','Wish-fulfilling gem (cintāmaṇi)']],
        93: [['RH','Collyrium (siddhikajjala or siddhāñjana)'],['LH','Skull (kapāla)']]}
for d in out:
    if d['page'] in ATTR: d['attrs'] = ATTR[d['page']]; d['hands'] = len(d['attrs'])
    if d['page'] in Q8: d['quote'] = Q8[d['page']]
    if d['page'] == 142:
        d['mantra'] = '“15” śrī śrī śrī sahasrākṣī rājarājeśvarī śrī pādukāṁ pūjayāmi tarpayāmi namaḥ'
        d['note'] = 'Brahmavidyā · Lalitā Mahātripurasundarī · Parā Bhaṭṭārikāmbā. “15” stands for the Pañcadaśī, which the book gives as the mantra of this āvaraṇa.'
    if d['page'] == 93 and d['mantra']: d['mantra'] = d['mantra'].replace('sarvajṛmbhiṇī','sarvavaśaṅkarī')
    if not d['heads'] and d['attrs']: d['heads'] = 1
    if d['desc']: d['desc'] = re.split(r'\s(?:RH|LH)\s', d['desc'])[0]
    if d['desc']: d['desc'] = re.sub(r'(^|\s)\d{1,2}(?=\s)', '', d['desc']).strip()
    for k in ('quote','desc','mantra','seat'):
        if d[k]:
            for a,b in FIX.items(): d[k] = d[k].replace(a,b)
    for a in d['attrs']:
        for x,y in FIX.items(): a[1] = a[1].replace(x,y)
json.dump(out, open(OUT,'w'), ensure_ascii=False, indent=0)
for d in out:
    if 0: print(d['page'],d['name'],d['color'],d['heads'],d['hands'],d['seat'],d['cover'],'|',d['mantra'],'|',d['note'],'|',[a[1] for a in d['attrs']][:18])
