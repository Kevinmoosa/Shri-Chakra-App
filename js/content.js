// Content for the Śrī Cakra app. Āvaraṇa tables, devī placements and mantras follow
// "Khaḍgamālā Devīs of Devipuram" (Tripura Tallikā, Sept 2026); per-devī data lives in data/devis.json.

export const AV = [
  { n: 1, name: 'Trailokyamohana', en: 'The Wheel That Enchants the Three Worlds', shape: 'Bhūpura — the square earth-enclosure with four gates',
    yog: 'Prakaṭā', yogEn: 'open, manifest', cak: 'Tripurā', sid: 'Aṇimā', sidEn: 'smallness', bija: 'aṁ āṁ sauḥ',
    mudra: 'Sarvasaṅkṣobhiṇī', mudraEn: 'agitating all', mb: 'drāṁ', body: 'The Devī’s feet',
    text: 'The outer square is the world of the waking senses. Its three lines hold 28 devīs: ten siddhis (powers), eight mātṛkās (mothers) — each one conquers an inner enemy: lust, anger, possessiveness, obsession, pride, jealousy, and the notions of sin and of virtue — and ten mudrā-śaktis.',
    extra: 'At Devipuram all three groups stand along a single line around the Meru, and the four corners hold the yantras of Gaṇeśa (NE), Sūrya (SE), Viṣṇu (SW) and Śiva (NW).' },
  { n: 2, name: 'Sarvāśāparipūraka', en: 'The Wheel That Fulfils All Desires', shape: 'Sixteen petals — the phases (kalās) of the moon',
    yog: 'Guptā', yogEn: 'secret', cak: 'Tripureśī', sid: 'Laghimā', sidEn: 'lightness', bija: 'aiṁ klīṁ sauḥ',
    mudra: 'Sarvavidrāviṇī', mudraEn: 'liquefying all', mb: 'drīṁ', body: 'The Devī’s thighs',
    text: 'Sixteen Nityākalā devīs “attract” (ākarṣiṇī) desire, intellect, ego, sound, touch, form, taste, smell, mind, courage, memory, name, seed, self, immortality and the body — drawing every scattered part of you back into the Devī.' },
  { n: 3, name: 'Sarvasaṅkṣobhaṇa', en: 'The Wheel That Agitates All', shape: 'Eight petals — the Aṣṭa Lakṣmīs',
    yog: 'Guptatarā', yogEn: 'more secret, esoteric', cak: 'Tripurasundarī', sid: 'Mahimā', sidEn: 'greatness', bija: 'hrīṁ klīṁ sauḥ',
    mudra: 'Sarvākarṣiṇī', mudraEn: 'attracting all', mb: 'klīṁ', body: 'The Devī’s mūlādhāra cakra',
    text: 'Eight Anaṅga (“bodiless”) devīs embody love without limit — passion to create, girth, delight, desire, measure, energy, the urge to union and its garlands. At Devipuram each sits on a lotus beneath a three-headed snake.' },
  { n: 4, name: 'Sarvasaubhāgyadāyaka', en: 'The Wheel That Bestows All Auspiciousness', shape: 'Fourteen triangles — the fourteen lokas',
    yog: 'Sampradāyā', yogEn: 'traditional', cak: 'Tripuravāsinī', sid: 'Īśitvā', sidEn: 'control over self', bija: 'haiṁ hklīṁ hsauḥ',
    mudra: 'Sarvavaśaṅkarī', mudraEn: 'controlling all', mb: 'blūṁ', body: 'The Devī’s svādhiṣṭhāna cakra',
    text: 'Fourteen śaktis, one in each triangle, are the fourteen worlds and the fourteen great channels of the subtle body. They stir, melt, attract, delight, enchant, still, expand, control, colour, madden, accomplish, enrich, become every mantra and finally destroy all duality.',
    extra: 'At Devipuram, Dattātreya’s pādukās stand at the entrance in front of Sarvasaṅkṣobhiṇī, flanked by the weapons of Viṣṇu, Śiva and Brahmā; the ground-floor sanctum holds Viśālākṣī, Kāmākṣī and Mīnākṣī.' },
  { n: 5, name: 'Sarvārthasādhaka', en: 'The Wheel That Bestows All Wealth', shape: 'Ten outer triangles — the ten senses (jñānendriyas & karmendriyas)',
    yog: 'Kulottīrṇā', yogEn: 'beyond all classification', cak: 'Tripurāśrī', sid: 'Vaśitvā', sidEn: 'control over others', bija: 'hsaiṁ hsklīṁ hssauḥ',
    mudra: 'Sarvonmādinī', mudraEn: 'maddening all', mb: 'saḥ', body: 'The Devī’s maṇipūra cakra',
    text: 'Ten devīs who give every accomplishment: achievement, wealth, what you love, auspiciousness, desire fulfilled, release from misery, from untimely death and from obstacles, beauty in every limb, and union.',
    extra: 'Within this enclosure at Devipuram lies an empty hall holding a large golden Śrī Cakra Meru.' },
  { n: 6, name: 'Sarvarakṣākara', en: 'The Wheel of Complete Protection', shape: 'Ten inner triangles — the elements and tanmātras',
    yog: 'Nigarbhā', yogEn: 'without a womb', cak: 'Tripuramālinī', sid: 'Prākāmyā', sidEn: 'achievement', bija: 'hrīṁ klīṁ bleṁ',
    mudra: 'Sarvamahāṅkuśā', mudraEn: 'directing all', mb: 'kroṁ', body: 'The Devī’s anāhata cakra',
    text: 'Ten devīs of protection: omniscience, omnipotence, sovereignty, knowledge, healing, support, the removal of sin, bliss, protection itself and the fruit of every wish.' },
  { n: 7, name: 'Sarvarogahara', en: 'The Wheel That Destroys All Illness', shape: 'Eight triangles — the Vāgdevatās, goddesses of speech',
    yog: 'Rahasyā', yogEn: 'secret', cak: 'Tripurāsiddhā', sid: 'Bhukti', sidEn: 'enjoyment', bija: 'hrīṁ śrīṁ sauḥ',
    mudra: 'Sarvakhecarī', mudraEn: 'moving in all space', mb: 'hskhphreṁ', body: 'The Devī’s viśuddhi cakra',
    text: 'The eight Vāgdevatās — Vaśinī to Kaulinī — each hold one group of the Sanskrit letters, so together they are all sound and speech. Tradition says they composed the Lalitā Sahasranāma at the Devī’s command. Each carries bow, arrow, vīṇā and book.' },
  { n: 8, name: 'Sarvasiddhiprada', en: 'The Wheel That Bestows All Powers', shape: 'The central triangle — time, space and interval',
    yog: 'Atirahasyā', yogEn: 'most secret', cak: 'Tripurāmbā', sid: 'Icchā', sidEn: 'will power', bija: 'hsraiṁ hsrklīṁ hsrsauḥ',
    mudra: 'Sarvabījā', mudraEn: 'embodiment of all knowledge', mb: 'hsauḥ', body: 'The Devī’s ājñā cakra',
    text: 'Three corners, three powers: Mahākāmeśvarī (desire, rajas, icchā), Mahāvajreśvarī (knowledge, sattva, jñāna) and Mahābhagamālinī (action, tamas, kriyā). Their mantras carry the three kūṭas of the Pañcadaśī. Around the triangle stand the Devī’s four weapons — arrows, bow, noose and goad.' },
  { n: 9, name: 'Sarvānandamaya', en: 'The Wheel of Complete, Pure Bliss', shape: 'Bindu — transcendence',
    yog: 'Parāpararahasyā', yogEn: 'the most transcendental secret', cak: 'Mahātripurasundarī', sid: 'Prāpti', sidEn: 'attainment', bija: 'Pañcadaśī',
    mudra: 'Sarvayonī', mudraEn: 'the source of all', mb: 'aiṁ', body: 'The Devī’s sahasrāra cakra',
    text: 'The point where everything returns: Śrī Śrī Mahābhaṭṭārikā, Lalitā Mahātripurasundarī, seated upon Śiva and holding noose, goad, sugarcane bow and flower arrows. All the devīs of the outer enclosures are her own rays.',
    extra: 'At the summit of the Devipuram Meru is the granite mūrti of Śrī Śrī Śrī Sahasrākṣī Rājarājeśvarī.' },
];

export const CIRCLES = { name: 'Trivṛtta — the three circles', en: 'Between the square and the lotus',
  text: 'Three concentric circles separate the earthly square from the unfolding lotus. No separate group of devīs is worshipped here: they mark the passage from the outer world into the Devī’s own petals. Tap inward to continue to the sixteen petals.' };

export const GRP = { siddhi: 'Siddhis', matrka: 'Mātṛkās', mudra: 'Mudrā-śaktis' };

export const DHYANA = `āraktābhāṁ trinetrām aruṇimavasanāṁ ratnatāṭaṅkaramyāṁ
hastāmbhojaiḥ sapāśāṅkuśamadanadhanuḥ sāyakair visphurantīm |
āpīnottuṅgavakṣoruhakalaśaluṭhattārahārojjvalāṅgīṁ
dhyāyed ambhoruhasthām aruṇimavasanām īśvarīm īśvarāṇām ||`;

export const PANCA = `laṁ pṛthivyātmikāyai gandhaṁ samarpayāmi
haṁ ākāśātmikāyai puṣpaṁ samarpayāmi
yaṁ vāyvātmikāyai dhūpam āghrāpayāmi
raṁ vahnyātmikāyai dīpaṁ darśayāmi
vaṁ amṛtātmikāyai amṛtaṁ mahānaivedyaṁ nivedayāmi
saṁ sarvātmikāyai sarvopacārapūjāṁ samarpayāmi`;

export const OPEN = [
  ['Viniyoga', 'asya śrī śuddhaśaktimālā mahāmantrasya, upasthendriyādhiṣṭhāyī varuṇāditya ṛṣayaḥ, devī gāyatrī chandaḥ, sātvika kakāra bhaṭṭāraka pīṭhasthita kāmeśvarāṅka nilayā mahākāmeśvarī śrī lalitā bhaṭṭārikā devatā, aiṁ bījaṁ, klīṁ śaktiḥ, sauḥ kīlakaṁ, mama khaḍgasiddhyarthe sarvābhīṣṭasiddhyarthe jape viniyogaḥ'],
  ['Dhyāna', 'tādṛśaṁ khaḍgam āpnoti yena hastasthitena vai |\naṣṭādaśa mahādvīpa samrāḍ bhoktā bhaviṣyati ||\n\n' + DHYANA],
  ['Pañcapūjā', PANCA],
];

// Khaḍgamālā (Śuddha Śakti Mālā). Plain strings link, in order, to the devīs of that āvaraṇa;
// [name, meaning] pairs are names without a separate mūrti in the Devipuram Meru.
// at: the āvaraṇa the Meru shows while a section is recited (the limbs, Nityās and gurus are worshipped in the
// trikoṇa); climb: the section's names go one per āvaraṇa, outermost first. sa and d: the Sanskrit title and the
// introduction shown in Learn mode (sections without them are introduced by their āvaraṇa).
const P = (s) => s.split(', ').map((x) => { const [a, b] = x.split(' = '); return b ? [a, b] : a; });
export const KH = [
  { t: 'Invocation', sa: 'śrīdevī khaḍgamālā', d: 'Khaḍga is the sword, and mālā the garland: the sword of wisdom that separates, classifies and knows. In one long breath the garland names every devī of the Śrī Cakra, from the Devī’s own limbs to the bindu. Guruji: as you recite each name, let that part of the Śrī Cakra spring up in your mind’s eye. It opens with her seed syllables, calling Tripurasundarī into the heart.', items: P('oṁ aiṁ hrīṁ śrīṁ aiṁ klīṁ sauḥ oṁ namas tripurasundari = Salutation to Tripurasundarī with her seed syllables') },
  { t: 'The six limbs', sa: 'ṣaḍaṅga devatāḥ', d: 'The six limbs of the Devī — heart, head, crest, armour, eyes and weapon — the same six touched in nyāsa. Each is called “devi”: her limbs are goddesses too. They are worshipped in the central triangle, around the bindu.', at: 8, items: P('hṛdayadevi = Heart, śirodevi = Head, śikhādevi = Crest of the head, kavacadevi = Armour, netradevi = Eyes, astradevi = Weapon') },
  { t: 'The Nityās of the lunar days', sa: 'tithi nityā devatāḥ', d: 'Fifteen Nityās, one for each lunar day, sit on the sides of the central triangle, waxing forward and waning back. The sixteenth, Mahānityā, is Lalitā herself, who holds them all.', at: 8, items: P('kāmeśvari = Nityā of the 1st tithi — Lady of desire, bhagamālini = 2nd — Garlanded with fortune, nityaklinne = 3rd — Ever-moist with compassion, bheruṇḍe = 4th — The formidable, vahnivāsini = 5th — Dweller in fire, mahāvajreśvari = 6th — Great lady of the thunderbolt, śivadūti = 7th — She who made Śiva her messenger, tvarite = 8th — The swift, kulasundari = 9th — Beauty of the kula, nitye = 10th — The eternal, nīlapatāke = 11th — She of the blue banner, vijaye = 12th — The victorious, sarvamaṅgale = 13th — All-auspicious, jvālāmālini = 14th — Garlanded with flames, citre = 15th — The wondrous, mahānitye = The great eternal — Lalitā herself as the sixteenth') },
  { t: 'Divyaugha — the divine lineage', sa: 'divyaugha', d: 'Three streams of gurus carry the vidyā. Each name ends in -mayi, “you who are one with”: the Devī is saluted as each guru. The divine stream flows from the supreme Lord and Lady through Lopāmudrā and Agastya, the seers of this Hādi vidyā.', at: 8, items: P('parameśvara parameśvari = The supreme Lord and Lady, mitreśamayi = Divine guru, ṣaṣṭhīśamayi = Divine guru, uḍḍīśamayi = Divine guru, caryānāthamayi = Divine guru, lopāmudrāmayi = Lopāmudrā — the ṛṣikā of the Hādi vidyā, agastyamayi = Agastya — her consort and teacher') },
  { t: 'Siddhaugha — the perfected lineage', sa: 'siddhaugha', d: 'The perfected (siddha) gurus, who realized the vidyā and handed it on.', at: 8, items: P('kālatāpanamayi = Perfected guru, dharmācāryamayi = Perfected guru, muktakeśīśvaramayi = Perfected guru, dīpakalānāthamayi = Perfected guru') },
  { t: 'Mānavaugha — the human lineage', sa: 'mānavaugha', d: 'The human gurus: the lineage come down to earth, all the way to the teacher from whom you learn.', at: 8, items: P('viṣṇudevamayi = Human guru, prabhākaradevamayi = Human guru, tejodevamayi = Human guru, manojadevamayi = Human guru, kalyāṇadevamayi = Human guru, vāsudevamayi = Human guru, ratnadevamayi = Human guru, śrīrāmānandamayi = Human guru') },
  { t: 'Āvaraṇa 1 · Siddhis', av: 1, grp: 'siddhi', items: P('aṇimāsiddhe, laghimāsiddhe, garimāsiddhe = Heaviness — named in the stotra; the Meru enshrines ten siddhis, mahimāsiddhe, īśitvasiddhe, vaśitvasiddhe, prākāmyasiddhe, bhuktisiddhe, icchāsiddhe, prāptisiddhe, sarvakāmasiddhe') },
  { t: 'Āvaraṇa 1 · Mātṛkās', sa: 'aṣṭa mātṛkāḥ', d: 'Eight mothers stand next on the bhūpura line. Each conquers an inner enemy: lust, anger, possessiveness, obsession, pride, jealousy, and the notions of sin and of virtue.', av: 1, grp: 'matrka', items: P('brāhmi, māheśvari, kaumāri, vaiṣṇavi, vārāhi, māhendri, cāmuṇḍe, mahālakṣmi') },
  { t: 'Āvaraṇa 1 · Mudrās', sa: 'daśa mudrāśaktayaḥ', d: 'Ten mudrā-śaktis, the powers of the ten mudrās. Each presides over an enclosure, and her mudrā is shown when that enclosure is worshipped; Sarvatrikhaṇḍā holds them all.', av: 1, grp: 'mudra', items: P('sarvasaṅkṣobhiṇi, sarvavidrāviṇi, sarvākarṣiṇi, sarvavaśaṅkari, sarvonmādini, sarvamahāṅkuśe, sarvakhecari, sarvabīje, sarvayone, sarvatrikhaṇḍe'), close: 'trailokyamohana cakrasvāmini, prakaṭayogini' },
  { t: 'Āvaraṇa 2', av: 2, items: P('kāmākarṣiṇi, buddhyākarṣiṇi, ahaṅkārākarṣiṇi, śabdākarṣiṇi, sparśākarṣiṇi, rūpākarṣiṇi, rasākarṣiṇi, gandhākarṣiṇi, cittākarṣiṇi, dhairyākarṣiṇi, smṛtyākarṣiṇi, nāmākarṣiṇi, bījākarṣiṇi, ātmākarṣiṇi, amṛtākarṣiṇi, śarīrākarṣiṇi'), close: 'sarvāśāparipūraka cakrasvāmini, guptayogini' },
  { t: 'Āvaraṇa 3', av: 3, items: P('anaṅgakusume, anaṅgamekhale, anaṅgamadane, anaṅgamadanāture, anaṅgarekhe, anaṅgavegini, anaṅgāṅkuśe, anaṅgamālini'), close: 'sarvasaṅkṣobhaṇa cakrasvāmini, guptatarayogini' },
  { t: 'Āvaraṇa 4', av: 4, items: P('sarvasaṅkṣobhiṇi, sarvavidrāviṇi, sarvākarṣiṇi, sarvāhlādini, sarvasammohini, sarvastambhini, sarvajṛmbhiṇi, sarvavaśaṅkari, sarvarañjani, sarvonmādini, sarvārthasādhike, sarvasampattipūriṇi, sarvamantramayi, sarvadvandvakṣayaṅkari'), close: 'sarvasaubhāgyadāyaka cakrasvāmini, sampradāyayogini' },
  { t: 'Āvaraṇa 5', av: 5, items: P('sarvasiddhiprade, sarvasampatprade, sarvapriyaṅkari, sarvamaṅgalakāriṇi, sarvakāmaprade, sarvaduḥkhavimocani, sarvamṛtyupraśamani, sarvavighnanivāriṇi, sarvāṅgasundari, sarvasaubhāgyadāyini'), close: 'sarvārthasādhaka cakrasvāmini, kulottīrṇayogini' },
  { t: 'Āvaraṇa 6', av: 6, items: P('sarvajñe, sarvaśakte, sarvaiśvaryapradāyini, sarvajñānamayi, sarvavyādhivināśini, sarvādhārasvarūpe, sarvapāpahare, sarvānandamayi, sarvarakṣāsvarūpiṇi, sarvepsitaphalaprade'), close: 'sarvarakṣākara cakrasvāmini, nigarbhayogini' },
  { t: 'Āvaraṇa 7', av: 7, items: P('vaśini, kāmeśvari, modini, vimale, aruṇe, jayini, sarveśvari, kauḷini'), close: 'sarvarogahara cakrasvāmini, rahasyayogini' },
  { t: 'The four weapons', sa: 'āyudha devatāḥ', d: 'Around the central triangle stand the Devī’s four weapons as goddesses: the flower arrows (the five subtle senses), the sugarcane bow (the mind), the noose (attachment) and the goad (anger turned to restraint).', av: 8, items: P('bāṇini = Arrows — the five subtle senses, cāpini = Sugarcane bow — the mind, pāśini = Noose — attachment (rāga), aṅkuśini = Goad — anger (krodha) turned to restraint') },
  { t: 'Āvaraṇa 8', av: 8, items: P('mahākāmeśvari, mahāvajreśvari, mahābhagamālini, mahāśrīsundari = The great beautiful one — named in the stotra'), close: 'sarvasiddhiprada cakrasvāmini, atirahasyayogini' },
  { t: 'Āvaraṇa 9 · Bindu', av: 9, items: P('śrī śrī mahābhaṭṭārike'), close: 'sarvānandamaya cakrasvāmini, parāpararahasyayogini' },
  { t: 'The nine Cakreśvarīs', sa: 'cakreśvaryaḥ', d: 'The nine queens of the enclosures, saluted in one sweep from the outer square to the bindu: Tripurā, Tripureśī, Tripurasundarī and the rest, ending in Mahātripurasundarī.', climb: true, items: P('tripure = Tripurā — 1st enclosure, tripureśi = Tripureśī — 2nd, tripurasundari = Tripurasundarī — 3rd, tripuravāsini = Tripuravāsinī — 4th, tripurāśrīḥ = Tripurāśrī — 5th, tripuramālini = Tripuramālinī — 6th, tripurāsiddhe = Tripurāsiddhā — 7th, tripurāmbe = Tripurāmbā — 8th, mahātripurasundari = Mahātripurasundarī — the bindu') },
  { t: 'Mahā-mahā', sa: 'mahāmahā', d: 'The closing praises: the Devī as the great-great sovereign, queen, power and bliss, empress of the whole city of the Śrī Cakra. Then the garland closes: namaste, namaste, namaste, namaḥ.', at: 9, items: P('mahāmaheśvari = Great-great sovereign, mahāmahārājñi = Great-great queen, mahāmahāśakte = Great-great power, mahāmahāgupte = Great-great hidden one, mahāmahājñapte = Great-great knower, mahāmahānande = Great-great bliss, mahāmahāskandhe = Great-great support, mahāmahāśaye = Great-great heart, mahāmahā śrīcakranagara sāmrājñi = Empress of the city of the Śrī Cakra'), close: 'namaste namaste namaste namaḥ' },
];

export const NITYA = ['Kāmeśvarī', 'Bhagamālinī', 'Nityaklinnā', 'Bheruṇḍā', 'Vahnivāsinī', 'Mahāvajreśvarī', 'Śivadūtī', 'Tvaritā', 'Kulasundarī', 'Nityā', 'Nīlapatākā', 'Vijayā', 'Sarvamaṅgalā', 'Jvālāmālinī', 'Citrā'];
export const TITHI = ['Pratipad', 'Dvitīyā', 'Tṛtīyā', 'Caturthī', 'Pañcamī', 'Ṣaṣṭhī', 'Saptamī', 'Aṣṭamī', 'Navamī', 'Daśamī', 'Ekādaśī', 'Dvādaśī', 'Trayodaśī', 'Caturdaśī'];

export const MV = [
  { n: 'Kālī', t: 'The Dark One, power of Time', form: 'Dark as a storm cloud and wild-haired, with four arms holding a sword and a severed head while granting fearlessness and boons; a garland of fifty heads (the letters) and a girdle of arms; she stands on Śiva.', ess: 'Time that devours every form. Fierce compassion that frees you from fear and ego.', m: 'oṁ krīṁ kālikāyai namaḥ' },
  { n: 'Tārā', t: 'The Star who carries you across', form: 'Blue, short and full-bellied, in a tiger skin, standing on a corpse; she holds a sword, a blade, a skull-cup and a blue lotus.', ess: 'Saving grace and the power of the Word (Nīla Sarasvatī) that ferries the seeker across saṁsāra.', m: 'oṁ hrīṁ strīṁ hūṁ phaṭ' },
  { n: 'Ṣoḍaśī — Tripurasundarī', t: 'Beauty of the three worlds', form: 'A radiant, red-gold sixteen-year-old seated upon Śiva on the throne of the five Brahmās, holding noose, goad, sugarcane bow and five flower arrows.', ess: 'Bliss, beauty and fulfilment: the Devī of the Śrī Cakra and of Śrī Vidyā — the one this whole app is about.', m: 'oṁ aiṁ hrīṁ śrīṁ śrī lalitā tripurasundaryai namaḥ' },
  { n: 'Bhuvaneśvarī', t: 'Queen of the worlds', form: 'Lustrous as the rising sun, three-eyed and crowned with the crescent moon, holding noose and goad and showing the gestures of fearlessness and boon-giving.', ess: 'Space itself — the vast field in which all worlds appear.', m: 'oṁ hrīṁ bhuvaneśvaryai namaḥ' },
  { n: 'Bhairavī', t: 'The fierce radiance', form: 'Red as a thousand rising suns and garlanded with heads, holding rosary and book and showing fearlessness and boon-giving.', ess: 'Tapas — the fire of discipline that burns ignorance and drives the kuṇḍalinī upward.', m: 'hsraiṁ hsklrīṁ hsrauḥ' },
  { n: 'Chinnamastā', t: 'The self-beheaded', form: 'She holds her own severed head; three streams of blood feed her mouth and the mouths of her attendants Ḍākinī and Varṇinī. She stands on Kāma and Rati.', ess: 'Radical self-offering: life feeding life, the rising energy that cuts through the ego.', m: 'śrīṁ hrīṁ klīṁ aiṁ vajravairocanīye hūṁ hūṁ phaṭ svāhā' },
  { n: 'Dhūmāvatī', t: 'The smoky one, the widow', form: 'Old, pale and smoke-coloured, seated in a chariot under a crow banner, holding a winnowing basket.', ess: 'Emptiness, loss and renunciation — the wisdom that remains when everything has been taken away.', m: 'dhūṁ dhūṁ dhūmāvatī ṭhaḥ ṭhaḥ' },
  { n: 'Bagalāmukhī', t: 'She who stills', form: 'Golden-yellow (Pītāmbarā), striking a demon with her mace while she holds his tongue.', ess: 'Stambhana: the power to stop, silence and paralyse hostile speech and agitation — victory through stillness.', m: 'oṁ hlrīṁ bagalāmukhyai namaḥ' },
  { n: 'Mātaṅgī', t: 'The tantric Sarasvatī', form: 'Emerald-dark and three-eyed, playing the vīṇā, with a parrot; she accepts leftovers (ucchiṣṭa).', ess: 'Speech, music, the arts and inner knowledge — wisdom beyond the rules of pure and impure.', m: 'oṁ hrīṁ aiṁ bhagavati mataṅgeśvari śrīṁ svāhā' },
  { n: 'Kamalā', t: 'The lotus goddess', form: 'Golden and seated on a lotus, holding lotuses, bathed in nectar by four elephants.', ess: 'Abundance, prosperity and grace: the world itself as the Devī’s overflowing fullness.', m: 'oṁ śrīṁ kamalāyai namaḥ' },
];

export const PRESETS = ['oṁ śrī mātre namaḥ', 'oṁ aiṁ hrīṁ śrīṁ śrī lalitā tripurasundaryai namaḥ', 'oṁ gaṁ gaṇapataye namaḥ', 'hrīṁ'];

export const PUJA = [
  { t: 'Prepare', d: 'Bathe, wear clean clothes and sit facing the Meru. Set out water, kuṅkuma, flowers, incense, a lamp, camphor and a food offering. Light the lamp.' },
  { t: 'Ācamana', d: 'Sip a little water from the right palm after each line.', m: 'oṁ aiṁ ātmatattvaṁ śodhayāmi svāhā\noṁ klīṁ vidyātattvaṁ śodhayāmi svāhā\noṁ sauḥ śivatattvaṁ śodhayāmi svāhā' },
  { t: 'Gaṇapati', d: 'Remove obstacles before you begin.', m: 'vakratuṇḍa mahākāya sūryakoṭi samaprabha |\nnirvighnaṁ kuru me deva sarvakāryeṣu sarvadā ||\noṁ gaṁ gaṇapataye namaḥ' },
  { t: 'Guru', d: 'Bow to your Guru and the lineage — at Devipuram, Guruji, Śrī Amṛtānanda Nātha Sarasvatī.', m: 'akhaṇḍamaṇḍalākāraṁ vyāptaṁ yena carācaram |\ntatpadaṁ darśitaṁ yena tasmai śrīgurave namaḥ ||\nśrī guru pādukāṁ pūjayāmi tarpayāmi namaḥ' },
  { t: 'Saṅkalpa', d: 'State your intention — who you are, the place and day, and why you worship. Use your own words, or:', m: 'mama upātta samasta durita kṣaya dvārā śrī lalitā mahātripurasundarī prītyarthaṁ yathāśakti śrīcakra pūjāṁ kariṣye' },
  { t: 'Dhyāna', d: 'See the Devī seated in the bindu as you recite.', m: DHYANA },
  { t: 'Pañcapūjā', d: 'Offer the five elements — scent, flower, incense, light, food — and then everything.', m: PANCA },
  { t: 'Navāvaraṇa arcana', d: 'Travel from the bhūpura to the bindu. Offer a pinch of kuṅkuma or a petal to each devī as her mantra is said. The app steps through all 98 devīs of the Devipuram Meru, enclosure by enclosure.', act: 'arcana' },
  { t: 'Khaḍgamālā', d: 'Recite the garland of names, letting each part of the Śrī Cakra arise in your mind as you go.', act: 'khadga' },
  { t: 'Naivedya', d: 'Offer the food, sprinkling water around it.', m: 'śrī lalitā mahātripurasundaryai naivedyaṁ nivedayāmi' },
  { t: 'Ārati', d: 'Wave the camphor flame clockwise before the Meru while ringing the bell.', m: 'śrī lalitā mahātripurasundaryai karpūra nīrājanaṁ darśayāmi' },
  { t: 'Japa', d: 'Sit quietly with your mantra — one mālā of 108, or for a set time.', act: 'japa' },
  { t: 'Kṣamā prārthanā', d: 'Ask forgiveness for anything missed, and offer the whole worship to the Devī.', m: 'āvāhanaṁ na jānāmi na jānāmi visarjanam |\npūjāṁ caiva na jānāmi kṣamyatāṁ parameśvari ||\nmantrahīnaṁ kriyāhīnaṁ bhaktihīnaṁ sureśvari |\nyat pūjitaṁ mayā devi paripūrṇaṁ tad astu me ||' },
  { t: 'Sit with her', d: '“Sit in front of the icons. Talk to them. Listen to the answers in your mind.” — Guruji' },
];

export const TEACH = [
  ['As you are reciting each name, a portion of Śrīcakra should spring up in your mind’s eye.', 'Guruji’s introduction to the Khaḍgamālā'],
  ['Khaḍga means a sword and mālā means a garland … it can be interpreted also as wisdom, which separates, categorizes, and classifies. So it is a symbol of knowledge.', 'Guruji’s introduction to the Khaḍgamālā'],
  ['The Khaḍgamālā is the equation I = World = Beyond. Regular practice protects you, nourishes you, and takes you beyond.', 'Guruji’s introduction to the Khaḍgamālā'],
  ['This Navāvaraṇa pūjā is nothing but going around the Śrī Yantra in a particular sequence. And one has to be able to do this Navāvaraṇa pūjā internally in the mind.', 'Visualizing Śrīcakra'],
  ['When without effort the whole Śrī Yantra is visible in your mind, then the siddhi is approaching.', 'Visualizing Śrīcakra'],
  ['The nature of each of the śaktis is indicated by the corresponding name … How she does it, that you can find out from her if you spend sufficient time with her.', 'Meditation on a Devī'],
  ['All the powers shown here are dormant in you subconsciously. Your sadhana consists in bringing these powers out to use them for loving yourself, improving yourself and all those around you.', 'Message from Guruji'],
];
