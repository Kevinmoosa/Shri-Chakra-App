// IAST → Devanagari. Consonants not followed by a vowel join into conjuncts (a virāma between them,
// which the font renders as the ligature); a word-final consonant keeps its virāma. The word “oṁ” becomes ॐ.
// ḷ followed by a vowel is the consonant ळ (as in kauḷini); otherwise it is the vowel ऌ.
const V = { a: ['अ', ''], ā: ['आ', 'ा'], i: ['इ', 'ि'], ī: ['ई', 'ी'], u: ['उ', 'ु'], ū: ['ऊ', 'ू'], ṛ: ['ऋ', 'ृ'], ṝ: ['ॠ', 'ॄ'],
  ḷ: ['ऌ', 'ॢ'], ḹ: ['ॡ', 'ॣ'], e: ['ए', 'े'], ai: ['ऐ', 'ै'], o: ['ओ', 'ो'], au: ['औ', 'ौ'] };
const C = { k: 'क', kh: 'ख', g: 'ग', gh: 'घ', ṅ: 'ङ', c: 'च', ch: 'छ', j: 'ज', jh: 'झ', ñ: 'ञ', ṭ: 'ट', ṭh: 'ठ', ḍ: 'ड', ḍh: 'ढ', ṇ: 'ण',
  t: 'त', th: 'थ', d: 'द', dh: 'ध', n: 'न', p: 'प', ph: 'फ', b: 'ब', bh: 'भ', m: 'म', y: 'य', r: 'र', l: 'ल', v: 'व', ś: 'श', ṣ: 'ष', s: 'स', h: 'ह' };
const S = { ṁ: 'ं', ṃ: 'ं', ḥ: 'ः', "'": 'ऽ', '’': 'ऽ', '|': '।' };
const vowelAt = (s, i) => s[i] in V;
const letter = (c) => !!c && /\p{L}/u.test(c);

export function deva(src) {
  const s = String(src ?? '').normalize('NFC').toLowerCase().replace(/-/g, '').replace(/\|\|/g, '॥');
  let out = '', half = false;   // half: the last letter was a consonant still waiting for its vowel
  const end = () => { if (half) out += '्'; half = false; };
  for (let i = 0; i < s.length;) {
    const one = s[i], two = s.slice(i, i + 2);
    if ((two === 'oṁ' || two === 'oṃ') && !letter(s[i - 1]) && !letter(s[i + 2])) { end(); out += 'ॐ'; i += 2; continue; }
    const c = two[1] === 'h' && C[two] ? two : one === 'ḷ' && vowelAt(s, i + 1) ? 'ḷ' : C[one] ? one : null;
    if (c) { if (half) out += '्'; out += c === 'ḷ' ? 'ळ' : C[c]; half = true; i += c.length; continue; }
    const v = two === 'ai' || two === 'au' ? two : V[one] ? one : null;
    if (v) { out += half ? V[v][1] : V[v][0]; half = false; i += v.length; continue; }
    end(); out += S[one] ?? one; i++;
  }
  end();
  return out;
}
