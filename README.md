# Śrī Cakra

A phone app for the Śrī Devī Khaḍgamālā and Śrī Cakra worship. The Khaḍgamālā is the home: one tap begins it, and as
each name is sung her form appears — the book's drawing and the photograph of her mūrti — while a real 3D Śrī Meru shows
where she sits.

- **Khaḍgamālā**: the full stotra in Devanagari, IAST or both. *Recite* goes one name at a time with each devī's form, by tap or at an automatic pace, and continues where you left off. *Learn slowly* takes one part at a time: each enclosure is introduced, every devī shows her place, colour, seat, what she holds and her mantra, and the names you have met are remembered. Recitations are counted.
- **Meru**: the 3D model from `Sri_Chakra_Meru_Optimal_200mm.stl`. Drag, pinch, tap a petal, triangle or line to find the devī seated there, or walk inward from the bhūpura to the bindu.
- **Pūjā**: a simple 14-step Śrī Cakra pūjā with mantras, including a Navāvaraṇa arcana that steps through all 98 devīs.
- **Japa**: a 108-bead mālā counter with target and timer modes, a bell, vibration, saved sessions and a 7-day history.
- **Learn**: today's Nityā (computed from the moon's phase), the Daśa Mahāvidyā, the sixteen Nityās, a search across all devīs, and Guruji's teaching.

Devī iconography, placements and mantras follow *Khaḍgamālā Devīs of Devipuram* (Tripura Tallikā, 2026), which documents
the Śrī Meru Nilayam at Devipuram built under Guruji, Śrī Amṛtānanda Nātha Sarasvatī.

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
| `assets/forms/` | Each devī's form: drawings and mūrti photographs, one WebP sprite per group |
| `tools/convert_stl.py` | STL → `meru.bin` plus app icons (numpy; matplotlib for icons) |
| `tools/parse_devis.py` | Book PDF → `devis.json` (needs poppler's `pdftotext`) |
| `tools/place_devis.py` | Seats each devī on the model (adds `pos` to `devis.json`) from the book's placement diagrams |
| `tools/extract_forms.py` | Book PDF → `assets/forms/` sprites (adds `form` to `devis.json`; needs poppler, numpy, scipy, Pillow) |

```sh
python3 tools/convert_stl.py Sri_Chakra_Meru_Optimal_200mm.stl assets/meru.bin icons
python3 tools/parse_devis.py "Khadgamala Devis of Devipuram.pdf" data/devis.json
python3 tools/place_devis.py Sri_Chakra_Meru_Optimal_200mm.stl data/devis.json   # after parse_devis
python3 tools/extract_forms.py "Khadgamala Devis of Devipuram.pdf" data/devis.json assets/forms   # after place_devis
```

The converter assigns each triangle to an āvaraṇa from the Meru's measured tier heights (bhūpura and circles below 7.3 mm,
lotus ring up to 24.5 mm, triangle tiers topping out at 32, 38.5, 45, 51.5 and 58 mm, bindu to 68 mm). It splits the 16- and
8-petal rings along their zig-zag border. Seats follow the book's diagrams (East at the bottom, numbered anticlockwise from East): the recessed centre of each small triangle, the middle of each petal, the single line of the bhūpura, the trikona's corners and the bindu's tip.
