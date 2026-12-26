import type {MisconceptionPoster, UnitLesson} from '../../types/curriculum';
import {maUnit05, maUnit06, maUnit07, maUnit08, maUnit09} from './lessons';

export const MATHS_LESSONS: UnitLesson[] = [maUnit05, maUnit06, maUnit07, maUnit08, maUnit09];

export const MATHS_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'ma-mc-01',
    subject: 'maths',
    subjectLabel: 'Maths · Misconception Poster 1 (WB p. 82)',
    question:
      'A pencil box has M.R.P. Rs. 22/-. How many 2-rupee coins are needed to buy it?',
    options: [
      {label: 'A', text: '2 coins', pct: 9.3},
      {label: 'B', text: '11 coins', pct: 47.9, isCorrect: true},
      {label: 'C', text: '20 coins', pct: 11.7},
      {label: 'D', text: '22 coins', pct: 22.7},
    ],
    image: '/images/class3/posters/ma-mc-01.webp',
    mistakeSummary:
      'Over 22% of students directly picked Rs. 22 as 22 coins instead of dividing the price by the coin value (₹2).',
    explanation:
      'The correct answer is B) 11 coins (47.9%). Since each coin is worth ₹2, we divide ₹22 ÷ ₹2 = 11 coins (check: 11 × 2 = 22).',
    correctionTips: [
      'Always ask: “How many ₹2 coins make this price?” — use real/play coins to bundle in pairs of ₹2.',
      'Check with multiplication: 11 × ₹2 = ₹22, whereas 22 × ₹2 = ₹44 (too much!).',
    ],
  },
  {
    id: 'ma-mc-02',
    subject: 'maths',
    subjectLabel: 'Maths · Misconception Poster 2 (WB p. 83)',
    question:
      'How many faces, vertices, and edges does a triangular prism have?',
    options: [
      {label: 'A', text: '5 faces, 7 vertices, 9 edges', pct: 15},
      {label: 'B', text: '5 faces, 6 vertices, 8 edges', pct: 18},
      {label: 'C', text: '5 faces, 6 vertices, 9 edges', pct: 48, isCorrect: true},
      {label: 'D', text: '5 faces, 5 vertices, 5 edges', pct: 14},
    ],
    image: '/images/class3/posters/ma-mc-02.webp',
    mistakeSummary:
      'Students often miscount hidden edges or vertices when looking at a flat 2D drawing of a 3D triangular prism.',
    explanation:
      'The correct answer is C) 5 faces, 6 vertices, 9 edges (48%). A triangular prism has 2 triangular ends + 3 rectangular sides = 5 faces; 3 + 3 = 6 vertices; and 3 + 3 + 3 = 9 edges.',
    correctionTips: [
      'Use a real triangular prism model (or tent/Toblerone box) and place stickers on faces, dots on vertices, and tape strips on edges.',
      'Count in groups: top triangle (3 edges, 3 corners), bottom triangle (3 edges, 3 corners), and 3 side edges.',
    ],
  },
  {
    id: 'ma-mc-03',
    subject: 'maths',
    subjectLabel: 'Maths · Misconception Poster 3 (WB p. 84)',
    question:
      'Which analog clock correctly shows the time 12:30?',
    options: [
      {label: 'A', text: 'Hands swapped (hour on 6, minute on 12)', pct: 6.8},
      {label: 'B', text: 'Hour hand halfway between 12 & 1, minute hand on 6', pct: 54.6, isCorrect: true},
      {label: 'C', text: 'Minute hand at 3 (reading 10-min intervals)', pct: 8.5},
      {label: 'D', text: 'Hour hand straight on 12, minute hand on 6', pct: 25.3},
    ],
    image: '/images/class3/posters/ma-mc-03.webp',
    mistakeSummary:
      'About 25.3% of learners placed the hour hand directly on 12 at 12:30, forgetting that the hour hand moves steadily between 12 and 1 as minutes pass.',
    explanation:
      'The correct answer is B (54.6%). At 12:30 (half past 12), the minute hand points to 6 (30 minutes) and the hour hand has moved halfway between 12 and 1.',
    correctionTips: [
      'Turn a geared teaching clock slowly from 12:00 to 12:30 to watch BOTH hands move together.',
      'Remember each number on the clock equals 5 minutes (6 × 5 = 30 minutes).',
    ],
  },
];
