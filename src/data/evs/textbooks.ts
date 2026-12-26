import type {TextbookLesson} from '../../types/textbook';

export const evsC3L07Tb: TextbookLesson = {
  id: 'evs-c3-l07',
  subject: 'evs',
  number: 'Lesson 7',
  title: 'Shelters · నివాసాలు',
  subtitle: 'AP SCERT Class 3 · Our Wonderful World (మన అద్భుత ప్రపంచం)',
  pages: 'TB pp. 154–181',
  focusBadge: 'Houses · Climates · Animal Homes',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Types of Houses',
      emoji: '🏠',
      card: {
        type: 'domain-map',
        title: 'Shelters, Kutcha & Pucca Houses (pp. 154–159)',
        image: '/images/class3/evs/evs-l07-cover.webp',
        imageCaption: 'Lesson 7: Shelters — Types of Houses (TB p. 154)',
        rows: [
          {
            domain: 'What is a Shelter?',
            activity: 'A place that keeps us safe from heat, rain, cold and wind, giving safety, comfort, rest and a place to study.',
          },
          {
            domain: '6 House Types (p. 156)',
            activity: 'Hut (గుడిసె), Tiled house (పెంకుటిల్లు), Shed (షెడ్), Mud house (మట్టి ఇల్లు), Single storey house (డాబా ఇల్లు), Apartment (బహుళ అంతస్తుల భవనం).',
          },
          {
            domain: 'Kutcha Houses (కచ్చా ఇళ్ళు)',
            activity: 'Made of mud, straw, tiles, bamboo & leaves. Not very strong; do not last long.',
          },
          {
            domain: 'Pucca Houses (పక్కా ఇళ్ళు)',
            activity: 'Made of bricks, cement, sand & iron. Very strong and long lasting.',
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: 'Houses by Climate',
      emoji: '🧊',
      card: {
        type: 'domain-map',
        title: 'Houses in Different Climates & Regions (pp. 160–163)',
        rows: [
          {
            domain: 'Rainy Regions (Kerala, Assam)',
            activity: 'Sloping roofs help heavy rainwater flow down easily.',
          },
          {
            domain: 'Cold / Polar Regions',
            activity: 'Igloos (ఇగ్లూ) made of blocks of snow trap heat inside to keep people warm.',
          },
          {
            domain: 'Hot / Desert Regions',
            activity: 'Mud houses with small windows keep the inside cool and reduce outside heat.',
          },
          {
            domain: 'Houseboats & Wooden Houses',
            activity: 'Houseboats float on water in Kerala & Kashmir. Wooden houses in Japan are flexible and withstand earthquakes better.',
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: 'Builders & Relief Camps',
      emoji: '⛺',
      card: {
        type: 'domain-map',
        title: 'Professions, Temporary Shelters & Homeless People (pp. 164–169)',
        rows: [
          {
            domain: 'Shelter Professions',
            activity: 'Architect (భవన నిర్మాణరూపకర్త), Mason, Plumber, Electrician, Painter, Carpenter.',
          },
          {
            domain: 'Temporary Shelters',
            activity: 'Tents, nomadic bullock-cart homes, school/community relief camps set up in coastal AP during cyclones, floods & tsunamis.',
          },
          {
            domain: 'Homeless People',
            activity: 'Raghava’s family migrated to Vijayawada for work and stayed under a flyover. Homeless families need care and support.',
          },
          {
            domain: 'Clean House – Happy House',
            activity: 'Do: sweep daily, cover food & water, use dustbin. Don’t: throw waste on floor, leave water uncovered, or scatter things.',
          },
        ],
      },
    },
    {
      id: 'tb4',
      label: 'Animal & Bird Homes',
      emoji: '🐦',
      card: {
        type: 'domain-map',
        title: 'Animal, Bird & Insect Shelters (pp. 170–176)',
        image: '/images/class3/evs/evs-l07-animals.webp',
        imageCaption: 'Animal & bird shelters (TB p. 170)',
        rows: [
          {
            domain: 'Domestic Animals',
            activity: 'Horse → Stable (గుర్రపుశాల) | Dog → Kennel (కెనెల్) | Goat → Pen/Shed | Cow → Cow shed | Hen → Coop | Sheep → Sheep-fold.',
          },
          {
            domain: 'Wild Animals',
            activity: 'Rabbit → Burrow (కలుగు/బొరియ) | Lion → Den (గుహ) | Monkey → Tree (చెట్టు).',
          },
          {
            domain: 'Birds’ Nests',
            activity: 'Weaver bird (గిజిగాడు) hangs nest from branches | Sparrow (పిచ్చుక) uses straw, grass & cotton | Woodpecker makes hole in tree trunk.',
          },
          {
            domain: 'Insect Homes & Sparrow Care',
            activity: 'Honeybees → Beehive (తేనెతుట్టె) | Ants → Anthill (చీమలపుట్ట). Sparrows are decreasing due to cell tower radiation, deforestation & pollution — protect them!',
          },
        ],
      },
    },
    {
      id: 'tb5',
      label: 'Improve Your Learning',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning (TB pp. 178–181)',
        subtitle: 'Check what we learned about shelters!',
        items: [
          {
            kind: 'reveal-answer',
            id: 'e7-c1',
            number: 1,
            prompt: 'What is the shelter of a dog called? Which type of house is made of mud and straw?',
            answer: 'Dog shelter: Kennel (కెనెల్). House made of mud and straw: Kutcha house (కచ్చా ఇల్లు).',
          },
          {
            kind: 'reveal-answer',
            id: 'e7-c2',
            number: 2,
            prompt: 'Name one temporary shelter used during cyclones/disasters in Andhra Pradesh.',
            answer: 'Tents, relief camps, school buildings, or community halls.',
          },
          {
            kind: 'reveal-answer',
            id: 'e7-c3',
            number: 3,
            prompt: 'Why are wooden houses built in earthquake-prone areas like Japan?',
            answer: 'Wooden houses are flexible and can withstand earthquakes better, helping protect people from danger.',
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
  title: 'Means of Transport · రవాణా సాధనాలు',
  subtitle: 'AP SCERT Class 3 · Our Wonderful World (మన అద్భుత ప్రపంచం)',
  pages: 'TB pp. 182–203',
  focusBadge: 'Road · Rail · Air · Water · Safety',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Road & Safety',
      emoji: '🚦',
      card: {
        type: 'domain-map',
        title: 'Road Transport & Traffic Rules (pp. 182–191)',
        image: '/images/class3/evs/evs-l08-cover.webp',
        imageCaption: 'Lesson 8: Means of Transport (TB p. 182)',
        rows: [
          {
            domain: 'Road Vehicles',
            activity: 'Bus, car, auto-rickshaw, bicycle, bullock cart, lorry, tractor. Traditional: donkey, horse cart, palanquin.',
          },
          {
            domain: 'Biggest Bus Stand in AP',
            activity: 'Pandit Nehru Bus Station in Vijayawada.',
          },
          {
            domain: 'Traffic Signal Lights (p. 188)',
            activity: 'Red = Stop (ఆగు) | Yellow = Wait / Get Ready (వేచి చూడు) | Green = Go (వెళ్ళు). Cross safely at Zebra Crossing!',
          },
          {
            domain: 'Fuel & Clean Transport',
            activity: 'Electric & CNG vehicles and electric trains reduce smoke and air pollution.',
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: 'Rail, Air & Water',
      emoji: '✈️',
      card: {
        type: 'domain-map',
        title: 'Rail, Air, Water & Special Vehicles (pp. 192–201)',
        image: '/images/class3/evs/evs-l08-signals.webp',
        imageCaption: 'Road signs & traffic safety signals (TB p. 190)',
        rows: [
          {
            domain: 'Rail Transport',
            activity: 'Passenger, Goods & Express trains, Metro trains. Largest AP station: Vijayawada Junction. Fastest: Vande Bharat. Longest route: Vivek Express (Dibrugarh to Kanyakumari, ~4,200 km).',
          },
          {
            domain: 'Air Transport (Fastest)',
            activity: 'Aeroplane & helicopter. 6 AP airports: Vijayawada, Visakhapatnam, Tirupati, Rajahmundry, Kadapa, Kurnool. Wright brothers invented the aeroplane (1903).',
          },
          {
            domain: 'Water Transport',
            activity: 'Boat (rivers/lakes) & Ship (seas/oceans). Main AP ports: Visakhapatnam, Kakinada, Krishnapatnam & Gangavaram.',
          },
          {
            domain: 'Special & Tech Transport',
            activity: 'Ambulance (108) & Fire Engine. Modern tech: sensor traffic signals, GPS tracking, mobile/computer ticket booking.',
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: 'Improve Your Learning',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning (TB pp. 202–203)',
        subtitle: 'Test your knowledge of transport!',
        items: [
          {
            kind: 'mcq',
            id: 'e8-c1',
            number: 1,
            prompt: 'Raju wants to travel to a nearby village. Which transport is most suitable?',
            options: [{label: 'A) Aeroplane'}, {label: 'B) Bus'}, {label: 'C) Ship'}, {label: 'D) Helicopter'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e8-c2',
            number: 2,
            prompt: 'Which transport carries heavy goods like coal?',
            options: [{label: 'A) Bicycle'}, {label: 'B) Goods train'}, {label: 'C) Car'}, {label: 'D) Scooter'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'e8-c3',
            number: 3,
            prompt: 'Classify into fuel and non-fuel vehicles: Car, Bicycle, Bus, Bullock cart.',
            answer: 'Fuel: Car, Bus. Non-fuel: Bicycle, Bullock cart.',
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
  title: 'Ways We Communicate · సమాచార మార్గాలు',
  subtitle: 'AP SCERT Class 3 · Our Wonderful World (మన అద్భుత ప్రపంచం)',
  pages: 'TB pp. 204–219',
  focusBadge: 'Old vs Modern · Visual & Auditory',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Olden vs Modern',
      emoji: '📯',
      card: {
        type: 'domain-map',
        title: 'Communication — Past to Present (pp. 204–211)',
        image: '/images/class3/evs/evs-l09-cover.webp',
        imageCaption: 'Lesson 9: Ways We Communicate (TB p. 204)',
        rows: [
          {
            domain: 'What is Communication?',
            activity: 'Talking and sharing information, ideas & feelings. Speaking is the main way; body language (nodding, waving) also communicates.',
          },
          {
            domain: 'Olden Days',
            activity: 'Signs, drum beats (డప్పు శబ్దాలు), smoke/fire signals, letters, symbols, pictograms, face-to-face meetings.',
          },
          {
            domain: 'Modern Days',
            activity: 'Phones, television, radio, newspapers, books, satellites, social media, Zoom & emojis — fast and worldwide!',
          },
          {
            domain: 'Journey of the Phone (pp. 210–213)',
            activity: 'Wired landlines → STD/PCO booths → Mobile phones → Smartphones (video calls & internet). Alexander Graham Bell invented the telephone in 1876.',
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: 'Visual, Auditory & Safety',
      emoji: '📱',
      card: {
        type: 'domain-map',
        title: 'Types of Communication & Safety (pp. 214–217)',
        rows: [
          {
            domain: 'Direct vs Indirect',
            activity: 'Direct: talking in person/phone. Indirect: TV, postcards, mail, text messages. Even scarecrows communicate warnings to birds!',
          },
          {
            domain: 'Visual Communication (దృశ్య)',
            activity: 'Seeing pictures, signs or actions without speaking: traffic signals, classroom charts, waving hand, smiley/sad emoji.',
          },
          {
            domain: 'Auditory Communication (శ్రవణ)',
            activity: 'Sharing messages through sounds: phone call, teacher speaking, school bell ringing, calling a friend’s name.',
          },
          {
            domain: 'Online Safety (p. 214)',
            activity: 'Do NOT share personal information with strangers. Use phones/internet only with parents’ or teachers’ guidance.',
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: 'Improve Your Learning',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning (TB pp. 218–219)',
        subtitle: 'Check ways we communicate!',
        items: [
          {
            kind: 'mcq',
            id: 'e9-c1',
            number: 1,
            prompt: 'Which of the following is a modern communication tool?',
            options: [{label: 'A) Drum'}, {label: 'B) Smoke signal'}, {label: 'C) Mobile phone'}, {label: 'D) Fire signal'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'e9-c2',
            number: 2,
            prompt: 'Which is an example of verbal communication?',
            options: [{label: 'A) Smiling'}, {label: 'B) Talking'}, {label: 'C) Waving'}, {label: 'D) Nodding'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'e9-c3',
            number: 3,
            prompt: 'Identify which is visual and which is auditory: A) School bell  B) Traffic signal.',
            answer: 'A) School bell = Auditory (heard). B) Traffic signal = Visual (seen).',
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
  title: 'Games We Play · మనం ఆడే ఆటలు',
  subtitle: 'AP SCERT Class 3 · Our Wonderful World (మన అద్భుత ప్రపంచం)',
  pages: 'TB pp. 220–241',
  focusBadge: 'Indoor · Outdoor · Traditional · Team Spirit',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Outdoor & Indoor Games',
      emoji: '⚽',
      card: {
        type: 'domain-map',
        title: 'Types of Games & Traditional Sports (pp. 220–231)',
        image: '/images/class3/evs/evs-l10-cover.webp',
        imageCaption: 'Lesson 10: Games We Play (TB p. 220)',
        rows: [
          {
            domain: 'Outdoor Games (బయట ఆటలు)',
            activity: 'Kho-Kho, Kabaddi, Football, Cricket, Tennis, Basketball, Skipping (తాడాట), Sack race (గోతం ఆట), Hop & jump (ఒంగుడు దూకుడు).',
          },
          {
            domain: 'Kabaddi & Tennikoit',
            activity: 'Kabaddi: AP’s traditional sport, 2 teams of 7 players each, no costly gear. Tennikoit (ring tennis): rubber ring over net, 21 points wins.',
          },
          {
            domain: 'Indoor Games (ఇంటిలో ఆటలు)',
            activity: 'Chess, Carroms, Ludo, Snakes & Ladders (వైకుంఠపాళి), Ashta Chamma, Tic-tac-toe (దాడి).',
          },
          {
            domain: 'Local Games & Karra Saamu',
            activity: 'Yedupenkulata, Kothi-Kommachi, Bongarala aata, Puli-Meka, Mukku Gille aata, Thokkudu Billa. Karra Saamu is a traditional stick martial art of AP & Telangana.',
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: 'Sports for All & Champions',
      emoji: '🏅',
      card: {
        type: 'domain-map',
        title: 'Benefits, Champions & Team Spirit (pp. 232–239)',
        image: '/images/class3/evs/evs-l10-champions.webp',
        imageCaption: 'Indian sports champions (TB p. 232)',
        rows: [
          {
            domain: 'Sports Champions (pp. 232–234)',
            activity: 'P.V. Sindhu (Badminton), Gukesh Dommaraju (Chess), Smriti Mandhana (Cricket), Neeraj Chopra (Javelin Throw).',
          },
          {
            domain: 'India’s Cricket Wins (p. 234)',
            activity: 'India won the ICC Men’s T20 World Cup 2026 and the ICC Women’s ODI World Cup (Nov 2025, Navi Mumbai) defeating South Africa by 52 runs!',
          },
          {
            domain: 'Screen Time & Inclusion',
            activity: 'Limit mobile/TV time and play outdoors! Boys & girls can play all games equally; adapted games include children with special needs.',
          },
          {
            domain: 'Rules, Team Spirit & Olympics',
            activity: 'Play honestly, respect everyone, accept winning & losing. The Olympics promote friendship & cooperation across countries.',
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: 'Improve Your Learning',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning (TB pp. 240–241)',
        subtitle: 'Check indoor, outdoor and traditional games!',
        items: [
          {
            kind: 'reveal-answer',
            id: 'e10-c1',
            number: 1,
            prompt: 'Name materials needed for Cricket, and name two games played WITHOUT materials.',
            answer: 'Cricket needs bat, ball and stumps. Games without materials: Kabaddi, Hop and jump, Hide and seek.',
          },
          {
            kind: 'reveal-answer',
            id: 'e10-c2',
            number: 2,
            prompt: 'How many players are in each Kabaddi team? How many points win a Tennikoit match?',
            answer: 'Kabaddi: 7 players per team. Tennikoit: 21 points.',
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
  title: 'Finding Our Way · దారి తెలుసుకుందాం',
  subtitle: 'AP SCERT Class 3 · Our Wonderful World (మన అద్భుత ప్రపంచం)',
  pages: 'TB pp. 242–257',
  focusBadge: 'Directions · Corners · Landmarks · Maps',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb1',
      label: 'Directions & Corners',
      emoji: '🧭',
      card: {
        type: 'domain-map',
        title: 'Neighbourhood, 4 Directions & 4 Corners (pp. 242–249)',
        image: '/images/class3/evs/evs-l11-corners.webp',
        imageCaption: 'Four main directions and four corners (TB p. 248)',
        rows: [
          {
            domain: 'Neighbourhood',
            activity: 'People living close who help each other (neighbours) plus school, hospital, park, bank, milk dairy, main road, temple/mosque/church.',
          },
          {
            domain: '4 Main Directions (దిక్కులు)',
            activity: 'Face the rising Sun: Front = East (తూర్పు) | Back = West (పడమర) | Left = North (ఉత్తరం) | Right = South (దక్షిణం).',
          },
          {
            domain: '4 Corners (మూలలు)',
            activity: 'North–East = ఈశాన్యం | South–East = ఆగ్నేయం | South–West = నైరుతి | North–West = వాయువ్యం.',
          },
        ],
      },
    },
    {
      id: 'tb2',
      label: 'Landmarks, Maps & GPS',
      emoji: '🗺️',
      card: {
        type: 'domain-map',
        title: 'Landmarks, Symbols, Compass & GPS (pp. 250–255)',
        image: '/images/class3/evs/evs-l11-symbols.webp',
        imageCaption: 'Map symbols, compass and GPS (TB p. 253)',
        rows: [
          {
            domain: 'Landmarks (గుర్తింపు ప్రదేశాలు)',
            activity: 'Important places like a school, hospital, temple, post office, bus stand or big tree help locate houses easily.',
          },
          {
            domain: 'Maps & Symbols (p. 252)',
            activity: 'Maps use simple pictures (symbols) for house, India Post office, school, hospital (+), water tank & hand pump.',
          },
          {
            domain: 'Finding Directions',
            activity: 'Long ago: Sun, Moon, Stars & Wind. Today: Compass (always points North) and GPS (Global Positioning System) on mobile phones.',
          },
        ],
      },
    },
    {
      id: 'tb3',
      label: 'Improve Your Learning',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning (TB pp. 256–257)',
        subtitle: 'Check directions, corners and landmarks!',
        items: [
          {
            kind: 'mcq',
            id: 'e11-c1',
            number: 1,
            prompt: 'Why do we use landmarks?',
            options: [{label: 'A) To eat'}, {label: 'B) To find places easily'}, {label: 'C) To play'}, {label: 'D) To write'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'e11-c2',
            number: 2,
            prompt: 'If you face the rising Sun, your right side is:',
            options: [{label: 'A) North'}, {label: 'B) South'}, {label: 'C) East'}, {label: 'D) West'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'e11-c3',
            number: 3,
            prompt: 'Which direction does a compass needle always point?',
            answer: 'North (ఉత్తరం). Once you know North, you can find all other directions.',
          },
        ],
      },
    },
  ],
};
