import type {UnitLesson} from '../../types/curriculum';

export const teLesson06: UnitLesson = {
  id: 'te-c3-l06',
  subject: 'telugu',
  number: 'పాఠం 6',
  title: 'మేమే మేకపిల్ల',
  subtitle: 'పరస్పర సహకారం · కథ · ఆర్. శకుంతల',
  month: 'నవంబర్',
  pages: 'TB pp. 1–11',
  focusBadge: 'కథ · సర్వనామాలు · భ్రమక పదాలు',
  lang: 'te-IN',
  steps: [
    {
      id: 's1',
      label: 'పదాలు - అర్థాలు',
      emoji: '📚',
      block: {
        type: 'match',
        title: 'పదం – అర్థం జతపరచండి (పేజీ 4)',
        instruction: 'ఎడమవైపు పదాన్ని కుడివైపు సరైన అర్థంతో జతపరచండి.',
        pairs: [
          {id: 'm1', left: 'కాగు', right: 'పెద్ద బిందె'},
          {id: 'm2', left: 'గందరగోళం', right: 'తికమక'},
          {id: 'm3', left: 'అదృశ్యం', right: 'మాయం'},
          {id: 'm4', left: 'పొగరు', right: 'గర్వం'},
          {id: 'm5', left: 'మరగడం', right: 'కాగడం'},
        ],
      },
    },
    {
      id: 's2',
      label: 'గళ్ళనుడికట్టు',
      emoji: '🔍',
      block: {
        type: 'word-search',
        title: 'గళ్ళలోని పదాలను గుర్తించండి (పేజీ 6)',
        spec: {
          prompt: 'గుర్తించవలసిన పదాలు: మేక, అమ్మ, పుల్లలు, మనిషి',
          grid: [
            ['వం', 'పు', 'ల్ల', 'లు', 'జ'],
            ['ట', 'అ', 'మ్మ', 'గా', 'లి'],
            ['మ', 'చె', 'కం', 'ళ్ళ', 'ము'],
            ['ని', 'మే', 'క', 'రు', 'ఏ'],
            ['షి', 'జు', 'రా', 'ల్లీ', 'ధి'],
          ],
          words: ['మేక', 'అమ్మ', 'పుల్లలు'],
        },
      },
    },
    {
      id: 's3',
      label: 'సర్వనామాలు క్విజ్',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'భాషాంశాలు & పాఠం క్విజ్ (పేజీలు 7–8, 11)',
        questions: [
          {
            id: 'q1',
            prompt: 'గిరి పాటల పోటీలో పాల్గొన్నాడు. ______ మొదటి బహుమతి పొందాడు.',
            options: ['ఆమె', 'అతడు', 'వారు', 'అవి'],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: 'దీప్తి తోటకి వెళ్ళింది. ______ పూలు కోసింది.',
            options: ['అతడు', 'ఆమె', 'నేను', 'అవి'],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: 'మౌనిక, లలిత బజారుకు వెళ్ళారు. ______ కథల పుస్తకం కొన్నారు.',
            options: ['అతడు', 'ఆమె', 'వారు', 'నేను'],
            correctIndex: 2,
          },
          {
            id: 'q4',
            prompt: 'చెరువులో కప్పలు ఉన్నాయి. ______ బెకబెకమని అరుస్తున్నాయి.',
            options: ['అవి', 'వారు', 'అతడు', 'ఆమె'],
            correctIndex: 0,
          },
          {
            id: 'q5',
            prompt: 'కింది వానిలో సర్వనామం కానిది ఏది?',
            options: ['మనం', 'వీరు', 'నీరు', 'అది'],
            correctIndex: 2,
          },
        ],
      },
    },
  ],
};

export const teLesson07: UnitLesson = {
  id: 'te-c3-l07',
  subject: 'telugu',
  number: 'పాఠం 7',
  title: 'పద్యరత్నాలు',
  subtitle: 'నైతిక విలువలు · 9 పద్యాలు · క్రియా పదాలు',
  month: 'డిసెంబర్',
  pages: 'TB pp. 12–24',
  focusBadge: 'పద్యాలు · జంటపదాలు · క్రియలు',
  lang: 'te-IN',
  steps: [
    {
      id: 's1',
      label: 'జతపరచడం',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'పదాలను అర్థవంతంగా జతచేయండి (పేజీ 19)',
        instruction: 'ఉదాహరణ: కలిమి + లేములు = కలిమిలేములు',
        pairs: [
          {id: 'j1', left: 'కలిమి', right: 'లేములు'},
          {id: 'j2', left: 'ప్రాణ', right: 'మిత్రులు'},
          {id: 'j3', left: 'అన్న', right: 'దాతలు'},
          {id: 'j4', left: 'ఆప్త', right: 'స్నేహితులు'},
          {id: 'j5', left: 'ధన', right: 'ధాన్యాలు'},
          {id: 'j6', left: 'సిరి', right: 'సంపదలు'},
        ],
      },
    },
    {
      id: 's2',
      label: 'క్రియా పదాలు క్విజ్',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'పద్యరత్నాలు & క్రియా పదాలు (పేజీలు 18, 21, 24)',
        questions: [
          {
            id: 'q1',
            prompt: '“మావటివాడెక్కినట్లు మహిలో సుమతీ” — ‘మహి’ అంటే అర్థం:',
            options: ['ఆకాశం', 'భూమి', 'గాలి', 'నీరు'],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: '“సహనంతో ఏ పని చేసినా విజయం చేకూరుతుంది.” — ‘సహనం’ అంటే:',
            options: ['నేర్పు', 'మార్పు', 'ఓర్పు', 'చేర్పు'],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: '“అక్క అన్నం వండింది.” — ఇందులో క్రియా పదం ఏది?',
            options: ['అక్క', 'అన్నం', 'వండింది'],
            correctIndex: 2,
          },
          {
            id: 'q4',
            prompt: 'కోలాటం అనగా ఏమిటి?',
            options: ['చిన్న కర్రలతో సామూహిక జానపద నృత్యం', 'పెయింటింగ్', 'కుస్తీ పోటీ'],
            correctIndex: 0,
          },
        ],
      },
    },
  ],
};

export const teLesson08: UnitLesson = {
  id: 'te-c3-l08',
  subject: 'telugu',
  number: 'పాఠం 8',
  title: 'మావూరి ఏరు',
  subtitle: 'ప్రకృతి వర్ణన · గేయం · మధురాంతకం రాజారాం',
  month: 'జనవరి',
  pages: 'TB pp. 25–35',
  focusBadge: 'గేయం · వచనాలు · క్రియా పదాలు',
  lang: 'te-IN',
  steps: [
    {
      id: 's1',
      label: 'పదాలు - అర్థాలు',
      emoji: '🌊',
      block: {
        type: 'match',
        title: 'పదం – అర్థం జతపరచండి (పేజీ 28)',
        instruction: 'సరైన అర్థంతో జత చేయండి.',
        pairs: [
          {id: 'm1', left: 'ఏడాది', right: 'సంవత్సరం'},
          {id: 'm2', left: 'వినువీధి', right: 'ఆకాశం'},
          {id: 'm3', left: 'రొదలు', right: 'శబ్దాలు'},
          {id: 'm4', left: 'ఉద్యానవనం', right: 'పూల తోట'},
          {id: 'm5', left: 'ఇసుక తిన్నెలు', right: 'ఇసుక మేటలు'},
        ],
      },
    },
    {
      id: 's2',
      label: 'క్రియా పదాలు & గేయం',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'మావూరి ఏరు క్విజ్ (పేజీలు 32, 35)',
        questions: [
          {
            id: 'q1',
            prompt: 'సందీప్ బంతి ______ . (ఖాళీలో సరైన క్రియా పదం)',
            options: ['కొన్నాడు', 'కోసింది', 'చేసింది', 'అరుస్తున్నాయి'],
            correctIndex: 0,
          },
          {
            id: 'q2',
            prompt: 'నిత్య పూలు ______ .',
            options: ['కొన్నాడు', 'కోసింది', 'ఆడుతున్నారు'],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: 'కాకులు కావు కావుమని ______ .',
            options: ['చేసింది', 'అరుస్తున్నాయి', 'కోసింది'],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: 'నదుల అనుసంధానాన్ని 1858 లో మొదట ప్రతిపాదించినవారు:',
            options: ['సర్ ఆర్థర్ కాటన్', 'మధురాంతకం రాజారాం', 'బద్దెన'],
            correctIndex: 0,
          },
        ],
      },
    },
  ],
};

export const teLesson09: UnitLesson = {
  id: 'te-c3-l09',
  subject: 'telugu',
  number: 'పాఠం 9',
  title: 'తొలి పండుగ',
  subtitle: 'సంస్కృతీ సంప్రదాయాలు · కథనం · ఉగాది',
  month: 'ఫిబ్రవరి',
  pages: 'TB pp. 36–47',
  focusBadge: 'ఉగాది · నామవాచకం · సర్వనామం · క్రియ',
  lang: 'te-IN',
  steps: [
    {
      id: 's1',
      label: 'వర్గీకరణ (పేజీ 44)',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'నామవాచకం, సర్వనామం, క్రియా పదాలు వేరు చేయండి',
        instruction: 'నక్షత్ర కథ పేరాలోని పదాలను సరైన బుట్టలో ఉంచండి (పేజీ 44).',
        buckets: [
          {id: 'noun', label: 'నామవాచకాలు'},
          {id: 'pronoun', label: 'సర్వనామాలు'},
          {id: 'verb', label: 'క్రియా పదాలు'},
        ],
        items: [
          {id: 'n1', label: 'నక్షత్ర', bucketId: 'noun'},
          {id: 'n2', label: 'దేవా', bucketId: 'noun'},
          {id: 'p1', label: 'తన', bucketId: 'pronoun'},
          {id: 'p2', label: 'వాటిని', bucketId: 'pronoun'},
          {id: 'v1', label: 'తిన్నారు', bucketId: 'verb'},
          {id: 'v2', label: 'ఆడారు', bucketId: 'verb'},
          {id: 'v3', label: 'పాడారు', bucketId: 'verb'},
          {id: 'n3', label: 'లత', bucketId: 'noun'},
        ],
      },
    },
    {
      id: 's2',
      label: 'క్విజ్',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'తొలి పండుగ క్విజ్ (పేజీలు 41–42, 47)',
        questions: [
          {
            id: 'q1',
            prompt: 'కింది వాటిలో తెలుగు నెల ఏది?',
            options: ['జనవరి', 'జూన్', 'జ్యేష్ఠం', 'జులై'],
            correctIndex: 2,
          },
          {
            id: 'q2',
            prompt: 'శ్రావణమాసం తర్వాత వచ్చే మూడు తెలుగు నెలలు:',
            options: [
              'భాద్రపదం, ఆశ్వయుజం, కార్తీకం',
              'చైత్రం, వైశాఖం, జ్యేష్ఠం',
              'పుష్యం, మాఘం, ఫాల్గుణం',
            ],
            correctIndex: 0,
          },
          {
            id: 'q3',
            prompt: '“డూ డూ బసవన్న” అని ఎవరిని అన్నారు?',
            options: ['ఏనుగు', 'కోతి', 'గంగిరెద్దు', 'అశ్వం'],
            correctIndex: 2,
          },
        ],
      },
    },
  ],
};
