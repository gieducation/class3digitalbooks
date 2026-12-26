import type {MisconceptionPoster, UnitLesson} from '../../types/curriculum';
import {enUnit05, enUnit06, enUnit07, enUnit08} from './lessons';

export const ENGLISH_LESSONS: UnitLesson[] = [enUnit05, enUnit06, enUnit07, enUnit08];

export const ENGLISH_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'en-mc-01',
    subject: 'english',
    subjectLabel: 'English · Unit 7 (p. 86)',
    question: 'Fill in the blank: “_____ sun is shining bright.”',
    options: [
      {label: 'A', text: 'A', pct: 20},
      {label: 'B', text: 'An', pct: 10},
      {label: 'C', text: 'The', pct: 62, isCorrect: true},
      {label: 'D', text: 'None', pct: 8},
    ],
    mistakeSummary: 'Students sometimes use “a” because “sun” begins with a consonant letter.',
    explanation: 'The correct answer is C) The. We use “the” for something unique, special or already known (like the sun, the moon).',
    correctionTips: [
      'Remember: a (consonant sound), an (vowel sound), the (unique/specific thing).',
    ],
  },
  {
    id: 'en-mc-02',
    subject: 'english',
    subjectLabel: 'English · Unit 6 (p. 67)',
    question: '“Malli feared the sound.” Choose the correct SYNONYM for “feared”.',
    options: [
      {label: 'A', text: 'Happy', pct: 10},
      {label: 'B', text: 'Scared', pct: 60, isCorrect: true},
      {label: 'C', text: 'Brave', pct: 22},
      {label: 'D', text: 'Joyful', pct: 8},
    ],
    mistakeSummary: 'Some learners pick the opposite (“brave”) instead of a synonym (same meaning).',
    explanation: 'The correct answer is B) Scared. Synonyms mean the SAME thing (afraid = scared, happy = glad).',
    correctionTips: [
      'Circle “SYNONYM (same)” vs “OPPOSITE (different)” before answering!',
    ],
  },
];
