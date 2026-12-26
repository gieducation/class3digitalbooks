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
    subjectLabel: 'తెలుగు · పాఠం 6 (పేజీ 8)',
    question: 'కింది వానిలో సర్వనామం కాని దానిని గుర్తించండి:',
    options: [
      {label: 'A', text: 'మనం', pct: 12},
      {label: 'B', text: 'వీరు', pct: 10},
      {label: 'C', text: 'నీరు', pct: 64, isCorrect: true},
      {label: 'D', text: 'అది', pct: 14},
    ],
    mistakeSummary: 'అక్షర సారూప్యత (“వీరు” – “నీరు”) వల్ల కొందరు “నీరు” ను కూడా సర్వనామంగా పొరబడతారు.',
    explanation: 'సరైన సమాధానం C) నీరు. మనం, వీరు, అది అనేవి నామవాచకాలకు బదులుగా వాడే సర్వనామాలు. ‘నీరు’ అనేది ఒక వస్తువు పేరు (నామవాచకం).',
    correctionTips: [
      'పేర్లకు బదులుగా వాడే పదాలను (నేను, మేము, అతడు, ఆమె, వారు, అది) గుర్తుంచుకోండి.',
    ],
  },
  {
    id: 'te-mc-02',
    subject: 'telugu',
    subjectLabel: 'తెలుగు · పాఠం 7 (పేజీ 24)',
    question: '“మంచి చదువు ఉన్నవాడే అన్నిటినీ గ్రహించగలుగుతాడు.” — ఇందులో క్రియా పదం ఏది?',
    options: [
      {label: 'A', text: 'చదువు', pct: 22},
      {label: 'B', text: 'గ్రహించగలుగుతాడు', pct: 58, isCorrect: true},
      {label: 'C', text: 'మంచి', pct: 12},
      {label: 'D', text: 'అన్నిటినీ', pct: 8},
    ],
    mistakeSummary: 'కొందరు ‘చదువు’ అనే నామవాచకాన్ని క్రియా పదంగా ఎంచుకుంటారు.',
    explanation: 'సరైన సమాధానం B) గ్రహించగలుగుతాడు. పనిని తెలియజేసే పదాన్ని క్రియా పదం అంటారు.',
    correctionTips: [
      'వాక్యం చివర “ఏమి చేశాడు / చేస్తున్నాడు?” అని అడిగి క్రియా పదాన్ని సులభంగా గుర్తించండి.',
    ],
  },
  {
    id: 'te-mc-03',
    subject: 'telugu',
    subjectLabel: 'తెలుగు · పాఠం 9 (పేజీ 42)',
    question: 'కింది వానిలో దేనిని ఉగాది పచ్చడిలో వాడరు?',
    options: [
      {label: 'A', text: 'వేపపువ్వు', pct: 8},
      {label: 'B', text: 'చింతపండు', pct: 10},
      {label: 'C', text: 'పసుపు', pct: 70, isCorrect: true},
      {label: 'D', text: 'మామిడిముక్కలు', pct: 12},
    ],
    mistakeSummary: 'వంటలలో వాడే సాధారణ ద్రవ్యాన్ని (పసుపు) షడ్రుచుల పదార్థంగా పొరబడతారు.',
    explanation: 'సరైన సమాధానం C) పసుపు. ఉగాది పచ్చడిలో వేపపువ్వు, చింతపండు, బెల్లం, మామిడిముక్కలు, ఉప్పు, కారం వాడతారు.',
    correctionTips: [
      'ఆరు రుచులను వాటి పదార్థాలతో జతచేసి చార్ట్ రూపంలో గుర్తుంచుకోండి.',
    ],
  },
];
