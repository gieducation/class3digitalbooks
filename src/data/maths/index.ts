import type {MisconceptionPoster, UnitLesson} from '../../types/curriculum';
import {maUnit05, maUnit06, maUnit07, maUnit08, maUnit09} from './lessons';

export const MATHS_LESSONS: UnitLesson[] = [maUnit05, maUnit06, maUnit07, maUnit08, maUnit09];

export const MATHS_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'ma-mc-01',
    subject: 'maths',
    subjectLabel: 'Maths · Class 3',
    question: '15 chocolates are shared equally among 3 friends. Which operation gives each friend’s share?',
    options: [
      {label: 'A', text: '15 + 3', pct: 12},
      {label: 'B', text: '15 − 3', pct: 14},
      {label: 'C', text: '15 × 3', pct: 16},
      {label: 'D', text: '15 ÷ 3', pct: 58, isCorrect: true},
    ],
    mistakeSummary: 'Some learners add or multiply when they see word problems about “equal sharing”.',
    explanation: 'The correct answer is D) 15 ÷ 3 = 5. Whenever a total is shared equally into groups, we use division (÷).',
    correctionTips: [
      'Practice acting out sharing real pencils or counters equally among 3 cups.',
      'Look for clue words: “shared equally”, “each gets”, “in one row” → Division (÷).',
    ],
  },
  {
    id: 'ma-mc-02',
    subject: 'maths',
    subjectLabel: 'Maths · Class 3',
    question: 'Which fraction is LARGER: 1/2 or 1/4?',
    options: [
      {label: 'A', text: '1/2 (Half)', pct: 54, isCorrect: true},
      {label: 'B', text: '1/4 (Quarter)', pct: 36},
      {label: 'C', text: 'Both are equal', pct: 10},
    ],
    mistakeSummary: 'Many students think 1/4 is larger because 4 is bigger than 2.',
    explanation: 'The correct answer is A) 1/2. Cutting a roti into 2 equal pieces gives BIGGER pieces than cutting it into 4 pieces.',
    correctionTips: [
      'Fold two equal paper strips: one into 2 halves, one into 4 quarters, and compare visually.',
    ],
  },
];
