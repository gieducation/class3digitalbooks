import type {MisconceptionPoster, UnitLesson} from '../../types/curriculum';
import {enUnit05, enUnit06, enUnit07, enUnit08} from './lessons';

export const ENGLISH_LESSONS: UnitLesson[] = [enUnit05, enUnit06, enUnit07, enUnit08];

export const ENGLISH_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'en-mc-01',
    subject: 'english',
    subjectLabel: 'English · Misconception Poster (WB p. 103)',
    question: "Select the word that rhymes with 'THERE'.",
    options: [
      {label: 'A', text: 'hair', pct: 49.8, isCorrect: true},
      {label: 'B', text: 'fear', pct: 10.9},
      {label: 'C', text: 'more', pct: 24.5},
      {label: 'D', text: 'them', pct: 9.7},
    ],
    image: '/images/class3/posters/en-mc-01.webp',
    mistakeSummary:
      'The "r" sound at the end of both "more" and "there" can cause confusion when students focus only on the ending consonant letter instead of the vowel sound.',
    explanation:
      'The correct answer is A) hair (49.80%). 24.50% chose "more" because it shares "-re", 10.90% chose "fear", and 9.70% chose "them" because both begin with "the".',
    correctionTips: [
      'Focus on the ending vowel + consonant sound together (there / hair), not just spelling letters.',
      'Practice word families (-at, -an, -et, -air/-ere) and play Rhyme Bingo or Rhyme Matching.',
    ],
  },
];
