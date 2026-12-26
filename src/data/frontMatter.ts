export interface FrontMatterIndexRow {
  sno: string;
  title: string;
  focus: string;
  month?: string;
  page: string;
  lessonId?: string;
}

export interface FrontMatterSection {
  id: string;
  label: string;
  emoji: string;
  title: string;
  subtitle?: string;
  image?: string;
  secondaryImage?: string;
  secondaryCaption?: string;
  speakLang?: 'te-IN' | 'en-IN';
  paragraphs?: string[];
  bullets?: {heading?: string; text: string}[];
  verses?: {
    title: string;
    lang: 'te-IN' | 'en-IN';
    lines: string[];
    author?: string;
    audioSrc?: string;
  }[];
  subjectTable?: {sno: string; subject: string; pages: string}[];
  indexRows?: FrontMatterIndexRow[];
  indexNote?: string;
  groupedBullets?: {group: string; items: string[]}[];
  gallery?: {image: string; caption?: string}[];
}

export const FRONT_MATTER_SECTIONS: FrontMatterSection[] = [
  {
    id: 'cover',
    label: 'ముఖచిత్రం',
    emoji: '📘',
    title: '3వ తరగతి · సెమిస్టర్ – 2 (భాషలు)',
    subtitle: 'తెలుగు వికాసం – 3 · English – Blossoms – 3',
    image: '/images/class3/front/cover-languages.webp',
    speakLang: 'te-IN',
    paragraphs: [
      'ఆంధ్రప్రదేశ్ ప్రభుత్వ పాఠశాల విద్యాశాఖ — సమగ్ర శిక్ష & SCERT AP (LEAP) 3వ తరగతి సెమిస్టర్ 2 భాషల పాఠ్యపుస్తకం (తెలుగు వికాసం – 3 మరియు English – Blossoms – 3).',
      'First Published 2020 · New Impression 2021, 2022, 2023, 2024, 2025, 2026 · Free distribution by Government of Andhra Pradesh.',
    ],
    gallery: [
      {image: '/images/class3/front/cover-languages.webp', caption: 'భాషల పాఠ్యపుస్తకం (తెలుగు & English)'},
      {image: '/images/class3/front/cover-nonlang.webp', caption: 'గణితం & పరిసరాల విజ్ఞానం (Maths & EVS)'},
    ],
    subjectTable: [
      {sno: '1', subject: 'తెలుగు వికాసం – 3', pages: '1 – 48'},
      {sno: '2', subject: 'ENGLISH – BLOSSOMS – 3', pages: '49 – 108'},
    ],
  },
  {
    id: 'index',
    label: 'విషయసూచిక',
    emoji: '🗂️',
    title: 'తెలుగు వికాసం – 3వ తరగతి (సెమిస్టర్ – 2)',
    speakLang: 'te-IN',
    indexRows: [
      {sno: '6', title: 'మేమే మేకపిల్ల', focus: 'పరస్పర సహకారం · కథ', month: 'నవంబర్', page: '1–11', lessonId: 'te-c3-l06'},
      {sno: '7', title: 'పద్యరత్నాలు', focus: 'నైతిక విలువలు · పద్యాలు', month: 'డిసెంబర్', page: '12–24', lessonId: 'te-c3-l07'},
      {sno: '8', title: 'మావూరి ఏరు', focus: 'ప్రకృతి వర్ణన · గేయం', month: 'జనవరి', page: '25–35', lessonId: 'te-c3-l08'},
      {sno: '9', title: 'తొలి పండుగ', focus: 'సంస్కృతీ సంప్రదాయాలు · కథనం', month: 'ఫిబ్రవరి', page: '36–47', lessonId: 'te-c3-l09'},
      {sno: '10', title: 'పునశ్చరణ', focus: 'సమీక్ష', month: 'మార్చి, ఏప్రిల్', page: '—'},
      {sno: '11', title: 'భావనాపటం', focus: 'CG-1 నుండి CG-5', page: '48'},
    ],
  },
  {
    id: 'preface',
    label: 'రాజ్యాంగం & RTE',
    emoji: '⚖️',
    title: 'భారత రాజ్యాంగం — పీఠిక, పౌర విధులు & RTE 2009',
    speakLang: 'te-IN',
    paragraphs: [
      'WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens: JUSTICE, LIBERTY, EQUALITY, FRATERNITY. Adopted on 26th November 1949.',
      'ఉచిత నిర్బంధ ప్రాథమిక విద్యాహక్కు చట్టం (RTE, 2009 — ఏప్రిల్ 1, 2010 నుండి అమలు): 6 నుండి 14 సంవత్సరాల పిల్లలందరికీ ఉచిత నిర్బంధ ఎలిమెంటరీ విద్య అందించడానికి ఉద్దేశించబడినది.',
    ],
    bullets: [
      {heading: 'పౌర విధులు (విభాగం IV ఎ · అధికరణం 51 A)', text: 'రాజ్యాంగమునకు బద్ధుడై ఉండుట, జాతీయ పతాకము, జాతీయ గీతమును గౌరవించుట.'},
      {text: 'భారత సార్వభౌమత్వం, ఐక్యత, అఖండతను సమర్థించుట మరియు సంరక్షించుట.'},
      {text: 'అడవులు, సరస్సులు, నదులు, అడవి జంతువులతో సహా ప్రకృతి పరిసరాలను కాపాడి అభివృద్ధి చేయుట.'},
      {text: 'ఆరు నుండి పద్నాలుగు సంవత్సరాల వయస్సు కలిగిన పిల్లలకు విద్యావకాశాలు కల్పించుట.'},
    ],
  },
  {
    id: 'telugu-talli',
    label: 'మా తెలుగు తల్లి',
    emoji: '🪔',
    title: 'మా తెలుగు తల్లికి మల్లెపూదండ',
    subtitle: 'రచన: శంకరంబాడి సుందరాచారి (పేజీ ii)',
    speakLang: 'te-IN',
    verses: [
      {
        title: 'మా తెలుగు తల్లి',
        lang: 'te-IN',
        author: 'శంకరంబాడి సుందరాచారి',
        audioSrc: '/audio/telugu-thalli.mp3',
        lines: [
          'మా తెలుగు తల్లికి మల్లెపూదండ',
          'మా కన్నతల్లికి మంగళారతులు',
          'కడుపులో బంగారు కనుచూపులో కరుణ',
          'చిరునవ్వులో సిరులు దొరలించు మా తల్లి',
          'గలగలా గోదారి కదలిపోతుంటేను',
          'బిరబిరా కృష్ణమ్మ పరుగులిడుతుంటేను',
          'బంగారు పంటలే పండుతాయి',
          'మురిపాల ముత్యాలు దొరలుతాయి',
          'అమరావతీ నగర అపురూప శిల్పాలు',
          'త్యాగయ్య గొంతులో తారాదు నాదాలు',
          'తిక్కయ్య కలములో తియ్యందనాలు',
          'నిత్యమై, నిఖిలమై నిలిచియుండేదాక',
          'రుద్రమ్మ భుజశక్తి, మల్లమ్మ పతిభక్తి',
          'తిమ్మరుసు ధీయుక్తి, కృష్ణరాయల కీర్తి',
          'మా చెవుల రింగుమని మారుమ్రోగేదాక',
          'నీ ఆటలే ఆడుతాం – నీ పాటలే పాడుతాం',
          'జై తెలుగు తల్లీ! జై తెలుగు తల్లీ! జై తెలుగు తల్లీ!',
        ],
      },
    ],
  },
  {
    id: 'songs',
    label: 'గీతాలు, ప్రతిజ్ఞ',
    emoji: '🇮🇳',
    title: 'వందేమాతరం, జాతీయ గీతం & ప్రతిజ్ఞ (పేజీలు iii–iv)',
    image: '/images/front/flag.jpg',
    secondaryImage: '/images/front/pingali.jpg',
    secondaryCaption: 'పింగళి వెంకయ్య (జననం: 1876 ఆగస్టు 2, భట్లపెనుమర్రు, కృష్ణా జిల్లా) — త్రివర్ణ పతాక రూపకర్త.',
    verses: [
      {
        title: 'వందేమాతరం (Vande Mataram)',
        lang: 'te-IN',
        author: 'బంకించంద్ర ఛటర్జీ',
        audioSrc: '/audio/vande-mataram.mp3',
        lines: [
          'వందేమాతరం! సుజలాం సుఫలాం మలయజ శీతలాం,',
          'సస్యశ్యామలాం మాతరం! వందేమాతరం!',
          'శుభ్రజ్యోత్స్న పులకితయామినీం, ఫుల్ల కుసుమిత ద్రుమదళ శోభినీం',
          'సుహాసినీం సుమధుర భాషిణీం, సుఖదాం వరదాం మాతరం! వందేమాతరం!',
        ],
      },
      {
        title: 'జాతీయ గీతం (Our National Anthem)',
        lang: 'en-IN',
        author: 'Rabindranath Tagore · రవీంద్రనాథ్ ఠాగూర్',
        audioSrc: '/audio/jana-gana-mana.mp3',
        lines: [
          'Jana-gana-mana-adhinayaka jaya he',
          'Bharata-bhagya-vidhata',
          'Panjaba-Sindhu-Gujarata-Maratha',
          'Dravida-Utkala-Banga',
          'Vindhya-Himachala-Yamuna-Ganga',
          'uchchala-jaladhi-taranga',
          'Tava Subha name jage, tava subha asisa mage,',
          'gahe tava jaya-gatha.',
          'Jana-gana-mangala-dayaka jaya he',
          'Bharata-bhagya-vidhata.',
          'Jaya he, Jaya he, Jaya he, jaya jaya jaya jaya he.',
        ],
      },
      {
        title: 'ప్రతిజ్ఞ (Pledge)',
        lang: 'te-IN',
        author: 'పైడిమర్రి వెంకట సుబ్బారావు',
        audioSrc: '/audio/pledge-telugu.mp3',
        lines: [
          'భారతదేశం నా మాతృభూమి. భారతీయులందరూ నా సహోదరులు.',
          'నేను నా దేశాన్ని ప్రేమిస్తున్నాను. సుసంపన్నమైన, బహువిధమైన నా దేశ వారసత్వ సంపద నాకు గర్వకారణం.',
          'దీనికి అర్హత పొందడానికై సర్వదా నేను కృషి చేస్తాను.',
          'నా తల్లిదండ్రుల్ని, ఉపాధ్యాయుల్ని, పెద్దలందర్నీ గౌరవిస్తాను. ప్రతివారితోను మర్యాదగా నడుచుకొంటాను. జంతువులపట్ల దయతో ఉంటాను.',
          'నా దేశంపట్ల, నా ప్రజలపట్ల సేవానిరతితో ఉంటానని ప్రతిజ్ఞ చేస్తున్నాను. వారి శ్రేయోభివృద్ధులే నా ఆనందానికి మూలం.',
        ],
      },
    ],
  },
  {
    id: 'gandhi',
    label: 'NEP & గాంధీజీ',
    emoji: '🕊️',
    title: 'NEP-2020, NCF-SE-2023 & గాంధీజీ తలిస్మాన్ (పేజీ v)',
    image: '/images/front/gandhi.jpg',
    speakLang: 'te-IN',
    paragraphs: [
      'భాషావిద్య పిల్లల మేధస్సు, భావప్రకటన, సామాజిక, సాంస్కృతిక అభివృద్ధికి మౌలిక ఆధారం. భాష ద్వారా పిల్లలు వినడం, మాట్లాడటం, చదవడం, రాయడం వంటి నైపుణ్యాలను అలవర్చుకొని తమ ఆలోచనలు స్పష్టంగా వ్యక్తపరచగలుగుతారు.',
      'గాంధీజీ తలిస్మాన్ (ఆత్మపరిశీలన సూత్రం): “మీరు చూసిన అత్యంత పేదవాడు, అత్యంత బలహీనుడైన వ్యక్తి ముఖాన్ని గుర్తు చేసుకొని, మీరు తీసుకొనే నిర్ణయం ఆ వ్యక్తికి ఏమైనా ఉపయోగపడుతుందా? అని మీకు మీరే ప్రశ్నించుకోండి.”',
    ],
  },
  {
    id: 'goals',
    label: 'పాఠ్య లక్ష్యాలు',
    emoji: '🎯',
    title: 'పాఠ్య ప్రణాళిక లక్ష్యాలు (CG-1 నుండి CG-5 · పేజీ vi)',
    bullets: [
      {heading: 'CG-1', text: 'మౌఖిక భాషా నైపుణ్యాలను పెంపొందించుకోవడం.'},
      {heading: 'CG-2', text: 'పరిచిత, అపరిచిత రచనలను (వచనం, గేయం, కవిత) చదివి అర్థం చేసుకోవడం, వ్యక్తపరచడం.'},
      {heading: 'CG-3', text: 'సరళమైన, అర్థవంతమైన వాక్యాలను రాయగల సామర్థ్యాన్ని అభివృద్ధి చేయడం.'},
      {heading: 'CG-4', text: 'ఇంటి మరియు పాఠశాల అనుభవాలతో విస్తృతమైన పదసంపదను సంపాదించడం.'},
      {heading: 'CG-5', text: 'చదవడంలో ఆసక్తి మరియు అభిరుచిని అభివృద్ధి చేయడం (గ్రంథాలయ పుస్తకాలు).'},
    ],
  },
  {
    id: 'outcomes',
    label: 'అభ్యసన ఫలితాలు',
    emoji: '🌟',
    title: 'ఆశించిన అభ్యసన ఫలితాలు (పేజీ vii)',
    bullets: [
      {text: '1. వినడం, ఆలోచించి మాట్లాడడం — విన్న, చూసిన, చదివిన అంశాలను క్రమపద్ధతిలో సొంతమాటల్లో చెప్పడం.'},
      {text: '2. చదవడం, వ్యక్తపరచడం — గేయం, కథ, సంభాషణ, పద్యం ధారాళంగా చదివి అభిప్రాయాలు రాయడం.'},
      {text: '3. పదజాలం — నూతన పదాలను, అర్థాలను, భాషా క్రీడల ద్వారా సందర్భోచితంగా ఉపయోగించడం.'},
      {text: '4. స్వీయరచన & 5. సృజనాత్మకత — పాత్రలు, సంఘటనలపై సొంతమాటల్లో రచనలు, లేఖలు, సంభాషణలు.'},
      {text: '6. ప్రశంస & 7. భాషాంశాలు — నామవాచకం, సర్వనామం, క్రియ, విరామచిహ్నాలు గుర్తించడం.'},
    ],
  },
  {
    id: 'mindmap-te',
    label: 'భావనాపటం',
    emoji: '🧠',
    title: 'భావనా పటం — 3వ తరగతి తెలుగు వికాసం (పేజీ 48)',
    image: '/images/class3/front/mindmap-te.webp',
    groupedBullets: [
      {group: '6. మేమే మేకపిల్ల', items: ['పరస్పర సహకారం', 'సర్వనామాలు · భ్రమక పదాలు', 'వన్యప్రాణి సంరక్షణ చట్టం-1972']},
      {group: '7. పద్యరత్నాలు', items: ['9 నీతి పద్యాలు', 'క్రియా పదాలు · జంటపదాలు', 'జానపద కళ: కోలాటం']},
      {group: '8. మావూరి ఏరు', items: ['ప్రకృతి వర్ణన · వచనం మార్చడం', 'నదుల అనుసంధానం (సర్ ఆర్థర్ కాటన్)']},
      {group: '9. తొలి పండుగ', items: ['ఉగాది · షడ్రుచులు', '60 తెలుగు సంవ. · 12 నెలలు', 'ఒంగోలు గిత్త · విరామ చిహ్నాలు']},
    ],
  },
  {
    id: 'en-index',
    label: 'English Contents',
    emoji: '🔤',
    title: 'Blossoms – 3 · English Reader (Semester-2, p. 49)',
    speakLang: 'en-IN',
    indexRows: [
      {sno: '5', title: 'The Good Samaritan', focus: 'Kindness · Opposites · Past Tense', month: 'November', page: '51–63', lessonId: 'en-c3-u05'},
      {sno: '6', title: 'Do Good And Reap Good', focus: 'Synonyms · Regular Verbs · Dialogue', month: 'December', page: '64–76', lessonId: 'en-c3-u06'},
      {sno: '7', title: 'Hardwork Always Pays Off', focus: 'Articles (a, an, the) · Word Chain', month: 'Dec–Jan', page: '77–87', lessonId: 'en-c3-u07'},
      {sno: '8', title: 'King Sibi And The Dove', focus: 'Prepositions · Bird Puzzle · Poem', month: 'February', page: '88–99', lessonId: 'en-c3-u08'},
      {sno: '9', title: 'Revision', focus: 'Review', month: 'Mar–Apr', page: '—'},
      {sno: '10', title: 'Mind Map', focus: 'CG-1 to CG-4', page: '100'},
    ],
  },
  {
    id: 'en-goals',
    label: 'English Goals',
    emoji: '🎯',
    title: 'NEP 2020 — Domain: Language and Literacy Development (p. 50)',
    speakLang: 'en-IN',
    bullets: [
      {heading: 'CG-1', text: 'Sustains effective communication skills for day-to-day interactions (C-1.1 to C-1.4).'},
      {heading: 'CG-2', text: 'Develops fluency in reading and the ability to read with comprehension (C-2.1 to C-2.5).'},
      {heading: 'CG-3', text: 'Develops the ability to express understanding, experiences, feelings and ideas in writing (C-3.1 to C-3.3).'},
      {heading: 'CG-4', text: 'Develops a wide range of vocabulary in various contexts and through different sources (C-4.1).'},
    ],
  },
  {
    id: 'en-mindmap',
    label: 'English Mind Map',
    emoji: '🧠',
    title: 'Blossoms – 3 Mind Map (p. 100)',
    image: '/images/class3/front/mindmap-en.webp',
    speakLang: 'en-IN',
    groupedBullets: [
      {group: 'Unit 5: The Good Samaritan', items: ['Kindness & Compassion', 'Opposites · Regular Past Verbs', 'Mother Teresa Listening Input']},
      {group: 'Unit 6: Do Good And Reap Good', items: ['Synonyms · Simple Past Tense', 'Self-Introduction · The Moon Poem']},
      {group: 'Unit 7: Hardwork Always Pays Off', items: ['Articles: a, an, the', 'Word Chain · Insects', 'The Enormous Turnip']},
      {group: 'Unit 8: King Sibi And The Dove', items: ['Prepositions of Place', 'Bird Puzzle · Punctuation', 'The Little Plant Poem']},
    ],
  },
  {
    id: 'en-duties',
    label: 'Fundamental Duties',
    emoji: '🛡️',
    title: 'Fundamental Duties & RTE 2009',
    speakLang: 'en-IN',
    bullets: [
      {text: 'Respect the Constitution, the National Flag and the National Anthem.'},
      {text: 'Protect forests, lakes, rivers and wildlife, and have compassion for living creatures.'},
      {text: 'Promote harmony and brotherhood among all people of India.'},
      {text: 'Free and compulsory elementary education for all children aged 6 to 14 years (RTE Act 2009).'},
    ],
  },
  {
    id: 'ma-index',
    label: 'Maths Contents',
    emoji: '🔢',
    title: 'Maths Magic – గణితంతో గమ్మత్తు (Class 3, Sem 2)',
    indexRows: [
      {sno: '5', title: 'Division · భాగహారం', focus: 'Equal sharing & even/odd', month: 'November', page: 'TB 2–41 · WB 2–23', lessonId: 'ma-c3-u05'},
      {sno: '6', title: 'Fractions · భిన్నాలు', focus: 'Half (1/2) & Quarter (1/4)', month: 'December', page: 'TB 42–67 · WB 24–33', lessonId: 'ma-c3-u06'},
      {sno: '7', title: 'Data Handling · దత్తాంశ నిర్వహణ', focus: 'Tables & tally marks', month: 'December', page: 'TB 68–85 · WB 34–39', lessonId: 'ma-c3-u07'},
      {sno: '8', title: 'Geometry · జ్యామితి', focus: 'Views, 3D/2D & symmetry', month: 'Jan–Feb', page: 'TB 86–111 · WB 40–53', lessonId: 'ma-c3-u08'},
      {sno: '9', title: 'Measurements · కొలతలు', focus: 'Length, weight, capacity & time', month: 'Feb–Mar', page: 'TB 112–151 · WB 54–81', lessonId: 'ma-c3-u09'},
      {sno: '—', title: 'Mind Map & Posters', focus: 'Overview + 3 WB Misconception Posters', month: '—', page: 'TB 152 · WB 82–84'},
    ],
  },
  {
    id: 'ma-goals',
    label: 'Maths NEP & Goals',
    emoji: '🎯',
    title: 'NEP 2020 & Curricular Goals (CG-1 to CG-4 · Mind Map p. 152)',
    bullets: [
      {text: 'CG-1: Whole numbers, place value, four basic operations, Division, Fractions (1/2, 1/4) & patterns.'},
      {text: 'CG-2: Properties of 2D & 3D shapes, spatial locations, views & symmetry (Geometry).'},
      {text: 'CG-3: Measurable attributes, non-standard & standard units — Length (cm/m, in/ft), Weight (g/kg), Capacity (mL/L) & Clock (hr/min).'},
      {text: 'CG-4: Problem-solving skills, procedural fluency, daily life problems & computational thinking (Data Handling & Tally Marks).'},
    ],
  },
  {
    id: 'ma-mindmap',
    label: 'Maths Mind Map',
    emoji: '🧠',
    title: 'CLASS_3_MATHS_SEM-2 Mind Map (TB p. 152)',
    image: '/images/class3/front/mindmap-ma.webp',
    groupedBullets: [
      {group: 'Division & Fractions (CG-1)', items: ['Dividend, Divisor, Quotient, Remainder', '× and ÷ link, 3-digit ÷ 1-digit, estimation, even/odd', 'Equal parts, half (1/2) & quarter (1/4)']},
      {group: 'Data Handling & Geometry (CG-2, CG-4/5)', items: ['Reading data with pictures & tally marks', 'Top/front/side views, roll/slide, 3D faces/edges/vertices', '2D shapes (square, rectangle, triangle) & symmetry']},
      {group: 'Measurements (CG-3)', items: ['Length (cm, m, inch, foot) & Weight (g, kg)', 'Capacity (mL, L) & estimation', 'Calendar, Birth Certificate & Clock (hours, minutes)']},
    ],
  },
  {
    id: 'evs-index',
    label: 'EVS Contents',
    emoji: '🌿',
    title: 'Our Wonderful World · మన అద్భుత ప్రపంచం (Sem 2 · TB p. 153 · WB pp. 85–191)',
    indexRows: [
      {sno: '7', title: 'Shelters · నివాసాలు', focus: 'Houses, climates & animal homes', month: 'November', page: 'TB 154–181 · WB 86–105', lessonId: 'evs-c3-l07'},
      {sno: '8', title: 'Means of Transport · రవాణా సాధనాలు', focus: 'Road, rail, air, water & safety', month: 'December', page: 'TB 182–203 · WB 106–126', lessonId: 'evs-c3-l08'},
      {sno: '9', title: 'Ways We Communicate · సమాచార మార్గాలు', focus: 'Old vs modern, visual & auditory', month: 'Dec–Jan', page: 'TB 204–219 · WB 127–143', lessonId: 'evs-c3-l09'},
      {sno: '10', title: 'Games We Play · మనం ఆడే ఆటలు', focus: 'Indoor, outdoor & traditional', month: 'February', page: 'TB 220–241 · WB 144–171', lessonId: 'evs-c3-l10'},
      {sno: '11', title: 'Finding Our Way · దారి తెలుసుకుందాం', focus: 'Directions, corners, maps & GPS', month: 'Feb–Mar', page: 'TB 242–257 · WB 172–189', lessonId: 'evs-c3-l11'},
      {sno: '—', title: 'Overview & WB Poster', focus: 'CG-1–CG-7 · Transport Poster & Games', month: 'Mar–Apr', page: 'TB 258–261 · WB 190–191'},
    ],
  },
  {
    id: 'evs-mindmap',
    label: 'EVS Mind Map',
    emoji: '🧠',
    title: 'Grade 3 EVS (Sem 2) Overview & Transport Mind Map (pp. 258–261)',
    image: '/images/class3/front/mindmap-evs.webp',
    gallery: [
      {image: '/images/class3/front/evs-poster-transport.webp', caption: 'Transport Evolution & Overview (TB p. 260)'},
      {image: '/images/class3/front/evs-poster-games.webp', caption: 'Games & Sports Overview (TB p. 261)'},
      {image: '/images/class3/posters/evs-healthy-games.webp', caption: 'Healthy Child Through Games (WB p. 191)'},
    ],
    groupedBullets: [
      {group: 'CG-1 to CG-3 (Surroundings & Safety)', items: ['House types, climates & construction professions', 'Land, water & air transport; traffic rules & road safety', 'Olden vs modern communication; phone safety']},
      {group: 'CG-4 (Sensitivity & Well-being)', items: ['Animal, bird & insect shelters; protect sparrows', 'Care for homeless people & disaster relief camps', 'Healthy child through games, equality & team spirit']},
      {group: 'CG-5 (Simple Maps & Directions)', items: ['Front, back, left, right & 4 main directions', 'Corners (NE, SE, SW, NW), landmarks & map symbols', 'Compass & GPS (Global Positioning System)']},
    ],
  },
];
