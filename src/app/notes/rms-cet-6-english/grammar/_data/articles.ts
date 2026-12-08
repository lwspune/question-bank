import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GR_ARTICLES_NOTE: SubtopicNote = {
  subtopicName: "Articles, Adjectives and Adverbs",
  title: "Articles, Adjectives and Adverbs",
  oneLineDefinition:
    "Articles (a, an, the) point to a noun; adjectives describe a noun and compare things; adverbs describe how, how often or how much something is done.",
  whyItMatters:
    "Nineteen questions are here: eleven EASY and eight MODERATE. Nine ask which article fits, and ten are about describing words (some, few or little, a fitting adjective, a comparative, and adverbs of manner, degree and frequency).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6grar-articles",
      name: "A, an and the",
      intuition:
        "A and an go before one thing not yet known; the goes before a particular thing, or one there is only one of. Choose a or an by the first SOUND, not the first letter.",
      definition:
        "- **an** before a vowel sound: an apple, an hour (h is silent), an MLA (em-el-ay).\n" +
        "- **a** before a consonant sound: a cat, a uniform (you-), a one-rupee coin (won-).\n" +
        "- **the** before a particular or unique thing: the sun, the sky, the book on the table.\n" +
        "- **the** before superlatives (the best, the tallest), musical instruments (play the flute), and a title that names one book.",
      table: {
        columns: ["Phrase", "Article", "Why"],
        rows: [
          { cells: ["___ honest man", "an", "h is silent: on-est"] },
          { cells: ["___ university", "a", "starts with a you sound"] },
          { cells: ["___ moon", "the", "there is only one"] },
          { cells: ["play ___ guitar", "the", "musical instrument"] },
          { cells: ["___ tallest boy", "the", "superlative"] },
          { cells: ["___ umbrella", "an", "starts with a vowel sound"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'She waited for ___ hour.'",
        steps: ["The h is silent, so 'hour' begins with a vowel sound."],
        answer: "an",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'He is ___ European.'", answer: "a (you-ro-pee-an)" },
        { prompt: "Fill the blank: '___ earth goes round the sun.'", answer: "The" },
        { prompt: "Fill the blank: 'She plays ___ piano.'", answer: "the" },
        { prompt: "Fill the blank: 'I saw ___ owl.'", answer: "an" },
      ],
      pyqExampleId: "a4977e06-6759-42f1-8ae4-04d9ee68cdb8",
      traps: [
        {
          title: "Letter or sound",
          body: "Words beginning with u or o can take 'a' when they sound like you or won: a useful tool, a one-day trip.",
        },
        {
          title: "Short forms",
          body: "Say a short form aloud: an NCC cadet (en), a UFO (you).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6grar-describing",
      name: "Adjectives and adverbs",
      intuition:
        "An adjective tells about a noun (a fluffy cat); an adverb tells about a verb, an adjective or another adverb (runs fast, very tired). Many adverbs end in -ly.",
      definition:
        "- **few / a few** with things you can count; **little / a little** with things you cannot.\n" +
        "- **few, little** mean almost none (a negative sense); **a few, a little** mean some.\n" +
        "- **some** with uncountable things in positive sentences: some water, some milk.\n" +
        "- Comparatives compare two (taller **than**); superlatives pick one of many (the tallest).\n" +
        "- Adverbs: **manner** (how: slowly), **degree** (how much: too, very, quite), **frequency** (how often: always, rarely).",
      table: {
        columns: ["Positive", "Comparative", "Superlative"],
        rows: [
          { cells: ["fast", "faster", "fastest"] },
          { cells: ["happy", "happier", "happiest"] },
          { cells: ["beautiful", "more beautiful", "most beautiful"] },
          { cells: ["good", "better", "best"] },
          { cells: ["bad", "worse", "worst"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'There is ___ milk left; buy some more.' (little / few)",
        steps: ["Milk cannot be counted, and almost none is left."],
        answer: "little",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'I have ___ friends in this town, so I am never lonely.' (few / a few)", answer: "a few" },
        { prompt: "Fill the blank: 'An elephant is ___ than a horse.' (big)", answer: "bigger" },
        { prompt: "Make an adverb of manner from 'careful'.", answer: "carefully" },
        { prompt: "Name the kind of adverb: 'She always smiles.'", answer: "Frequency" },
      ],
      pyqExampleId: "ca54d12d-b434-4ac7-960f-4f45c07e30c9",
      traps: [
        {
          title: "Double comparison",
          body: "Use one sign of comparison: 'more interesting' or 'faster', never 'more faster' or 'very more'.",
        },
        {
          title: "Adjective where an adverb is needed",
          body: "A word describing how something is done is an adverb: 'She speaks softly', not 'She speaks soft'.",
        },
      ],
    },
  ],
};
