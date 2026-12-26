import type {UnitLesson} from '../../types/curriculum';

export const enUnit05: UnitLesson = {
  id: 'en-c3-u05',
  subject: 'english',
  number: 'Unit 5',
  title: 'The Good Samaritan',
  subtitle: 'Worksheets 5.1–5.10 & Check Point 3 (WB pp. 42–55)',
  month: 'November',
  pages: 'WB pp. 42–55',
  focusBadge: 'Kindness & Compassion',
  lang: 'en-IN',
  steps: [
    {
      id: 'w5-1',
      label: 'Worksheet 5.1: Comprehension',
      emoji: '📖',
      block: {
        type: 'quiz',
        title: 'Worksheet 5.1: Read and Answer (WB p. 42)',
        questions: [
          {
            id: 'en5-w1-1',
            prompt: '1. What was the Jewish man’s main reason for leaving Jerusalem?',
            options: [
              'A) He was looking for a new home.',
              'B) He was going on a journey to Jericho.',
              'C) He was running away from robbers.',
              'D) He was going to meet a priest.',
            ],
            correctIndex: 1,
          },
          {
            id: 'en5-w1-2',
            prompt: '2. According to the story, what happened right after the robbers attacked him?',
            options: [
              'A) The man called for help.',
              'B) The man arrived in Jericho.',
              'C) The man was left wounded on the road.',
              'D) The Jewish priest stopped to help him.',
            ],
            correctIndex: 2,
          },
          {
            id: 'en5-w1-3',
            prompt: '3. Why did the man feel hopeful when he saw the priest?',
            options: [
              'A) Because he knew the priest had money.',
              'B) Because he thought the Jewish priest would certainly help him.',
              'C) Because the priest was his close friend.',
              'D) Because the priest was chasing the robbers.',
            ],
            correctIndex: 1,
          },
          {
            id: 'en5-w1-4',
            prompt: '4. How did the Jewish priest react when he saw the wounded man?',
            options: [
              'A) He sat down to talk to him.',
              'B) He chased after the gang of robbers.',
              'C) He shared his food and water.',
              'D) He did not stop and continued on his way.',
            ],
            correctIndex: 3,
          },
          {
            id: 'en5-w1-5',
            prompt: '5. True or False: “The Jewish man was travelling from Jericho to Jerusalem.”',
            options: ['True', 'False (Jerusalem to Jericho)'],
            correctIndex: 1,
          },
        ],
      },
    },
    {
      id: 'w5-2',
      label: 'Worksheet 5.2: Meanings',
      emoji: '💡',
      block: {
        type: 'match',
        title: 'Worksheet 5.2: Match Words to Meanings (WB p. 43)',
        instruction: 'Match each story word with its correct meaning.',
        pairs: [
          {id: 'm1', left: 'Utter', right: 'To say or speak something'},
          {id: 'm2', left: 'Surely', right: 'Without a doubt / certainly'},
          {id: 'm3', left: 'Compassion', right: 'Feeling sorry and wanting to help'},
          {id: 'm4', left: 'Fainting', right: 'Losing consciousness or becoming very weak'},
          {id: 'm5', left: 'Tender', right: 'A gentle, kind, and soft voice'},
        ],
      },
    },
    {
      id: 'w5-3',
      label: 'Worksheet 5.3: Characters',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Worksheet 5.3: Match Character with Thought or Action (WB p. 44)',
        instruction: 'Match each character with their role in the passage.',
        pairs: [
          {id: 'c1', left: 'The Levite', right: 'He walked away just as the priest did.'},
          {id: 'c2', left: 'The Samaritan', right: 'He knelt down and asked the man what happened.'},
          {id: 'c3', left: 'The Jewish Man', right: 'He was almost fainting and could say: "Robbers!"'},
          {id: 'c4', left: 'The inn-keeper', right: 'He took good care of the Jewish man.'},
        ],
      },
    },
    {
      id: 'w5-4',
      label: 'Worksheet 5.4: Antonyms & Rhymes',
      emoji: '⚖️',
      block: {
        type: 'quiz',
        title: 'Worksheet 5.4: Pick the Correct Antonym (WB p. 45)',
        questions: [
          {
            id: 'en5-w4-1',
            prompt: '1. Jews and Samaritans were usually enemies. The Samaritan acted like a _____.',
            options: ['A) stranger', 'B) rival', 'C) friend', 'D) soldier'],
            correctIndex: 2,
          },
          {
            id: 'en5-w4-2',
            prompt: '2. The priest was unhelpful. In contrast, the Samaritan was very _____.',
            options: ['A) lazy', 'B) resourceful', 'C) grateful', 'D) helpful'],
            correctIndex: 3,
          },
          {
            id: 'en5-w4-3',
            prompt: '3. After the attack the man was weak, then became _____ enough to travel home.',
            options: ['A) fit (strong)', 'B) tired', 'C) quiet', 'D) famous'],
            correctIndex: 0,
          },
          {
            id: 'en5-w4-4',
            prompt: '4. While the robbers were greedy, the Samaritan showed _____.',
            options: ['A) greed', 'B) generosity', 'C) fear', 'D) speed'],
            correctIndex: 1,
          },
          {
            id: 'en5-w4-5',
            prompt: '5. The priest stayed far, while the Samaritan knelt _____ him.',
            options: ['A) near', 'B) above', 'C) behind', 'D) away'],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'w5-5',
      label: 'Worksheet 5.5: Simple Past',
      emoji: '⏪',
      block: {
        type: 'match',
        title: 'Worksheet 5.5: Regular Verbs – Simple Past Form (WB p. 46)',
        instruction: 'Match each verb to its Simple Past form.',
        pairs: [
          {id: 'v1', left: 'open', right: 'opened'},
          {id: 'v2', left: 'plant', right: 'planted'},
          {id: 'v3', left: 'visit', right: 'visited'},
          {id: 'v4', left: 'want', right: 'wanted'},
          {id: 'v5', left: 'clean', right: 'cleaned'},
          {id: 'v6', left: 'wash', right: 'washed'},
        ],
      },
    },
    {
      id: 'w5-7',
      label: 'Worksheet 5.7: Superhero Poster',
      emoji: '🦸',
      block: {
        type: 'info-cards',
        title: 'Worksheet 5.7: BE A SUPERHERO! (WB p. 48)',
        subtitle: 'Five ways to be a kind superhero at school:',
        cards: [
          {title: 'Be kind', subtitle: 'to others.', emoji: '💖'},
          {title: 'Stand up', subtitle: 'to bullies.', emoji: '🛡️'},
          {title: 'Help children', subtitle: 'who are sad.', emoji: '🤝'},
          {title: 'Reach out', subtitle: 'to students who are alone.', emoji: '👋'},
          {title: 'Lend a helping hand', subtitle: 'whenever someone needs help.', emoji: '🙌'},
        ],
      },
    },
    {
      id: 'w5-8',
      label: 'Worksheet 5.8: Peacock & Crane',
      emoji: '🦚',
      block: {
        type: 'reading',
        title: 'Worksheet 5.8: Reading Passage (WB p. 49)',
        passage: {
          title: 'The Peacock and the Crane',
          lines: [
            'One day a peacock met a crane and said, “I feel sorry for you. You have so dull feathers. Look at the fine colours of my feathers.”',
            'The crane replied, “Well, your feathers are brighter than mine. I can fly high up into the sky, but you can’t do this.”',
            'The peacock felt sorry for its behaviour and went away.',
          ],
          questions: [
            {
              id: 'en5-w8-1',
              prompt: '1. What special ability did the crane have that the peacock lacked?',
              options: [
                'A) Changing feather colors',
                'B) The ability to fly high into the sky',
                'C) Swimming across lakes',
                'D) Running very fast',
              ],
              correctIndex: 1,
            },
            {
              id: 'en5-w8-2',
              prompt: '2. What is the moral of this story?',
              options: [
                'A) Feel sorry for others',
                'B) It is better to be useful than just beautiful.',
                'C) Cranes and peacocks cannot be friends',
                'D) Bright colours are always better',
              ],
              correctIndex: 1,
            },
            {
              id: 'en5-w8-3',
              prompt: '3. In the story, the word “dull” means:',
              options: ['A) shiny and bright', 'B) hard or sharp', 'C) not bright or colourful', 'D) very smart'],
              correctIndex: 2,
            },
          ],
        },
      },
    },
    {
      id: 'w5-10',
      label: 'Worksheet 5.10: Self-Reflection',
      emoji: '🌟',
      block: {
        type: 'quiz',
        title: 'Worksheet 5.10: Self-Reflections (WB p. 51)',
        instruction: 'Kindness Self-Check: Help when someone is sad, stop to help a friend, and be kind to everyone. Examples of helper words: “Are you okay?” and “I’ll help!”',
        questions: [
          {
            id: 'en5-w10-1',
            prompt: '1. Who finally stopped to help the injured traveller?',
            options: [
              'A) A priest who was in a hurry to get to the temple.',
              'B) A neighbour who lived in the very next house.',
              'C) A Samaritan man who showed kindness to a stranger.',
            ],
            correctIndex: 2,
          },
          {
            id: 'en5-w10-2',
            prompt: '2. What is the main lesson we learn from “The Good Samaritan”?',
            options: [
              'A) Only help people who are your best friends.',
              'B) Being a ‘neighbour’ means showing kindness and mercy to everyone, even people who are different from us.',
              'C) It is okay to walk past someone in need if you are busy.',
            ],
            correctIndex: 1,
          },
          {
            id: 'en5-w10-3',
            prompt: '3. If you see someone spilling water or getting an answer wrong, choose to:',
            options: ['Laugh', 'Walk away', 'Help them fix it'],
            correctIndex: 2,
          },
        ],
      },
    },
  ],
};

export const enUnit06: UnitLesson = {
  id: 'en-c3-u06',
  subject: 'english',
  number: 'Unit 6',
  title: 'Do Good and Reap Good',
  subtitle: 'Worksheets 6.1–6.10 & Check Point 3 (WB pp. 56–72)',
  month: 'December',
  pages: 'WB pp. 56–72',
  focusBadge: 'Echo & Good Words',
  lang: 'en-IN',
  steps: [
    {
      id: 'w6-1',
      label: 'Worksheet 6.1: Comprehension',
      emoji: '🏔️',
      block: {
        type: 'quiz',
        title: 'Worksheet 6.1: Malli and the Valley (WB p. 56)',
        questions: [
          {
            id: 'en6-w1-1',
            prompt: '1. Where did Malli live with his mother?',
            options: [
              'A) On top of a high mountain.',
              'B) In a valley.',
              'C) Inside a big city.',
              'D) Next to a beach.',
            ],
            correctIndex: 1,
          },
          {
            id: 'en6-w1-2',
            prompt: '2. What special event happened every Saturday in the valley?',
            options: [
              'A) A football match.',
              'B) The weekly fair.',
              'C) A school picnic.',
              'D) A tree-planting day.',
            ],
            correctIndex: 1,
          },
          {
            id: 'en6-w1-3',
            prompt: '3. Which treat did Malli enjoy buying most?',
            options: ['A) chocolate cake', 'B) fresh fruit', 'C) warm bread', 'D) ice cream'],
            correctIndex: 3,
          },
          {
            id: 'en6-w1-4',
            prompt: '4. Alphabetical order of “mother, valley, beautiful, hill”:',
            options: [
              'beautiful, hill, mother, valley',
              'hill, beautiful, valley, mother',
              'mother, hill, beautiful, valley',
              'valley, mother, hill, beautiful',
            ],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'w6-2',
      label: 'Worksheet 6.2: Match & Odd One',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Worksheet 6.2: Match Action to Reason (WB p. 57)',
        instruction: 'Connect Column A (Action) with Column B (Reason).',
        pairs: [
          {id: 'a1', left: "Malli's face turned red", right: 'Because he was very angry.'},
          {id: 'a2', left: 'Malli felt afraid', right: 'Because he heard a voice from the valley.'},
          {id: 'a3', left: '"That is not fair!"', right: 'What Malli shouted in the valley.'},
          {id: 'a4', left: 'Ten rupees', right: 'The amount for ice cream.'},
          {id: 'a5', left: 'Whatever we do', right: 'We get back the same in return.'},
        ],
      },
    },
    {
      id: 'w6-3',
      label: 'Worksheet 6.3: Sequence & Sentences',
      emoji: '🔢',
      block: {
        type: 'quiz',
        title: 'Worksheet 6.3: Story Sequence & Sentences (WB p. 58)',
        instruction: 'Correct story order: (1) Once there lived a boy named Malli → (2) Mother did not give money → (3) Ran out & shouted → (4) Heard echo → (5) Mother laughed & told him to speak good words → (6) Happy & learned good words come back.',
        questions: [
          {id: 'en6-w3-1', prompt: '1. Malli’s mother _____ when she heard his story.', options: ['laughed', 'cried'], correctIndex: 0},
          {id: 'en6-w3-2', prompt: '2. Malli went back and shouted, “I _____ you!”', options: ['love', 'hate'], correctIndex: 0},
          {id: 'en6-w3-3', prompt: '3. After shouting, Malli heard an _____ repeating his words.', options: ['image', 'echo'], correctIndex: 1},
          {id: 'en6-w3-4', prompt: '4. The boy _____ his mother when he got home.', options: ['hugged', 'pushed'], correctIndex: 0},
          {id: 'en6-w3-5', prompt: '5. Rearrange: “mother / laughed / His / aloud”', options: ['His mother laughed aloud.', 'Mother his aloud laughed.'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'w6-4',
      label: 'Worksheet 6.4: Opposites',
      emoji: '↔️',
      block: {
        type: 'match',
        title: 'Worksheet 6.4: Match Words with Their Opposites (WB p. 59)',
        instruction: 'Pair each word with its antonym (opposite).',
        pairs: [
          {id: 'o1', left: 'happy', right: 'sad'},
          {id: 'o2', left: 'little', right: 'big'},
          {id: 'o3', left: 'new', right: 'old'},
          {id: 'o4', left: 'love', right: 'hate'},
          {id: 'o5', left: 'afraid', right: 'brave'},
        ],
      },
    },
    {
      id: 'w6-5',
      label: 'Worksheet 6.5–6.6: Past Tense',
      emoji: '⏪',
      block: {
        type: 'quiz',
        title: 'Worksheet 6.6: Fill in with Suitable Verb Forms (WB p. 61)',
        questions: [
          {
            id: 'en6-w6-1',
            prompt: '1. She _____ to school on foot yesterday.',
            options: ['(a) walk', '(b) walked', '(c) walking'],
            correctIndex: 1,
          },
          {
            id: 'en6-w6-2',
            prompt: '2. Mounika _____ her project work ten minutes ago.',
            options: ['(a) complete', '(b) completing', '(c) completed'],
            correctIndex: 2,
          },
          {
            id: 'en6-w6-3',
            prompt: '3. His father _____ this house last year.',
            options: ['(a) buy', '(b) brought', '(c) bought'],
            correctIndex: 2,
          },
          {
            id: 'en6-w6-4',
            prompt: '4. My mother _____ biryani last Sunday.',
            options: ['(a) cook', '(b) cooking', '(c) cooked'],
            correctIndex: 2,
          },
          {
            id: 'en6-w6-5',
            prompt: '5. Sujatha _____ her clothes yesterday evening.',
            options: ['(a) washed', '(b) washing', '(c) wash'],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'w6-7',
      label: 'Worksheet 6.7: Dialogue & Intro',
      emoji: '🗣️',
      block: {
        type: 'info-cards',
        title: 'Worksheet 6.7: Market Dialogue & Friend Introduction (WB p. 62)',
        subtitle: 'Clue box: vegetables, money, tomatoes, welcome, how much',
        cards: [
          {title: 'Customer → Seller', subtitle: '“Show me some vegetables.” · “How much?” (₹20/kg)', emoji: '🥕'},
          {title: 'Completing the Sale', subtitle: '“Ok, here are the tomatoes.” · “Here is the money.” · “You are welcome.”', emoji: '🍅'},
          {title: 'Introduce Raju (Friend)', subtitle: 'Dad! This is my friend. His name is Raju. He is in Class Three. His father is a farmer. Every Sunday we play cricket.', emoji: '🤝'},
        ],
      },
    },
    {
      id: 'w6-8',
      label: 'Worksheet 6.8: Chinnari’s Gift',
      emoji: '🎁',
      block: {
        type: 'reading',
        title: 'Worksheet 6.8: Reading Passage (WB p. 63)',
        passage: {
          title: 'Chinnari’s Birthday Gift',
          lines: [
            'Chinnari is a four-year-old girl. She packed a birthday gift for her father and wrapped it in golden-coloured paper. She placed the box under her father’s pillow.',
            'When her father opened the gift, he found nothing inside and shouted at her. Chinnari looked at him with tears in her eyes and said, “Daddy, it is not empty, I blew my kisses into that box before packing it.”',
            'The father was surprised and ashamed of his act. He felt sorry and hugged her.',
          ],
          questions: [
            {
              id: 'en6-w8-1',
              prompt: '1. Where did Chinnari hide the gift box?',
              options: [
                'A) Under her father’s pillow',
                'B) Inside a cupboard',
                'C) Under the bed',
                'D) On the dining table',
              ],
              correctIndex: 0,
            },
            {
              id: 'en6-w8-2',
              prompt: '2. What did Chinnari say she put inside the box?',
              options: ['A) Toys and candies', 'B) Golden flowers', 'C) Her kisses', 'D) A birthday card'],
              correctIndex: 2,
            },
            {
              id: 'en6-w8-3',
              prompt: '3. How did the father feel at the end of the story?',
              options: ['A) Happy and proud', 'B) Surprised and ashamed', 'C) Still angry', 'D) Sleepy'],
              correctIndex: 1,
            },
          ],
        },
      },
    },
    {
      id: 'w6-9',
      label: 'Worksheet 6.9: Valley Echo',
      emoji: '⛰️',
      block: {
        type: 'reading',
        title: 'Worksheet 6.9: Read and Answer (WB p. 64)',
        passage: {
          title: 'Malli and the Valley Echo',
          lines: [
            'A young boy named Malli once got angry with his mother and ran out to a quiet valley. He shouted, “That is not fair!” into the mountains, and was surprised to hear the same words echoed back.',
            'Thinking a bad boy was hiding there, he ran home to tell his mother. She smiled and told him to shout kind words instead. When Malli shouted, “I love you!” the valley echoed the sweet words back.',
          ],
          questions: [
            {id: 'en6-w9-1', prompt: '1. What did Malli shout first?', options: ['A) I am hungry.', 'B) That is not fair!', 'C) Hello!', 'D) I am a king.'], correctIndex: 1},
            {id: 'en6-w9-2', prompt: '2. Why was Malli afraid when he heard the echo?', options: ['A) Mother followed him', 'B) A monster', 'C) Afraid of dark', 'D) Thought a bad boy was hiding in the valley'], correctIndex: 3},
            {id: 'en6-w9-3', prompt: '3. What did his mother tell him to shout the second time?', options: ['A) I am sorry', 'B) Please help me', 'C) I love you', 'D) Go away'], correctIndex: 2},
            {id: 'en6-w9-4', prompt: '4. What is an “echo”?', options: ['A) A bird', 'B) A secret language', 'C) The sound of your own voice coming back to you', 'D) Name of a boy'], correctIndex: 2},
            {id: 'en6-w9-5', prompt: '5. Moral of the story:', options: ['A) Never go alone', 'B) If we do good, good will come back to us.', 'C) Shout loudly'], correctIndex: 1},
          ],
        },
      },
    },
    {
      id: 'w6-10',
      label: 'Worksheet 6.10: Kindness Seeds',
      emoji: '🌱',
      block: {
        type: 'quiz',
        title: 'Worksheet 6.10: Self-Reflections — Kindness Seeds (WB p. 65)',
        questions: [
          {id: 'en6-w10-1', prompt: '1. How do you feel when you help someone?', options: ['A) Grumpy and tired', 'B) Happy and warm inside', 'C) Nothing'], correctIndex: 1},
          {id: 'en6-w10-2', prompt: '2. If you help a friend who trips and falls, what might happen later?', options: ['A) That friend might help me when I have a hard day.', 'B) They will be mean.', 'C) Nothing ever happens.'], correctIndex: 0},
          {id: 'en6-w10-3', prompt: '3. What “Good” can you “Reap” by being a nice person?', options: ['A) More homework', 'B) Having good friends who care about me', 'C) Getting in trouble'], correctIndex: 1},
          {id: 'en6-w10-4', prompt: '4. You find a lost toy on the playground. The “Good” thing to do:', options: ['A) Hide it in backpack', 'B) Leave it', 'C) Give it to a teacher so the owner can find it'], correctIndex: 2},
          {id: 'en6-w10-5', prompt: '5. Your mom is carrying heavy grocery bags. How can you help?', options: ['A) Hold the door open and offer to carry a small bag', 'B) Play video games', 'C) Ask about dinner ten times'], correctIndex: 0},
          {id: 'en6-w10-6', prompt: '6. Why do good things even when no one is watching?', options: ['A) For a giant trophy', 'B) Because doing good makes us a better person on the inside', 'C) Scared of getting caught'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'cp3',
      label: 'Check Point 3 (Units 5 & 6)',
      emoji: '🏆',
      block: {
        type: 'quiz',
        title: 'Check Point – 3: Lessons V & VI (WB pp. 70–72)',
        questions: [
          {
            id: 'en-cp3-1',
            prompt: '1. What did Malli learn when the valley echoed "I love you!" back to him?',
            options: [
              'A) That a mean boy was hiding.',
              'B) That he should shout loudly.',
              'C) That if we do good, good will always come back to us.',
            ],
            correctIndex: 2,
          },
          {
            id: 'en-cp3-2',
            prompt: '2. Unscramble: E N O M Y (something Malli wanted)',
            options: ['MONEY', 'HONEY', 'ENEMY', 'MANY'],
            correctIndex: 0,
          },
          {
            id: 'en-cp3-3',
            prompt: '3. Unscramble: N O D Y E K (animal that carried the wounded man)',
            options: ['MONKEY', 'DONKEY', 'KEY', 'DOVE'],
            correctIndex: 1,
          },
          {
            id: 'en-cp3-4',
            prompt: '4. Fill in: The children _____ (watch) a cartoon last night.',
            options: ['watch', 'watches', 'watched', 'watching'],
            correctIndex: 2,
          },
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
  subtitle: 'Worksheets 7.1–7.10 (WB pp. 73–86)',
  month: 'Dec–Jan',
  pages: 'WB pp. 73–86',
  focusBadge: 'Hard Work & Articles',
  lang: 'en-IN',
  steps: [
    {
      id: 'w7-1',
      label: 'Worksheet 7.1: Reading & Spelling',
      emoji: '🐜',
      block: {
        type: 'quiz',
        title: 'Worksheet 7.1: Grasshopper and the Ants (WB p. 73)',
        questions: [
          {
            id: 'en7-w1-1',
            prompt: '1. What did the grasshopper enjoy doing most?',
            options: ['A) Gathering food', 'B) Building a house', 'C) Singing and dancing', 'D) Helping the ants'],
            correctIndex: 2,
          },
          {
            id: 'en7-w1-2',
            prompt: '2. Why were the ants so busy?',
            options: [
              'A) Going to a party',
              'B) Hiding from the grasshopper',
              'C) Gathering food for the rainy season',
              'D) Learning to dance',
            ],
            correctIndex: 2,
          },
          {
            id: 'en7-w1-3',
            prompt: '3. Which word best describes the ants in this story?',
            options: ['A) lazy', 'B) hardworking', 'C) grumpy', 'D) bored'],
            correctIndex: 1,
          },
          {
            id: 'en7-w1-4',
            prompt: '4. Choose the correct spelling:',
            options: ['grashopper', 'grasshoper', 'grashoper', 'grasshopper'],
            correctIndex: 3,
          },
        ],
      },
    },
    {
      id: 'w7-2',
      label: 'Worksheet 7.2: Antonyms',
      emoji: '↔️',
      block: {
        type: 'quiz',
        title: 'Worksheet 7.2: Opposites & Alphabetical Order (WB p. 74)',
        questions: [
          {id: 'en7-w2-1', prompt: '1. Opposite of “advised” (helped with good suggestion):', options: ['warned', 'misled', 'helped'], correctIndex: 1},
          {id: 'en7-w2-2', prompt: '2. Opposite of “silly”:', options: ['wise', 'funny', 'playful'], correctIndex: 0},
          {id: 'en7-w2-3', prompt: '3. Opposite of “far away”:', options: ['distant', 'long', 'nearby'], correctIndex: 2},
          {id: 'en7-w2-4', prompt: '4. Opposite of “continued”:', options: ['stopped', 'stayed', 'repeated'], correctIndex: 0},
          {id: 'en7-w2-5', prompt: '5. Opposite of “gather”:', options: ['collect', 'scatter', 'pick'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'w7-3',
      label: 'Worksheet 7.3: Synonyms & Meanings',
      emoji: '💡',
      block: {
        type: 'quiz',
        title: 'Worksheet 7.3: Odd One Out & Meanings (WB p. 75)',
        questions: [
          {id: 'en7-w3-1', prompt: '1. Odd word out (not loud): Shout – Yell – Whisper – Call', options: ['Shout', 'Yell', 'Whisper', 'Call'], correctIndex: 2},
          {id: 'en7-w3-2', prompt: '2. Odd word out (not collect): Gather – Collect – Pile up – Throw', options: ['Gather', 'Collect', 'Pile up', 'Throw'], correctIndex: 3},
          {id: 'en7-w3-3', prompt: '3. Odd word out (not foolish): Foolish – Smart – Silly – Unwise', options: ['Foolish', 'Smart', 'Silly', 'Unwise'], correctIndex: 1},
          {id: 'en7-w3-4', prompt: '4. Odd word out (not moving forward): Continue – Keep going – Stop – Proceed', options: ['Continue', 'Stop', 'Proceed'], correctIndex: 1},
          {id: 'en7-w3-5', prompt: '5. Odd word out (not early): Early – Ahead of time – Soon – Late', options: ['Early', 'Soon', 'Late'], correctIndex: 2},
        ],
      },
    },
    {
      id: 'w7-4',
      label: 'Worksheet 7.4: Insect Word Search',
      emoji: '🔎',
      block: {
        type: 'word-search',
        title: 'Worksheet 7.4: Find the 10 Hidden Insects (WB p. 76)',
        image: '/images/class3/english/en-u07-insects.webp',
        spec: {
          prompt: 'Find across or down: ANT, BUTTERFLY, BEE, CRICKET, DRAGONFLY, FLY, LADYBUG, MOSQUITO, MOTH, WASP.',
          grid: [
            ['A', 'B', 'U', 'T', 'T', 'E', 'R', 'F', 'L', 'Y'],
            ['N', 'E', 'L', 'A', 'D', 'Y', 'B', 'U', 'G', 'Z'],
            ['T', 'E', 'G', 'R', 'A', 'S', 'S', 'H', 'O', 'P'],
            ['M', 'O', 'S', 'Q', 'U', 'I', 'T', 'O', 'P', 'E'],
            ['C', 'R', 'I', 'C', 'K', 'E', 'T', 'N', 'E', 'R'],
            ['D', 'R', 'A', 'G', 'O', 'N', 'F', 'L', 'Y', 'B'],
            ['F', 'L', 'Y', 'L', 'M', 'O', 'T', 'H', 'E', 'E'],
            ['B', 'E', 'E', 'W', 'A', 'S', 'P', 'S', 'X', 'M'],
          ],
          words: [
            'ANT',
            'BUTTERFLY',
            'BEE',
            'CRICKET',
            'DRAGONFLY',
            'FLY',
            'LADYBUG',
            'MOSQUITO',
            'MOTH',
            'WASP',
          ],
        },
      },
    },
    {
      id: 'w7-5',
      label: 'Worksheet 7.5: Articles (a/an/the)',
      emoji: '🔤',
      block: {
        type: 'quiz',
        title: 'Worksheet 7.5: Articles Practice (WB p. 77)',
        questions: [
          {
            id: 'en7-w5-1',
            prompt: '1. Once there was _____ grasshopper who loved to sing.',
            options: ['a', 'an', 'the'],
            correctIndex: 0,
          },
          {
            id: 'en7-w5-2',
            prompt: '2. The grasshopper saw _____ ant carrying a grain.',
            options: ['a', 'an', 'the'],
            correctIndex: 1,
          },
          {
            id: 'en7-w5-3',
            prompt: '3. The squirrel found _____ acorn to save for later.',
            options: ['a', 'an', 'the'],
            correctIndex: 1,
          },
          {
            id: 'en7-w5-4',
            prompt: '4. "_____ sun was shining during the summer."',
            options: ['A', 'An', 'The', 'Some'],
            correctIndex: 2,
          },
          {
            id: 'en7-w5-5',
            prompt: '5. Choose the correct pair: "I see _____ ant and _____ grasshopper."',
            options: ['A) a, an', 'B) an, a', 'C) the, an', 'D) a, a'],
            correctIndex: 1,
          },
        ],
      },
    },
    {
      id: 'w7-6',
      label: 'Worksheet 7.6: Story Train',
      emoji: '🚂',
      block: {
        type: 'quiz',
        title: 'Worksheet 7.6: Story Train, Punctuation & Rearrange (WB p. 78)',
        instruction: 'Story Train: (1) Beginning — Grasshopper sang & danced while ants worked. (2) Middle — Ants & squirrels warned him to gather food. (3) End — Rain came, grasshopper had nothing to eat & learned to work hard.',
        questions: [
          {id: 'en7-w6-1', prompt: '1. Punctuate: “where did you put the peanut butter”', options: ['Where did you put the peanut butter?', 'Where did you put the peanut butter.'], correctIndex: 0},
          {id: 'en7-w6-2', prompt: '2. Punctuate: “do you want to play soccer with us”', options: ['Do you want to play soccer with us?', 'Do you want to play soccer with us.'], correctIndex: 0},
          {id: 'en7-w6-3', prompt: '3. Rearrange: “season / The / rainy / far / is / away”', options: ['The rainy season is far away.', 'Rainy the season away is far.'], correctIndex: 0},
          {id: 'en7-w6-4', prompt: '4. Rearrange: “grasshopper / The poor / nothing / had / to eat”', options: ['The poor grasshopper had nothing to eat.', 'Nothing had the poor grasshopper to eat.'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'w7-7',
      label: 'Worksheet 7.7: Antonyms',
      emoji: '↔️',
      block: {
        type: 'match',
        title: 'Worksheet 7.7: Match the Antonyms (WB p. 79)',
        instruction: 'Draw a line to match Column A with its opposite in Column B.',
        pairs: [
          {id: 'a1', left: 'summer', right: 'winter'},
          {id: 'a2', left: 'hardworking', right: 'lazy'},
          {id: 'a3', left: 'lost', right: 'found'},
          {id: 'a4', left: 'ask', right: 'answer'},
          {id: 'a5', left: 'past', right: 'future'},
          {id: 'a6', left: 'full', right: 'empty'},
          {id: 'a7', left: 'take', right: 'give'},
        ],
      },
    },
    {
      id: 'w7-9',
      label: 'Worksheet 7.9: Hare & Tortoise',
      emoji: '🐢',
      block: {
        type: 'reading',
        title: 'Worksheet 7.9: Reading Passage (WB p. 81)',
        passage: {
          title: 'The Hare and the Tortoise',
          lines: [
            'Once, there was a hare who bragged about how fast he could run. He challenged the tortoise to a race. Soon the hare left the tortoise far behind and took a nap under a tree.',
            'While the hare slept, the tortoise kept walking slowly and steadily. He never stopped. When the hare woke up, the tortoise had already won the race!',
          ],
          questions: [
            {
              id: 'en7-w9-1',
              prompt: '1. Where did the hare decide to take his nap?',
              options: ['A) At the finish line', 'B) In his house', 'C) Under a tree', 'D) Near a river'],
              correctIndex: 2,
            },
            {
              id: 'en7-w9-2',
              prompt: '2. Why was the tortoise able to win the race?',
              options: [
                'A) The hare helped him.',
                'B) He ran very fast.',
                'C) He kept walking slowly and never stopped.',
                'D) The hare got lost.',
              ],
              correctIndex: 2,
            },
            {
              id: 'en7-w9-3',
              prompt: '3. To be “steady” during the race means he kept going without _____.',
              options: ['stopping', 'eating'],
              correctIndex: 0,
            },
          ],
        },
      },
    },
  ],
};

export const enUnit08: UnitLesson = {
  id: 'en-c3-u08',
  subject: 'english',
  number: 'Unit 8',
  title: 'King Sibi and the Dove',
  subtitle: 'Worksheets 8.1–8.10 & Check Point 4 (WB pp. 87–102)',
  month: 'February',
  pages: 'WB pp. 87–102',
  focusBadge: 'Promise & Prepositions',
  lang: 'en-IN',
  steps: [
    {
      id: 'w8-1',
      label: 'Worksheet 8.1: Comprehension',
      emoji: '👑',
      block: {
        type: 'quiz',
        title: 'Worksheet 8.1: King Sibi (WB p. 87)',
        questions: [
          {
            id: 'en8-w1-1',
            prompt: '1. What kind of ruler was King Sibi?',
            options: ['A) Greedy and mean', 'B) Kind and generous', 'C) Angry and loud', 'D) Lazy and slow'],
            correctIndex: 1,
          },
          {
            id: 'en8-w1-2',
            prompt: '2. Why was the dove afraid?',
            options: ['A) It was lost.', 'B) An eagle was chasing it.', 'C) It was very cold.', 'D) It disliked the King.'],
            correctIndex: 1,
          },
          {
            id: 'en8-w1-3',
            prompt: '3. A “protector” is a _____.',
            options: ['friend who saves', 'enemy who hurts'],
            correctIndex: 0,
          },
          {
            id: 'en8-w1-4',
            prompt: '4. Choose the correct spelling:',
            options: ['egale', 'eagel', 'eagle', 'egle'],
            correctIndex: 2,
          },
        ],
      },
    },
    {
      id: 'w8-3',
      label: 'Worksheet 8.3: Vocabulary',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Worksheet 8.3: Match Words with Meanings (WB p. 89)',
        instruction: 'Connect Column A with its simple meaning in Column B.',
        pairs: [
          {id: 'v1', left: 'Gods', right: 'Powerful, heavenly beings'},
          {id: 'v2', left: 'Charity', right: 'Helping people who are in need'},
          {id: 'v3', left: 'Test', right: 'A way to find out the truth about someone'},
          {id: 'v4', left: 'Satisfied', right: 'Happy and pleased with the result'},
          {id: 'v5', left: 'Praised', right: 'To show high respect or say good things'},
        ],
      },
    },
    {
      id: 'w8-5-sort',
      label: 'Worksheet 8.5: Word Categories',
      emoji: '🗂️',
      block: {
        type: 'sort',
        title: 'Worksheet 8.5: Sort Nouns, Verbs, Prepositions & Adjectives (WB p. 91)',
        instruction: 'Put each word from the box into the right category.',
        buckets: [
          {id: 'noun', label: 'Nouns'},
          {id: 'verb', label: 'Verbs'},
          {id: 'prep', label: 'Prepositions'},
          {id: 'adj', label: 'Adjectives'},
        ],
        items: [
          {id: 'n1', label: 'king', bucketId: 'noun'},
          {id: 'n2', label: 'dove', bucketId: 'noun'},
          {id: 'n3', label: 'eagle', bucketId: 'noun'},
          {id: 'v1', label: 'flies', bucketId: 'verb'},
          {id: 'v2', label: 'help', bucketId: 'verb'},
          {id: 'v3', label: 'give', bucketId: 'verb'},
          {id: 'p1', label: 'on', bucketId: 'prep'},
          {id: 'p2', label: 'under', bucketId: 'prep'},
          {id: 'p3', label: 'near', bucketId: 'prep'},
          {id: 'a1', label: 'kind', bucketId: 'adj'},
          {id: 'a2', label: 'scared', bucketId: 'adj'},
          {id: 'a3', label: 'heavy', bucketId: 'adj'},
        ],
      },
    },
    {
      id: 'w8-5-q',
      label: 'Worksheet 8.5: Prepositions Quiz',
      emoji: '📍',
      block: {
        type: 'quiz',
        title: 'Worksheet 8.5: Choose the Correct Preposition (WB p. 91)',
        questions: [
          {
            id: 'en8-w5-1',
            prompt: '1. The dove sat _____ the king’s lap.',
            options: ['A) under', 'B) on', 'C) behind', 'D) in'],
            correctIndex: 1,
          },
          {
            id: 'en8-w5-2',
            prompt: '2. The eagle was flying _____ the dove.',
            options: ['A) in', 'B) behind', 'C) under', 'D) on'],
            correctIndex: 1,
          },
          {
            id: 'en8-w5-3',
            prompt: '3. The servants brought the weighing scale and set it _____ the king.',
            options: ['A) in front of', 'B) in', 'C) under', 'D) behind'],
            correctIndex: 0,
          },
          {
            id: 'en8-w5-4',
            prompt: '4. The king is sitting _____ the palace.',
            options: ['A) on', 'B) under', 'C) in', 'D) beside'],
            correctIndex: 2,
          },
        ],
      },
    },
    {
      id: 'w8-9',
      label: 'Worksheet 8.9: Lion & Mouse',
      emoji: '🦁',
      block: {
        type: 'reading',
        title: 'Worksheet 8.9: Reading Passage (WB p. 95)',
        passage: {
          title: 'The Lion and the Mouse',
          lines: [
            'Once, a mighty lion caught a tiny mouse. The mouse begged, "Please spare me, and one day I will help you!" The lion kindly let the mouse go.',
            'Later, the lion was caught in a hunter’s strong net. The mouse heard the lion’s roar, ran to him, and bit the ropes with his sharp teeth. The lion was set free and realised that even a tiny friend can be a great saviour.',
          ],
          questions: [
            {
              id: 'en8-w9-1',
              prompt: '1. How did the lion get into trouble later?',
              options: ['A) He got stuck in a hunter’s net.', 'B) He fell into a river.'],
              correctIndex: 0,
            },
            {
              id: 'en8-w9-2',
              prompt: '2. How did the mouse save the lion?',
              options: ['A) By calling other lions.', 'B) By chewing through the ropes with his sharp teeth.'],
              correctIndex: 1,
            },
            {
              id: 'en8-w9-3',
              prompt: '3. Does “saviour” mean someone who saves another from danger?',
              options: ['A) Yes', 'B) No'],
              correctIndex: 0,
            },
          ],
        },
      },
    },
    {
      id: 'cp4',
      label: 'Check Point 4 (Units 7 & 8)',
      emoji: '🏆',
      block: {
        type: 'quiz',
        title: 'Check Point – 4: Lessons VII & VIII (WB pp. 101–102)',
        questions: [
          {
            id: 'en-cp4-1',
            prompt: '1. King Sibi offered his own flesh to the eagle because:',
            options: [
              'A) He wanted to keep his promise without letting the eagle starve.',
              'B) He wanted to show how strong he was.',
              'C) The eagle attacked him directly.',
            ],
            correctIndex: 0,
          },
          {
            id: 'en-cp4-2',
            prompt: '2. At the end of the story, who were the eagle and the dove in reality?',
            options: ['A) Magic forest animals', 'B) The King’s pet birds', 'C) Gods testing the King’s heart'],
            correctIndex: 2,
          },
          {
            id: 'en-cp4-3',
            prompt: '3. The grasshopper realized he made _____ error by not working.',
            options: ['a', 'an', 'the'],
            correctIndex: 1,
          },
          {
            id: 'en-cp4-4',
            prompt: '4. The king sat _____ his big throne.',
            options: ['in', 'on', 'behind', 'under'],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};
