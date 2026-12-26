import type {TextbookLesson} from '../types/textbook';
import {teC3L06Tb, teC3L07Tb, teC3L08Tb, teC3L09Tb} from './telugu/textbooks';
import {enC3U05Tb, enC3U06Tb, enC3U07Tb, enC3U08Tb} from './english/textbooks';
import {maC3U05Tb, maC3U06Tb, maC3U07Tb, maC3U08Tb, maC3U09Tb} from './maths/textbooks';
import {
  evsC3L07Tb,
  evsC3L08Tb,
  evsC3L09Tb,
  evsC3L10Tb,
  evsC3L11Tb,
} from './evs/textbooks';

/**
 * Central registry linking each Class 3 lesson ID to its paired
 * interactive Textbook module (`te-c3-l06`–`l09`, `en-c3-u05`–`u08`,
 * `ma-c3-u05`–`u09`, `evs-c3-l07`–`l11`).
 */
export const TEXTBOOK_LESSONS: Record<string, TextbookLesson> = {
  [teC3L06Tb.id]: teC3L06Tb,
  [teC3L07Tb.id]: teC3L07Tb,
  [teC3L08Tb.id]: teC3L08Tb,
  [teC3L09Tb.id]: teC3L09Tb,
  [enC3U05Tb.id]: enC3U05Tb,
  [enC3U06Tb.id]: enC3U06Tb,
  [enC3U07Tb.id]: enC3U07Tb,
  [enC3U08Tb.id]: enC3U08Tb,
  [maC3U05Tb.id]: maC3U05Tb,
  [maC3U06Tb.id]: maC3U06Tb,
  [maC3U07Tb.id]: maC3U07Tb,
  [maC3U08Tb.id]: maC3U08Tb,
  [maC3U09Tb.id]: maC3U09Tb,
  [evsC3L07Tb.id]: evsC3L07Tb,
  [evsC3L08Tb.id]: evsC3L08Tb,
  [evsC3L09Tb.id]: evsC3L09Tb,
  [evsC3L10Tb.id]: evsC3L10Tb,
  [evsC3L11Tb.id]: evsC3L11Tb,
};

export function getTextbookLesson(lessonId: string): TextbookLesson | undefined {
  return TEXTBOOK_LESSONS[lessonId];
}

export function getTextbookStepCount(lessonId: string): number {
  const tb = TEXTBOOK_LESSONS[lessonId];
  if (!tb) return 0;
  return tb.steps.filter((s) => s.card.type !== 'continued').length;
}
