// Content for the Śrī Cakra app. Āvaraṇa tables, devī placements and mantras follow
// "Khaḍgamālā Devīs of Devipuram" (Tripura Tallikā, Sept 2026); per-devī data lives in data/devis.json.

// The nine āvaraṇas exactly as the book's tables give them (pp. 22, 55, 73, 83, 101, 114, 126, 136, 141):
// description, type of yoginīs, cakreśvarī, siddhi devī, mantra, mudrā with its bīja, and the part of the Devī's
// body. temple: what the book records of the Meru temple at Devipuram (pp. 5, 11, 84, 85).
export const AV = [
  { n: 1, name: 'Trailokyamohana', en: 'The Wheel That Enchants the Three Worlds', body: 'Feet', desc: 'Bhūpura', descEn: 'Earthworks',
    yog: 'Prakaṭā', yogEn: 'Open / public', cak: 'Tripurā', sid: 'Aṇimā', sidEn: 'Smallness', mantra: 'aṁ āṁ sauḥ',
    mudra: 'Sarvasaṅkṣobhiṇī', mudraEn: 'Agitating all', mb: 'drāṁ', pages: [21, 53],
    temple: ['At Devipuram the siddhis, mātṛkās and mudrās are all aligned along a single line of the bhūpura, following the temple rather than the classical layout.',
      'In the four corners are the yantras of Gaṇeśa (NE), Sūrya (SE), Viṣṇu (SW) and Śiva (NW).'] },
  { n: 2, name: 'Sarvāśāparipūraka', en: 'The Wheel That Fulfils All Desires', body: 'Thighs', desc: '16 petals', descEn: 'Phases of the moon',
    yog: 'Guptā', yogEn: 'Secret', cak: 'Tripureśī', sid: 'Laghimā', sidEn: 'Lightness', mantra: 'aiṁ klīṁ sauḥ',
    mudra: 'Sarvavidrāviṇī', mudraEn: 'Liquefying all', mb: 'drīṁ', pages: [54, 71], temple: [] },
  { n: 3, name: 'Sarvasaṅkṣobhaṇa', en: 'The Wheel That Agitates All', body: 'Mūlādhāra Cakra', desc: '8 petals', descEn: 'Aṣṭa Lakṣmīs',
    yog: 'Guptatarā', yogEn: 'Esoteric', cak: 'Tripurasundarī', sid: 'Mahimā', sidEn: 'Greatness', mantra: 'hrīṁ klīṁ sauḥ',
    mudra: 'Sarvākarṣiṇī', mudraEn: 'Attracting all', mb: 'klīṁ', pages: [72, 81], temple: [] },
  { n: 4, name: 'Sarvasaubhāgyadāyaka', en: 'The Wheel That Bestows All Auspiciousness', body: 'Svādhiṣṭhāna Cakra', desc: '14 triangles', descEn: 'Fourteen lokas',
    yog: 'Sampradāyā', yogEn: 'Traditional', cak: 'Tripuravāsinī', sid: 'Īśitvā', sidEn: 'Control over self', mantra: 'haiṁ hklīṁ hsauḥ',
    mudra: 'Sarvavaśaṅkarī', mudraEn: 'Controlling all', mb: 'blūṁ', pages: [82, 99],
    temple: ['Dattātreya’s pādukās are enshrined at the entrance, in front of Sarvasaṅkṣobhiṇī, flanked by the āyudhas of Viṣṇu (cakra and śaṅkha), Śiva (ḍamaru and yoga-daṇḍa) and Brahmā (akṣamālā and kamaṇḍalu).',
      'The ground-floor sanctum holds Viśālākṣī (white; two lotuses, rosary and water pot), Kāmākṣī (white; goad, noose, flower arrows and sugarcane bow) and Mīnākṣī (green; lotus and parrot, her other hand hanging down).'] },
  { n: 5, name: 'Sarvārthasādhaka', en: 'The Wheel That Bestows All Wealth', body: 'Maṇipūra Cakra', desc: '10 outer triangles', descEn: 'Jñānendriyas and karmendriyas',
    yog: 'Kulottīrṇā', yogEn: 'Beyond all classifications', cak: 'Tripurāśrīḥ', sid: 'Vaśitvā', sidEn: 'Control over others', mantra: 'hsaiṁ hsklīṁ hssauḥ',
    mudra: 'Sarvonmādinī', mudraEn: 'Maddening all', mb: 'saḥ', pages: [100, 112],
    temple: ['Within this āvaraṇa lies an empty hall containing a large golden Śrīcakra Meru.'] },
  { n: 6, name: 'Sarvarakṣākara', en: 'The Wheel of Complete Protection', body: 'Anāhata Cakra', desc: '10 inner triangles', descEn: 'Elements and tanmātras',
    yog: 'Nigarbhā', yogEn: 'Without a womb', cak: 'Tripuramālinī', sid: 'Prākāmyā', sidEn: 'Achievement', mantra: 'hrīṁ klīṁ bleṁ',
    mudra: 'Sarvamahāṅkuśā', mudraEn: 'Directing all', mb: 'kroṁ', pages: [113, 124], temple: [] },
  { n: 7, name: 'Sarvarogahara', en: 'The Wheel That Destroys All Illness', body: 'Viśuddhi Cakra', desc: '8 triangles', descEn: 'Vāk devatās',
    yog: 'Rahasyā', yogEn: 'Secret', cak: 'Tripurāsiddhā', sid: 'Bhuktī', sidEn: 'Enjoyment', mantra: 'hrīṁ śrīṁ sauḥ',
    mudra: 'Sarvakhecarī', mudraEn: 'Moving in all space', mb: 'hskhphreṁ', pages: [125, 134],
    temple: ['Within the dome are pañcaloha mūrtis of the seventh and eighth āvaraṇas.'] },
  { n: 8, name: 'Sarvasiddhiprada', en: 'The Wheel That Bestows All Powers', body: 'Ājñā Cakra', desc: 'Triangle', descEn: 'Time, space and interval',
    yog: 'Atirahasyā', yogEn: 'The most secret', cak: 'Tripurāmbā', sid: 'Icchā', sidEn: 'Will power', mantra: 'hsraiṁ hsrklīṁ hsrsauḥ',
    mudra: 'Sarvabījā', mudraEn: 'Embodiment of all knowledge', mb: 'hsauḥ', pages: [135, 139],
    temple: ['The book’s diagram sets the Devī’s four weapons around the triangle: bāṇa, cāpa, pāśa and aṅkuśa.',
      'Within the dome are pañcaloha mūrtis of the seventh and eighth āvaraṇas.'] },
  { n: 9, name: 'Sarvānandamaya', en: 'The Wheel of Complete, Pure Bliss', body: 'Sahasrāra Cakra', desc: 'Bindu', descEn: 'Transcendence',
    yog: 'Parāpararahasyā', yogEn: 'The most transcendental secret', cak: 'Mahātripurasundarī', sid: 'Prāptī', sidEn: 'Attainment', mantra: 'pañcadaśī',
    mudra: 'Sarvayonī', mudraEn: 'The source of all', mb: 'aiṁ', pages: [140, 142],
    temple: ['At the summit, within the dome, is the granite mūrti of Śrī Śrī Śrī Sahasrākṣī Rājarājeśvarī.'] },
];

// Guruji's teachings as posted on the Amritananda Natha Saraswati blog (the page of the stotra the user found:
// amritananda-natha-saraswati.blogspot.com/p/khad.html), quoted word for word, cut with "…": av, the meaning of each
// āvaraṇa ("Meaning and symbolism of Nava Avarana of Shri Cakra"); m, his practical worship of the aṣṭa mātṛkās —
// what each is worshipped for, and the abhiṣeka mantra's name and epithet ("Aṣṭa Mātṛkās in the Śrīcakra and
// Their Practical Worship"). His directions for the mātṛkās agree with the book's diagram.
const BLOG = 'https://amritananda-natha-saraswati.blogspot.com/';
export const GURU = {
  nava: BLOG + '2016/04/meaning-and-symbolism-of-nava-avarana.html', page: BLOG + 'p/khad.html',
  matr: BLOG + '2016/04/abhishekam-to-ashta-matrikas-in-sri.html',
  av: [
    'The Bhupura is the earth level, where srishti is completely manifested and separateness is felt. Our five senses enable us to interact with the world, leading to pleasant as well as unpleasant experiences that agitate our mind. These diverse agitations are represented by the matrika shaktis who inhabit the second wall of the Bhupura. The mudra shaktis who help us to overcome these disturbing influences are represented within the third wall of the Bhupura. The attainments (siddhis) that we attain by controlling the disturbing influences are represented within the first wall of the Bhupura.',
    'We sometimes resonate with the cosmic cycles; at other times, we remain tone-deaf to it. … The lunar clock is divided into sixteen digits or phases of the moon. These phases are represented by the sixteen petaled lotus.',
    'The cosmic wealth of our experience is called the ananga devatas, which are eight in number. They take the form of wealth; the wealth of experience, of God, of the cosmos.',
    'The fourteen-cornered figure represents the 14 phases of evolution, corresponding to which there are 14 powers (Goddesses). … Looking at all the 14 worlds … coming out of the mother’s womb creates this taste of wonder and awe.',
    'The outer set of ten triangles … represents the five sensory and five motor organs of an individual through which our mind can be disturbed. In order to attain the yogic state, the mind has to be decoupled from these disturbing sensory inputs.',
    'The process of exploding the Cosmos – through space-time interaction – results in the cosmos expressing itself in terms of the five elements … This set of five elements and their properties constitute the set of inner ten triangles of the Sri Chakra. … Protecting the good and disciplining the evil and helping the needy is the function of the Sarvarakshakara Chakra.',
    'Once space and time have come into existence, they start interacting with the result of creating matter … It is represented by the eight triangles of the ashtakona. Each triangle is a yoni. The Cosmos becomes an individual through the yoni of birth, while an individual becomes the Cosmos through the yoni of death.',
    'The triangle represents the creation of the space-time interval. … Expansion of Bindu into the triangle is the projection of cosmic awareness into separateness by a wave-like phenomenon called ‘Maya.’ … The triangle is the yoni, the gate through which everyone comes into being.',
    'Creation of individuality from the state of a cosmic being by providing a space-time interval is the function of Shakti while dissolution of individuality back to cosmic being by the removal of the interval is the function of Shiva. At the Bindu the creator and the creation is in a combined state. … At the Bindu Siva and Shakti are co-creators having equal potency and equal powers which is Shiva-Shakti identity.',
  ],
  m: {
    'Brāhmī': ['Brahmā’s Ātmā Śakti — Sarasvatī, who symbolizes creativity in all forms, music, and knowledge. … for education, learning, and creativity, worship of Brāhmī is recommended.', 'brāhmī mātre kāmasaṁjīvanīyai'],
    'Māheśvarī': ['The Goddess of Śiva, who represents Mahat Tattva. … for those who aspire greatness through any means, through business or enterprise in various forms … propitiating Māheśvarī is recommended.', 'māheśvarī mātre krodhanāśinyai'],
    'Kaumārī': ['The Ātmā Śakti of Kumāra, Skanda … He is Ṣaṇmukha, the Kuṇḍalinī Śakti itself. … worship of Kaumārī is recommended for couples who want to get santāna or progeny.', 'kaumārī mātre lobhanāśinyai'],
    'Vaiṣṇavī': ['The Śakti of Viṣṇu, whose nature is Māyā. … For improvement in the quality of relationship and establishment of harmony, propitiating Vaiṣṇavī would be very useful.', 'vaiṣṇavī mātre mohanāśinyai'],
    'Vārāhī': ['The commandant of armed forces of Lalitā Devī. … the positive use of Vārāhī is to treat the various diseases and internal enemies like kāma, krodha, lobha, moha, mada, and mātsarya … It can be done for the sake of others also by chanting saṅkalpa with their names.', 'vārāhī mātre madanāśinyai'],
    'Māhendrī': ['Indra’s Ātmā Śakti. … all our desires regarding the well-being of crops, controlling the floods, natural calamities, anything related to rain and water and fertilization of the earth is best handled by worshipping Indra’s Ātmā Śakti — Māhendrī.', 'māhendrī mātre mātsaryanāśinyai'],
    'Cāmuṇḍā': ['Propitiating this war Goddess Cāmuṇḍā, who is a form of Caṇḍī, absolutely controls all evils done to you and eliminates that evil.', 'cāmuṇḍā mātre pāpanāśinyai'],
    'Mahālakṣmī': ['The wealth of Śrīmannārāyaṇa. … she represents the infinite wealth of the Lord and removes poverty of all kinds. … She not only gives material benefits, but also gives the right frame of mind to take you to the oceanic, infinite antaryāmin consciousness of the Lord.', 'mahālakṣmī mātre aiśvaryakīrtyai'],
  },
  matrDo: 'The simplest form of worship can be using pañcāmṛta and putting a spoon of pañcāmṛta on these spots with each of these mantras. If you want a particular result, you can make a corresponding saṅkalpa and worship that Goddess by chanting the mantra 108 times.',
};

export const CIRCLES = { name: 'Trivṛtta — the three circles', en: 'Between the bhūpura and the sixteen petals',
  text: 'The Meru’s three circles lie between the square of the bhūpura and the sixteen petals. The book places no devīs on them.' };

export const GRP = { siddhi: 'Siddhis', matrka: 'Mātṛkās', mudra: 'Mudrās' };

export const DHYANA = `āraktābhāṁ trinetrām aruṇimavasanāṁ ratnatāṭaṅkaramyāṁ
hastāmbhojaiḥ sapāśāṅkuśamadanadhanuḥ sāyakair visphurantīm |
āpīnottuṅgavakṣoruhakalaśaluṭhattārahārojjvalāṅgīṁ
dhyāyed ambhoruhasthām aruṇimavasanām īśvarīm īśvarāṇām ||

hrīṅkārāsanagarbhitānalaśikhāṁ sauḥ klīṅkalāṁ bibhratīṁ
sauvarṇāmbaradhāriṇīṁ varasudhādhautāṁ trinetrojjvalām |
vande pustakapāśam aṅkuśadharāṁ sragbhūṣitām ujjvalāṁ
tvāṁ gaurīṁ tripurāṁ parātparakalāṁ śrīcakrasañcāriṇīm ||`;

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
// introduction shown in Learn mode. Sections without av are the stotra's traditional opening and closing, which
// the book does not cover; the app recites them only when the full stotra is chosen. So too a name written
// 'name = meaning' inside an āvaraṇa: the book has no page for her (unless the section is drawn: its names are
// drawn on the book's diagram of the āvaraṇa).
const P = (s) => s.split(', ').map((x) => { const [a, b] = x.split(' = '); return b ? [a, b] : a; });
export const KH = [
  { t: 'Invocation', sa: 'śrīdevī khaḍgamālā', d: 'Khaḍga is the sword, and mālā the garland: the sword of wisdom that separates, classifies and knows. In one long breath the garland names every devī of the Śrī Cakra, from the Devī’s own limbs to the bindu. Guruji: as you recite each name, let that part of the Śrī Cakra spring up in your mind’s eye. It opens with her seed syllables, calling Tripurasundarī into the heart.', items: P('oṁ aiṁ hrīṁ śrīṁ aiṁ klīṁ sauḥ oṁ namas tripurasundari = Salutation to Tripurasundarī with her seed syllables') },
  { t: 'The six limbs', sa: 'ṣaḍaṅga devatāḥ', d: 'The six limbs of the Devī — heart, head, crest, armour, eyes and weapon — the same six touched in nyāsa. Each is called “devi”: her limbs are goddesses too. They are worshipped in the central triangle, around the bindu.', at: 8, items: P('hṛdayadevi = Heart, śirodevi = Head, śikhādevi = Crest of the head, kavacadevi = Armour, netradevi = Eyes, astradevi = Weapon') },
  { t: 'The Nityās of the lunar days', sa: 'tithi nityā devatāḥ', d: 'Fifteen Nityās, one for each lunar day, sit on the sides of the central triangle, waxing forward and waning back. The sixteenth, Mahānityā, is Lalitā herself, who holds them all.', at: 8, items: P('kāmeśvari = Nityā of the 1st tithi — Lady of desire, bhagamālini = 2nd — Garlanded with fortune, nityaklinne = 3rd — Ever-moist with compassion, bheruṇḍe = 4th — The formidable, vahnivāsini = 5th — Dweller in fire, mahāvajreśvari = 6th — Great lady of the thunderbolt, śivadūti = 7th — She who made Śiva her messenger, tvarite = 8th — The swift, kulasundari = 9th — Beauty of the kula, nitye = 10th — The eternal, nīlapatāke = 11th — She of the blue banner, vijaye = 12th — The victorious, sarvamaṅgale = 13th — All-auspicious, jvālāmālini = 14th — Garlanded with flames, citre = 15th — The wondrous, mahānitye = The great eternal — Lalitā herself as the sixteenth') },
  { t: 'Divyaugha — the divine lineage', sa: 'divyaugha', d: 'Three streams of gurus carry the vidyā. Each name ends in -mayi, “you who are one with”: the Devī is saluted as each guru. The divine stream flows from the supreme Lord and Lady through Lopāmudrā and Agastya, the seers of this Hādi vidyā.', at: 8, items: P('parameśvara parameśvari = The supreme Lord and Lady, mitreśamayi = Divine guru, ṣaṣṭhīśamayi = Divine guru, uḍḍīśamayi = Divine guru, caryānāthamayi = Divine guru, lopāmudrāmayi = Lopāmudrā — the ṛṣikā of the Hādi vidyā, agastyamayi = Agastya — her consort and teacher') },
  { t: 'Siddhaugha — the perfected lineage', sa: 'siddhaugha', d: 'The perfected (siddha) gurus, who realized the vidyā and handed it on.', at: 8, items: P('kālatāpanamayi = Perfected guru, dharmācāryamayi = Perfected guru, muktakeśīśvaramayi = Perfected guru, dīpakalānāthamayi = Perfected guru') },
  { t: 'Mānavaugha — the human lineage', sa: 'mānavaugha', d: 'The human gurus: the lineage come down to earth, all the way to the teacher from whom you learn.', at: 8, items: P('viṣṇudevamayi = Human guru, prabhākaradevamayi = Human guru, tejodevamayi = Human guru, manojadevamayi = Human guru, kalyāṇadevamayi = Human guru, vāsudevamayi = Human guru, ratnadevamayi = Human guru, śrīrāmānandamayi = Human guru') },
  { t: 'Āvaraṇa 1 · Siddhis', av: 1, grp: 'siddhi', items: P('aṇimāsiddhe, laghimāsiddhe, garimāsiddhe = Heaviness — traditional stotra only: the book has ten siddhis and no page for Garimā, mahimāsiddhe, īśitvasiddhe, vaśitvasiddhe, prākāmyasiddhe, bhuktisiddhe, icchāsiddhe, prāptisiddhe, sarvakāmasiddhe') },
  { t: 'Āvaraṇa 1 · Mātṛkās', sa: 'aṣṭa mātṛkāḥ', d: 'Eight mothers, on the same line of the bhūpura. The book names each with what she conquers: kāma (lust), krodha (anger), lobha (possessiveness), moha (obsessiveness), mada (pride), mātsarya (jealousy), pāpa (the notion of sin) and puṇya (the notion of virtue).', av: 1, grp: 'matrka', items: P('brāhmi, māheśvari, kaumāri, vaiṣṇavi, vārāhi, māhendri, cāmuṇḍe, mahālakṣmi') },
  { t: 'Āvaraṇa 1 · Mudrās', sa: 'daśa mudrāśaktayaḥ', d: 'Ten mudrā devīs complete the line. In the book’s tables the first nine return, in order, as the mudrā of each āvaraṇa — Sarvasaṅkṣobhiṇī at the feet up to Sarvayonī at the bindu; the tenth is Sarvatrikhaṇḍā, “She Who Is the Triad of Awareness”.', av: 1, grp: 'mudra', items: P('sarvasaṅkṣobhiṇi, sarvavidrāviṇi, sarvākarṣiṇi, sarvavaśaṅkari, sarvonmādini, sarvamahāṅkuśe, sarvakhecari, sarvabīje, sarvayone, sarvatrikhaṇḍe'), close: 'trailokyamohana cakrasvāmini, prakaṭayogini' },
  { t: 'Āvaraṇa 2', av: 2, items: P('kāmākarṣiṇi, buddhyākarṣiṇi, ahaṅkārākarṣiṇi, śabdākarṣiṇi, sparśākarṣiṇi, rūpākarṣiṇi, rasākarṣiṇi, gandhākarṣiṇi, cittākarṣiṇi, dhairyākarṣiṇi, smṛtyākarṣiṇi, nāmākarṣiṇi, bījākarṣiṇi, ātmākarṣiṇi, amṛtākarṣiṇi, śarīrākarṣiṇi'), close: 'sarvāśāparipūraka cakrasvāmini, guptayogini' },
  { t: 'Āvaraṇa 3', av: 3, items: P('anaṅgakusume, anaṅgamekhale, anaṅgamadane, anaṅgamadanāture, anaṅgarekhe, anaṅgavegini, anaṅgāṅkuśe, anaṅgamālini'), close: 'sarvasaṅkṣobhaṇa cakrasvāmini, guptatarayogini' },
  { t: 'Āvaraṇa 4', av: 4, items: P('sarvasaṅkṣobhiṇi, sarvavidrāviṇi, sarvākarṣiṇi, sarvāhlādini, sarvasammohini, sarvastambhini, sarvajṛmbhiṇi, sarvavaśaṅkari, sarvarañjani, sarvonmādini, sarvārthasādhike, sarvasampattipūriṇi, sarvamantramayi, sarvadvandvakṣayaṅkari'), close: 'sarvasaubhāgyadāyaka cakrasvāmini, sampradāyayogini' },
  { t: 'Āvaraṇa 5', av: 5, items: P('sarvasiddhiprade, sarvasampatprade, sarvapriyaṅkari, sarvamaṅgalakāriṇi, sarvakāmaprade, sarvaduḥkhavimocani, sarvamṛtyupraśamani, sarvavighnanivāriṇi, sarvāṅgasundari, sarvasaubhāgyadāyini'), close: 'sarvārthasādhaka cakrasvāmini, kulottīrṇayogini' },
  { t: 'Āvaraṇa 6', av: 6, items: P('sarvajñe, sarvaśakte, sarvaiśvaryapradāyini, sarvajñānamayi, sarvavyādhivināśini, sarvādhārasvarūpe, sarvapāpahare, sarvānandamayi, sarvarakṣāsvarūpiṇi, sarvepsitaphalaprade'), close: 'sarvarakṣākara cakrasvāmini, nigarbhayogini' },
  { t: 'Āvaraṇa 7', av: 7, items: P('vaśini, kāmeśvari, modini, vimale, aruṇe, jayini, sarveśvari, kauḷini'), close: 'sarvarogahara cakrasvāmini, rahasyayogini' },
  { t: 'The four weapons', drawn: true, sa: 'āyudha devatāḥ', d: 'The book’s diagram of this āvaraṇa sets the Devī’s four weapons around the triangle — bāṇa, cāpa, pāśa and aṅkuśa. The stotra names each as a goddess.', av: 8, items: P('bāṇini = She of the arrows (bāṇa), cāpini = She of the bow (cāpa), pāśini = She of the noose (pāśa), aṅkuśini = She of the goad (aṅkuśa)') },
  { t: 'Āvaraṇa 8', av: 8, items: P('mahākāmeśvari, mahāvajreśvari, mahābhagamālini, mahāśrīsundari = The great beautiful one — traditional stotra only: not in the book; the stotra on the blog of Guruji’s teachings leaves her out too'), close: 'sarvasiddhiprada cakrasvāmini, atirahasyayogini' },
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
  ['The power comes from intensifying concentration to visualize the form, hear the sound, feel the touch, taste, and smell of the divine perfume of the goddess manifesting that part of the ever youthful goddess.', 'Guruji’s introduction to the Khaḍgamālā'],
  ['Initially, you try to only visualize the Śrī Yantra. Don’t try to worry about where it is located in the body. That is a separate aspect.', 'Visualizing Śrīcakra'],
  ['Sit in front of the icons. Talk to them. Listen to the answers in your mind.', 'Message from Guruji'],
  ['All the powers shown here are dormant in you subconsciously. Your sadhana consists in bringing these powers out to use them for loving yourself, improving yourself and all those around you.', 'Message from Guruji'],
];
