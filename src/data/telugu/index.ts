import type {MisconceptionPoster, UnitLesson} from '../../types/curriculum';
import {teLesson06, teLesson07, teLesson08, teLesson09} from './lessons';

export const TELUGU_LESSONS: UnitLesson[] = [
  teLesson06,
  teLesson07,
  teLesson08,
  teLesson09,
];

export const TELUGU_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'te-mc-01',
    subject: 'telugu',
    subjectLabel: 'తెలుగు · అపోహల పోస్టర్ 1 (WB p. 38)',
    question: 'సరైన భ్రమక పదముతో వాక్యములోని ఖాళీని పూరించండి: చింత _____ నాకు ఎంతో ఇష్టము.',
    options: [
      {label: 'A', text: 'చిగురు', pct: 26.9},
      {label: 'B', text: 'కాయలు', pct: 34.3},
      {label: 'C', text: 'చెట్టు', pct: 8.0},
      {label: 'D', text: 'పులుపు', pct: 22.7, isCorrect: true},
    ],
    image: '/images/class3/posters/te-mc-01.webp',
    mistakeSummary: 'విద్యార్థులు సాధారణ పదాన్ని భ్రమక పదంగా పొరపాటుపడ్డారు.',
    explanation:
      'సరైన సమాధానం D) పులుపు (22.7%). చిగురు, కాయలు, చెట్టు అనేవి వాక్యాన్ని సరిగ్గా పూరించే పదాలే అయినప్పటికీ అవి భ్రమక పదాలు కావు.',
    correctionTips: [
      'ఏ అక్షరంతో పదం మొదలవుతుందో అదే అక్షరంతో పూర్తయ్యే పదాన్ని భ్రమక పదం (కవిక పదం) అంటారు.',
      'ఉదాహరణలు: కిటికీ, పులుపు, కునుకు, ముత్యము.',
    ],
  },
  {
    id: 'te-mc-02',
    subject: 'telugu',
    subjectLabel: 'తెలుగు · అపోహల పోస్టర్ 2 (WB p. 39)',
    question: 'కింది వాక్యంలో గీత గీసిన పదమునకు సరైన అర్థమును గుర్తించండి: రాము మరియు శ్యాము ప్రియమైన మిత్రులు.',
    options: [
      {label: 'A', text: 'విచిత్రమైన', pct: 4.73},
      {label: 'B', text: 'అనుంగు', pct: 65.45, isCorrect: true},
      {label: 'C', text: 'వింతైన', pct: 6.4},
      {label: 'D', text: 'బలమైన', pct: 15.76},
    ],
    image: '/images/class3/posters/te-mc-02.webp',
    mistakeSummary: '‘ప్రియమైన’ అనే పదానికి సరైన అర్థాన్ని గుర్తించడంలో పొరపాటుపడ్డారు.',
    explanation:
      'సరైన సమాధానం B) అనుంగు (65.45%). కొందరు ‘న’ అనే ప్రాసను చూసి వింతైన/బలమైన వంటి ఆప్షన్లను పొరపాటున ఎంచుకున్నారు.',
    correctionTips: [
      'పాఠ్యాంశాలలో కొత్త పదాలకు అర్థాలు తెలుసుకుని ‘పదాలు – అర్థాలు’ నోట్‌బుక్‌లో రాయాలి.',
      'అందరూ కలిసి బాల నిఘంటువు తయారు చేసుకుంటే పదసంపద పెరుగుతుంది.',
    ],
  },
  {
    id: 'te-mc-03',
    subject: 'telugu',
    subjectLabel: 'తెలుగు · అపోహల పోస్టర్ 3 (WB p. 40)',
    question:
      'ఒక యుద్ధంలో అజయుడు సాలెపురుగు పట్టుదలను చూసి తన సైన్యానికి సరైన శిక్షణ ఇచ్చి గెలిచాడు. అజయుడు యుద్ధంలో గెలవడానికి గల కారణం?',
    options: [
      {label: 'A', text: 'శత్రువు సైన్యానికి తగిన శిక్షణ లేకపోవటం', pct: 9},
      {label: 'B', text: 'సైన్య సహకారం', pct: 10},
      {label: 'C', text: 'అంతులేని పోరాటం', pct: 12},
      {label: 'D', text: 'తన సైన్యానికి సరైన శిక్షణ ఇవ్వటం', pct: 62, isCorrect: true},
    ],
    image: '/images/class3/posters/te-mc-03.webp',
    mistakeSummary: 'విద్యార్థులు గద్యం నుండి అడిగిన ప్రశ్నను పూర్తిగా అర్థం చేసుకోకుండా నీతికి దగ్గరగా ఉన్న ఎంపికను ఎంచుకున్నారు.',
    explanation:
      'సరైన సమాధానం D) తన సైన్యానికి సరైన శిక్షణ ఇవ్వటం (62%). గద్యం చివరిలో అజయుడు తన సైన్యానికి సరైన శిక్షణ ఇచ్చి యుద్ధం చేశాడని సూటిగా ఇవ్వబడింది.',
    correctionTips: [
      'రోజూ ఒక గద్యం చదివి, అందులోని సూటి సమాచారాన్ని గుర్తించే అభ్యాసం చేయాలి.',
      'కథలోని కీలకాంశాలు, పాత్రలు, నీతిపై ప్రశ్నలు అడుగుతూ అవగాహనను పెంపొందించాలి.',
    ],
  },
];
