import {bi} from '../../lib/bilingual';
import type {TextbookLesson} from '../../types/textbook';

export const evsC3L07Tb: TextbookLesson = {
  id: 'evs-c3-l07',
  subject: 'evs',
  number: 'Lesson 7',
  title: bi('Shelters', 'నివాసాలు'),
  subtitle: bi(
    'AP SCERT Class 3 · Our Wonderful World',
    'AP SCERT 3వ తరగతి · మన అద్భుత ప్రపంచం',
  ),
  pages: 'TB pp. 154–181',
  focusBadge: bi(
    'Houses · Climates · Builders · Animal Homes',
    'ఇళ్ళు · వాతావరణాలు · నిర్మాణదారులు · జంతువుల నివాసాలు',
  ),
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: bi('Types of Houses', 'ఇళ్ళ రకాలు'),
      emoji: '🏠',
      card: {
        type: 'domain-map',
        title: bi(
          'Shelters, Kutcha & Pucca Houses (pp. 154–159)',
          'నివాసాలు, కచ్చా మరియు పక్కా ఇళ్ళు (పుటలు 154–159)',
        ),
        image: '/images/class3/evs/evs-l07-cover.webp',
        imageCaption: bi(
          'Lesson 7: Shelters — Types of Houses (TB p. 154)',
          'పాఠం 7: నివాసాలు — ఇళ్ళ రకాలు (పాఠ్యపుస్తకం పుట 154)',
        ),
        rows: [
          {
            domain: bi('What is a Shelter?', 'నివాసం అంటే ఏమిటి?'),
            activity: bi(
              'A shelter is a safe place where we live. It protects us from heat, rain, cold, wind and wild animals. It gives us safety, comfort, rest and a quiet place to study.',
              'మనం సురక్షితంగా నివసించే ప్రదేశమే నివాసం (ఇల్లు). ఇది ఎండ, వాన, చలి, గాలి మరియు క్రూర జంతువుల నుండి మనల్ని కాపాడుతుంది. మనకు భద్రత, విశ్రాంతి, సౌకర్యం మరియు చదువుకోవడానికి ప్రశాంతమైన స్థలాన్ని ఇస్తుంది.',
            ),
          },
          {
            domain: bi('6 Types of Houses (p. 156)', '6 రకాల ఇళ్ళు (పుట 156)'),
            activity: bi(
              'Hut, Tiled house, Shed, Mud house, Single-storey slab house, and Apartment (multi-storey building).',
              'గుడిసె (Hut), పెంకుటిల్లు (Tiled house), షెడ్ (Shed), మట్టి ఇల్లు (Mud house), డాబా ఇల్లు (Single-storey house), బహుళ అంతస్తుల భవనం / అపార్ట్‌మెంట్ (Apartment).',
            ),
          },
          {
            domain: bi('Kutcha Houses', 'కచ్చా ఇళ్ళు'),
            activity: bi(
              'Built with mud, straw, bamboo, palm leaves and tiles. They are weaker and do not last long during heavy rain or strong wind. Examples: hut, mud house.',
              'మట్టి, గడ్డి, వెదురు, తాటాకులు మరియు పెంకులతో నిర్మిస్తారు. ఇవి అంత బలంగా ఉండవు; భారీ వర్షాలు, గాలులకు త్వరగా దెబ్బతింటాయి. ఉదా: గుడిసె, మట్టి ఇల్లు.',
            ),
          },
          {
            domain: bi('Pucca Houses', 'పక్కా ఇళ్ళు'),
            activity: bi(
              'Built with bricks, cement, sand, stone and iron. They are very strong, safe and long-lasting. Examples: independent house, slab house, apartment.',
              'ఇటుకలు, సిమెంట్, ఇసుక, రాళ్ళు మరియు ఇనుముతో నిర్మిస్తారు. ఇవి చాలా బలంగా, సురక్షితంగా ఉండి ఎక్కువ కాలం నిలుస్తాయి. ఉదా: డాబా ఇల్లు, అపార్ట్‌మెంట్.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: bi('Houses by Climate', 'వాతావరణాన్ని బట్టి ఇళ్ళు'),
      emoji: '🧊',
      card: {
        type: 'domain-map',
        title: bi(
          'Houses in Different Climates & Regions (pp. 160–163)',
          'వివిధ వాతావరణాలు & ప్రాంతాలలోని ఇళ్ళు (పుటలు 160–163)',
        ),
        rows: [
          {
            domain: bi('Heavy Rain Regions (Kerala, Assam)', 'భారీ వర్షపు ప్రాంతాలు (కేరళ, అస్సాం)'),
            activity: bi(
              'Houses have sloping roofs so that heavy rainwater flows down easily and does not collect on top.',
              'భారీ వర్షపు నీరు పైకప్పుపై నిలవకుండా సులభంగా క్రిందికి జారిపోయేలా ఇళ్ళకు వాలుగా ఉండే పైకప్పులు (Sloping roofs) ఉంటాయి.',
            ),
          },
          {
            domain: bi('Cold / Polar Regions', 'చల్లని / మంచు ప్రాంతాలు'),
            activity: bi(
              'People build dome-shaped snow houses called Igloos using blocks of ice/snow. They keep warmth trapped inside.',
              'మంచు గడ్డలతో గుమ్మటం ఆకారంలో నిర్మించే ఇళ్ళను ఇగ్లూ (Igloo) అంటారు. ఇవి లోపలి వెచ్చదనాన్ని బయటకు పోకుండా ఉంచుతాయి.',
            ),
          },
          {
            domain: bi('Hot / Desert Regions', 'వేడి / ఎడారి ప్రాంతాలు'),
            activity: bi(
              'Mud houses with thick walls and small windows reduce outside heat and keep the rooms cool during summer.',
              'మందపాటి గోడలు, చిన్న కిటికీలు గల మట్టి ఇళ్ళు బయటి వేడిని లోపలికి రానివ్వకుండా ఇల్లు చల్లగా ఉండేలా చేస్తాయి.',
            ),
          },
          {
            domain: bi('Houseboats (Kerala, Kashmir)', 'హౌస్‌బోట్లు (కేరళ, కాశ్మీర్)'),
            activity: bi(
              'Wooden houses built on boats that float on lakes and backwaters. Families live in them and tourists enjoy staying there.',
              'సరస్సులు మరియు నీటి కాలువలపై తేలే పడవలపై కట్టిన చెక్క ఇళ్ళనే హౌస్‌బోట్లు అంటారు. వీటిలో కుటుంబాలు నివసిస్తాయి, పర్యాటకులు ఆనందిస్తారు.',
            ),
          },
          {
            domain: bi('Earthquake Regions (Japan)', 'భూకంప ప్రాంతాలు (జపాన్)'),
            activity: bi(
              'Lightweight wooden houses are flexible and withstand earthquakes better, keeping people safer from danger.',
              'చెక్క ఇళ్ళు తేలికగా, వంగే గుణం కలిగి ఉండటంతో భూకంపాలను బాగా తట్టుకుని ప్రజలను ప్రమాదం నుండి కాపాడతాయి.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: bi('Builders & Relief Camps', 'నిర్మాణదారులు & పునరావాస శిబిరాలు'),
      emoji: '⛺',
      card: {
        type: 'domain-map',
        title: bi(
          'Professions, Temporary Shelters & Homeless People (pp. 164–167)',
          'వృత్తులవారు, తాత్కాలిక నివాసాలు & నిరాశ్రయులు (పుటలు 164–167)',
        ),
        rows: [
          {
            domain: bi('People Who Build Our Houses', 'ఇల్లు నిర్మించడంలో సహాయపడేవారు'),
            activity: bi(
              'Architect draws the house plan. Mason builds walls with bricks & cement. Carpenter makes wooden doors & windows. Plumber fixes water pipes & taps. Electrician fits wires, lights & fans. Painter paints the walls.',
              'ఆర్కిటెక్ట్ (భవన రూపకర్త) ప్లాన్ గీస్తారు. తాపీమేస్త్రీ ఇటుకలు, సిమెంట్‌తో గోడలు కడతారు. వడ్రంగి చెక్క తలుపులు, కిటికీలు చేస్తారు. ప్లంబర్ నీటి పైపులు, కుళాయిలు బిగిస్తారు. ఎలక్ట్రీషియన్ వైర్లు, లైట్లు, ఫ్యాన్లు అమర్చుతారు. పెయింటర్ గోడలకు రంగులు వేస్తారు.',
            ),
          },
          {
            domain: bi('Temporary Shelters', 'తాత్కాలిక నివాసాలు'),
            activity: bi(
              'Tents, nomadic bullock-cart homes, and relief camps set up in schools or community halls in coastal AP during cyclones, floods and tsunamis. Volunteers give food, safe water, medicines and warm clothes.',
              'డేరాలు (Tents), సంచార జాతుల బండ్ల ఇళ్ళు మరియు కోస్తా ఆంధ్రలో తుఫానులు, వరదల సమయంలో పాఠశాలలు లేదా కల్యాణ మండపాలలో ఏర్పాటు చేసే పునరావాస శిబిరాలు. స్వచ్ఛంద సేవకులు ఆహారం, తాగునీరు, మందులు అందిస్తారు.',
            ),
          },
          {
            domain: bi('Homeless People (Raghava)', 'నిరాశ్రయులు (రాఘవ కుటుంబం)'),
            activity: bi(
              'Raghava’s family migrated to Vijayawada for work and had to stay under a flyover. Homeless families face rain, heat and safety risks — we should show kindness and support.',
              'పని కోసం విజయవాడకు వలస వచ్చిన రాఘవ కుటుంబం ఫ్లైఓవర్ క్రింద ఉండవలసి వచ్చింది. ఇల్లు లేనివారు ఎండ, వాన, భద్రతా సమస్యలను ఎదుర్కొంటారు — మనం వారికి దయతో సహకరించాలి.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: bi('Clean Home Story', 'శుభ్రమైన ఇల్లు కథ'),
      emoji: '🧹',
      card: {
        type: 'listen-story',
        title: bi(
          'Nakshatra’s Clean House & Habits (pp. 168–169)',
          'నక్షత్ర శుభ్రమైన ఇల్లు & మంచి అలవాట్లు (పుటలు 168–169)',
        ),
        prompts: [
          bi(
            'Do: Sweep and mop the floor daily, use a dustbin, cover food and drinking water, arrange books and toys neatly.',
            'చేయవలసినవి: రోజూ ఇల్లు ఊడ్చి తుడవాలి, చెత్తను చెత్తబుట్టలో వేయాలి, ఆహారం మరియు నీటిపై మూత పెట్టాలి, పుస్తకాలు మరియు బొమ్మలు సర్దుకోవాలి.',
          ),
          bi(
            'Don’t: Throw waste outside, scatter clothes or toys, spit in eating places, or leave water uncovered (causes mosquitoes & flies).',
            'చేయకూడనివి: చెత్తను బయట వేయకూడదు, బట్టలు/బొమ్మలు చిందరవందర చేయకూడదు, తినే చోట ఉమ్మకూడదు, నీటిని మూత లేకుండా ఉంచకూడదు (దోమలు, ఈగలు చేరతాయి).',
          ),
        ],
        story: [
          bi(
            'Nakshatra wakes up early every morning and helps her mother keep their home clean.',
            'నక్షత్ర రోజూ ఉదయాన్నే నిద్రలేచి, ఇల్లు శుభ్రం చేయడంలో తన అమ్మకు సహాయం చేస్తుంది.',
          ),
          bi(
            'She sweeps the floor, throws paper bits into the dustbin, and arranges her books neatly on the shelf.',
            'ఆమె నేలను ఊడ్చి, కాగితపు ముక్కలను చెత్తబుట్టలో వేసి, తన పుస్తకాలను అరలో చక్కగా సర్దుతుంది.',
          ),
          bi(
            'Her parents smile proudly and say: “A clean home is a happy and healthy home!”',
            'ఆమె తల్లిదండ్రులు గర్వంగా నవ్వుతూ “శుభ్రమైన ఇల్లే సంతోషకరమైన, ఆరోగ్యకరమైన ఇల్లు!” అంటారు.',
          ),
        ],
        questions: [
          {
            id: 'e7-st1',
            prompt: bi(
              'What good habit does Nakshatra follow every morning?',
              'నక్షత్ర ప్రతిరోజూ ఉదయం పాటించే మంచి అలవాటు ఏమిటి?',
            ),
            options: [
              {label: bi('Scattering her books', 'పుస్తకాలు పారేయడం')},
              {label: bi('Helping keep the house clean', 'ఇల్లు శుభ్రం చేయడంలో సహాయపడటం')},
              {label: bi('Leaving waste on the floor', 'చెత్తను నేలపై వేయడం')},
            ],
            correctIndex: 1,
          },
        ],
      },
    },
    {
      id: 'tb5',
      label: bi('Animal & Bird Homes', 'జంతువుల & పక్షుల నివాసాలు'),
      emoji: '🐦',
      card: {
        type: 'domain-map',
        title: bi(
          'Animal, Bird & Insect Shelters (pp. 170–177)',
          'జంతువులు, పక్షులు & కీటకాల నివాసాలు (పుటలు 170–177)',
        ),
        image: '/images/class3/evs/evs-l07-animals.webp',
        imageCaption: bi(
          'Animal, bird and insect shelters (TB p. 170)',
          'జంతువులు, పక్షులు & కీటకాల నివాసాలు (పాఠ్యపుస్తకం పుట 170)',
        ),
        rows: [
          {
            domain: bi('Domestic Animal Homes', 'పెంపుడు జంతువుల నివాసాలు'),
            activity: bi(
              'Horse → Stable | Dog → Kennel | Cow → Cow shed | Goat / Sheep → Pen / Sheep-fold | Hen → Coop.',
              'గుర్రం → గుర్రపుశాల (Stable) | కుక్క → కెనెల్ (Kennel) | ఆవు → ఆవుల షెడ్ (Cow shed) | మేక/గొర్రె → దొడ్డి (Pen) | కోడి → కోళ్ళ గూడు (Coop).',
            ),
          },
          {
            domain: bi('Wild Animal Homes', 'అడవి జంతువుల నివాసాలు'),
            activity: bi(
              'Rabbit → Burrow | Lion → Den | Monkey → Tree branches | Snake → Anthill / hole.',
              'కుందేలు → కలుగు / బొరియ (Burrow) | సింహం → గుహ (Den) | కోతి → చెట్టు కొమ్మలు (Tree) | పాము → పుట్ట / బొరియ.',
            ),
          },
          {
            domain: bi('Bird Nests', 'పక్షుల గూళ్ళు'),
            activity: bi(
              'Weaver bird weaves a hanging nest to protect its eggs from predators. Sparrow uses straw, grass and cotton. Woodpecker makes a hole in a tree trunk.',
              'గిజిగాడు పక్షి తనను మరియు గుడ్లను శత్రువుల నుండి కాపాడుకోవడానికి వేలాడే గూడును అల్లుతుంది. పిచ్చుక గడ్డి, దూదితో గూడు కడుతుంది. వడ్రంగిపిట్ట చెట్టు కాండంలో రంధ్రం చేసి ఉంటుంది.',
            ),
          },
          {
            domain: bi('Insect Homes', 'కీటకాల నివాసాలు'),
            activity: bi(
              'Honeybees → Beehive (made of wax cells to store honey) | Ants → Anthill.',
              'తేనెటీగలు → తేనెతుట్టె (తేనె దాచుకోవడానికి మైనపు అరలు) | చీమలు → చీమల పుట్ట.',
            ),
          },
          {
            domain: bi('Save the Sparrows!', 'పిచ్చుకలను కాపాడుదాం!'),
            activity: bi(
              'Sparrows are disappearing because of cell tower radiation, tree cutting (deforestation), pollution and loss of nesting spaces. Keep small water bowls and grain trays outside to help them!',
              'సెల్ టవర్ రేడియేషన్, చెట్ల నరికివేత, కాలుష్యం మరియు గూళ్ళు కట్టుకునే స్థలాలు లేకపోవడం వల్ల పిచ్చుకలు తగ్గిపోతున్నాయి. వాటి కోసం ఇంటి బయట చిన్న గిన్నెలలో నీరు, గింజలు ఉంచి కాపాడండి!',
            ),
          },
        ],
      },
    },
    {
      id: 'tb6',
      label: bi('Improve Your Learning', 'మీ అభ్యాసాన్ని మెరుగుపరచుకోండి'),
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: bi(
          'Improve Your Learning (TB pp. 178–181)',
          'మీ అభ్యాసాన్ని మెరుగుపరచుకోండి (పుటలు 178–181)',
        ),
        subtitle: bi(
          'Check what we learned about shelters!',
          'నివాసాల గురించి మనం నేర్చుకున్న విషయాలను తనిఖీ చేద్దాం!',
        ),
        items: [
          {
            kind: 'reveal-answer',
            id: 'e7-c1',
            number: 1,
            prompt: bi(
              'What is the shelter of a dog called? Which type of house is made of mud and straw?',
              'కుక్క నివాసాన్ని ఏమంటారు? మట్టి మరియు గడ్డితో కట్టే ఇల్లు ఏ రకం?',
            ),
            answer: bi(
              'Dog shelter: Kennel. House made of mud and straw: Kutcha house.',
              'కుక్క నివాసం: కెనెల్ (Kennel). మట్టి, గడ్డితో కట్టే ఇల్లు: కచ్చా ఇల్లు (Kutcha house).',
            ),
          },
          {
            kind: 'reveal-answer',
            id: 'e7-c2',
            number: 2,
            prompt: bi(
              'Name temporary shelters used during cyclones and floods in Andhra Pradesh.',
              'ఆంధ్రప్రదేశ్‌లో తుఫానులు, వరదల సమయంలో ఉపయోగించే తాత్కాలిక నివాసాల పేర్లు చెప్పండి.',
            ),
            answer: bi(
              'Tents, relief camps set up in school buildings, and community halls.',
              'డేరాలు (Tents), పాఠశాల భవనాలలో మరియు కల్యాణ మండపాలలో ఏర్పాటు చేసే పునరావాస శిబిరాలు.',
            ),
          },
          {
            kind: 'reveal-answer',
            id: 'e7-c3',
            number: 3,
            prompt: bi(
              'Why are wooden houses built in earthquake-prone areas like Japan?',
              'జపాన్ వంటి భూకంపాలు వచ్చే ప్రాంతాలలో చెక్క ఇళ్ళను ఎందుకు కడతారు?',
            ),
            answer: bi(
              'Wooden houses are light and flexible, so they withstand earthquakes better and keep people safer.',
              'చెక్క ఇళ్ళు తేలికగా, వంగే గుణం కలిగి ఉండటంతో భూకంపాలను బాగా తట్టుకుని ప్రజలను సురక్షితంగా ఉంచుతాయి.',
            ),
          },
          {
            kind: 'reveal-answer',
            id: 'e7-c4',
            number: 4,
            prompt: bi(
              'How can we protect sparrows near our home?',
              'మన ఇంటి దగ్గర ఉన్న పిచ్చుకలను మనం ఎలా కాపాడవచ్చు?',
            ),
            answer: bi(
              'By placing bowls of clean water and grains, planting trees, and avoiding excess noise and pollution.',
              'నీరు మరియు గింజలు గిన్నెలలో ఉంచడం, చెట్లు నాటడం, శబ్ద/వాయు కాలుష్యాన్ని తగ్గించడం ద్వారా కాపాడవచ్చు.',
            ),
          },
        ],
      },
    },
  ],
};

export const evsC3L08Tb: TextbookLesson = {
  id: 'evs-c3-l08',
  subject: 'evs',
  number: 'Lesson 8',
  title: bi('Means of Transport', 'రవాణా సాధనాలు'),
  subtitle: bi(
    'AP SCERT Class 3 · Our Wonderful World',
    'AP SCERT 3వ తరగతి · మన అద్భుత ప్రపంచం',
  ),
  pages: 'TB pp. 182–203',
  focusBadge: bi(
    'Road · Rail · Air · Water · Safety',
    'రోడ్డు · రైలు · వాయు · జల · భద్రత',
  ),
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: bi('Road & Safety', 'రోడ్డు రవాణా & భద్రత'),
      emoji: '🚦',
      card: {
        type: 'domain-map',
        title: bi(
          'Road Transport, Traffic Rules & Clean Fuel (pp. 182–191)',
          'రోడ్డు రవాణా, ట్రాఫిక్ నియమాలు & శుభ్రమైన ఇంధనం (పుటలు 182–191)',
        ),
        image: '/images/class3/evs/evs-l08-cover.webp',
        imageCaption: bi(
          'Lesson 8: Means of Transport (TB p. 182)',
          'పాఠం 8: రవాణా సాధనాలు (పాఠ్యపుస్తకం పుట 182)',
        ),
        rows: [
          {
            domain: bi('Road Vehicles', 'రోడ్డు వాహనాలు'),
            activity: bi(
              'Modern: bus, car, auto-rickshaw, bicycle, motorbike, lorry, tractor. Traditional: bullock cart, horse cart, donkey, palanquin.',
              'ఆధునిక: బస్సు, కారు, ఆటో, సైకిల్, మోటార్‌బైక్, లారీ, ట్రాక్టర్. సంప్రదాయ: ఎడ్లబండి, గుర్రపుబండి, గాడిద, పల్లకి.',
            ),
          },
          {
            domain: bi('Biggest Bus Stand in AP', 'ఆంధ్రప్రదేశ్‌లో అతిపెద్ద బస్టాండ్'),
            activity: bi(
              'Pandit Nehru Bus Station (PNBS) in Vijayawada is the biggest bus station in Andhra Pradesh.',
              'విజయవాడలోని పండిట్ నెహ్రూ బస్ స్టేషన్ (PNBS) ఆంధ్రప్రదేశ్‌లోనే అతిపెద్ద బస్టాండ్.',
            ),
          },
          {
            domain: bi('Traffic Lights & Road Signs (p. 188)', 'ట్రాఫిక్ సిగ్నల్స్ & గుర్తులు (పుట 188)'),
            activity: bi(
              'Red = STOP | Yellow = WAIT / GET READY | Green = GO. Always cross the road at the Zebra Crossing after looking right, left and right again!',
              'ఎరుపు = ఆగు (STOP) | పసుపు = వేచి చూడు / సిద్ధంగా ఉండు (WAIT) | ఆకుపచ్చ = వెళ్ళు (GO). జీబ్రా క్రాసింగ్ వద్ద కుడి, ఎడమ, మళ్ళీ కుడివైపు చూసి రోడ్డు దాటాలి!',
            ),
          },
          {
            domain: bi('Fuel vs Non-Fuel & Eco Vehicles', 'ఇంధన / ఇంధన రహిత & పర్యావరణ మిత్ర వాహనాలు'),
            activity: bi(
              'Non-fuel: bicycle, bullock cart (zero smoke!). Fuel: car, bus, bike. CNG buses, electric cars and electric trains reduce air pollution.',
              'ఇంధనం లేనివి: సైకిల్, ఎడ్లబండి (పొగ రాదు!). ఇంధన వాహనాలు: కారు, బస్సు, బైక్. CNG బస్సులు, ఎలక్ట్రిక్ కార్లు, ఎలక్ట్రిక్ రైళ్ళు వాయు కాలుష్యాన్ని తగ్గిస్తాయి.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: bi('Rail, Air & Water', 'రైలు, వాయు & జల రవాణా'),
      emoji: '✈️',
      card: {
        type: 'domain-map',
        title: bi(
          'Rail, Air, Water & Special Purpose Vehicles (pp. 192–201)',
          'రైలు, వాయు, జల & ప్రత్యేక అవసరాల వాహనాలు (పుటలు 192–201)',
        ),
        image: '/images/class3/evs/evs-l08-signals.webp',
        imageCaption: bi(
          'Road signs & traffic safety signals (TB p. 190)',
          'రోడ్డు గుర్తులు & ట్రాఫిక్ భద్రతా సిగ్నల్స్ (పాఠ్యపుస్తకం పుట 190)',
        ),
        rows: [
          {
            domain: bi('Rail Transport', 'రైలు రవాణా'),
            activity: bi(
              'Passenger trains, Express trains (faster, fewer stops), Goods trains (heavy cargo like coal), and Metro trains. Largest AP station: Vijayawada Junction. Fastest train: Vande Bharat. Longest route: Vivek Express (Dibrugarh to Kanyakumari, ~4,200 km).',
              'ప్యాసింజర్ రైలు, ఎక్స్‌ప్రెస్ రైలు (తక్కువ స్టాపులు, వేగం), గూడ్స్ రైలు (బొగ్గు వంటి భారీ సరుకులు), మెట్రో రైలు. ఏపీలో అతిపెద్ద స్టేషన్: విజయవాడ జంక్షన్. అత్యంత వేగవంతమైనది: వందే భారత్. అత్యంత పొడవైన మార్గం: వివేక్ ఎక్స్‌ప్రెస్ (~4,200 కి.మీ).',
            ),
          },
          {
            domain: bi('Air Transport (Fastest)', 'వాయు రవాణా (అత్యంత వేగవంతమైనది)'),
            activity: bi(
              'Aeroplane and helicopter. 6 AP airports: Vijayawada, Visakhapatnam, Tirupati, Rajahmundry, Kadapa, Kurnool. The Wright brothers invented the aeroplane in 1903.',
              'విమానం మరియు హెలికాప్టర్. ఏపీలోని 6 విమానాశ్రయాలు: విజయవాడ, విశాఖపట్నం, తిరుపతి, రాజమండ్రి, కడప, కర్నూలు. 1903లో రైట్ సోదరులు విమానాన్ని కనిపెట్టారు.',
            ),
          },
          {
            domain: bi('Water Transport', 'జల రవాణా'),
            activity: bi(
              'Boats sail on rivers and lakes; large ships carry people and heavy goods across seas and oceans. Major AP ports: Visakhapatnam, Kakinada, Krishnapatnam & Gangavaram.',
              'నదులు, సరస్సులలో పడవలు; సముద్రాలలో ప్రజలను, భారీ సరుకులను తీసుకెళ్ళడానికి ఓడలు ఉపయోగిస్తారు. ఏపీ ప్రధాన ఓడరేవులు: విశాఖపట్నం, కాకినాడ, కృష్ణపట్నం, గంగవరం.',
            ),
          },
          {
            domain: bi('Special Vehicles & Technology', 'ప్రత్యేక వాహనాలు & సాంకేతికత'),
            activity: bi(
              'Ambulance (108 — give way when siren rings!), Fire Engine, Police jeep, Garbage truck, School bus. Modern transport uses GPS tracking, sensor signals and online ticket booking.',
              'అంబులెన్స్ (108 — సైరన్ వింటే వెంటనే దారి ఇవ్వాలి!), ఫైర్ ఇంజిన్, పోలీసు జీపు, చెత్త ట్రక్కు, స్కూల్ బస్సు. ఆధునిక రవాణాలో GPS, సెన్సార్ సిగ్నల్స్, ఆన్‌లైన్ టికెట్ బుకింగ్ ఉన్నాయి.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: bi('Civic Habits Story', 'మంచి ప్రయాణపు అలవాట్లు'),
      emoji: '🚆',
      card: {
        type: 'listen-story',
        title: bi(
          'Meena & Aman’s Good Civic Habits (TB & WB)',
          'మీనా & అమన్ మంచి పౌర అలవాట్లు',
        ),
        prompts: [
          bi(
            'Always stand in a queue to board a bus or train safely.',
            'బస్సు లేదా రైలు ఎక్కేటప్పుడు సురక్షితంగా క్యూలో నిలబడాలి.',
          ),
          bi(
            'Keep your ticket safe, sit properly, use dustbins, and follow traffic lights even on an empty road.',
            'టికెట్ జాగ్రత్తగా ఉంచుకోవాలి, సీట్లో సరిగ్గా కూర్చోవాలి, చెత్తబుట్ట వాడాలి, రోడ్డు ఖాళీగా ఉన్నా ట్రాఫిక్ సిగ్నల్స్ పాటించాలి.',
          ),
        ],
        story: [
          bi(
            'Aman was riding with his mother when the traffic light turned red on an empty road.',
            'అమన్ తన అమ్మతో వెళుతున్నప్పుడు, ఖాళీ రోడ్డుపై ట్రాఫిక్ లైట్ ఎరుపు రంగులోకి మారింది.',
          ),
          bi(
            'His mother still stopped the vehicle because following traffic rules keeps everyone safe.',
            'ట్రాఫిక్ నియమాలు పాటించడం అందరి భద్రత కోసం కాబట్టి ఆమె వాహనాన్ని ఆపింది.',
          ),
          bi(
            'Later, Meena boarded a train by waiting in a queue, keeping her ticket safe, and throwing wrappers in the dustbin.',
            'తర్వాత మీనా క్యూలో నిలబడి రైలు ఎక్కింది, టికెట్ జాగ్రత్తగా ఉంచుకుంది, చెత్తను చెత్తబుట్టలో వేసింది.',
          ),
        ],
        questions: [
          {
            id: 'e8-st1',
            prompt: bi(
              'Why should we stand in a queue while boarding a bus or train?',
              'బస్సు లేదా రైలు ఎక్కేటప్పుడు మనం క్యూలో ఎందుకు నిలబడాలి?',
            ),
            options: [
              {label: bi('To push others', 'ఇతరులను తోయడానికి')},
              {label: bi('To board safely and in order', 'సురక్షితంగా, క్రమపద్ధతిలో ఎక్కడానికి')},
              {label: bi('To miss the train', 'రైలు మిస్ అవ్వడానికి')},
            ],
            correctIndex: 1,
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: bi('Improve Your Learning', 'మీ అభ్యాసాన్ని మెరుగుపరచుకోండి'),
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: bi(
          'Improve Your Learning (TB pp. 202–203)',
          'మీ అభ్యాసాన్ని మెరుగుపరచుకోండి (పుటలు 202–203)',
        ),
        subtitle: bi(
          'Test your knowledge of transport!',
          'రవాణా సాధనాలపై మీ జ్ఞానాన్ని పరీక్షించుకోండి!',
        ),
        items: [
          {
            kind: 'mcq',
            id: 'e8-c1',
            number: 1,
            prompt: bi(
              'Raju wants to travel to a nearby village. Which transport is most suitable?',
              'రాజు దగ్గరలోని గ్రామానికి వెళ్ళాలనుకుంటున్నాడు. ఏ రవాణా సాధనం సరైనది?',
            ),
            options: [
              {label: bi('A) Aeroplane', 'ఎ) విమానం')},
              {label: bi('B) Bus', 'బి) బస్సు')},
              {label: bi('C) Ship', 'సి) ఓడ')},
              {label: bi('D) Helicopter', 'డి) హెలికాప్టర్')},
            ],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e8-c2',
            number: 2,
            prompt: bi(
              'Which transport carries heavy goods like coal?',
              'బొగ్గు వంటి భారీ సరుకులను ఏ రవాణా సాధనం మోస్తుంది?',
            ),
            options: [
              {label: bi('A) Bicycle', 'ఎ) సైకిల్')},
              {label: bi('B) Goods train', 'బి) గూడ్స్ రైలు')},
              {label: bi('C) Car', 'సి) కారు')},
              {label: bi('D) Scooter', 'డి) స్కూటర్')},
            ],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'e8-c3',
            number: 3,
            prompt: bi(
              'Classify into fuel and non-fuel vehicles: Car, Bicycle, Bus, Bullock cart.',
              'ఇంధన మరియు ఇంధన రహిత వాహనాలుగా వర్గీకరించండి: కారు, సైకిల్, బస్సు, ఎడ్లబండి.',
            ),
            answer: bi(
              'Fuel vehicles: Car, Bus. Non-fuel vehicles: Bicycle, Bullock cart.',
              'ఇంధన వాహనాలు: కారు, బస్సు. ఇంధన రహిత వాహనాలు: సైకిల్, ఎడ్లబండి.',
            ),
          },
        ],
      },
    },
  ],
};

export const evsC3L09Tb: TextbookLesson = {
  id: 'evs-c3-l09',
  subject: 'evs',
  number: 'Lesson 9',
  title: bi('Ways We Communicate', 'సమాచార మార్గాలు'),
  subtitle: bi(
    'AP SCERT Class 3 · Our Wonderful World',
    'AP SCERT 3వ తరగతి · మన అద్భుత ప్రపంచం',
  ),
  pages: 'TB pp. 204–219',
  focusBadge: bi(
    'Old vs Modern · Phone Journey · Safety',
    'పాత & ఆధునిక · ఫోన్ ప్రయాణం · భద్రత',
  ),
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: bi('Olden vs Modern', 'పాత కాలం vs ఆధునిక కాలం'),
      emoji: '📯',
      card: {
        type: 'domain-map',
        title: bi(
          'Communication — Past to Present (pp. 204–213)',
          'సమాచార మార్పిడి — గతం నుండి నేటి వరకు (పుటలు 204–213)',
        ),
        image: '/images/class3/evs/evs-l09-cover.webp',
        imageCaption: bi(
          'Lesson 9: Ways We Communicate (TB p. 204)',
          'పాఠం 9: సమాచార మార్గాలు (పాఠ్యపుస్తకం పుట 204)',
        ),
        rows: [
          {
            domain: bi('What is Communication?', 'భావవ్యక్తీకరణ (సమాచార మార్పిడి) అంటే?'),
            activity: bi(
              'Sharing our ideas, information, feelings and news with others. Speaking is the main way; body language like smiling, nodding and waving also shares messages.',
              'మన ఆలోచనలు, సమాచారం, భావాలు, వార్తలను ఇతరులతో పంచుకోవడం. మాట్లాడటం ప్రధాన మార్గం; నవ్వడం, తల ఊపడం, చేయి ఊపడం వంటి హావభావాలు కూడా సమాచారాన్ని అందిస్తాయి.',
            ),
          },
          {
            domain: bi('Olden Days', 'పాత కాలం పద్ధతులు'),
            activity: bi(
              'Body gestures, cave paintings, symbols, drum beats, smoke and fire signals, pigeons, letters and face-to-face meetings.',
              'హావభావాలు, గుహ చిత్రాలు, గుర్తులు, డప్పు శబ్దాలు, పొగ/మంట సంకేతాలు, పావురాలు, ఉత్తరాలు మరియు నేరుగా కలుసుకోవడం.',
            ),
          },
          {
            domain: bi('Modern Days', 'ఆధునిక కాలం పద్ధతులు'),
            activity: bi(
              'Phones, television, radio, newspapers, books, email, satellites, video calls and emojis — fast and worldwide!',
              'ఫోన్లు, టీవీ, రేడియో, వార్తాపత్రికలు, పుస్తకాలు, ఈమెయిల్, ఉపగ్రహాలు, వీడియో కాల్స్, ఎమోజీలు — వేగంగా ప్రపంచమంతా చేరుతాయి!',
            ),
          },
          {
            domain: bi('Journey of the Phone (pp. 210–213)', 'ఫోన్ ప్రయాణం (పుటలు 210–213)'),
            activity: bi(
              '1) Wired Landline → 2) Public STD/PCO Booth → 3) Mobile Phone → 4) Smartphone (calls, messages, photos, video calls, internet & apps). Alexander Graham Bell invented the telephone in 1876.',
              '1) వైరు ఉన్న ల్యాండ్‌లైన్ → 2) పబ్లిక్ STD/PCO బూత్ → 3) మొబైల్ ఫోన్ → 4) స్మార్ట్‌ఫోన్ (కాల్స్, సందేశాలు, ఫోటోలు, వీడియో కాల్స్, ఇంటర్నెట్ & యాప్‌లు). 1876లో అలెగ్జాండర్ గ్రాహమ్ బెల్ టెలిఫోన్‌ను కనిపెట్టారు.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: bi('Types & Online Safety', 'రకాలు & ఆన్‌లైన్ భద్రత'),
      emoji: '📱',
      card: {
        type: 'domain-map',
        title: bi(
          'Types of Communication & Safety Rules (pp. 214–217)',
          'సమాచార రకాలు & భద్రతా నియమాలు (పుటలు 214–217)',
        ),
        rows: [
          {
            domain: bi('Direct vs Indirect', 'ప్రత్యక్ష vs పరోక్ష'),
            activity: bi(
              'Direct: talking face-to-face or on a live phone call. Indirect: TV news, newspaper, postcard, letter, email. Even a scarecrow sends a warning signal to birds!',
              'ప్రత్యక్షం: నేరుగా లేదా ఫోన్‌లో మాట్లాడటం. పరోక్షం: టీవీ వార్తలు, వార్తాపత్రిక, పోస్ట్‌కార్డ్, ఉత్తరం, ఈమెయిల్. పొలంలో దిష్టిబొమ్మ కూడా పక్షులకు హెచ్చరిక సందేశాన్ని పంపుతుంది!',
            ),
          },
          {
            domain: bi('Visual Communication', 'దృశ్య సమాచార మార్పిడి'),
            activity: bi(
              'Sharing messages through things we SEE: traffic signals, classroom charts, road signs, waving hand, smiling/sad emojis.',
              'మనం చూసి అర్థం చేసుకునే సంకేతాలు: ట్రాఫిక్ సిగ్నల్స్, తరగతి గది చార్టులు, రోడ్డు గుర్తులు, చేయి ఊపడం, నవ్వు/బాధ ఎమోజీలు.',
            ),
          },
          {
            domain: bi('Auditory & Verbal', 'శ్రవణ & మౌఖిక సమాచారం'),
            activity: bi(
              'Auditory (heard): school bell ringing, ambulance siren, whistle. Verbal (words): talking and listening with words.',
              'శ్రవణ (వినేది): స్కూల్ బెల్ మోగడం, అంబులెన్స్ సైరన్, ఈల శబ్దం. మౌఖికం (పదాలు): పదాలతో మాట్లాడటం మరియు వినడం.',
            ),
          },
          {
            domain: bi('Phone & Internet Safety (p. 214)', 'ఫోన్ & ఇంటర్నెట్ భద్రత (పుట 214)'),
            activity: bi(
              'Do NOT share your name, address, photos or passwords with strangers. Talk politely and use phones or internet only with parents’ or teachers’ guidance.',
              'అపరిచితులతో మీ పేరు, చిరునామా, ఫోటోలు లేదా పాస్‌వర్డ్‌లను పంచుకోకూడదు. మర్యాదగా మాట్లాడండి; తల్లిదండ్రులు లేదా ఉపాధ్యాయుల పర్యవేక్షణలోనే ఫోన్, ఇంటర్నెట్ వాడండి.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: bi('Nandini’s Day Story', 'నందిని రోజు కథ'),
      emoji: '🔔',
      card: {
        type: 'listen-story',
        title: bi(
          'Communication Is Everywhere! (WB W4 Story)',
          'భావవ్యక్తీకరణ ప్రతిచోటా ఉంది! (వర్క్‌బుక్ కథ)',
        ),
        prompts: [
          bi(
            'Notice how Nandini uses words, TV, traffic lights and the school bell in one day.',
            'నందిని ఒకే రోజులో పదాలు, టీవీ, ట్రాఫిక్ లైట్లు, స్కూల్ బెల్‌ను ఎలా ఉపయోగించిందో గమనించండి.',
          ),
        ],
        story: [
          bi(
            'One day Nandini met her friend and talked happily face-to-face using words.',
            'ఒకరోజు నందిని తన స్నేహితురాలిని కలిసి, నేరుగా మాటలతో సంతోషంగా మాట్లాడింది.',
          ),
          bi(
            'At home she watched TV news and saw traffic signals guiding vehicles on the street.',
            'ఇంటికి వెళ్ళాక టీవీ వార్తలు చూసింది; వీధిలో వాహనాలకు దారి చూపే ట్రాఫిక్ సిగ్నల్స్ చూసింది.',
          ),
          bi(
            'The next morning she heard the school bell ring — the signal for class to begin! Moral: We communicate through words, signs, sounds and pictures.',
            'మరుసటి ఉదయం పాఠశాల బెల్ మోగడం విన్నది — తరగతి మొదలయ్యే సంకేతం! నీతి: మనం పదాలు, గుర్తులు, శబ్దాలు, చిత్రాల ద్వారా సమాచారం పంచుకుంటాము.',
          ),
        ],
        questions: [
          {
            id: 'e9-st1',
            prompt: bi(
              'A school bell rings and students go to class. Which type of communication is this?',
              'స్కూల్ బెల్ మోగగానే విద్యార్థులు తరగతికి వెళ్ళారు. ఇది ఏ రకమైన సమాచార మార్పిడి?',
            ),
            options: [
              {label: bi('Visual communication', 'దృశ్య సమాచార మార్పిడి')},
              {label: bi('Auditory communication', 'శ్రవణ సమాచార మార్పిడి')},
              {label: bi('Drawing', 'బొమ్మ గీయడం')},
            ],
            correctIndex: 1,
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: bi('Improve Your Learning', 'మీ అభ్యాసాన్ని మెరుగుపరచుకోండి'),
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: bi(
          'Improve Your Learning (TB pp. 218–219)',
          'మీ అభ్యాసాన్ని మెరుగుపరచుకోండి (పుటలు 218–219)',
        ),
        subtitle: bi(
          'Check ways we communicate!',
          'సమాచార మార్గాలపై మీ అవగాహనను పరీక్షించుకోండి!',
        ),
        items: [
          {
            kind: 'mcq',
            id: 'e9-c1',
            number: 1,
            prompt: bi(
              'Which of the following is a modern communication tool?',
              'క్రింది వాటిలో ఆధునిక సమాచార సాధనం ఏది?',
            ),
            options: [
              {label: bi('A) Drum', 'ఎ) డప్పు')},
              {label: bi('B) Smoke signal', 'బి) పొగ సంకేతం')},
              {label: bi('C) Mobile phone', 'సి) మొబైల్ ఫోన్')},
              {label: bi('D) Fire signal', 'డి) మంట సంకేతం')},
            ],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'e9-c2',
            number: 2,
            prompt: bi(
              'Which is an example of verbal communication?',
              'మౌఖిక సమాచార మార్పిడికి ఉదాహరణ ఏది?',
            ),
            options: [
              {label: bi('A) Smiling', 'ఎ) నవ్వడం')},
              {label: bi('B) Talking', 'బి) మాట్లాడటం')},
              {label: bi('C) Waving', 'సి) చేయి ఊపడం')},
              {label: bi('D) Nodding', 'డి) తల ఊపడం')},
            ],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'e9-c3',
            number: 3,
            prompt: bi(
              'Identify visual and auditory: A) School bell  B) Traffic signal.',
              'దృశ్య మరియు శ్రవణ సమాచారాలను గుర్తించండి: ఎ) స్కూల్ బెల్  బి) ట్రాఫిక్ సిగ్నల్.',
            ),
            answer: bi(
              'A) School bell = Auditory (heard). B) Traffic signal = Visual (seen).',
              'ఎ) స్కూల్ బెల్ = శ్రవణ (వినేది). బి) ట్రాఫిక్ సిగ్నల్ = దృశ్య (చూసేది).',
            ),
          },
        ],
      },
    },
  ],
};

export const evsC3L10Tb: TextbookLesson = {
  id: 'evs-c3-l10',
  subject: 'evs',
  number: 'Lesson 10',
  title: bi('Games We Play', 'మనం ఆడే ఆటలు'),
  subtitle: bi(
    'AP SCERT Class 3 · Our Wonderful World',
    'AP SCERT 3వ తరగతి · మన అద్భుత ప్రపంచం',
  ),
  pages: 'TB pp. 220–241',
  focusBadge: bi(
    'Indoor · Outdoor · Traditional · Team Spirit',
    'ఇంటిలో · బయట · సంప్రదాయ · జట్టు స్ఫూర్తి',
  ),
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: bi('Outdoor, Indoor & Local', 'బయట, ఇంటిలో & స్థానిక ఆటలు'),
      emoji: '⚽',
      card: {
        type: 'domain-map',
        title: bi(
          'Types of Games & Traditional Sports (pp. 220–231)',
          'ఆటల రకాలు & సంప్రదాయ క్రీడలు (పుటలు 220–231)',
        ),
        image: '/images/class3/evs/evs-l10-cover.webp',
        imageCaption: bi(
          'Lesson 10: Games We Play (TB p. 220)',
          'పాఠం 10: మనం ఆడే ఆటలు (పాఠ్యపుస్తకం పుట 220)',
        ),
        rows: [
          {
            domain: bi('Outdoor Games', 'బయట ఆడే ఆటలు (Outdoor)'),
            activity: bi(
              'Played in open fields/playgrounds: Kho-Kho, Kabaddi, Football, Cricket, Tennis, Basketball, Skipping, Sack race, Hop & jump. Keep us strong, active & happy!',
              'బయట మైదానాలలో ఆడేవి: ఖో-ఖో, కబడ్డీ, ఫుట్‌బాల్, క్రికెట్, టెన్నిస్, బాస్కెట్‌బాల్, తాడాట (స్కిప్పింగ్), గోతం ఆట, ఒంగుడు దూకుడు. ఇవి మనల్ని బలంగా, చురుగ్గా ఉంచుతాయి!',
            ),
          },
          {
            domain: bi('Kabaddi & Tennikoit', 'కబడ్డీ & టెన్నికోయిట్'),
            activity: bi(
              'Kabaddi: traditional sport of AP, 2 teams of 7 players each, needs no costly equipment, builds strength & stamina. Tennikoit (ring tennis): rubber ring over a net like badminton, 21 points wins.',
              'కబడ్డీ: ఏపీ సంప్రదాయ ఆట, జట్టుకు 7 మంది ఆటగాళ్ళు, ఖరీదైన సామాగ్రి అవసరం లేదు, బలం & సహనం పెరుగుతాయి. టెన్నికోయిట్ (రింగ్ టెన్నిస్): వల పైగా రబ్బరు రింగ్‌తో ఆడతారు, 21 పాయింట్లు గెలిస్తే విజయం.',
            ),
          },
          {
            domain: bi('Indoor Games', 'ఇంటిలో ఆడే ఆటలు (Indoor)'),
            activity: bi(
              'Chess, Carroms, Ludo, Snakes & Ladders, Ashta Chamma, Tic-tac-toe. They improve concentration, patience and careful decision-making.',
              'చెస్ (చదరంగం), క్యారమ్స్, లూడో, వైకుంఠపాళి, అష్టాచెమ్మా, దాడి. ఇవి ఏకాగ్రత, ఓర్పు మరియు ఆలోచించి నిర్ణయాలు తీసుకునే శక్తిని పెంచుతాయి.',
            ),
          },
          {
            domain: bi('Local & Traditional Games', 'స్థానిక & సంప్రదాయ ఆటలు'),
            activity: bi(
              'Vamana Guntalu, Thokkudu Billa, Edu Penkulaata, Kothi-Kommachi, Bongarala aata, Puli-Meka, Mukku Gille aata. Karra Saamu is a traditional stick martial art of AP & Telangana.',
              'వామన గుంటలు, తొక్కుడు బిళ్ళ, ఏడు పెంకులాట, కోతి-కొమ్మచ్చి, బొంగరాల ఆట, పులి-మేక, ముక్కు గిల్లే ఆట. కర్రసాము ఏపీ & తెలంగాణల సంప్రదాయ కర్ర యుద్ధ కళ.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: bi('Champions & Inclusion', 'ఛాంపియన్లు & సమానత్వం'),
      emoji: '🏅',
      card: {
        type: 'domain-map',
        title: bi(
          'Benefits, Champions & Team Spirit (pp. 232–239)',
          'ప్రయోజనాలు, ఛాంపియన్లు & జట్టు స్ఫూర్తి (పుటలు 232–239)',
        ),
        image: '/images/class3/evs/evs-l10-champions.webp',
        imageCaption: bi(
          'Indian sports champions (TB p. 232)',
          'భారత క్రీడా ఛాంపియన్లు (పాఠ్యపుస్తకం పుట 232)',
        ),
        rows: [
          {
            domain: bi('Sports Champions (pp. 232–234)', 'భారత క్రీడా ఛాంపియన్లు (పుటలు 232–234)'),
            activity: bi(
              'P.V. Sindhu (Badminton), Dommaraju Gukesh (Chess), Smriti Mandhana (Cricket), Neeraj Chopra (Javelin Throw).',
              'పి.వి. సింధు (బ్యాడ్మింటన్), దొమ్మరాజు గుకేష్ (చెస్), స్మృతి మంధాన (క్రికెట్), నీరజ్ చోప్రా (జావెలిన్ త్రో).',
            ),
          },
          {
            domain: bi('India’s World Cup Wins (p. 234)', 'భారత ప్రపంచ కప్ విజయాలు (పుట 234)'),
            activity: bi(
              'India won the ICC Men’s T20 World Cup 2026 and the ICC Women’s ODI World Cup (Nov 2025, Navi Mumbai) defeating South Africa by 52 runs!',
              'భారత్ 2026 ICC పురుషుల T20 ప్రపంచ కప్ మరియు 2025 నవంబర్‌లో నవీ ముంబైలో దక్షిణాఫ్రికాను 52 పరుగుల తేడాతో ఓడించి మహిళల ODI ప్రపంచ కప్ గెలుచుకుంది!',
            ),
          },
          {
            domain: bi('Screen Time & Sports for All', 'స్క్రీన్ టైమ్ & అందరికీ క్రీడలు'),
            activity: bi(
              'Limit mobile/TV screen time and play outdoors every day. Boys and girls can play all games equally; adapted games include children with special needs.',
              'మొబైల్/టీవీ చూసే సమయాన్ని తగ్గించి రోజూ బయట ఆడుకోవాలి. బాలురు, బాలికలు అన్ని ఆటలను సమానంగా ఆడవచ్చు; ప్రత్యేక అవసరాలు గల పిల్లల కోసం అనుకూల ఆటలు ఉన్నాయి.',
            ),
          },
          {
            domain: bi('Rules, Team Spirit & Olympics', 'నియమాలు, జట్టు స్ఫూర్తి & ఒలింపిక్స్'),
            activity: bi(
              'Rules make games fair for everyone. Accepting victory or defeat without arguing shows good sportsmanship. The Olympics promote friendship and peace across countries.',
              'నియమాలు ఆటలను అందరికీ న్యాయబద్ధంగా చేస్తాయి. గెలుపు ఓటములను వాదించకుండా అంగీకరించడమే క్రీడా స్ఫూర్తి. ఒలింపిక్స్ దేశాల మధ్య స్నేహం మరియు సహకారాన్ని పెంచుతాయి.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: bi('Team Spirit Story', 'జట్టు స్ఫూర్తి కథ'),
      emoji: '🤝',
      card: {
        type: 'listen-story',
        title: bi(
          'Charan’s Kabaddi Match (WB W6 Story)',
          'చరణ్ కబడ్డీ మ్యాచ్ (వర్క్‌బుక్ కథ)',
        ),
        prompts: [
          bi(
            'Good sportsmanship means working together, helping teammates, and clapping for winners.',
            'కలిసి ఆడటం, జట్టుకు సహాయం చేయడం, విజేతలను అభినందించడమే మంచి క్రీడా స్ఫూర్తి.',
          ),
        ],
        story: [
          bi(
            'Charan and his friends played Kabaddi happily on the school ground.',
            'చరణ్ మరియు అతని స్నేహితులు పాఠశాల మైదానంలో సంతోషంగా కబడ్డీ ఆడారు.',
          ),
          bi(
            'They shared ideas, followed every rule, and helped each other during the match.',
            'వారు ఆలోచనలను పంచుకున్నారు, అన్ని నియమాలను పాటించారు, మ్యాచ్‌లో ఒకరికొకరు సహాయం చేసుకున్నారు.',
          ),
          bi(
            'When the other team won, Charan’s team did not argue — they smiled and clapped for the winners!',
            'మరో జట్టు గెలిచినప్పుడు, చరణ్ జట్టు వాదించకుండా నవ్వుతూ విజేతల కోసం చప్పట్లు కొట్టారు!',
          ),
        ],
        questions: [
          {
            id: 'e10-st1',
            prompt: bi(
              'Not arguing after losing and clapping for winners shows:',
              'ఓడిపోయిన తర్వాత వాదించకుండా విజేతలను అభినందించడం ఏమి చూపుతుంది?',
            ),
            options: [
              {label: bi('Anger', 'కోపం')},
              {label: bi('Good sportsmanship', 'మంచి క్రీడా స్ఫూర్తి')},
              {label: bi('Cheating', 'మోసం')},
            ],
            correctIndex: 1,
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: bi('Improve Your Learning', 'మీ అభ్యాసాన్ని మెరుగుపరచుకోండి'),
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: bi(
          'Improve Your Learning (TB pp. 240–241)',
          'మీ అభ్యాసాన్ని మెరుగుపరచుకోండి (పుటలు 240–241)',
        ),
        subtitle: bi(
          'Check indoor, outdoor and traditional games!',
          'ఇంటిలో, బయట & సంప్రదాయ ఆటలను తనిఖీ చేద్దాం!',
        ),
        items: [
          {
            kind: 'reveal-answer',
            id: 'e10-c1',
            number: 1,
            prompt: bi(
              'Name materials needed for Cricket, and name two games played WITHOUT materials.',
              'క్రికెట్ ఆడటానికి కావలసిన సామాగ్రి ఏమిటి? సామాగ్రి అవసరం లేని రెండు ఆటల పేర్లు చెప్పండి.',
            ),
            answer: bi(
              'Cricket needs bat, ball and stumps. Games without materials: Kabaddi, Hop & jump, Hide & seek.',
              'క్రికెట్: బ్యాట్, బాల్, స్టంప్స్. సామాగ్రి లేని ఆటలు: కబడ్డీ, ఒంగుడు దూకుడు, దాగుడుమూతలు.',
            ),
          },
          {
            kind: 'reveal-answer',
            id: 'e10-c2',
            number: 2,
            prompt: bi(
              'How many players are in each Kabaddi team? How many points win a Tennikoit match?',
              'కబడ్డీలో ఒక్కో జట్టుకు ఎంతమంది ఆటగాళ్ళు ఉంటారు? టెన్నికోయిట్‌లో ఎన్ని పాయింట్లకు గెలుపు?',
            ),
            answer: bi(
              'Kabaddi: 7 players per team. Tennikoit: 21 points.',
              'కబడ్డీ: జట్టుకు 7 మంది. టెన్నికోయిట్: 21 పాయింట్లు.',
            ),
          },
          {
            kind: 'reveal-answer',
            id: 'e10-c3',
            number: 3,
            prompt: bi(
              'Why should we keep playing traditional local games?',
              'మనం మన సంప్రదాయ స్థానిక ఆటలను ఎందుకు ఆడుతూ ఉండాలి?',
            ),
            answer: bi(
              'They keep our culture and traditions alive, need very little costly material, and teach teamwork.',
              'అవి మన సంస్కృతి, సంప్రదాయాలను సజీవంగా ఉంచుతాయి; ఖరీదైన సామాగ్రి అవసరం లేదు, జట్టు పనిని నేర్పుతాయి.',
            ),
          },
        ],
      },
    },
  ],
};

export const evsC3L11Tb: TextbookLesson = {
  id: 'evs-c3-l11',
  subject: 'evs',
  number: 'Lesson 11',
  title: bi('Finding Our Way', 'దారి తెలుసుకుందాం'),
  subtitle: bi(
    'AP SCERT Class 3 · Our Wonderful World',
    'AP SCERT 3వ తరగతి · మన అద్భుత ప్రపంచం',
  ),
  pages: 'TB pp. 242–257',
  focusBadge: bi(
    'Directions · Corners · Landmarks · Maps',
    'దిక్కులు · మూలలు · గుర్తింపులు · పటాలు',
  ),
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: bi('Directions & Corners', 'దిక్కులు & మూలలు'),
      emoji: '🧭',
      card: {
        type: 'domain-map',
        title: bi(
          'Neighbourhood, 4 Directions & 4 Corners (pp. 242–249)',
          'చుట్టుపక్కల ప్రాంతం, 4 దిక్కులు & 4 మూలలు (పుటలు 242–249)',
        ),
        image: '/images/class3/evs/evs-l11-corners.webp',
        imageCaption: bi(
          'Four main directions and four corners (TB p. 248)',
          'నాలుగు ప్రధాన దిక్కులు మరియు నాలుగు మూలలు (పాఠ్యపుస్తకం పుట 248)',
        ),
        rows: [
          {
            domain: bi('Neighbourhood', 'చుట్టుపక్కల ప్రాంతం (పొరుగు)'),
            activity: bi(
              'Neighbours are people living close who help each other. Neighbourhood places include school, hospital, park, shops, bank, milk dairy, bus stand and temple/mosque/church — making life easy and comfortable.',
              'మన ఇంటి దగ్గర ఉంటూ సహాయం చేసుకునే వారే పొరుగువారు. పాఠశాల, ఆసుపత్రి, పార్కు, దుకాణాలు, బ్యాంక్, పాల డెయిరీ, బస్టాండ్, దేవాలయం/మసీదు/చర్చి ఇవన్నీ మన జీవనాన్ని సులభతరం, సౌకర్యవంతం చేస్తాయి.',
            ),
          },
          {
            domain: bi('4 Main Directions', '4 ప్రధాన దిక్కులు'),
            activity: bi(
              'Stand facing the rising Sun: Front = East | Back = West | Left = North | Right = South.',
              'ఉదయించే సూర్యుని వైపు తిరిగి నిలబడితే: ముందు = తూర్పు (East) | వెనుక = పడమర (West) | ఎడమ = ఉత్తరం (North) | కుడి = దక్షిణం (South).',
            ),
          },
          {
            domain: bi('4 Corners', '4 మూలలు'),
            activity: bi(
              'Between North & East = North-East | South & East = South-East | South & West = South-West | North & West = North-West.',
              'ఉత్తరం–తూర్పు మధ్య = ఈశాన్యం | దక్షిణం–తూర్పు మధ్య = ఆగ్నేయం | దక్షిణం–పడమర మధ్య = నైరుతి | ఉత్తరం–పడమర మధ్య = వాయువ్యం.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: bi('Landmarks, Maps & GPS', 'గుర్తింపులు, పటాలు & GPS'),
      emoji: '🗺️',
      card: {
        type: 'domain-map',
        title: bi(
          'Landmarks, Map Symbols, Compass & GPS (pp. 250–255)',
          'గుర్తింపు ప్రదేశాలు, పట చిహ్నాలు, దిక్సూచి & GPS (పుటలు 250–255)',
        ),
        image: '/images/class3/evs/evs-l11-symbols.webp',
        imageCaption: bi(
          'Map symbols, compass and GPS (TB p. 253)',
          'పట చిహ్నాలు, దిక్సూచి మరియు GPS (పాఠ్యపుస్తకం పుట 253)',
        ),
        rows: [
          {
            domain: bi('Landmarks', 'గుర్తింపు ప్రదేశాలు (Landmarks)'),
            activity: bi(
              'Fixed well-known places like a school, hospital, temple, post office, bus stand or big banyan tree help locate houses easily. Small movable objects like a pencil are NOT landmarks.',
              'పాఠశాల, ఆసుపత్రి, గుడి, పోస్ట్ ఆఫీస్, బస్టాండ్ లేదా పెద్ద మర్రి చెట్టు వంటి స్థిరమైన ప్రదేశాలు దారిని సులభంగా గుర్తించడానికి సహాయపడతాయి. పెన్సిల్ వంటి చిన్న వస్తువులు ల్యాండ్‌మార్క్‌లు కావు.',
            ),
          },
          {
            domain: bi('Maps & Symbols (p. 252)', 'పటాలు & చిహ్నాలు (పుట 252)'),
            activity: bi(
              'Maps use simple signs (symbols) to make maps easy to read: House, Post office, School, Hospital (Red Cross +), Water tank and Hand pump.',
              'పటాన్ని సులభంగా చదవడానికి చిన్న గుర్తులను (చిహ్నాలను) వాడతారు: ఇల్లు, పోస్ట్ ఆఫీస్, పాఠశాల, ఆసుపత్రి (ఎరుపు ప్లస్ గుర్తు +), వాటర్ ట్యాంక్, చేతి పంపు.',
            ),
          },
          {
            domain: bi('Compass & GPS', 'దిక్సూచి (Compass) & GPS'),
            activity: bi(
              'Long ago people used the Sun, Moon, Stars and wind to find directions. Today we use a magnetic Compass (needle always points North) and GPS (Global Positioning System) on mobile phones.',
              'పూర్వం సూర్యుడు, చంద్రుడు, నక్షత్రాలు, గాలి ఆధారంగా దిక్కులు తెలుసుకునేవారు. నేడు అయస్కాంత దిక్సూచి (సూది ఎప్పుడూ ఉత్తరం వైపు చూపుతుంది) మరియు మొబైల్‌లో GPS (Global Positioning System) వాడుతున్నాము.',
            ),
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: bi('Neha’s Landmark Story', 'నేహా దారి చెప్పిన కథ'),
      emoji: '🌳',
      card: {
        type: 'listen-story',
        title: bi(
          'How Neha Guided Her Friend (WB W3 Story)',
          'నేహా తన స్నేహితురాలికి దారి చెప్పిన విధం',
        ),
        prompts: [
          bi(
            'Clear directions use left, right, straight and fixed landmarks.',
            'స్పష్టమైన దారి సూచనలలో ఎడమ, కుడి, తిన్నగా మరియు స్థిరమైన గుర్తింపు ప్రదేశాలు ఉంటాయి.',
          ),
        ],
        story: [
          bi(
            'Neha invited her friend home and gave clear directions from the bus stop.',
            'నేహా తన స్నేహితురాలిని ఇంటికి పిలిచి, బస్టాప్ నుండి స్పష్టమైన దారి చెప్పింది.',
          ),
          bi(
            '“Go straight, turn left near the big banyan tree, and look for the small temple with a blue gate.”',
            '“తిన్నగా వెళ్ళి, పెద్ద మర్రి చెట్టు దగ్గర ఎడమవైపు తిరిగితే, నీలం రంగు గేటు గల చిన్న గుడి పక్కనే మా ఇల్లు ఉంటుంది.”',
          ),
          bi(
            'Using landmarks, her friend found Neha’s house easily without getting lost!',
            'ఆ గుర్తింపు ప్రదేశాల సహాయంతో ఆమె స్నేహితురాలు తప్పుదోవ పట్టకుండా సులభంగా నేహా ఇంటికి చేరుకుంది!',
          ),
        ],
        questions: [
          {
            id: 'e11-st1',
            prompt: bi(
              'Which of these is NOT a landmark?',
              'క్రింది వాటిలో ల్యాండ్‌మార్క్ (గుర్తింపు ప్రదేశం) కానిది ఏది?',
            ),
            options: [
              {label: bi('Big banyan tree', 'పెద్ద మర్రి చెట్టు')},
              {label: bi('Temple with blue gate', 'నీలం గేటు గల గుడి')},
              {label: bi('Pencil', 'పెన్సిల్')},
            ],
            correctIndex: 2,
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: bi('Improve Your Learning', 'మీ అభ్యాసాన్ని మెరుగుపరచుకోండి'),
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: bi(
          'Improve Your Learning (TB pp. 256–257)',
          'మీ అభ్యాసాన్ని మెరుగుపరచుకోండి (పుటలు 256–257)',
        ),
        subtitle: bi(
          'Check directions, corners and landmarks!',
          'దిక్కులు, మూలలు & గుర్తింపు ప్రదేశాలను తనిఖీ చేద్దాం!',
        ),
        items: [
          {
            kind: 'mcq',
            id: 'e11-c1',
            number: 1,
            prompt: bi('Why do we use landmarks?', 'మనం గుర్తింపు ప్రదేశాలను (Landmarks) ఎందుకు వాడతాము?'),
            options: [
              {label: bi('A) To eat', 'ఎ) తినడానికి')},
              {label: bi('B) To find places easily', 'బి) ప్రదేశాలను సులభంగా కనుగొనడానికి')},
              {label: bi('C) To play', 'సి) ఆడుకోవడానికి')},
              {label: bi('D) To write', 'డి) రాయడానికి')},
            ],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e11-c2',
            number: 2,
            prompt: bi(
              'If you face the rising Sun, your right side is:',
              'మీరు ఉదయించే సూర్యుని వైపు తిరిగి నిలబడితే, మీ కుడివైపు ఉండేది:',
            ),
            options: [
              {label: bi('A) North', 'ఎ) ఉత్తరం')},
              {label: bi('B) South', 'బి) దక్షిణం')},
              {label: bi('C) East', 'సి) తూర్పు')},
              {label: bi('D) West', 'డి) పడమర')},
            ],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'e11-c3',
            number: 3,
            prompt: bi(
              'Which direction does a compass needle always point?',
              'దిక్సూచి (Compass) సూది ఎల్లప్పుడూ ఏ దిక్కును చూపుతుంది?',
            ),
            answer: bi(
              'North. Once you know North, you can find all other directions.',
              'ఉత్తరం (North). ఉత్తరం తెలిస్తే మిగిలిన అన్ని దిక్కులను సులభంగా కనుగొనవచ్చు.',
            ),
          },
        ],
      },
    },
  ],
};
