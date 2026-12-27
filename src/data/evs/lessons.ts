import {bi} from '../../lib/bilingual';
import type {UnitLesson} from '../../types/curriculum';

export const evsLesson07: UnitLesson = {
  id: 'evs-c3-l07',
  subject: 'evs',
  number: 'Lesson 7',
  title: bi('Shelters', 'నివాసాలు'),
  subtitle: bi(
    'TB (pp. 154–181) & WB W1–W5 + Assessment (pp. 86–105)',
    'పాఠ్యపుస్తకం (పుటలు 154–181) & వర్క్‌బుక్ W1–W5 + మూల్యాంకనం (పుటలు 86–105)',
  ),
  month: bi('November', 'నవంబర్'),
  pages: 'TB pp. 154–181 · WB pp. 86–105',
  focusBadge: bi('Houses · W1–W5 · Assessment', 'ఇళ్ళు · W1–W5 · మూల్యాంకనం'),
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: bi('Key Words (W1–W5)', 'ముఖ్య పదాలు (W1–W5)'),
      emoji: '🔤',
      block: {
        type: 'info-cards',
        title: bi('Shelters Key Vocabulary (WB W1–W5)', 'నివాసాల ముఖ్య పదాలు (WB W1–W5)'),
        subtitle: bi(
          'Tap any card to hear the word and learn its meaning.',
          'పదాన్ని వినడానికి మరియు అర్థం తెలుసుకోవడానికి కార్డుపై నొక్కండి.',
        ),
        image: '/images/class3/evs/evs-l07-cover.webp',
        cards: [
          {title: bi('Shelter', 'నివాసం'), subtitle: bi('Safe place to live', 'సురక్షితంగా ఉండే చోటు'), emoji: '🏠', speak: bi('Shelter', 'నివాసం')},
          {title: bi('Kutcha & Pucca', 'కచ్చా & పక్కా'), subtitle: bi('Mud/straw vs bricks/cement', 'మట్టి/గడ్డి vs ఇటుకలు/సిమెంట్'), emoji: '🧱', speak: bi('Kutcha house and Pucca house', 'కచ్చా ఇల్లు మరియు పక్కా ఇల్లు')},
          {title: bi('Sloping roof', 'వాలు పైకప్పు'), subtitle: bi('Lets rainwater flow down', 'వర్షపు నీరు జారిపోయేందుకు'), emoji: '🌧️', speak: bi('Sloping roof', 'వాలు పైకప్పు')},
          {title: bi('Igloo', 'ఇగ్లూ'), subtitle: bi('Snow house in cold regions', 'మంచు ప్రాంతంలో ఇల్లు'), emoji: '🧊', speak: bi('Igloo', 'ఇగ్లూ')},
          {title: bi('Relief camp', 'పునరావాస శిబిరం'), subtitle: bi('Temporary shelter in cyclones', 'తుఫానులో తాత్కాలిక ఆశ్రయం'), emoji: '⛺', speak: bi('Relief camp', 'పునరావాస శిబిరం')},
          {title: bi('Architect', 'భవన రూపకర్త'), subtitle: bi('Draws house plans', 'ఇంటి ప్లాన్ గీసేవారు'), emoji: '📐', speak: bi('Architect', 'భవన రూపకర్త')},
          {title: bi('Dustbin', 'చెత్తబుట్ట'), subtitle: bi('Keeps home clean & healthy', 'ఇల్లు శుభ్రంగా ఉంచేందుకు'), emoji: '🗑️', speak: bi('Dustbin', 'చెత్తబుట్ట')},
          {title: bi('Migrate', 'వలస పోవడం'), subtitle: bi('Move to another place for work', 'పని కోసం వేరే ఊరికి వెళ్ళడం'), emoji: '🧳', speak: bi('Migrate', 'వలస పోవడం')},
          {title: bi('Weaver bird', 'గిజిగాడు పక్షి'), subtitle: bi('Builds hanging nest', 'వేలాడే గూడు అల్లుతుంది'), emoji: '🪺', speak: bi('Weaver bird', 'గిజిగాడు పక్షి')},
        ],
      },
    },
    {
      id: 's2',
      label: bi('Kutcha vs Pucca (W1)', 'కచ్చా vs పక్కా (W1)'),
      emoji: '🏘️',
      block: {
        type: 'sort',
        title: bi(
          'Sort House Materials & Types (WB W1, pp. 86–89)',
          'ఇంటి నిర్మాణ వస్తువులు & రకాలు వేరు చేయండి (WB W1, పుటలు 86–89)',
        ),
        instruction: bi(
          'Place each item under Kutcha House or Pucca House.',
          'ప్రతి అంశాన్ని కచ్చా ఇల్లు లేదా పక్కా ఇల్లు క్రింద ఉంచండి.',
        ),
        buckets: [
          {id: 'k', label: bi('Kutcha House', 'కచ్చా ఇల్లు')},
          {id: 'p', label: bi('Pucca House', 'పక్కా ఇల్లు')},
        ],
        items: [
          {id: 'm1', label: bi('Mud & Straw', 'మట్టి & గడ్డి'), bucketId: 'k'},
          {id: 'm2', label: bi('Bamboo & Palm leaves', 'వెదురు & తాటాకులు'), bucketId: 'k'},
          {id: 'm3', label: bi('Hut / Mud house', 'గుడిసె / మట్టి ఇల్లు'), bucketId: 'k'},
          {id: 'm4', label: bi('Bricks & Cement', 'ఇటుకలు & సిమెంట్'), bucketId: 'p'},
          {id: 'm5', label: bi('Sand & Iron rods', 'ఇసుక & ఇనుప కడ్డీలు'), bucketId: 'p'},
          {id: 'm6', label: bi('Apartment / Slab house', 'అపార్ట్‌మెంట్ / డాబా ఇల్లు'), bucketId: 'p'},
        ],
      },
    },
    {
      id: 's3',
      label: bi('Builders & Animals (W3, W5)', 'నిర్మాణదారులు & జంతువులు (W3, W5)'),
      emoji: '🏡',
      block: {
        type: 'match',
        title: bi(
          'Builders & Animal/Bird/Insect Homes (WB W3 & W5, pp. 94–102)',
          'నిర్మాణదారులు & జంతువుల/పక్షుల/కీటకాల నివాసాలు (WB W3 & W5)',
        ),
        instruction: bi(
          'Connect each helper or living being to their role or shelter.',
          'ప్రతి సహాయకుడిని లేదా జీవిని వారి పని లేదా నివాసంతో జతపరచండి.',
        ),
        image: '/images/class3/evs/evs-l07-animals.webp',
        pairs: [
          {id: 'b1', left: bi('Architect', 'ఆర్కిటెక్ట్'), right: bi('Draws the house plan', 'ఇంటి ప్లాన్ గీస్తారు')},
          {id: 'b2', left: bi('Plumber', 'ప్లంబర్'), right: bi('Fixes water pipes & taps', 'నీటి పైపులు & కుళాయిలు బిగిస్తారు')},
          {id: 'b3', left: bi('Electrician', 'ఎలక్ట్రీషియన్'), right: bi('Fits wires, lights & fans', 'వైర్లు, లైట్లు, ఫ్యాన్లు అమర్చుతారు')},
          {id: 'b4', left: bi('Carpenter', 'వడ్రంగి'), right: bi('Makes wooden doors & windows', 'చెక్క తలుపులు, కిటికీలు చేస్తారు')},
          {id: 'a1', left: bi('Horse', 'గుర్రం'), right: bi('Stable', 'గుర్రపుశాల')},
          {id: 'a2', left: bi('Dog', 'కుక్క'), right: bi('Kennel', 'కెనెల్')},
          {id: 'a3', left: bi('Rabbit', 'కుందేలు'), right: bi('Burrow', 'కలుగు / బొరియ')},
          {id: 'a4', left: bi('Hen', 'కోడి'), right: bi('Coop', 'కోళ్ళ గూడు')},
          {id: 'a5', left: bi('Honeybee', 'తేనెటీగ'), right: bi('Beehive', 'తేనెతుట్టె')},
          {id: 'a6', left: bi('Lion', 'సింహం'), right: bi('Den', 'గుహ')},
        ],
      },
    },
    {
      id: 's4',
      label: bi('Read: Cyclone & Farm (W3, W5)', 'చదవండి: తుఫాను & పొలం (W3, W5)'),
      emoji: '📖',
      block: {
        type: 'reading',
        title: bi(
          'WB Passages: Cyclone Shelter & Harish’s Farm',
          'వర్క్‌బుక్ పేరాలు: తుఫాను శిబిరం & హరీష్ పొలం',
        ),
        passage: {
          title: bi('Charan’s Village & Harish’s Farm Visit', 'చరణ్ గ్రామం & హరీష్ పొలం సందర్శన'),
          lines: [
            bi(
              'A shelter is a place where we live and stay safe from sun, rain, cold and wind. Ajay lives in a house built of bricks and cement — a strong apartment.',
              'మనం ఎండ, వాన, చలి, గాలి నుండి సురక్షితంగా ఉండే చోటే నివాసం. అజయ్ ఇటుకలు, సిమెంట్‌తో కట్టిన బలమైన అపార్ట్‌మెంట్‌లో నివసిస్తాడు.',
            ),
            bi(
              'During a strong cyclone in Charan’s village, the government set up a temporary relief camp in a school building. Volunteers gave food, clean water, medical help and safe places to sleep.',
              'చరణ్ గ్రామంలో భారీ తుఫాను వచ్చినప్పుడు, ప్రభుత్వం పాఠశాల భవనంలో తాత్కాలిక పునరావాస శిబిరం ఏర్పాటు చేసింది. సేవకులు ఆహారం, తాగునీరు, మందులు అందించారు.',
            ),
            bi(
              'Harish visited a farm and saw a horse in a stable, a dog in a kennel, a cow in a shed, a rabbit in a burrow, hens in a coop, a weaver bird’s hanging nest, a woodpecker’s tree hole, a beehive and an anthill!',
              'హరీష్ ఒక పొలాన్ని సందర్శించి గుర్రపుశాలలో గుర్రం, కెనెల్‌లో కుక్క, షెడ్‌లో ఆవు, కలుగులో కుందేలు, గూడులో కోళ్ళు, గిజిగాడు వేలాడే గూడు, వడ్రంగిపిట్ట రంధ్రం, తేనెతుట్టె మరియు చీమలపుట్ట చూశాడు!',
            ),
          ],
          questions: [
            {
              id: 'r7-1',
              prompt: bi('Ajay lives in a house made of bricks and cement. What is it?', 'అజయ్ ఇటుకలు, సిమెంట్‌తో కట్టిన ఇంట్లో ఉంటాడు. అది ఏమిటి?'),
              options: [bi('Hut', 'గుడిసె'), bi('Apartment (Pucca)', 'అపార్ట్‌మెంట్ (పక్కా)'), bi('Tent', 'డేరా')],
              correctIndex: 1,
            },
            {
              id: 'r7-2',
              prompt: bi('Where did Charan’s village families stay safely during the cyclone?', 'తుఫాను సమయంలో చరణ్ గ్రామ ప్రజలు ఎక్కడ సురక్షితంగా ఉన్నారు?'),
              options: [bi('Under a tree', 'చెట్టు క్రింద'), bi('School relief camp', 'పాఠశాల పునరావాస శిబిరం'), bi('Open field', 'బయటి మైదానం')],
              correctIndex: 1,
            },
            {
              id: 'r7-3',
              prompt: bi('Which living being makes an anthill or beehive?', 'చీమలపుట్ట లేదా తేనెతుట్టె చేసే జీవులు ఏవి?'),
              options: [bi('Insects (ants & honeybees)', 'కీటకాలు (చీమలు & తేనెటీగలు)'), bi('Dogs', 'కుక్కలు'), bi('Horses', 'గుర్రాలు')],
              correctIndex: 0,
            },
          ],
        },
      },
    },
    {
      id: 's5',
      label: bi('Cleanliness & Climates (W2, W4)', 'శుభ్రత & వాతావరణాలు (W2, W4)'),
      emoji: '🧹',
      block: {
        type: 'info-cards',
        title: bi(
          'Climate Adaptations & Clean Home Habits (WB W2 & W4)',
          'వాతావరణానుగుణ ఇళ్ళు & శుభ్రమైన ఇంటి అలవాట్లు (WB W2 & W4)',
        ),
        subtitle: bi(
          'Do’s & Don’ts from Nakshatra’s story and climate regions.',
          'నక్షత్ర కథ నుండి చేయవలసినవి & చేయకూడనివి మరియు వాతావరణ ప్రాంతాలు.',
        ),
        cards: [
          {title: bi('Heavy Rain Regions', 'భారీ వర్షపు ప్రాంతాలు'), subtitle: bi('Sloping roofs let rainwater flow down easily', 'వాలు పైకప్పులతో వర్షపు నీరు సులభంగా జారుతుంది'), emoji: '🌧️'},
          {title: bi('Cold / Snow Regions', 'చల్లని / మంచు ప్రాంతాలు'), subtitle: bi('Igloo keeps warmth inside', 'ఇగ్లూ లోపల వెచ్చదనాన్ని ఉంచుతుంది'), emoji: '🧊'},
          {title: bi('Hot / Desert Regions', 'వేడి / ఎడారి ప్రాంతాలు'), subtitle: bi('Thick walls & small windows keep rooms cool', 'మందపాటి గోడలు & చిన్న కిటికీలు చల్లదనాన్ని ఇస్తాయి'), emoji: '☀️'},
          {title: bi('Earthquake Areas (Japan)', 'భూకంప ప్రాంతాలు (జపాన్)'), subtitle: bi('Flexible wooden houses keep people safer', 'తేలికపాటి చెక్క ఇళ్ళు భద్రంగా ఉంటాయి'), emoji: '🪵'},
          {title: bi('Clean Home DOs', 'శుభ్రత — చేయవలసినవి'), subtitle: bi('Sweep daily, use dustbin, arrange books neatly', 'రోజూ ఊడ్చడం, చెత్తబుట్ట వాడటం, పుస్తకాలు సర్దడం'), emoji: '✅'},
          {title: bi('Clean Home DON’Ts', 'శుభ్రత — చేయకూడనివి'), subtitle: bi('Never throw waste outside or spit near food', 'చెత్త బయట వేయకూడదు, తినే చోట ఉమ్మకూడదు'), emoji: '🚫'},
        ],
      },
    },
    {
      id: 's6',
      label: bi('WB Assessment', 'వర్క్‌బుక్ మూల్యాంకనం'),
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: bi('Shelters Assessment (WB pp. 103–105)', 'నివాసాల మూల్యాంకనం (WB పుటలు 103–105)'),
        questions: [
          {
            id: 'q1',
            prompt: bi('WB: Why are temporary shelters/camps needed?', 'తాత్కాలిక నివాసాలు / శిబిరాలు ఎందుకు అవసరం?'),
            options: [bi('For parties', 'పార్టీల కోసం'), bi('Safety during emergencies & disasters', 'అత్యవసర & విపత్తుల సమయంలో భద్రత కోసం'), bi('To grow crops', 'పంటలు పండించడానికి')],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: bi('WB: Why do houses in heavy rain areas have sloping roofs?', 'భారీ వర్షాలు పడే ప్రాంతాల్లో వాలు పైకప్పులు ఎందుకు ఉంటాయి?'),
            options: [bi('To trap heat', 'వేడిని నిల్వ చేయడానికి'), bi('To collect leaves', 'ఆకులు సేకరించడానికి'), bi('To let rainwater flow down easily', 'వర్షపు నీరు సులభంగా జారిపోవడానికి')],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: bi('WB: Harsha’s house had flies and bad smell. Why?', 'హర్ష ఇంట్లో ఈగలు, దుర్వాసన ఎందుకు వచ్చాయి?'),
            options: [bi('Not cleaning properly & open waste', 'సరిగ్గా శుభ్రం చేయకపోవడం & చెత్త తెరిచి ఉంచడం'), bi('Too many windows', 'ఎక్కువ కిటికీలు ఉండటం'), bi('Sloping roof', 'వాలు పైకప్పు ఉండటం')],
            correctIndex: 0,
          },
          {
            id: 'q4',
            prompt: bi('WB: Why does a weaver bird build a hanging nest?', 'గిజిగాడు పక్షి వేలాడే గూడును ఎందుకు కట్టుకుంటుంది?'),
            options: [bi('To protect itself & its eggs', 'తనను మరియు తన గుడ్లను రక్షించుకోవడానికి'), bi('For decoration', 'అలంకరణ కోసం'), bi('To catch fish', 'చేపలు పట్టడానికి')],
            correctIndex: 0,
          },
          {
            id: 'q5',
            prompt: bi('WB: Which house is built in regions with heavy snowfall?', 'భారీ మంచు కురిసే ప్రాంతాల్లో ఏ ఇల్లు కడతారు?'),
            options: [bi('Hut', 'గుడిసె'), bi('Igloo', 'ఇగ్లూ'), bi('Tent', 'డేరా')],
            correctIndex: 1,
          },
          {
            id: 'q6',
            prompt: bi('WB: Match the animal to its home: Cold region house & Rabbit home:', 'సరిగ్గా జతపరచబడిన జత ఏది?'),
            options: [bi('Cold region — Igloo & Rabbit — Burrow', 'మంచు ప్రాంతం — ఇగ్లూ & కుందేలు — కలుగు'), bi('Cold region — Tent & Rabbit — Hive', 'మంచు ప్రాంతం — డేరా & కుందేలు — తేనెతుట్టె')],
            correctIndex: 0,
          },
        ],
      },
    },
  ],
};

export const evsLesson08: UnitLesson = {
  id: 'evs-c3-l08',
  subject: 'evs',
  number: 'Lesson 8',
  title: bi('Means of Transport', 'రవాణా సాధనాలు'),
  subtitle: bi(
    'TB (pp. 182–203) & WB W1–W5 + Assessment (pp. 106–126)',
    'పాఠ్యపుస్తకం (పుటలు 182–203) & వర్క్‌బుక్ W1–W5 + మూల్యాంకనం (పుటలు 106–126)',
  ),
  month: bi('December', 'డిసెంబర్'),
  pages: 'TB pp. 182–203 · WB pp. 106–126',
  focusBadge: bi('Travel · W1–W5 · Assessment', 'ప్రయాణం · W1–W5 · మూల్యాంకనం'),
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: bi('Key Words (W1–W5)', 'ముఖ్య పదాలు (W1–W5)'),
      emoji: '🔤',
      block: {
        type: 'info-cards',
        title: bi('Transport Key Vocabulary (WB W1–W5)', 'రవాణా ముఖ్య పదాలు (WB W1–W5)'),
        subtitle: bi('Tap any card to hear the word.', 'పదాన్ని వినడానికి కార్డుపై నొక్కండి.'),
        image: '/images/class3/evs/evs-l08-cover.webp',
        cards: [
          {title: bi('Transport', 'రవాణా'), subtitle: bi('Moving people or goods', 'ప్రజలు/సరుకుల ప్రయాణం'), emoji: '🚌', speak: bi('Transport', 'రవాణా')},
          {title: bi('Ticket', 'టికెట్'), subtitle: bi('Permission to travel', 'ప్రయాణ అనుమతి పత్రం'), emoji: '🎫', speak: bi('Ticket', 'టికెట్')},
          {title: bi('Zebra crossing', 'జీబ్రా క్రాసింగ్'), subtitle: bi('Safe stripes to cross road', 'రోడ్డు దాటే సురక్షిత గీతలు'), emoji: '🦓', speak: bi('Zebra crossing', 'జీబ్రా క్రాసింగ్')},
          {title: bi('CNG / Electric', 'CNG / ఎలక్ట్రిక్'), subtitle: bi('Eco-friendly, less smoke', 'కాలుష్యం తగ్గించే వాహనాలు'), emoji: '⚡', speak: bi('Eco-friendly electric vehicle', 'పర్యావరణ మిత్ర ఎలక్ట్రిక్ వాహనం')},
          {title: bi('Terminal', 'టెర్మినల్'), subtitle: bi('Airport waiting building', 'విమానాశ్రయ వేచి ఉండే భవనం'), emoji: '🛫', speak: bi('Airport terminal', 'విమానాశ్రయ టెర్మినల్')},
          {title: bi('Ambulance (108)', 'అంబులెన్స్ (108)'), subtitle: bi('Give way when siren sounds', 'సైరన్ వింటే దారి ఇవ్వాలి'), emoji: '🚑', speak: bi('Ambulance 108', 'అంబులెన్స్ 108')},
        ],
      },
    },
    {
      id: 's2',
      label: bi('Sort Vehicles (W1–W5)', 'వాహనాల వర్గీకరణ (W1–W5)'),
      emoji: '🚌',
      block: {
        type: 'sort',
        title: bi(
          'Road, Rail/Water/Air & Special Vehicles (WB W1–W5)',
          'రోడ్డు, రైలు/జల/వాయు & ప్రత్యేక వాహనాలు (WB W1–W5)',
        ),
        instruction: bi(
          'Classify each vehicle into its correct group.',
          'ప్రతి వాహనాన్ని సరైన గుంపులో వేరు చేయండి.',
        ),
        buckets: [
          {id: 'road', label: bi('Road Vehicles', 'రోడ్డు వాహనాలు')},
          {id: 'other', label: bi('Rail / Water / Air', 'రైలు / జల / వాయు')},
          {id: 'spec', label: bi('Special Purpose', 'ప్రత్యేక అవసర వాహనాలు')},
        ],
        items: [
          {id: 'v1', label: bi('Auto / Bicycle / Lorry / Tractor', 'ఆటో / సైకిల్ / లారీ / ట్రాక్టర్'), bucketId: 'road'},
          {id: 'v2', label: bi('Bullock cart (Non-fuel)', 'ఎడ్లబండి (ఇంధనం లేనిది)'), bucketId: 'road'},
          {id: 'v3', label: bi('Vande Bharat / Goods train', 'వందే భారత్ / గూడ్స్ రైలు'), bucketId: 'other'},
          {id: 'v4', label: bi('Ship / Boat / Aeroplane', 'ఓడ / పడవ / విమానం'), bucketId: 'other'},
          {id: 'v5', label: bi('Ambulance (108) & Fire Engine', 'అంబులెన్స్ (108) & ఫైర్ ఇంజిన్'), bucketId: 'spec'},
          {id: 'v6', label: bi('Police jeep / Garbage truck / School bus', 'పోలీసు జీపు / చెత్త ట్రక్కు / స్కూల్ బస్సు'), bucketId: 'spec'},
        ],
      },
    },
    {
      id: 's3',
      label: bi('Drivers & Rules (W2–W4)', 'డ్రైవర్లు & నియమాలు (W2–W4)'),
      emoji: '🚦',
      block: {
        type: 'match',
        title: bi(
          'Match Drivers, Signals & Travel Terms (WB W2–W4)',
          'డ్రైవర్లు, సిగ్నల్స్ & ప్రయాణ పదాలను జతపరచండి (WB W2–W4)',
        ),
        instruction: bi(
          'Connect each vehicle or travel term to its exact match.',
          'ప్రతి వాహనాన్ని లేదా పదాన్ని సరైన జతతో కలపండి.',
        ),
        image: '/images/class3/evs/evs-l08-signals.webp',
        pairs: [
          {id: 'd1', left: bi('Bus', 'బస్సు'), right: bi('Driver', 'డ్రైవర్')},
          {id: 'd2', left: bi('Train', 'రైలు'), right: bi('Loco pilot', 'లోకో పైలట్')},
          {id: 'd3', left: bi('Boat', 'పడవ'), right: bi('Boatman', 'నావికుడు / పడవ నడిపేవారు')},
          {id: 'd4', left: bi('Aeroplane', 'విమానం'), right: bi('Pilot (Wright brothers, 1903)', 'పైలట్ (రైట్ సోదరులు, 1903)')},
          {id: 'd5', left: bi('Red / Yellow / Green', 'ఎరుపు / పసుపు / ఆకుపచ్చ'), right: bi('Stop / Wait / Go', 'ఆగు / వేచి చూడు / వెళ్ళు')},
          {id: 'd6', left: bi('Travel ticket', 'ప్రయాణ టికెట్'), right: bi('Permission to travel', 'ప్రయాణించడానికి అనుమతి')},
          {id: 'd7', left: bi('Airport waiting building', 'విమానాశ్రయ వేచి ఉండే భవనం'), right: bi('Terminal', 'టెర్మినల్')},
          {id: 'd8', left: bi('Standing in a queue', 'క్యూలో నిలబడటం'), right: bi('Board safely & in order', 'సురక్షితంగా, క్రమంగా ఎక్కడం')},
        ],
      },
    },
    {
      id: 's4',
      label: bi('Read: Safe Travel (W1–W5)', 'చదవండి: సురక్షిత ప్రయాణం'),
      emoji: '📖',
      block: {
        type: 'reading',
        title: bi(
          'WB Passages: Sruthi, Arjun & Rohan’s Journeys',
          'వర్క్‌బుక్ పేరాలు: శ్రుతి, అర్జున్ & రోహన్ ప్రయాణాలు',
        ),
        passage: {
          title: bi('Safe, Clean & Orderly Travel', 'సురక్షిత, శుభ్రమైన & క్రమమైన ప్రయాణం'),
          lines: [
            bi(
              'Sruthi and her father took an auto to the bus stand and bought tickets to visit another town. They waited patiently for the bus.',
              'శ్రుతి మరియు ఆమె నాన్న ఆటోలో బస్టాండ్‌కు వెళ్ళి, టికెట్లు కొని, ఓపికగా బస్సు కోసం వేచి ఉన్నారు.',
            ),
            bi(
              'Arjun rode in a CNG bus and saw a quiet electric car pass by. Eco-friendly vehicles keep our air clean!',
              'అర్జున్ CNG బస్సులో ప్రయాణించి, శబ్దం లేని ఎలక్ట్రిక్ కారును చూశాడు. పర్యావరణ మిత్ర వాహనాలు మన గాలిని శుభ్రంగా ఉంచుతాయి!',
            ),
            bi(
              'Rohan waited on the railway platform in a queue, listened carefully to announcements and read the sign boards before boarding the Express train.',
              'రోహన్ రైల్వే ప్లాట్‌ఫారమ్‌లో క్యూలో నిలబడి, ప్రకటనలు విని, సైన్ బోర్డులు చదివి ఎక్స్‌ప్రెస్ రైలు ఎక్కాడు.',
            ),
          ],
          questions: [
            {
              id: 'r8-1',
              prompt: bi('Why did Sruthi’s father buy a bus ticket?', 'శ్రుతి నాన్న బస్సు టికెట్ ఎందుకు కొన్నారు?'),
              options: [bi('To show permission to travel', 'ప్రయాణించడానికి అనుమతి కోసం'), bi('To paint it', 'రంగు వేయడానికి'), bi('To play a game', 'ఆట ఆడటానికి')],
              correctIndex: 0,
            },
            {
              id: 'r8-2',
              prompt: bi('What are CNG buses and electric cars called?', 'CNG బస్సులు, ఎలక్ట్రిక్ కార్లను ఏమంటారు?'),
              options: [bi('Smoky vehicles', 'పొగ వాహనాలు'), bi('Eco-friendly vehicles', 'పర్యావరణ మిత్ర వాహనాలు'), bi('Water vehicles', 'జల వాహనాలు')],
              correctIndex: 1,
            },
            {
              id: 'r8-3',
              prompt: bi('Which train is faster with fewer stops?', 'తక్కువ స్టాపులతో వేగంగా వెళ్ళే రైలు ఏది?'),
              options: [bi('Passenger train', 'ప్యాసింజర్ రైలు'), bi('Express train', 'ఎక్స్‌ప్రెస్ రైలు'), bi('Bullock cart', 'ఎడ్లబండి')],
              correctIndex: 1,
            },
          ],
        },
      },
    },
    {
      id: 's5',
      label: bi('WB Assessment', 'వర్క్‌బుక్ మూల్యాంకనం'),
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: bi(
          'Means of Transport Assessment (WB pp. 124–126)',
          'రవాణా సాధనాల మూల్యాంకనం (WB పుటలు 124–126)',
        ),
        questions: [
          {
            id: 'q1',
            prompt: bi('WB: When you hear an ambulance siren behind you, what should you do?', 'వెనుక అంబులెన్స్ సైరన్ వినబడితే ఏమి చేయాలి?'),
            options: [bi('Speed up', 'వేగం పెంచాలి'), bi('Give way immediately', 'వెంటనే దారి ఇవ్వాలి'), bi('Block the lane', 'దారిని అడ్డగించాలి')],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: bi('WB: Which is a good civic habit while travelling?', 'ప్రయాణ సమయంలో మంచి పౌర అలవాటు ఏది?'),
            options: [bi('Hanging from footboard', 'ఫుట్‌బోర్డ్‌పై వేలాడటం'), bi('Throwing trash outside', 'చెత్త బయట వేయడం'), bi('Sitting properly in your seat', 'సీట్లో సరిగ్గా కూర్చోవడం')],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: bi('WB: Which is the FASTEST mode of transport?', 'అత్యంత వేగవంతమైన రవాణా సాధనం ఏది?'),
            options: [bi('Bus', 'బస్సు'), bi('Train', 'రైలు'), bi('Aeroplane', 'విమానం')],
            correctIndex: 2,
          },
          {
            id: 'q4',
            prompt: bi('WB: Before crossing a road at a zebra crossing, you should:', 'జీబ్రా క్రాసింగ్ వద్ద రోడ్డు దాటే ముందు ఏమి చేయాలి?'),
            options: [bi('Run without looking', 'చూడకుండా పరిగెత్తాలి'), bi('Look right, left & right again', 'కుడి, ఎడమ, మళ్ళీ కుడివైపు చూడాలి'), bi('Close eyes and walk', 'కళ్ళు మూసుకొని నడవాలి')],
            correctIndex: 1,
          },
          {
            id: 'q5',
            prompt: bi('WB: What carries coal & heavy goods over railway tracks?', 'రైలు పట్టాలపై బొగ్గు & భారీ సరుకులు మోసేది ఏది?'),
            options: [bi('Bicycle', 'సైకిల్'), bi('Auto', 'ఆటో'), bi('Goods train', 'గూడ్స్ రైలు')],
            correctIndex: 2,
          },
          {
            id: 'q6',
            prompt: bi('TB: Biggest bus stand in AP & longest train route in India:', 'ఏపీలో అతిపెద్ద బస్టాండ్ & భారత్‌లో అతి పొడవైన రైలు మార్గం:'),
            options: [bi('PNBS Vijayawada & Vivek Express', 'PNBS విజయవాడ & వివేక్ ఎక్స్‌ప్రెస్'), bi('Kurnool & Metro', 'కర్నూలు & మెట్రో')],
            correctIndex: 0,
          },
        ],
      },
    },
  ],
};

export const evsLesson09: UnitLesson = {
  id: 'evs-c3-l09',
  subject: 'evs',
  number: 'Lesson 9',
  title: bi('Ways We Communicate', 'సమాచార మార్గాలు'),
  subtitle: bi(
    'TB (pp. 204–219) & WB W1–W4 + Assessment (pp. 127–143)',
    'పాఠ్యపుస్తకం (పుటలు 204–219) & వర్క్‌బుక్ W1–W4 + మూల్యాంకనం (పుటలు 127–143)',
  ),
  month: bi('Dec–Jan', 'డిసెంబర్–జనవరి'),
  pages: 'TB pp. 204–219 · WB pp. 127–143',
  focusBadge: bi('W1–W4 · Phone Order · Assessment', 'W1–W4 · ఫోన్ క్రమం · మూల్యాంకనం'),
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: bi('Key Words (W3–W4)', 'ముఖ్య పదాలు (W3–W4)'),
      emoji: '🔤',
      block: {
        type: 'info-cards',
        title: bi('Communication Key Vocabulary (WB W3–W4)', 'సమాచార మార్గాల ముఖ్య పదాలు (WB W3–W4)'),
        subtitle: bi('Tap any card to hear the word.', 'పదాన్ని వినడానికి కార్డుపై నొక్కండి.'),
        image: '/images/class3/evs/evs-l09-cover.webp',
        cards: [
          {title: bi('Telephone', 'టెలిఫోన్'), subtitle: bi('Invented by Graham Bell (1876)', 'గ్రాహమ్ బెల్ కనిపెట్టారు (1876)'), emoji: '☎️', speak: bi('Telephone', 'టెలిఫోన్')},
          {title: bi('Smartphone', 'స్మార్ట్‌ఫోన్'), subtitle: bi('Calls, apps, internet & video', 'కాల్స్, యాప్‌లు, ఇంటర్నెట్ & వీడియో'), emoji: '📱', speak: bi('Smartphone', 'స్మార్ట్‌ఫోన్')},
          {title: bi('Internet', 'ఇంటర్నెట్'), subtitle: bi('Connects people worldwide', 'ప్రపంచమంతా కలుపుతుంది'), emoji: '🌐', speak: bi('Internet', 'ఇంటర్నెట్')},
          {title: bi('Gestures', 'హావభావాలు'), subtitle: bi('Waving, nodding & smiling', 'చేయి ఊపడం, తల ఊపడం, నవ్వడం'), emoji: '👋', speak: bi('Gestures', 'హావభావాలు')},
          {title: bi('Direct', 'ప్రత్యక్షం'), subtitle: bi('Face-to-face talking', 'నేరుగా మాట్లాడటం'), emoji: '🗣️', speak: bi('Direct communication', 'ప్రత్యక్ష సమాచారం')},
          {title: bi('Indirect', 'పరోక్షం'), subtitle: bi('TV, newspaper, mail, postcard', 'టీవీ, పత్రిక, మెయిల్, పోస్ట్‌కార్డ్'), emoji: '📬', speak: bi('Indirect communication', 'పరోక్ష సమాచారం')},
        ],
      },
    },
    {
      id: 's2',
      label: bi('Old vs Modern (W1–W2)', 'పాత vs ఆధునిక (W1–W2)'),
      emoji: '📯',
      block: {
        type: 'sort',
        title: bi(
          'Olden-day vs Modern Communication (WB W1–W2, pp. 127–134)',
          'పాత కాలపు vs ఆధునిక సమాచార మార్గాలు (WB W1–W2)',
        ),
        instruction: bi(
          'Sort the communication methods into Olden-day or Modern-day.',
          'సమాచార పద్ధతులను పాత కాలం లేదా ఆధునిక కాలం క్రింద ఉంచండి.',
        ),
        buckets: [
          {id: 'old', label: bi('Olden-day', 'పాత కాలం')},
          {id: 'mod', label: bi('Modern-day', 'ఆధునిక కాలం')},
        ],
        items: [
          {id: 'c1', label: bi('Beaten drums', 'డప్పు శబ్దాలు'), bucketId: 'old'},
          {id: 'c2', label: bi('Fire, smoke signals & paintings', 'మంట, పొగ సంకేతాలు & చిత్రాలు'), bucketId: 'old'},
          {id: 'c3', label: bi('Pigeons & handwritten letters', 'పావురాలు & ఉత్తరాలు'), bucketId: 'old'},
          {id: 'c4', label: bi('Landline & STD/PCO booth', 'ల్యాండ్‌లైన్ & STD/PCO బూత్'), bucketId: 'mod'},
          {id: 'c5', label: bi('Mobile phone & Smartphone', 'మొబైల్ ఫోన్ & స్మార్ట్‌ఫోన్'), bucketId: 'mod'},
          {id: 'c6', label: bi('TV, email, video calls & emojis', 'టీవీ, ఈమెయిల్, వీడియో కాల్స్ & ఎమోజీలు'), bucketId: 'mod'},
        ],
      },
    },
    {
      id: 's3',
      label: bi('Types of Communication (W4)', 'సమాచార రకాలు (W4)'),
      emoji: '🔔',
      block: {
        type: 'match',
        title: bi(
          'Match Direct, Indirect, Visual, Auditory & Verbal (WB W4, p. 138)',
          'ప్రత్యక్ష, పరోక్ష, దృశ్య, శ్రవణ & మౌఖిక జతలు (WB W4, పుట 138)',
        ),
        instruction: bi(
          'Match each clue to the right type of communication.',
          'ప్రతి ఆధారాన్ని సరైన సమాచార రకంతో జతపరచండి.',
        ),
        pairs: [
          {id: 't1', left: bi('Red traffic light / Smiley emoji', 'ఎరుపు ట్రాఫిక్ లైట్ / ఎమోజీ'), right: bi('Visual communication', 'దృశ్య సమాచార మార్పిడి')},
          {id: 't2', left: bi('School bell ringing', 'స్కూల్ బెల్ మోగడం'), right: bi('Auditory communication', 'శ్రవణ సమాచార మార్పిడి')},
          {id: 't3', left: bi('Talking & listening using words', 'పదాలతో మాట్లాడటం & వినడం'), right: bi('Verbal communication', 'మౌఖిక సమాచార మార్పిడి')},
          {id: 't4', left: bi('Friends talking face-to-face', 'స్నేహితులు నేరుగా మాట్లాడటం'), right: bi('Direct communication', 'ప్రత్యక్ష సమాచార మార్పిడి')},
          {id: 't5', left: bi('Email, postcard & TV news', 'ఈమెయిల్, పోస్ట్‌కార్డ్ & టీవీ వార్తలు'), right: bi('Indirect communication', 'పరోక్ష సమాచార మార్పిడి')},
        ],
      },
    },
    {
      id: 's4',
      label: bi('Read: Ravi’s Phones (W3)', 'చదవండి: రవి ఫోన్ల ప్రయాణం (W3)'),
      emoji: '📖',
      block: {
        type: 'reading',
        title: bi(
          'WB W3 Passage: Journey of the Phone (p. 136)',
          'వర్క్‌బుక్ W3 పేరా: ఫోన్ ప్రయాణం (పుట 136)',
        ),
        passage: {
          title: bi('Ravi & His Grandfather’s Phone', 'రవి మరియు తాతగారి పాత ఫోన్'),
          lines: [
            bi(
              'Ravi’s grandfather showed him an old landline phone that stayed fixed in one place with a wire.',
              'రవి తాతగారు అతనికి వైరుతో ఒకే చోట ఉండిపోయే పాత ల్యాండ్‌లైన్ ఫోన్‌ను చూపించారు.',
            ),
            bi(
              'He told Ravi how people later used public telephone booths to make calls outside.',
              'ఆ తర్వాత ప్రజలు బయట కాల్స్ చేయడానికి పబ్లిక్ టెలిఫోన్ బూత్‌లను ఎలా వాడారో చెప్పారు.',
            ),
            bi(
              'Ravi’s father uses a mobile phone to talk from anywhere. Ravi uses a smartphone to call, send messages and watch videos — making communication easy!',
              'రవి నాన్న ఎక్కడి నుండైనా మాట్లాడటానికి మొబైల్ ఫోన్ వాడతారు. రవి కాల్స్ చేయడానికి, సందేశాలు పంపడానికి, వీడియోలు చూడటానికి స్మార్ట్‌ఫోన్ వాడతాడు!',
            ),
          ],
          questions: [
            {
              id: 'r9-1',
              prompt: bi('Which phone stays fixed in one place with a wire?', 'వైరుతో ఒకే చోట ఉండే ఫోన్ ఏది?'),
              options: [bi('Landline telephone', 'ల్యాండ్‌లైన్ టెలిఫోన్'), bi('Mobile phone', 'మొబైల్ ఫోన్'), bi('Smartphone', 'స్మార్ట్‌ఫోన్')],
              correctIndex: 0,
            },
            {
              id: 'r9-2',
              prompt: bi('What is the CORRECT order of the journey of phones?', 'ఫోన్ ప్రయాణంలో సరైన క్రమం ఏది?'),
              options: [
                bi('Smartphone → Landline → Mobile → Booth', 'స్మార్ట్‌ఫోన్ → ల్యాండ్‌లైన్ → మొబైల్ → బూత్'),
                bi('Landline → Public booth → Mobile → Smartphone', 'ల్యాండ్‌లైన్ → పబ్లిక్ బూత్ → మొబైల్ → స్మార్ట్‌ఫోన్'),
                bi('Mobile → Landline → Smartphone → Booth', 'మొబైల్ → ల్యాండ్‌లైన్ → స్మార్ట్‌ఫోన్ → బూత్'),
              ],
              correctIndex: 1,
            },
            {
              id: 'r9-3',
              prompt: bi('How is a smartphone more useful than an old phone?', 'పాత ఫోన్ కంటే స్మార్ట్‌ఫోన్ ఎందుకు ఎక్కువ ఉపయోగకరం?'),
              options: [bi('It needs wires', 'దానికి వైర్లు కావాలి'), bi('It has internet and apps', 'దానిలో ఇంటర్నెట్ & యాప్‌లు ఉంటాయి'), bi('It can only call', 'కేవలం కాల్ మాత్రమే చేయవచ్చు')],
              correctIndex: 1,
            },
          ],
        },
      },
    },
    {
      id: 's5',
      label: bi('WB Assessment', 'వర్క్‌బుక్ మూల్యాంకనం'),
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: bi(
          'Ways We Communicate Assessment (WB pp. 142–143)',
          'సమాచార మార్గాల మూల్యాంకనం (WB పుటలు 142–143)',
        ),
        questions: [
          {
            id: 'q1',
            prompt: bi('WB: A phone fixed in one place with wires is called:', 'వైరుతో ఒకే చోట అమర్చిన ఫోన్‌ను ఏమంటారు?'),
            options: [bi('Smartphone', 'స్మార్ట్‌ఫోన్'), bi('Mobile phone', 'మొబైల్ ఫోన్'), bi('Landline', 'ల్యాండ్‌లైన్')],
            correctIndex: 2,
          },
          {
            id: 'q2',
            prompt: bi('WB: Talking and listening using words is called:', 'పదాలతో మాట్లాడటం మరియు వినడాన్ని ఏమంటారు?'),
            options: [bi('Visual communication', 'దృశ్య సమాచార మార్పిడి'), bi('Verbal communication', 'మౌఖిక సమాచార మార్పిడి'), bi('Indirect communication', 'పరోక్ష సమాచార మార్పిడి')],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: bi('WB: A red traffic light tells us to stop. This is:', 'ఎరుపు ట్రాఫిక్ లైట్ ఆగమని చెబుతుంది. ఇది ఏ రకం?'),
            options: [bi('Auditory communication', 'శ్రవణ సమాచార మార్పిడి'), bi('Visual communication', 'దృశ్య సమాచార మార్పిడి'), bi('Writing', 'రాయడం')],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: bi('WB: What should we NOT do while using phones or internet?', 'ఫోన్ లేదా ఇంటర్నెట్ వాడేటప్పుడు చేయకూడని పని ఏది?'),
            options: [bi('Talk politely', 'మర్యాదగా మాట్లాడటం'), bi('Share personal info with strangers', 'అపరిచితులతో వ్యక్తిగత వివరాలు పంచుకోవడం'), bi('Use with parents’ guidance', 'తల్లిదండ్రుల పర్యవేక్షణలో వాడటం')],
            correctIndex: 1,
          },
          {
            id: 'q5',
            prompt: bi('TB: Who invented the telephone in 1876?', '1876లో టెలిఫోన్‌ను ఎవరు కనిపెట్టారు?'),
            options: [bi('Wright brothers', 'రైట్ సోదరులు'), bi('Alexander Graham Bell', 'అలెగ్జాండర్ గ్రాహమ్ బెల్'), bi('Thomas Edison', 'థామస్ ఎడిసన్')],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};

export const evsLesson10: UnitLesson = {
  id: 'evs-c3-l10',
  subject: 'evs',
  number: 'Lesson 10',
  title: bi('Games We Play', 'మనం ఆడే ఆటలు'),
  subtitle: bi(
    'TB (pp. 220–241) & WB W1–W6 + Assessment (pp. 144–171)',
    'పాఠ్యపుస్తకం (పుటలు 220–241) & వర్క్‌బుక్ W1–W6 + మూల్యాంకనం (పుటలు 144–171)',
  ),
  month: bi('February', 'ఫిబ్రవరి'),
  pages: 'TB pp. 220–241 · WB pp. 144–171',
  focusBadge: bi('Games · W1–W6 · Assessment', 'ఆటలు · W1–W6 · మూల్యాంకనం'),
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: bi('Key Words (W1–W6)', 'ముఖ్య పదాలు (W1–W6)'),
      emoji: '🔤',
      block: {
        type: 'info-cards',
        title: bi('Games Key Vocabulary (WB W1–W6)', 'ఆటల ముఖ్య పదాలు (WB W1–W6)'),
        subtitle: bi('Tap any card to hear the word.', 'పదాన్ని వినడానికి కార్డుపై నొక్కండి.'),
        image: '/images/class3/evs/evs-l10-cover.webp',
        cards: [
          {title: bi('Teamwork', 'జట్టు పని'), subtitle: bi('Working together happily', 'కలిసి సంతోషంగా ఆడటం'), emoji: '🤝', speak: bi('Teamwork', 'జట్టు పని')},
          {title: bi('Raider', 'రైడర్'), subtitle: bi('Touches opponent in Kabaddi', 'కబడ్డీలో ప్రత్యర్థిని తాకే ఆటగాడు'), emoji: '🏃', speak: bi('Raider', 'రైడర్')},
          {title: bi('Tennikoit', 'టెన్నికోయిట్'), subtitle: bi('Rubber ring game (21 pts)', 'రబ్బరు రింగ్ ఆట (21 పాయింట్లు)'), emoji: '⭕', speak: bi('Tennikoit', 'టెన్నికోయిట్')},
          {title: bi('Concentration', 'ఏకాగ్రత'), subtitle: bi('Think carefully in indoor games', 'ఇండోర్ ఆటల్లో ఆలోచించడం'), emoji: '🧠', speak: bi('Concentration', 'ఏకాగ్రత')},
          {title: bi('Martial art', 'యుద్ధ కళ'), subtitle: bi('Karra Saamu (stick art)', 'కర్రసాము (సంప్రదాయ కళ)'), emoji: '🥢', speak: bi('Karra Saamu martial art', 'కర్రసాము యుద్ధ కళ')},
          {title: bi('Equipment', 'క్రీడా సామాగ్రి'), subtitle: bi('Bat, ball, racket & ring', 'బ్యాట్, బాల్, రాకెట్ & రింగ్'), emoji: '🏏', speak: bi('Equipment', 'క్రీడా సామాగ్రి')},
        ],
      },
    },
    {
      id: 's2',
      label: bi('Sort Games (W1–W4)', 'ఆటల వర్గీకరణ (W1–W4)'),
      emoji: '🏏',
      block: {
        type: 'sort',
        title: bi(
          'Indoor, Outdoor & Traditional Local Games (WB W1–W4)',
          'ఇంటిలో, బయట & సంప్రదాయ స్థానిక ఆటలు (WB W1–W4)',
        ),
        instruction: bi(
          'Sort each game into Indoor, Outdoor or Traditional Local.',
          'ప్రతి ఆటను ఇంటిలో, బయట లేదా సంప్రదాయ స్థానిక ఆటగా వేరు చేయండి.',
        ),
        buckets: [
          {id: 'in', label: bi('Indoor Games', 'ఇంటిలో ఆటలు')},
          {id: 'out', label: bi('Outdoor Games', 'బయట ఆటలు')},
          {id: 'loc', label: bi('Traditional / Local', 'సంప్రదాయ / స్థానిక')},
        ],
        items: [
          {id: 'g1', label: bi('Ludo & Snakes & Ladders', 'లూడో & వైకుంఠపాళి'), bucketId: 'in'},
          {id: 'g2', label: bi('Chess & Carroms', 'చెస్ & క్యారమ్స్'), bucketId: 'in'},
          {id: 'g3', label: bi('Football, Cricket & Hop and jump', 'ఫుట్‌బాల్, క్రికెట్ & ఒంగుడు దూకుడు'), bucketId: 'out'},
          {id: 'g4', label: bi('Kabaddi, Tennikoit & Skipping', 'కబడ్డీ, టెన్నికోయిట్ & తాడాట'), bucketId: 'out'},
          {id: 'g5', label: bi('Vamana Guntalu & Thokkudubilla', 'వామన గుంటలు & తొక్కుడు బిళ్ళ'), bucketId: 'loc'},
          {id: 'g6', label: bi('Karra Saamu & Edu Penkulaata', 'కర్రసాము & ఏడు పెంకులాట'), bucketId: 'loc'},
        ],
      },
    },
    {
      id: 's3',
      label: bi('Match Champions (W6)', 'ఛాంపియన్లను జతపరచండి (W6)'),
      emoji: '🏅',
      block: {
        type: 'match',
        title: bi(
          'Match Indian Sports Champions (WB W6 & TB p. 232)',
          'భారత క్రీడా ఛాంపియన్లను జతపరచండి (WB W6 & TB పుట 232)',
        ),
        instruction: bi(
          'Connect each champion to their sport.',
          'ప్రతి క్రీడాకారుడిని వారి క్రీడతో జతపరచండి.',
        ),
        image: '/images/class3/evs/evs-l10-champions.webp',
        pairs: [
          {id: 's1', left: bi('P.V. Sindhu', 'పి.వి. సింధు'), right: bi('Badminton', 'బ్యాడ్మింటన్')},
          {id: 's2', left: bi('Dommaraju Gukesh', 'దొమ్మరాజు గుకేష్'), right: bi('Chess', 'చెస్ (చదరంగం)')},
          {id: 's3', left: bi('Smriti Mandhana', 'స్మృతి మంధాన'), right: bi('Cricket', 'క్రికెట్')},
          {id: 's4', left: bi('Neeraj Chopra', 'నీరజ్ చోప్రా'), right: bi('Javelin Throw', 'జావెలిన్ త్రో')},
        ],
      },
    },
    {
      id: 's4',
      label: bi('Read: Suraj, Kishore & Sameer', 'చదవండి: సూరజ్, కిషోర్ & సమీర్'),
      emoji: '📖',
      block: {
        type: 'reading',
        title: bi(
          'WB W1–W4 Passages: Outdoor, Kabaddi, Indoor & Local Games',
          'వర్క్‌బుక్ W1–W4 పేరాలు: బయట, కబడ్డీ, ఇంటిలో & స్థానిక ఆటలు',
        ),
        passage: {
          title: bi('Fun, Teamwork & Traditions Through Games', 'ఆటలతో ఆనందం, జట్టు పని & సంప్రదాయాలు'),
          lines: [
            bi(
              'Kishore played Kabaddi at school. He raided the other side saying “kabaddi, kabaddi,” touched a player, and ran back safely to win a point for his happy team!',
              'కిషోర్ పాఠశాలలో కబడ్డీ ఆడాడు. “కబడ్డీ, కబడ్డీ” అంటూ ప్రత్యర్థిని తాకి సురక్షితంగా తిరిగి వచ్చి తన జట్టుకు పాయింట్ సాధించాడు!',
            ),
            bi(
              'On a rainy day, Sameer and Kavya played Carroms with their parents. Sameer learned to wait for his turn and think carefully before moving coins.',
              'వర్షం పడే రోజున సమీర్ మరియు కావ్య తమ తల్లిదండ్రులతో క్యారమ్స్ ఆడారు. సమీర్ తన వంతు కోసం వేచి ఉండటం, ఆలోచించి ఆడటం నేర్చుకున్నాడు.',
            ),
            bi(
              'Raju and his friends played traditional local games like Tokkudu Billa and Kabaddi in the village playground, keeping their traditions alive and staying strong and active!',
              'రాజు మరియు అతని స్నేహితులు గ్రామ మైదానంలో తొక్కుడు బిళ్ళ, కబడ్డీ వంటి సంప్రదాయ ఆటలు ఆడుతూ, సంప్రదాయాలను కాపాడుతూ బలంగా, చురుగ్గా ఉన్నారు!',
            ),
          ],
          questions: [
            {
              id: 'r10-1',
              prompt: bi('What do we learn from playing Kabaddi with friends?', 'స్నేహితులతో కబడ్డీ ఆడటం ద్వారా ఏమి నేర్చుకుంటాము?'),
              options: [bi('To sit quietly', 'నిశ్శబ్దంగా కూర్చోవడం'), bi('To stay active and play together', 'చురుగ్గా ఉంటూ కలిసి ఆడటం'), bi('To fight', 'గొడవపడటం')],
              correctIndex: 1,
            },
            {
              id: 'r10-2',
              prompt: bi('Thinking before making a move in an indoor game helps us:', 'ఇంటిలో ఆటల్లో ఆలోచించి కదలిక చేయడం మనకు ఎలా సహాయపడుతుంది?'),
              options: [bi('Make better decisions', 'మంచి నిర్ణయాలు తీసుకోవడానికి'), bi('Lose quickly', 'త్వరగా ఓడిపోవడానికి'), bi('Forget rules', 'నియమాలు మర్చిపోవడానికి')],
              correctIndex: 0,
            },
            {
              id: 'r10-3',
              prompt: bi('Why are local traditional games important?', 'స్థానిక సంప్రదాయ ఆటలు ఎందుకు ముఖ్యం?'),
              options: [bi('They are only for elders', 'అవి పెద్దలకే'), bi('They keep our traditions alive', 'అవి మన సంప్రదాయాలను సజీవంగా ఉంచుతాయి'), bi('They need costly gadgets', 'ఖరీదైన పరికరాలు కావాలి')],
              correctIndex: 1,
            },
          ],
        },
      },
    },
    {
      id: 's5',
      label: bi('WB Assessment', 'వర్క్‌బుక్ మూల్యాంకనం'),
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: bi(
          'Games We Play Assessment (WB pp. 169–171) & Healthy Child Poster (p. 190)',
          'మనం ఆడే ఆటల మూల్యాంకనం (WB పుటలు 169–171) & ఆరోగ్యకరమైన పిల్లల పోస్టర్',
        ),
        image: '/images/class3/posters/evs-healthy-games.webp',
        questions: [
          {
            id: 'q1',
            prompt: bi('WB: The materials used to play a game (bat, ball, racket) are called:', 'ఆట ఆడటానికి వాడే సామాగ్రిని ఏమంటారు?'),
            options: [bi('Rules', 'నియమాలు'), bi('Players', 'ఆటగాళ్ళు'), bi('Equipment', 'పరికరాలు / సామాగ్రి')],
            correctIndex: 2,
          },
          {
            id: 'q2',
            prompt: bi('WB: Why do games have rules?', 'ఆటలకు నియమాలు ఎందుకు ఉంటాయి?'),
            options: [bi('To stop children playing', 'ఆడకుండా ఆపడానికి'), bi('To make games fair for everyone', 'అందరికీ న్యాయబద్ధంగా ఉండటానికి'), bi('To cause fights', 'గొడవలు పడటానికి')],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: bi('WB: Playing together happily and helping teammates is called:', 'సంతోషంగా కలిసి ఆడుతూ సహాయం చేయడాన్ని ఏమంటారు?'),
            options: [bi('Arguing', 'వాదించడం'), bi('Cheating', 'మోసం చేయడం'), bi('Team spirit', 'జట్టు స్ఫూర్తి')],
            correctIndex: 2,
          },
          {
            id: 'q4',
            prompt: bi('WB: Playing games regularly keeps us:', 'రోజూ ఆటలు ఆడటం మనల్ని ఎలా ఉంచుతుంది?'),
            options: [bi('Lazy', 'బద్ధకంగా'), bi('Strong and active', 'బలంగా మరియు చురుగ్గా'), bi('Sleepy', 'నిద్రమత్తుగా')],
            correctIndex: 1,
          },
          {
            id: 'q5',
            prompt: bi('WB: Accepting victory or defeat without arguing shows:', 'గెలుపు ఓటములను వాదించకుండా అంగీకరించడం ఏమి చూపుతుంది?'),
            options: [bi('Good sportsmanship', 'మంచి క్రీడా స్ఫూర్తి'), bi('Anger', 'కోపం'), bi('Jealousy', 'ఈర్ష్య')],
            correctIndex: 0,
          },
          {
            id: 'q6',
            prompt: bi('WB: What is a good habit while playing games?', 'ఆటలు ఆడేటప్పుడు మంచి అలవాటు ఏది?'),
            options: [bi('Fighting', 'గొడవపడటం'), bi('Cheating', 'మోసం చేయడం'), bi('Helping', 'సహాయం చేయడం')],
            correctIndex: 2,
          },
          {
            id: 'q7',
            prompt: bi('TB: How many players are in each Kabaddi team?', 'కబడ్డీలో ఒక్కో జట్టుకు ఎంతమంది ఆటగాళ్ళు ఉంటారు?'),
            options: ['5', '6', '7', '11'],
            correctIndex: 2,
          },
        ],
      },
    },
  ],
};

export const evsLesson11: UnitLesson = {
  id: 'evs-c3-l11',
  subject: 'evs',
  number: 'Lesson 11',
  title: bi('Finding Our Way', 'దారి తెలుసుకుందాం'),
  subtitle: bi(
    'TB (pp. 242–257) & WB W1–W4 + Assessment (pp. 172–189)',
    'పాఠ్యపుస్తకం (పుటలు 242–257) & వర్క్‌బుక్ W1–W4 + మూల్యాంకనం (పుటలు 172–189)',
  ),
  month: bi('Feb–Mar', 'ఫిబ్రవరి–మార్చి'),
  pages: 'TB pp. 242–257 · WB pp. 172–189',
  focusBadge: bi('Maps · W1–W4 · Assessment', 'పటాలు · W1–W4 · మూల్యాంకనం'),
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: bi('Directions & Symbols (W2–W4)', 'దిక్కులు & చిహ్నాలు (W2–W4)'),
      emoji: '🧭',
      block: {
        type: 'match',
        title: bi(
          'Directions, Corners & Map Symbols (WB W2–W4, pp. 175–187)',
          'దిక్కులు, మూలలు & పట చిహ్నాలు (WB W2–W4)',
        ),
        instruction: bi(
          'Connect each direction phrase or symbol clue to its meaning.',
          'ప్రతి దిక్కు లేదా చిహ్నాన్ని దాని సరైన అర్థంతో జతపరచండి.',
        ),
        image: '/images/class3/evs/evs-l11-corners.webp',
        pairs: [
          {id: 'd1', left: bi('Go straight', 'తిన్నగా వెళ్ళండి'), right: bi('Move forward', 'ముందుకు వెళ్ళడం')},
          {id: 'd2', left: bi('Turn right', 'కుడివైపు తిరగండి'), right: bi('Move to your right side', 'కుడివైపుకు వెళ్ళడం')},
          {id: 'd3', left: bi('North & East', 'ఉత్తరం & తూర్పు'), right: bi('North-East (ఈశాన్యం)', 'ఈశాన్యం (North-East)')},
          {id: 'd4', left: bi('South & East', 'దక్షిణం & తూర్పు'), right: bi('South-East (ఆగ్నేయం)', 'ఆగ్నేయం (South-East)')},
          {id: 'd5', left: bi('South & West', 'దక్షిణం & పడమర'), right: bi('South-West (నైరుతి)', 'నైరుతి (South-West)')},
          {id: 'd6', left: bi('North & West', 'ఉత్తరం & పడమర'), right: bi('North-West (వాయువ్యం)', 'వాయువ్యం (North-West)')},
          {id: 'd7', left: bi('Hospital map symbol', 'ఆసుపత్రి పట చిహ్నం'), right: bi('Red Cross (+)', 'ఎరుపు ప్లస్ గుర్తు (+)')},
          {id: 'd8', left: bi('GPS', 'GPS'), right: bi('Global Positioning System', 'గ్లోబల్ పొజిషనింగ్ సిస్టమ్')},
        ],
      },
    },
    {
      id: 's2',
      label: bi('Read: Library, Neha & GPS', 'చదవండి: గ్రంథాలయం, నేహా & GPS'),
      emoji: '📖',
      block: {
        type: 'reading',
        title: bi(
          'WB W1–W4 Passages: Neighbourhood, Landmarks & GPS',
          'వర్క్‌బుక్ W1–W4 పేరాలు: పొరుగు ప్రాంతం, గుర్తింపులు & GPS',
        ),
        passage: {
          title: bi('Meena, Arjun, Neha & Aman Find Their Way', 'మీనా, అర్జున్, నేహా & అమన్ దారి కనుగొనడం'),
          lines: [
            bi(
              'Meena visited her friend and noticed houses, a park and shops nearby. A good neighbourhood makes our life easy and comfortable.',
              'మీనా తన స్నేహితురాలి ఇంటికి వెళ్ళి దగ్గరలోని ఇళ్ళు, పార్కు, దుకాణాలను చూసింది. మంచి పొరుగు ప్రాంతం మన జీవనాన్ని సులభంగా, సౌకర్యవంతంగా చేస్తుంది.',
            ),
            bi(
              'Arjun followed directions to the library: “Go straight, turn right at the big tree, and the library is on your left.”',
              'అర్జున్ గ్రంథాలయానికి వెళ్ళడానికి సూచనలు పాటించాడు: “తిన్నగా వెళ్ళి, పెద్ద చెట్టు దగ్గర కుడివైపు తిరిగితే, ఎడమవైపున గ్రంథాలయం ఉంటుంది.”',
            ),
            bi(
              'Neha guided her friend using a big banyan tree and a small temple with a blue gate. Aman visited a new park using a phone compass and GPS map!',
              'నేహా పెద్ద మర్రి చెట్టు, నీలం గేటు గల గుడి గుర్తులతో దారి చెప్పింది. అమన్ తన ఫోన్ దిక్సూచి మరియు GPS పటం సాయంతో కొత్త పార్కుకు వెళ్ళాడు!',
            ),
          ],
          questions: [
            {
              id: 'r11-1',
              prompt: bi('What does knowing your neighbourhood make life?', 'మన చుట్టుపక్కల ప్రాంతం తెలియడం జీవనాన్ని ఎలా చేస్తుంది?'),
              options: [bi('Confusing', 'గందరగోళంగా'), bi('Easy and comfortable', 'సులభంగా మరియు సౌకర్యవంతంగా'), bi('Scary', 'భయంగా')],
              correctIndex: 1,
            },
            {
              id: 'r11-2',
              prompt: bi('What does “go straight” mean?', '“తిన్నగా వెళ్ళండి” అంటే అర్థం ఏమిటి?'),
              options: [bi('Move forward', 'ముందుకు వెళ్ళడం'), bi('Stop', 'ఆగిపోవడం'), bi('Go back', 'వెనుకకు వెళ్ళడం')],
              correctIndex: 0,
            },
            {
              id: 'r11-3',
              prompt: bi('Which direction does a compass needle always point?', 'దిక్సూచి సూది ఎప్పుడూ ఏ దిక్కును చూపుతుంది?'),
              options: [bi('North', 'ఉత్తరం'), bi('South', 'దక్షిణం'), bi('West', 'పడమర')],
              correctIndex: 0,
            },
          ],
        },
      },
    },
    {
      id: 's3',
      label: bi('Map Symbols & Tips (W3)', 'పట చిహ్నాలు & సూచనలు (W3)'),
      emoji: '🌳',
      block: {
        type: 'info-cards',
        title: bi(
          'Landmarks & Map Symbols Table (WB W3, pp. 181–183)',
          'గుర్తింపు ప్రదేశాలు & పట చిహ్నాల పట్టిక (WB W3)',
        ),
        subtitle: bi(
          'Fixed places help us find locations; simple symbols make maps easy to read.',
          'స్థిరమైన ప్రదేశాలు దారి తెలుపుతాయి; చిన్న చిహ్నాలు పటాన్ని సులభంగా చదవడానికి సహాయపడతాయి.',
        ),
        image: '/images/class3/evs/evs-l11-symbols.webp',
        cards: [
          {title: bi('House', 'ఇల్లు'), subtitle: bi('Home symbol on map', 'పటంలో ఇంటి గుర్తు'), emoji: '🏠'},
          {title: bi('School', 'పాఠశాల'), subtitle: bi('Important landmark', 'ముఖ్య గుర్తింపు ప్రదేశం'), emoji: '🏫'},
          {title: bi('Hospital (+)', 'ఆసుపత్రి (+)'), subtitle: bi('Red Cross symbol', 'ఎరుపు ప్లస్ గుర్తు'), emoji: '🏥'},
          {title: bi('Post Office', 'పోస్ట్ ఆఫీస్'), subtitle: bi('Letters & parcel service', 'ఉత్తరాలు & పార్సెల్ సేవ'), emoji: '📮'},
          {title: bi('Water Tank / Pump', 'వాటర్ ట్యాంక్ / చేతి పంపు'), subtitle: bi('Drinking water place', 'తాగునీటి స్థలం'), emoji: '🚰'},
          {title: bi('NOT a Landmark', 'ల్యాండ్‌మార్క్ కానిది'), subtitle: bi('Small movable item like a pencil', 'పెన్సిల్ వంటి చిన్న వస్తువులు'), emoji: '✏️'},
        ],
      },
    },
    {
      id: 's4',
      label: bi('WB Assessment', 'వర్క్‌బుక్ మూల్యాంకనం'),
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: bi(
          'Finding Our Way Assessment (WB pp. 188–189)',
          'దారి తెలుసుకుందాం మూల్యాంకనం (WB పుటలు 188–189)',
        ),
        image: '/images/class3/evs/evs-l11-cover.webp',
        questions: [
          {
            id: 'q1',
            prompt: bi('WB: A big tree, school or temple used to identify a route is a:', 'దారిని గుర్తించడానికి వాడే పెద్ద చెట్టు, పాఠశాల లేదా గుడిని ఏమంటారు?'),
            options: [bi('Toy', 'బొమ్మ'), bi('Landmark', 'గుర్తింపు ప్రదేశం (ల్యాండ్‌మార్క్)'), bi('Pencil', 'పెన్సిల్')],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: bi('WB: Which of the following is NOT a landmark?', 'క్రింది వాటిలో ల్యాండ్‌మార్క్ కానిది ఏది?'),
            options: [bi('Big banyan tree', 'పెద్ద మర్రి చెట్టు'), bi('Temple with blue gate', 'నీలం గేటు గల గుడి'), bi('Hospital', 'ఆసుపత్రి'), bi('Pencil', 'పెన్సిల్')],
            correctIndex: 3,
          },
          {
            id: 'q3',
            prompt: bi('WB: What is the purpose of map symbols?', 'పట చిహ్నాల (Map symbols) ఉద్దేశ్యం ఏమిటి?'),
            options: [bi('To hide places', 'ప్రదేశాలను దాచడానికి'), bi('To show places with simple signs', 'సాధారణ గుర్తులతో ప్రదేశాలను చూపడానికి'), bi('To colour paper', 'కాగితానికి రంగు వేయడానికి')],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: bi('WB: Which symbol stands for a Hospital on a map?', 'పటంలో ఆసుపత్రిని చూపే చిహ్నం ఏది?'),
            options: [bi('Blue wave', 'నీలి అల'), bi('Red cross (+)', 'ఎరుపు ప్లస్ గుర్తు (+)'), bi('Green dot', 'ఆకుపచ్చ చుక్క')],
            correctIndex: 1,
          },
          {
            id: 'q5',
            prompt: bi('WB: Symbols make a map:', 'చిహ్నాలు పటాన్ని ఎలా చేస్తాయి?'),
            options: [bi('Hard to read', 'చదవడానికి కష్టంగా'), bi('Easy to read', 'సులభంగా చదవగలిగేలా'), bi('Use more words', 'ఎక్కువ పదాలతో')],
            correctIndex: 1,
          },
          {
            id: 'q6',
            prompt: bi('TB: If you stand facing the rising Sun (East), what is on your LEFT?', 'ఉదయించే సూర్యుని (తూర్పు) వైపు తిరిగి నిలబడితే, మీ ఎడమవైపు ఏముంటుంది?'),
            options: [bi('North', 'ఉత్తరం'), bi('South', 'దక్షిణం'), bi('West', 'పడమర')],
            correctIndex: 0,
          },
          {
            id: 'q7',
            prompt: bi('WB: What does GPS stand for?', 'GPS పూర్తి రూపం ఏమిటి?'),
            options: [bi('Global Positioning System', 'గ్లోబల్ పొజిషనింగ్ సిస్టమ్'), bi('General Post Service', 'జనరల్ పోస్ట్ సర్వీస్'), bi('Green Park School', 'గ్రీన్ పార్క్ స్కూల్')],
            correctIndex: 0,
          },
        ],
      },
    },
  ],
};
