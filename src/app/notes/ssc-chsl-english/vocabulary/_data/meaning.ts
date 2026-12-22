import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EVO_MEANING_NOTE: SubtopicNote = {
  subtopicName: "Homophones and Word Meaning",
  title: "Homophones and Word Meaning",
  oneLineDefinition:
    "Words that sound alike but are spelt differently, words that are spelt alike but mean different things, and the sense a word takes in its sentence.",
  whyItMatters:
    "Thirty-six questions in the bank, 9 from the 2024 shifts and 27 from the 2025 shifts, and 28 of them are EASY. The 2025 shifts brought new formats: two-blank homophone pairs, 'which sentence uses the word in a different sense' and 'which is NOT a meaning of the word', each settled by one careful reading of the sentence.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslevohw-sound",
      name: "Homophones: one sound, several spellings",
      intuition:
        "A homophone question gives you a blank and four words that sound the same. Your ear cannot help, so let the grammar of the slot decide: does it need a verb, a noun, a number, a place word? Only one spelling will be that kind of word.",
      definition:
        "Read the slot before the options:\n" +
        "- **After 'a' or 'the'** the slot needs a noun (a knot, the weather, a pair).\n" +
        "- **After 'cannot' or 'will'** it needs a verb (cannot bear, was sailing).\n" +
        "- **Before a noun it owns**, use the possessive: their coats. For a place, use there. They're is only 'they are'.\n" +
        "- **Before a plural noun** a number may be needed: eight burgers, while ate is the past of eat.\n" +
        "- **Between two parts of a sentence**, meaning 'if', the word is whether; weather is only the state of the air.\n" +
        "- **A word that is not a word** (bredge, bi on its own) can be struck out at once.",
      table: {
        columns: ["Words that sound alike", "The one SSC wanted", "What it means", "Clue in the sentence", "Asked in"],
        rows: [
          { cells: ["bear, bare, beer, bier", "bear", "to endure", "a verb after 'cannot', with 'the pain'", "2024"] },
          { cells: ["their, there, they're", "their, then there", "belonging to them; in that place", "owned coats, then a place", "2024"] },
          { cells: ["by, buy, bye, bi", "by", "beside, near", "the hospital's position", "2024"] },
          { cells: ["knot, not, naught, nought", "knot", "a tie or tangle", "'in my shoelace'", "2024"] },
          { cells: ["weather, whether, wither", "weather", "the state of the air", "'cloudy and humid'", "2024"] },
          { cells: ["ate, eight", "ate, then eight", "past of eat; the number 8", "a verb slot, then a slot before a plural noun", "2024"] },
          { cells: ["pair, pear, pare, pier", "pair", "a set of two", "'a ___ of apples'", "2024"] },
          { cells: ["writing, righting", "writing", "putting words on paper", "'letters by hand'", "2024"] },
          { cells: ["sailing, selling, ceiling", "sailing", "travelling by boat", "a sailor and the tides", "2024"] },
          { cells: ["bridge, bread, bred", "bridge", "a structure to cross over", "'to cross the river'", "2025"] },
        ],
      },
      pyqExampleId: "0ba3d90a-06b6-4b5e-a3b4-b72f702cc15d",
      selfCheckExample: {
        prompt: "Fill the blank with the right homophone: The fog was so thick that we could not tell ______ the train had left. (a) weather (b) whether (c) wither (d) wetter",
        steps: [
          "The slot joins two parts of the sentence ('tell ___ the train had left'), so it needs the conjunction meaning 'if'.",
          "Weather is the state of the air and wither means to dry up. Whether fits.",
        ],
        answer: "(b) whether",
      },
      practiceSet: [
        { prompt: "Fill the blank: The children hung ______ bags on the hooks. (their / there / they're)", answer: "their", method: "The bags belong to the children, so the possessive." },
        { prompt: "Fill the blank: He tied a tight ______ in the rope. (not / knot)", answer: "knot" },
        { prompt: "Fill the blank: I bought a ______ of socks. (pair / pear / pare)", answer: "pair", method: "'A ___ of' needs the word for a set of two." },
        { prompt: "Fill the blank: She has been ______ a novel for two years. (writing / righting)", answer: "writing" },
      ],
      traps: [
        {
          title: "There is a place, their is ownership",
          body: "In 'They are leaving their coats there', the first slot is the coats' owner (their) and the second is a place (there). They're only ever means 'they are'.",
        },
        {
          title: "Bear and bare are not the same",
          body: "To bear pain is to endure it. Bare means uncovered (bare feet). A bier is the stand for a coffin, so it never fits a verb slot.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslevohw-pairs",
      name: "Two-blank homophone pairs",
      intuition:
        "From 2025 SSC gives a sentence with two blanks and four orderings of the same two words. Fill one blank only, with the word you are surest of, and the right ordering is fixed. Then check the second blank quickly.",
      definition:
        "The speed move:\n" +
        "- **Solve the easier blank first.** If the first blank must be praise, it is compliment, and only the options starting 'compliment' survive.\n" +
        "- **Remember that the same word may fill both blanks.** In the desert question the verb desert (abandon) and the noun desert (sandy land) both fitted.\n" +
        "- **Learn each pair with a memory hook.** A principal is your pal (a person); a principle is a rule. Dessert has two s's for a second helping of sweets.",
      table: {
        columns: ["Word", "Meaning", "Its sound-alike", "That word's meaning", "Asked in"],
        rows: [
          { cells: ["Compliment", "Praise", "Complement", "Something that completes or goes well with", "2025"] },
          { cells: ["Principle", "A basic rule or belief", "Principal", "The head of a school; main", "2025"] },
          { cells: ["Defuse", "Calm a tense situation", "Diffuse", "Spread out widely", "2025"] },
          { cells: ["Desert", "Abandon (verb); a dry sandy region (noun)", "Dessert", "The sweet course of a meal", "2025"] },
          { cells: ["Born", "Brought into life", "Borne", "Carried or endured (past participle of bear)", "2025"] },
          { cells: ["Loon", "A water bird with a wailing cry", "Lune", "A crescent shape, like a new moon", "2025"] },
          { cells: ["Faze", "Disturb or upset", "Phase", "A stage in a process", "2025"] },
        ],
        caption: "Born and borne were asked twice in the 2025 shifts.",
      },
      pyqExampleId: "22e73628-c4bb-43a8-9999-8148bc905bda",
      selfCheckExample: {
        prompt: "Fill both blanks: The ______ called a meeting to explain the new ______ of the school. (a) principle, principal (b) principal, principle (c) principal, principal (d) principle, principle",
        steps: [
          "The first blank is a person who calls a meeting: principal.",
          "The second is a rule of the school: principle. Only (b) has that order.",
        ],
        answer: "(b) principal, principle",
      },
      practiceSet: [
        { prompt: "Which word means to calm a tense situation: defuse or diffuse?", answer: "Defuse" },
        { prompt: "Fill the blank: The weight was ______ by two porters. (born / borne)", answer: "borne", method: "Carried, the past participle of bear." },
        { prompt: "Which word means a stage in a process: faze or phase?", answer: "Phase" },
        { prompt: "Which word names the sweet course of a meal: desert or dessert?", answer: "Dessert" },
      ],
      traps: [
        {
          title: "Defuse and diffuse are not two spellings of one word",
          body: "A negotiator defuses tension (calms it, as one removes a bomb's fuse). Tension that is not checked can diffuse, or spread, into a conflict. In the sentence the calming word came first.",
        },
        {
          title: "Born is only for birth",
          body: "A baby is born. A load, a cost or a challenge is borne (carried or endured). 'She was borne in the barn' is wrong; 'the cost was borne by him' is right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslevohw-homonyms",
      name: "Homonyms: one spelling, two meanings",
      intuition:
        "A homonym is the same word with a different meaning: a bat you swing and a bat that flies. SSC gives one sentence and asks which option uses the word in the same sense, or in a different sense. Name the sense in the given sentence in two or three words first, and the options sort themselves.",
      definition:
        "The steps:\n" +
        "- **Name the sense in the given sentence.** Is the word a noun or a verb? What does it mean there, in plain words?\n" +
        "- **Read the question word carefully.** 'Homonym of the highlighted word' or 'different meaning' wants the odd sense out. 'Same meaning' wants the matching sense.\n" +
        "- **Expect three options to agree.** In these questions three options usually share one sense, so the different one stands out.\n" +
        "- **For 'NOT one of the meanings'**, try each option in a short phrase of your own (a world record, to record a song). The meaning you cannot build a phrase for is the answer.\n\n" +
        "Words SSC asked this way: dash (a sprint; a small amount), board (a group of directors; to get on a ship), wave (a hand movement; a ridge of water), bat (a wooden club; a flying mammal), duck (the bird; to lower the head quickly), bow (to bend in respect; a knot of ribbon), date (an outing; a day on the calendar). For 'NOT a meaning': condition, resolution, advance, record and content.",
      authoredExample: {
        prompt:
          "Pick the sentence in which 'match' has a different meaning from the one in: The match ended in a draw.\n(a) We watched the cricket match on TV.\n(b) Strike a match to light the lamp.\n(c) The final match was very tense.\n(d) India won the match by five runs.",
        steps: [
          "In the given sentence, match is a game between two sides (it ended in a draw).",
          "Options (a), (c) and (d) are all games: they share that sense.",
          "In (b), a match is a small stick that makes a flame. That is the different meaning.",
        ],
        answer: "(b) Strike a match to light the lamp.",
      },
      pyqExampleId: "9fd8c5f2-14f7-4da5-ad3a-24b750bc2ffe",
      selfCheckExample: {
        prompt: "Which of the following is NOT one of the meanings of 'light'? (a) Not heavy (b) The brightness that lets us see (c) Pale in colour (d) A loud, sudden noise",
        steps: [
          "Build a phrase for each: a light bag, switch on the light, light blue.",
          "No phrase uses light for a loud noise, so (d) is not a meaning.",
        ],
        answer: "(d) A loud, sudden noise",
      },
      practiceSet: [
        {
          prompt: "Is 'train' used in the same sense in 'She will train for the race' and 'He caught the train'?",
          answer: "No. The first is a verb (to practise); the second is a noun (a railway vehicle).",
        },
        { prompt: "Give two different meanings of the noun 'bank'.", answer: "The side of a river; a place that keeps money" },
        {
          prompt: "Which sentence uses 'fair' to mean just: 'The village fair had a giant wheel' or 'The referee was fair to both teams'?",
          answer: "The referee was fair to both teams.",
        },
      ],
      traps: [
        {
          title: "'Homonym of the word' means a different sense",
          body: "When SSC asks for the sentence containing the homonym of a highlighted word, it wants the same spelling with a different meaning. Three options usually keep the original sense; those are the wrong ones.",
        },
        {
          title: "A homonym is spelt the same",
          body: "Homophones sound alike but may be spelt differently (pair and pear). A homonym in these questions is the very same spelling used in another sense (a bow to the queen, a bow of ribbon).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslevohw-context",
      name: "A word's sense in its sentence",
      intuition:
        "Some words have a famous meaning and a quieter one. 'Spell' first makes you think of magic, but 'a spell of silence' is a short time. These questions test whether you read the sentence or only the word.",
      definition:
        "How to settle them:\n" +
        "- **Cover the options and reread the sentence.** Ask what the word is doing in that line.\n" +
        "- **Distrust the first meaning that comes to mind** if it does not fit the sentence (curse for spell).\n" +
        "- **Strike out the opposites.** Lacking and deprived beside imbued, protest and denial beside resignation: they reverse the sense.",
      table: {
        columns: ["Word", "Meaning SSC tested", "Closest word", "Option that misleads", "Asked in"],
        rows: [
          { cells: ["Spell", "A short period of time", "Moment", "Curse", "2025"] },
          { cells: ["Resignation", "Accepting what cannot be changed", "Acceptance", "Protest", "2025"] },
          { cells: ["Imbued", "Filled with a quality", "Infused", "Deprived", "2025"] },
          { cells: ["Groped", "Felt about blindly with the hands", "Fumbled", "Directed", "2025"] },
          { cells: ["Gourmand", "A person who loves food and eating", "Food lover", "A type of exotic food", "2025"] },
          { cells: ["Poise", "Graceful and balanced behaviour", "Composure", "Clumsy", "2025"] },
        ],
      },
      pyqExampleId: "5a923bd4-9722-4bc8-b4db-fc2e1f63b3cb",
      selfCheckExample: {
        prompt: "Which word can best replace 'groped' in: She groped in the dark drawer for a candle. (a) Searched blindly (b) Shouted (c) Threw (d) Painted",
        steps: [
          "To grope is to feel about with the hands without being able to see.",
          "Searched blindly keeps that sense; the others change the action.",
        ],
        answer: "(a) Searched blindly",
      },
      practiceSet: [
        { prompt: "In 'The soldiers heard the news with quiet resignation', what does resignation mean?", answer: "Acceptance of something that cannot be changed" },
        { prompt: "What is a gourmand?", answer: "A person who loves food and enjoys eating" },
        { prompt: "Give a word close in meaning to 'imbued' in: His speech was imbued with hope.", answer: "Infused (filled)" },
        { prompt: "Which word means graceful and balanced behaviour: poise or frenzy?", answer: "Poise" },
      ],
      traps: [
        {
          title: "Resignation is not only leaving a job",
          body: "In 'they sat in a state of resignation', the word means quietly accepting bad news. Reading it as quitting a job leads to wrong options like protest.",
        },
        {
          title: "A gourmand is a person, not a dish",
          body: "Gourmand names someone who loves food. Options that describe a food or a cooking style are wrong even though they are about food.",
        },
      ],
    },
  ],
};
