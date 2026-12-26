import type {TextbookLesson} from '../../types/textbook';

export const enC3U05Tb: TextbookLesson = {
  id: 'en-c3-u05',
  subject: 'english',
  number: 'Unit 5',
  title: 'The Good Samaritan',
  subtitle: 'Blossoms – 3 · November · TB pp. 51–63',
  pages: 'TB pp. 51–63',
  focusBadge: 'Kindness · Opposites · Regular Past Verbs',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb-interact',
      label: 'Let us Interact',
      emoji: '🤝',
      card: {
        type: 'listen-story',
        title: 'Activity 1 — Let us Interact (p. 51)',
        prompts: [
          'How many children do you see in the picture?',
          'What are the girls on the left side doing?',
          'Does the boy sitting on the ground look happy?',
          'What is the boy doing to help his injured friend?',
          'Is it good to help a friend who is hurt? Why?',
        ],
        questions: [
          {
            id: 'u5-q1',
            prompt: 'Is it good to help a friend who is hurt?',
            options: [{label: 'Yes, always be kind and helpful'}, {label: 'No, walk away'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'tb-story',
      label: 'Let us Read (1–12)',
      emoji: '📖',
      card: {
        type: 'listen-story',
        title: 'The Good Samaritan (pp. 52–54)',
        prompts: [
          'Notice the bold glossary words as you read: robber, priest, Levite, compassion, Samaritan, utter, tender, inn, gesture.',
        ],
        story: [
          'Once upon a time, an honest Jewish man lived in Jerusalem. One morning, he put some money in a bag and started his journey to Jericho.',
          'Suddenly, a gang of robbers beat him up cruelly and took away all his money. The Jewish man was seriously wounded and was left on the road.',
          'A Jewish priest passed by, and later a Levite came that way, but neither stopped to help him.',
          'Then a Samaritan riding a donkey saw the wounded man and felt compassion for him. He gave him water, washed his wounds and bandaged them.',
          'He took him to a nearby inn, paid the innkeeper to care for him, and promised to pay more when he returned. Soon the man recovered and always remembered the Samaritan’s kind gesture.',
        ],
        questions: [
          {
            id: 'u5-s-q1',
            prompt: 'Where did the Jewish man live?',
            options: [{label: 'Jerusalem'}, {label: 'Jericho'}, {label: 'Kolkata'}],
            correctIndex: 0,
          },
          {
            id: 'u5-s-q2',
            prompt: 'Who finally felt compassion and helped the wounded man?',
            options: [{label: 'A Jewish Priest'}, {label: 'A Levite'}, {label: 'A Samaritan'}],
            correctIndex: 2,
          },
        ],
      },
    },
    {
      id: 'tb-glossary',
      label: 'Glossary & Opposites',
      emoji: '📚',
      card: {
        type: 'domain-map',
        title: 'Glossary & Opposites (p. 55) + Regular Verbs (p. 57)',
        rows: [
          {domain: 'compassion / tender', activity: 'caring and kindness / soft and gentle'},
          {domain: 'inn / gesture', activity: 'a hotel providing lodging for travellers / an action showing a particular feeling'},
          {domain: 'Opposites (p. 55)', activity: 'open × close · after × before · near × far · stop × start · kind × cruel'},
          {domain: 'Regular Verbs (V₁ → V₂)', activity: 'live → lived · start → started · open → opened · stop → stopped'},
          {domain: 'Phonics — Let us Say (p. 58)', activity: 'owl, cow, howl, bow, loud, doubt, down, round, around, vowel, devour'},
        ],
      },
    },
    {
      id: 'tb-listening',
      label: 'Mother Teresa (Listening)',
      emoji: '🕊️',
      card: {
        type: 'listen-story',
        title: 'Activity 10 — Mother Teresa: A Symbol of Humanity (pp. 60–61)',
        prompts: [
          '“A life not lived for Others is not a life.” — Also remember Good Samaritan Law (p. 59): Call 108 to help accident victims!',
        ],
        story: [
          'Mother Teresa was a kind lady who helped poor people in India. She came to Kolkata long ago and spent her life serving the needy.',
          'She was given the Nobel Prize for peace. She is remembered for her love and care for others.',
        ],
        questions: [
          {
            id: 'u5-mt-q1',
            prompt: 'Where did Mother Teresa come to serve the needy?',
            options: [{label: 'Delhi'}, {label: 'Mumbai'}, {label: 'Kolkata'}, {label: 'Chennai'}],
            correctIndex: 2,
          },
          {
            id: 'u5-mt-q2',
            prompt: 'What prize did Mother Teresa receive for her good work?',
            options: [{label: 'The Nobel Prize'}, {label: 'A certificate'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'tb-check',
      label: 'Let us Practise',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Unit 5 — Let us Practise (pp. 62–63)',
        subtitle: 'Check your reading, vocabulary and grammar.',
        items: [
          {
            kind: 'mcq',
            id: 'u5-c1',
            number: 1,
            prompt: 'What is the opposite of “cruel” as given in the lesson?',
            options: [{label: 'Kind'}, {label: 'Bad'}, {label: 'Angry'}, {label: 'Heavy'}],
            correctIndex: 0,
          },
          {
            kind: 'mcq',
            id: 'u5-c2',
            number: 2,
            prompt: '“He opened his eyes with great difficulty.” The word “opened” is a:',
            options: [{label: 'Regular Verb'}, {label: 'Irregular Verb'}, {label: 'Adjective'}, {label: 'Noun'}],
            correctIndex: 0,
          },
          {
            kind: 'reveal-answer',
            id: 'u5-c3',
            number: 3,
            prompt: 'Punctuate (Activity 7, p. 58): “the jewish man saw a man coming towards him he was riding a donkey the man was a samaritan”',
            answer: 'The Jewish man saw a man coming towards him. He was riding a donkey. The man was a Samaritan.',
          },
          {
            kind: 'reveal-answer',
            id: 'u5-c4',
            number: 4,
            prompt: 'Whom should you call in India when a person is severely injured on the road?',
            answer: '108 (Ambulance)',
          },
        ],
      },
    },
  ],
};

export const enC3U06Tb: TextbookLesson = {
  id: 'en-c3-u06',
  subject: 'english',
  number: 'Unit 6',
  title: 'Do Good And Reap Good',
  subtitle: 'Blossoms – 3 · December · TB pp. 64–76',
  pages: 'TB pp. 64–76',
  focusBadge: 'Synonyms · Simple Past · The Moon',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb-story',
      label: 'Let us Read',
      emoji: '⛰️',
      card: {
        type: 'listen-story',
        title: 'Do Good And Reap Good (pp. 65–66)',
        prompts: ['In life, whatever we do, we get back the same.'],
        story: [
          'Once, there lived a boy named Malli with his mother, in a valley surrounded by beautiful hills and trees. On Saturday, the weekly fair took place.',
          'One Saturday, Malli asked his mother for ten rupees to buy an ice cream, but she did not give it. Angry, he ran to the valley and shouted, “That is not fair!” Soon he heard the same words echoed back.',
          'Malli ran to his mother saying a bad boy was shouting at him. His mother laughed and told him to go back and shout, “I love you!”',
          'When Malli heard “I love you!” echoed back, he felt happy, hugged his mother and learnt a new lesson: whatever we do, we get back the same.',
        ],
        questions: [
          {
            id: 'u6-q1',
            prompt: 'On what day was the weekly fair held?',
            options: [{label: 'Sunday'}, {label: 'Saturday'}, {label: 'Monday'}],
            correctIndex: 1,
          },
          {
            id: 'u6-q2',
            prompt: 'Why was Malli angry with his mother?',
            options: [{label: 'She did not give him ₹10 for ice cream'}, {label: 'He lost his bag'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'tb-vocab',
      label: 'Glossary & Synonyms',
      emoji: '📚',
      card: {
        type: 'domain-map',
        title: 'Glossary (p. 66), Synonyms (pp. 67–68) & Regular Verbs',
        rows: [
          {domain: 'valley / echo / hug', activity: 'low area between hills / resound / embrace tightly to express affection'},
          {domain: 'Synonyms (p. 67)', activity: 'little – small · happy – joyful · bad – evil · hate – dislike · afraid – scared'},
          {domain: 'Regular Past (p. 68)', activity: 'live + d = lived · shout + ed = shouted · ask + ed = asked · laugh + ed = laughed'},
          {domain: 'Phonics (Activity 9, p. 72)', activity: 'peer, spear, clear, dear, cheer · tear, hear, severe, here, career'},
        ],
      },
    },
    {
      id: 'tb-poem',
      label: 'Poem: The Moon',
      emoji: '🌙',
      card: {
        type: 'rhyme',
        title: 'The Moon — Eliza Lee Cabot Follen (p. 73)',
        focusLetters: ['M', 'O', 'O', 'N'],
        outcomes: ['Rhyming words: moon–soon, there–air, lamp–camp, week–beak, bow–sow, grown–shown, round–found.'],
        lines: [
          'Oh! Look at the Moon,',
          'She is shining up there;',
          'Oh! Mother, She looks',
          'Like a lamp in the air.',
          'Last week she was smaller,',
          'And shaped like a bow;',
          'But now she’s grown bigger,',
          'And round as an O.',
        ],
      },
    },
    {
      id: 'tb-listen',
      label: 'Listening: Harini',
      emoji: '🌼',
      card: {
        type: 'listen-story',
        title: 'Let us Listen and Respond — Harini’s Surprise (p. 72)',
        prompts: ['Listen carefully and choose Yes or No.'],
        story: [
          'Harini woke up early as the sun peeked over the hills. Her brother Nandu was coming home from the city.',
          'She walked into the forest, gathered bright red berries and yellow flowers, and wove them into a beautiful garland while a small blue bird sang a happy song.',
        ],
        questions: [
          {
            id: 'u6-h-q1',
            prompt: 'Was Harini’s brother coming home from the city?',
            options: [{label: 'Yes'}, {label: 'No'}],
            correctIndex: 0,
          },
          {
            id: 'u6-h-q2',
            prompt: 'Did Harini make a paper card for her brother?',
            options: [{label: 'Yes'}, {label: 'No (She made a garland of berries and flowers)'}],
            correctIndex: 1,
          },
        ],
      },
    },
    {
      id: 'tb-check',
      label: 'Let us Practise',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Unit 6 — Let us Practise (pp. 75–76)',
        subtitle: 'Check synonyms, tenses and comprehension.',
        items: [
          {
            kind: 'mcq',
            id: 'u6-c1',
            number: 1,
            prompt: 'Choose the correct synonym for “feared”:',
            options: [{label: 'Happy'}, {label: 'Scared'}, {label: 'Brave'}, {label: 'Joyful'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'u6-c2',
            number: 2,
            prompt: 'From the poem “The Moon”: What does the moon look like in the air?',
            options: [{label: 'A kite'}, {label: 'A lamp'}, {label: 'A star'}, {label: 'A bird'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'u6-c3',
            number: 3,
            prompt: 'Punctuate (p. 75): “on saturday the weekly fair takes place”',
            answer: 'On Saturday, the weekly fair takes place.',
          },
        ],
      },
    },
  ],
};

export const enC3U07Tb: TextbookLesson = {
  id: 'en-c3-u07',
  subject: 'english',
  number: 'Unit 7',
  title: 'Hardwork Always Pays Off',
  subtitle: 'Blossoms – 3 · Dec–Jan · TB pp. 77–87',
  pages: 'TB pp. 77–87',
  focusBadge: 'Articles (a, an, the) · Word Chain',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb-story',
      label: 'Let us Read',
      emoji: '🦗',
      card: {
        type: 'listen-story',
        title: 'Hardwork Always Pays Off (pp. 78–79)',
        prompts: ['Glossary: gather (collect), advised (suggested), season (period of a year), foolish (stupid), enjoy (take joy), realise (understand clearly).'],
        story: [
          'Once, there was a grasshopper who loved to sing and dance instead of working. One day he met some ants going in a line gathering food for the coming rainy season.',
          'The ants advised him to gather food too, but he laughed and called them silly. Then he met squirrels gathering nuts for the rainy season and laughed at them as well.',
          'When the rainy season started, the grasshopper had nothing to eat. Neither the ants nor the squirrels could share their meal. The poor grasshopper realised his mistake and started working hard.',
        ],
        questions: [
          {
            id: 'u7-q1',
            prompt: 'What were the ants gathering food for?',
            options: [{label: 'The coming rainy season'}, {label: 'A birthday party'}],
            correctIndex: 0,
          },
          {
            id: 'u7-q2',
            prompt: 'What did the grasshopper realise at the end?',
            options: [{label: 'To work hard and plan ahead'}, {label: 'To dance more'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'tb-grammar',
      label: 'Word Chain & Articles',
      emoji: '🔤',
      card: {
        type: 'domain-map',
        title: 'Grammar — Articles (pp. 81–82) & Phonics (pp. 83–84)',
        rows: [
          {domain: 'a', activity: 'Used before consonant sounds: a cat, a boy, a grasshopper.'},
          {domain: 'an', activity: 'Used before vowel sounds: an apple, an ant, an insect.'},
          {domain: 'the', activity: 'Used for something special or already known: the sun, the grasshopper.'},
          {domain: 'Word Chain (p. 81)', activity: 'ant → tiger → rose → egg → God | peacock → kite → eagle → elephant → top'},
          {domain: 'Let us Say (p. 84)', activity: 'Chair, Cheese, Chalk, Child, Chicken, Chain, Cherry, Chocolate, Catch, Beach'},
        ],
      },
    },
    {
      id: 'tb-listen',
      label: 'The Enormous Turnip',
      emoji: '🥕',
      card: {
        type: 'listen-story',
        title: 'Listening Input — The Enormous Turnip (p. 84)',
        prompts: ['Working together makes our work easy and fun!'],
        story: [
          'Once there was an old man who planted some turnip seeds. They grew into a very big turnip. The old man could not pull it out alone.',
          'He called the old woman, then a boy and a girl to help. They all pulled together, and at last the enormous turnip came out with a pop!',
        ],
        questions: [
          {
            id: 'u7-et-q1',
            prompt: 'Who helped the old man pull out the enormous turnip?',
            options: [{label: 'The old woman, a boy, and a girl'}, {label: 'The King'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'tb-check',
      label: 'Let us Practise',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Unit 7 — Let us Practise (pp. 86–87)',
        subtitle: 'Articles, meanings and punctuation.',
        items: [
          {
            kind: 'mcq',
            id: 'u7-c1',
            number: 1,
            prompt: '“_____ sun is shining bright.” Choose the correct article:',
            options: [{label: 'A'}, {label: 'An'}, {label: 'The'}, {label: 'None'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'u7-c2',
            number: 2,
            prompt: 'What does “season” mean in the story?',
            options: [{label: 'A particular period of a year'}, {label: 'To collect'}, {label: 'Stupid'}],
            correctIndex: 0,
          },
          {
            kind: 'reveal-answer',
            id: 'u7-c3',
            number: 3,
            prompt: 'Fill in articles: “Once, there was _____ grasshopper. One day, he met _____ ant.”',
            answer: 'a grasshopper, an ant',
          },
        ],
      },
    },
  ],
};

export const enC3U08Tb: TextbookLesson = {
  id: 'en-c3-u08',
  subject: 'english',
  number: 'Unit 8',
  title: 'King Sibi And The Dove',
  subtitle: 'Blossoms – 3 · February · TB pp. 88–99',
  pages: 'TB pp. 88–99',
  focusBadge: 'Prepositions · Bird Puzzle · The Little Plant',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'tb-story',
      label: 'Let us Read',
      emoji: '🕊️',
      card: {
        type: 'listen-story',
        title: 'King Sibi And The Dove (pp. 89–90)',
        prompts: ['Glossary: generous (kind), chase (run after to catch), prey (food), starve (die from lack of food), provide (offer), portion (share), charity (helping needy people).'],
        story: [
          'King Sibi was a very kind and generous ruler, known for keeping his word. One day, a dove flew into his court and sat on his lap, begging for protection from an eagle chasing it.',
          'The eagle arrived and demanded its prey. King Sibi promised not to let the eagle starve, so the eagle asked for a portion of the king’s own flesh equal in weight to the dove.',
          'The king cut flesh from his body and put it on the weighing scale, yet the dove’s side remained heavier. Finally, King Sibi himself sat on the scale!',
          'Suddenly, the dove and the eagle turned into Gods and praised the king’s charity, restoring his body as before.',
        ],
        questions: [
          {
            id: 'u8-q1',
            prompt: 'Which bird was chasing the dove?',
            options: [{label: 'An eagle'}, {label: 'A parrot'}, {label: 'A peacock'}],
            correctIndex: 0,
          },
          {
            id: 'u8-q2',
            prompt: 'What did the dove and the eagle turn into at the end?',
            options: [{label: 'Gods'}, {label: 'Fish'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'tb-grammar',
      label: 'Prepositions & Opposites',
      emoji: '📦',
      card: {
        type: 'domain-map',
        title: 'Vocabulary (p. 92), Spelling (p. 93) & Prepositions of Place',
        rows: [
          {domain: 'Opposites (p. 92)', activity: 'kind × cruel · same × different · high × low · heavy × light · gentle × rough'},
          {domain: 'Bird Puzzle (p. 92)', activity: 'CROW · DOVE · PEACOCK · PARROT · KOEL'},
          {domain: 'Spelling (p. 93)', activity: 'ea: feathers, eagle, heard, father · tion: portion, creation, question, vacation, action · ture: picture, adventure, nature'},
          {domain: 'Prepositions of Place', activity: 'in, on, under, beside, in front of, behind'},
        ],
      },
    },
    {
      id: 'tb-poem',
      label: 'Poem: The Little Plant',
      emoji: '🌱',
      card: {
        type: 'rhyme',
        title: 'The Little Plant — K.L. Brown (p. 96)',
        focusLetters: ['S', 'E', 'E', 'D'],
        outcomes: ['Enjoy reciting “The Little Plant” with actions and rhythm.'],
        lines: [
          'In the heart of a seed,',
          'Buried deep, so deep,',
          'A dear little plant,',
          'Lay fast asleep.',
          '“Wake” said the sunshine,',
          'And creep to the light.',
          '“Wake” said the voice',
          'Of the raindrops bright.',
          'The little plant heard,',
          'And rose up to see,',
          'What the wonderful outside',
          'World might be.',
        ],
      },
    },
    {
      id: 'tb-check',
      label: 'Let us Practise',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Unit 8 — Let us Practise (pp. 98–99)',
        subtitle: 'Check prepositions, opposites and poem.',
        items: [
          {
            kind: 'mcq',
            id: 'u8-c1',
            number: 1,
            prompt: 'Choose the correct opposite of “generous” (kind):',
            options: [{label: 'Cruel'}, {label: 'Light'}, {label: 'Low'}, {label: 'Rough'}],
            correctIndex: 0,
          },
          {
            kind: 'mcq',
            id: 'u8-c2',
            number: 2,
            prompt: '“I am a symbol of peace.” Which bird am I?',
            options: [{label: 'Crow'}, {label: 'Dove'}, {label: 'Peacock'}, {label: 'Parrot'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'u8-c3',
            number: 3,
            prompt: 'In “The Little Plant”, where was the little plant buried?',
            options: [{label: 'In a pot'}, {label: 'Deep in the heart of a seed'}, {label: 'Under a leaf'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-c4',
            number: 4,
            prompt: 'Punctuate (p. 95): “what is the name of the king”',
            answer: 'What is the name of the king?',
          },
        ],
      },
    },
  ],
};
