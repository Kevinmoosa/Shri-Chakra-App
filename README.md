# Śrī Cakra

A phone app for the Śrī Devī Khaḍgamālā and Śrī Cakra worship. The Khaḍgamālā is the home, recited as the book presents
it: an ascent through the Devī's body. Each āvaraṇa is a part of her body — feet, thighs, then the mūlādhāra,
svādhiṣṭhāna, maṇipūra, anāhata, viśuddhi and ājñā cakras, up to the sahasrāra — and the garland ends in the bindu,
which the book draws as an empty circle. As each name is sung, her form appears (the book's drawing and the photograph of her
mūrti) with her seat on that part of the body; a real 3D Śrī Meru can follow along.

- **Khaḍgamālā**: the names of the nine āvaraṇas, from her feet to the bindu and beyond, in Devanagari, IAST or both. *Recite* goes one name at a time, by tap or at an automatic pace, and continues where you left off. *Learn slowly* opens each āvaraṇa with the book's diagram and table, and gives every devī her page as the book does: general details (colour, heads, hands, seat, cover, whether her mūrti receives abhiṣeka), the attributes in her right and left hands, her mantra and her placement diagram. Each āvaraṇa can be learned on its own, and the names you have met are remembered. Names the book does not cover — the stotra's traditional opening and closing, and *garimāsiddhe* and *mahāśrīsundari*, which have no page in the book — are added only when *Full stotra* is on. Completed ascents are counted.
- **Meru**: the 3D model from `Sri_Chakra_Meru_Optimal_200mm.stl`. Drag, pinch, tap a petal, triangle or line to find the devī seated there, or walk inward from the bhūpura to the bindu.
- **Pūjā**: a simple 14-step Śrī Cakra pūjā with mantras, including a Navāvaraṇa arcana that steps through all 98 devīs.
- **Japa**: a 108-bead mālā counter with target and timer modes, a bell, vibration, saved sessions and a 7-day history.
- **Learn**: Guruji's words from the book and a search across all devīs; then, marked as beyond the book, today's Nityā (computed from the moon's phase), the Daśa Mahāvidyā and the sixteen Nityās.

The āvaraṇa tables, the Devī's body, devī iconography, placements and mantras follow *Khaḍgamālā Devīs of Devipuram* (Tripura Tallikā, 2026), which documents
the Śrī Meru Nilayam at Devipuram built under Guruji, Śrī Amṛtānanda Nātha Sarasvatī.
Guruji's instruction on how to practise (each name's portion of the Śrīcakra springing up, with all five senses) is from the book's introduction;
one sentence, on training before the sculptures at Devipuram, is from his post at devipuram.org/khadgamala. In the reader, each name's
placement diagram springs up in the corner as she is reached.
From the Amritananda Natha Saraswati blog (amritananda-natha-saraswati.blogspot.com/p/khad.html and the posts it links), quoted
word for word in `GURU` (js/content.js): Guruji's meaning of each āvaraṇa, shown with its station; his practical worship of the
aṣṭa mātṛkās on their pages; and the second dhyāna verse. Guruji there puts the siddhis in the bhūpura's first wall, the mātṛkās
in the second and the mudrās in the third, as the three levels of this Meru seat them, and his directions for the mātṛkās
agree with the book's diagram.
`tools/blog_murtis.py` takes the same blog page's photograph of each devī's mūrti: the same sculptures as the book's, but whole
(the book's are close-ups) and larger (720×960). Aligned by name in the stotra's order and checked by eye, 97 of the 98 are
the same mūrti (not Mahābhaṭṭārikā); they are in `assets/murti/` and show when her form is tapped.

## Run it

It is a static web app with no build step:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

To put it on a phone, host the folder on any static host (for example GitHub Pages), open it in Safari or Chrome, and choose
**Add to Home Screen**. After the first visit it works offline. three.js 0.170.0 loads from jsDelivr and the service worker caches it.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | App shell and styles |
| `js/app.js` | Views, routing, reader, japa, tithi |
| `js/meru3d.js` | three.js viewer: loads the mesh, handles tap-to-pick and camera flights |
| `js/content.js` | Āvaraṇa tables, Khaḍgamālā (with Learn-mode introductions), pūjā steps, Mahāvidyās, Nityās |
| `js/deva.js` | IAST → Devanagari transliteration |
| `data/devis.json` | The 98 devīs of the Devipuram Meru, extracted from the book |
| `assets/meru.bin` | The compact mesh, tagged by āvaraṇa |
| `assets/forms/` | Each devī's drawing, mūrti photograph and placement diagram, one WebP sprite per group; `body.webp`, the Devī's body part by part |
| `assets/av/` | Each āvaraṇa's diagram from its table page, with every devī's mūrti around that part of the body |
| `tools/convert_stl.py` | STL → `meru.bin` plus app icons (numpy; matplotlib for icons) |
| `tools/parse_devis.py` | Book PDF → `devis.json`: name, quote, general details (with the abhiṣeka mūrti field), attributes, description, mantra (needs poppler's `pdftotext`) |
| `tools/place_devis.py` | Seats each devī on the model (adds `pos` to `devis.json`) from the book's placement diagrams |
| `tools/extract_forms.py` | Book PDF → `assets/forms/` and `assets/av/` (adds `form` to `devis.json`; needs poppler, numpy, scipy, Pillow) |

```sh
python3 tools/convert_stl.py Sri_Chakra_Meru_Optimal_200mm.stl assets/meru.bin icons
python3 tools/parse_devis.py "Khadgamala Devis of Devipuram.pdf" data/devis.json
python3 tools/place_devis.py Sri_Chakra_Meru_Optimal_200mm.stl data/devis.json   # after parse_devis
python3 tools/extract_forms.py "Khadgamala Devis of Devipuram.pdf" data/devis.json assets/forms   # after place_devis
```

The converter assigns each triangle to an āvaraṇa from the Meru's measured tier heights (bhūpura and circles below 7.3 mm,
lotus ring up to 24.5 mm, triangle tiers topping out at 32, 38.5, 45, 51.5 and 58 mm, bindu to 68 mm). It splits the 16- and
8-petal rings along their zig-zag border. Seats follow the book's diagrams (East at the bottom, numbered anticlockwise from East): the recessed centre of each small triangle, the middle of each petal, the trikona's corners and the bindu's tip. On the bhūpura the book draws all three groups on one line (p. 22); this Meru's square has three levels (5.2, 3.5 and 1.8 mm), so the siddhis go round the lowest step, the mātṛkās the middle one and the mudrās the top, each at the book's point. Beside each gate, where the book has a siddhi and a mudrā share a point, they stand one above the other.
