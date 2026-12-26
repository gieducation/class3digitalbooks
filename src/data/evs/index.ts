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
    subjectLabel: 'EVS · Class 3',
    question: 'If you stand facing the rising Sun in the morning, which direction is behind you?',
    options: [
      {label: 'A', text: 'East (తూర్పు)', pct: 18},
      {label: 'B', text: 'West (పడమర)', pct: 56, isCorrect: true},
      {label: 'C', text: 'North (ఉత్తరం)', pct: 14},
      {label: 'D', text: 'South (దక్షిణం)', pct: 12},
    ],
    mistakeSummary: 'Students often swap Left/Right (North/South) with Front/Back (East/West).',
    explanation: 'The correct answer is B) West. The Sun rises in the East, so facing it puts East in front and West directly behind you.',
    correctionTips: [
      'Play the morning playground compass game: stretch arms out facing the Sun to remember all four directions.',
    ],
  },
];
