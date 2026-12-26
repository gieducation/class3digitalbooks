import type {UnitLesson} from '../../types/curriculum';

export const enUnit05: UnitLesson = {
  id: 'en-c3-u05',
  subject: 'english',
  number: 'Unit 5',
  title: 'The Good Samaritan',
  subtitle: 'Kindness, opposites, adjectives & regular past verbs',
  month: 'November',
  pages: 'TB pp. 51–63',
  focusBadge: 'Opposites · -d/-ed Verbs · 108',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Opposites (p. 55)',
      emoji: '↔️',
      block: {
        type: 'match',
        title: 'Match the Opposite Words (Activity 2, p. 62)',
        instruction: 'Match each word on the left with its opposite on the right.',
        pairs: [
          {id: 'p1', left: 'open', right: 'close'},
          {id: 'p2', left: 'after', right: 'before'},
          {id: 'p3', left: 'near', right: 'far'},
          {id: 'p4', left: 'stop', right: 'start'},
          {id: 'p5', left: 'kind', right: 'cruel'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Regular Past Verbs',
      emoji: '🔤',
      block: {
        type: 'word-builder',
        title: 'Form Regular Past Tense (-d / -ed)',
        instruction: 'Combine root verbs with -d or -ed (p. 57).',
        branches: [
          {prefix: 'live', suffixes: ['d'], results: ['lived']},
          {prefix: 'start', suffixes: ['ed'], results: ['started']},
          {prefix: 'open', suffixes: ['ed'], results: ['opened']},
          {prefix: 'prepare', suffixes: ['d'], results: ['prepared']},
        ],
        unscramble: [
          {scrambled: 'DNIK', answer: 'KIND'},
          {scrambled: 'NINN', answer: 'INN'},
        ],
      },
    },
    {
      id: 's3',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Unit 5 Complete Check-Up (pp. 62–63)',
        questions: [
          {id: 'q1', prompt: 'In the Stop picture (Activity 3, p. 56), there is a _____ house (opposite of big).', options: ['tall', 'small', 'white', 'closed'], correctIndex: 1},
          {id: 'q2', prompt: 'Who helped the wounded Jewish man?', options: ['A Jewish Priest', 'A Levite', 'A Samaritan', 'A Robber'], correctIndex: 2},
          {id: 'q3', prompt: 'What special title is given to Mother Teresa?', options: ['A Symbol of Wealth', 'A Symbol of Humanity', 'A Symbol of Power'], correctIndex: 1},
          {id: 'q4', prompt: 'What emergency number do we call for an ambulance in India?', options: ['108', '555', '999'], correctIndex: 0},
        ],
      },
    },
  ],
};

export const enUnit06: UnitLesson = {
  id: 'en-c3-u06',
  subject: 'english',
  number: 'Unit 6',
  title: 'Do Good And Reap Good',
  subtitle: 'Synonyms, regular past tense & The Moon poem',
  month: 'December',
  pages: 'TB pp. 64–76',
  focusBadge: 'Synonyms · Simple Past · Poem',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Synonyms (p. 68)',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Match Words with Their Synonyms (Activity 3, p. 68)',
        instruction: 'Connect words that have the same meaning.',
        pairs: [
          {id: 's1', left: 'happy', right: 'glad'},
          {id: 's2', left: 'hate', right: 'dislike'},
          {id: 's3', left: 'afraid', right: 'fearful'},
          {id: 's4', left: 'little', right: 'small'},
          {id: 's5', left: 'new', right: 'fresh'},
          {id: 's6', left: 'love', right: 'like'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Unit 6 Complete Check-Up (pp. 75–76)',
        questions: [
          {id: 'q1', prompt: '“Malli feared the sound.” Choose the synonym for “feared”:', options: ['Happy', 'Scared', 'Brave', 'Joyful'], correctIndex: 1},
          {id: 'q2', prompt: 'What letters are added to “live” to make “lived”?', options: ['-ing', '-s', '-d', '-es'], correctIndex: 2},
          {id: 'q3', prompt: 'What did Mukesh buy from the grocer (p. 69)?', options: ['Tomatoes', 'Apples', 'Potatoes', 'Onions'], correctIndex: 2},
          {id: 'q4', prompt: 'Last week the moon was shaped like a _____ .', options: ['bow', 'square', 'star'], correctIndex: 0},
        ],
      },
    },
  ],
};

export const enUnit07: UnitLesson = {
  id: 'en-c3-u07',
  subject: 'english',
  number: 'Unit 7',
  title: 'Hardwork Always Pays Off',
  subtitle: 'Articles (a, an, the), Word Chain & Enormous Turnip',
  month: 'Dec–Jan',
  pages: 'TB pp. 77–87',
  focusBadge: 'a / an / the · Word Chain',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Sort Articles',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'Sort Nouns for “a”, “an”, and “the” (pp. 81–82)',
        instruction: 'Choose the right article for each noun.',
        buckets: [
          {id: 'a', label: 'a (consonant sound)'},
          {id: 'an', label: 'an (vowel sound)'},
          {id: 'the', label: 'the (special/unique)'},
        ],
        items: [
          {id: 'i1', label: 'grasshopper', bucketId: 'a', emoji: '🦗'},
          {id: 'i2', label: 'ant', bucketId: 'an', emoji: '🐜'},
          {id: 'i3', label: 'sun', bucketId: 'the', emoji: '☀️'},
          {id: 'i4', label: 'apple', bucketId: 'an', emoji: '🍎'},
          {id: 'i5', label: 'cat', bucketId: 'a', emoji: '🐱'},
          {id: 'i6', label: 'moon', bucketId: 'the', emoji: '🌙'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Unit 7 Complete Check-Up (pp. 86–87)',
        questions: [
          {id: 'q1', prompt: 'The ants were going in a line. This means they are:', options: ['disciplined', 'lazy', 'careless'], correctIndex: 0},
          {id: 'q2', prompt: 'What did the old man plant that grew enormous?', options: ['Tomato seeds', 'Turnip seeds', 'Potato seeds'], correctIndex: 1},
          {id: 'q3', prompt: 'What does “enormous” mean?', options: ['Very big', 'Very small', 'Very loud'], correctIndex: 0},
        ],
      },
    },
  ],
};

export const enUnit08: UnitLesson = {
  id: 'en-c3-u08',
  subject: 'english',
  number: 'Unit 8',
  title: 'King Sibi And The Dove',
  subtitle: 'Prepositions of place, opposites & The Little Plant',
  month: 'February',
  pages: 'TB pp. 88–99',
  focusBadge: 'in / on / under / behind',
  lang: 'en-IN',
  steps: [
    {
      id: 's1',
      label: 'Opposites (p. 92)',
      emoji: '↔️',
      block: {
        type: 'match',
        title: 'Match Opposites (Activity 5, p. 92)',
        instruction: 'Match each word with its opposite.',
        pairs: [
          {id: 'o1', left: 'kind', right: 'cruel'},
          {id: 'o2', left: 'same', right: 'different'},
          {id: 'o3', left: 'high', right: 'low'},
          {id: 'o4', left: 'heavy', right: 'light'},
          {id: 'o5', left: 'gentle', right: 'rough'},
        ],
      },
    },
    {
      id: 's2',
      label: 'Quiz',
      emoji: '⭐',
      block: {
        type: 'quiz',
        title: 'Unit 8 Complete Check-Up (pp. 98–99)',
        questions: [
          {id: 'q1', prompt: '“I am blue with long colourful feathers. I can dance.”', options: ['Peacock', 'Crow', 'Parrot', 'Dove'], correctIndex: 0},
          {id: 'q2', prompt: 'Why is the school requesting donations in the notice (p. 88)?', options: ['For a picnic', 'To help cyclone-affected people', 'For sports day'], correctIndex: 1},
          {id: 'q3', prompt: 'Who said “Wake” and creep to the light?', options: ['The wind', 'The sunshine', 'The birds'], correctIndex: 1},
          {id: 'q4', prompt: 'One day, a tiger sat _____ a tree and saw a monkey _____ the tree.', options: ['under / on', 'on / under', 'in / beside'], correctIndex: 0},
        ],
      },
    },
  ],
};
