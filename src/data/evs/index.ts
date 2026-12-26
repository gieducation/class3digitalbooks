import type {MisconceptionPoster, UnitLesson} from '../../types/curriculum';
import {evsLesson07, evsLesson08, evsLesson09, evsLesson10, evsLesson11} from './lessons';

export const EVS_LESSONS: UnitLesson[] = [
  evsLesson07,
  evsLesson08,
  evsLesson09,
  evsLesson10,
  evsLesson11,
];

export const EVS_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'evs-mc-01',
    subject: 'evs',
    subjectLabel: 'EVS · Misconception Poster (WB p. 190)',
    question:
      'Which of the following modes of transport is likely to be the OLDEST?',
    options: [
      {label: 'A', text: 'Bus', pct: 10},
      {label: 'B', text: 'Horse back', pct: 38.9, isCorrect: true},
      {label: 'C', text: 'Bullock cart', pct: 44},
      {label: 'D', text: 'Airplane', pct: 7.1},
    ],
    image: '/images/class3/posters/evs-mc-01.webp',
    mistakeSummary:
      '44% of students chose Bullock cart — more than the correct answer (38.9%) — because they think carts are as old as animal riding.',
    explanation:
      'The correct answer is B) Horse back (38.9%). Humans first walked on foot, then rode domesticated animals like horses and buffaloes — long before the wheel was invented to build bullock carts.',
    correctionTips: [
      'Evolution order: (1) Hunter-Gatherer → On foot; (2) Domestication of animals → Horse/buffalo back; (3) Community dweller → Horse/bullock carts (after wheel invention); (4) Modern Human → Car, bike, airplane.',
      'Ask students: “Which came first — riding a horse or inventing the wooden wheel?”',
    ],
  },
];
