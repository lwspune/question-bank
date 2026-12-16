import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_GR_ARTICLES_NOTE: SubtopicNote = {
  subtopicName: "Articles and Describing Words",
  title: "Articles and Describing Words",
  oneLineDefinition:
    "Articles (a, an, the) point to a noun, adjectives describe a noun, adverbs tell how, when or where, and comparison words compare two or more things.",
  whyItMatters:
    "Thirteen questions are here: ten EASY and three MODERATE. Five ask for a, an or the, four ask you to spot or choose an adjective or an adverb, and four ask for the right degree of comparison.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6grar-articles",
      name: "A, an and the",
      intuition:
        "A and an go before one thing that is not yet known; the goes before a particular thing, or one there is only one of. Choose a or an by the first SOUND of the next word, not its first letter.",
      definition:
        "- **an** before a vowel sound: an apple, an hour (the h is silent), an excellent idea.\n" +
        "- **a** before a consonant sound: a cat, a uniform (it starts with a 'you' sound), a one-rupee coin ('won').\n" +
        "- **the** before a particular thing the listener knows: 'the book on the table', 'the boy who won the race'.\n" +
        "- **the** before something there is only one of (the sky) and before a superlative (the best).\n" +
        "- Only a, an and the are articles; this and that are not.",
      table: {
        columns: ["Phrase", "Article", "Why"],
        rows: [
          { cells: ["___ hour", "an", "the h is silent, so it starts with a vowel sound"] },
          { cells: ["___ orange", "an", "starts with a vowel sound"] },
          { cells: ["___ uniform", "a", "starts with a 'you' sound"] },
          { cells: ["___ one-rupee coin", "a", "starts with a 'won' sound"] },
          { cells: ["___ sky", "the", "there is only one"] },
          { cells: ["___ girl who sang first", "the", "the words after it point to one girl"] },
          { cells: ["___ best player", "the", "superlative"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blanks: 'He ate ___ apple and ___ banana.'",
        steps: ["'apple' starts with a vowel sound, 'banana' with a consonant sound."],
        answer: "an, a",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'The film lasted ___ hour and a half.'", answer: "an" },
        { prompt: "Fill the blank: 'This is ___ book I told you about.'", answer: "the" },
        { prompt: "Fill the blank: 'My uncle is ___ engineer.'", answer: "an" },
        { prompt: "Fill the blank: 'She wore ___ uniform to school.'", answer: "a" },
      ],
      pyqExampleId: "e9baa9c2-74b4-4675-ae94-3aa149ddd16e",
      traps: [
        {
          title: "Going by the letter, not the sound",
          body: "Say the word aloud. 'Hour' and 'honest' start with a vowel sound (an), while 'uniform' and 'one' start with a consonant sound (a).",
        },
        {
          title: "A where the is needed",
          body: "When the words after the noun point to one known person or thing ('the student who came first'), use the.",
        },
        {
          title: "That is not an article",
          body: "An option such as 'that' is a pointing word, not an article. The only articles are a, an and the.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6grar-describing",
      name: "Adjectives and adverbs",
      intuition:
        "An adjective tells us about a noun: what kind, which one (a tall tree). An adverb tells us how, when or where an action happens (walks slowly, will come soon, sit here). Test a word by putting it before a noun: if it describes the noun, it is an adjective.",
      definition:
        "- **Adjective**: describes a noun (a kind nurse, a red bag).\n" +
        "- **Adverb**: tells **how** (slowly), **when** (soon, later, early) or **where** (here, outside) about a verb.\n" +
        "- Many adverbs are made by adding **-ly** to an adjective (sad, sadly; quick, quickly), but soon, later and here have no -ly.\n" +
        "- **elder** and **eldest** are for members of the same family (my elder sister); **older** is for anything, and only older goes with than.",
      table: {
        columns: ["Word", "Part of speech", "Example"],
        rows: [
          { cells: ["tall", "adjective", "a tall tree"] },
          { cells: ["kind", "adjective", "a kind nurse"] },
          { cells: ["elder", "adjective (family)", "my elder sister"] },
          { cells: ["slowly", "adverb (how)", "She walks slowly."] },
          { cells: ["soon", "adverb (when)", "He will come soon."] },
          { cells: ["here", "adverb (where)", "Please sit here."] },
        ],
      },
      selfCheckExample: {
        prompt: "Pick the adjective: run, brave, river, sing.",
        steps: ["Try each before a noun: 'a brave soldier' describes the soldier."],
        answer: "brave",
      },
      practiceSet: [
        { prompt: "Pick the adverb: 'The bus left early.'", answer: "early (it tells when)" },
        { prompt: "Pick the adjective: 'She bought a red bag.'", answer: "red" },
        { prompt: "Fill the blank: 'Meera is my ___ sister; she is two years older than me.' (elder / bigger)", answer: "elder" },
        { prompt: "Make an adverb from 'sad'.", answer: "sadly" },
      ],
      pyqExampleId: "960a48d3-71ae-4564-95a3-003aced9baf3",
      traps: [
        {
          title: "Elder than",
          body: "Elder is used only for family, and never with than. Say 'my elder brother' but 'He is older than me'.",
        },
        {
          title: "Every adverb ends in -ly",
          body: "Not so. Soon, later, early, here and fast are adverbs too. Ask what the word does: if it tells when, where or how, it is an adverb.",
        },
        {
          title: "Same spelling, different job",
          body: "Some words can be a noun or a verb as well. Put the word before a noun ('a ___ man'): if it describes the man, it is working as an adjective.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6grar-compare",
      name: "Degrees of comparison",
      intuition:
        "One thing alone takes the plain form (tall). Two things compared take the comparative, usually with than (taller than). One picked out of many takes the superlative, usually with the or 'of all' (the tallest).",
      definition:
        "- **than** calls for the **comparative**: bigger than, more than.\n" +
        "- **the**, **of all** or **in the class** call for the **superlative**: the biggest, fastest of all.\n" +
        "- Short words add -er and -est; long words take more and most (more beautiful, most beautiful).\n" +
        "- Some words change completely: good, better, best; bad, worse, worst; much or many, more, most.\n" +
        "- Use only one sign of comparison: never 'more worse' or 'fasterest'.\n" +
        "- **many** is for things you can count (many books); **much** and **more** also go with things you cannot count (more money).",
      table: {
        columns: ["Positive", "Comparative", "Superlative"],
        rows: [
          { cells: ["tall", "taller", "tallest"] },
          { cells: ["big", "bigger", "biggest"] },
          { cells: ["happy", "happier", "happiest"] },
          { cells: ["beautiful", "more beautiful", "most beautiful"] },
          { cells: ["good", "better", "best"] },
          { cells: ["bad", "worse", "worst"] },
          { cells: ["much, many", "more", "most"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'This is the ___ (good) mango in the basket.'",
        steps: ["'the' and one mango picked from many: superlative of good."],
        answer: "best",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'Ravi is ___ (tall) than his father.'", answer: "taller" },
        { prompt: "Fill the blank: 'Everest is the ___ (high) mountain in the world.'", answer: "highest" },
        { prompt: "Fill the blank: 'Today's weather is ___ (bad) than yesterday's.'", answer: "worse" },
        { prompt: "Fill the blank: 'Of all the flowers in the garden, the rose is the ___ (beautiful).'", answer: "most beautiful" },
      ],
      pyqExampleId: "d2a6f050-c931-4e12-9d6b-a67591c88e11",
      traps: [
        {
          title: "Two signs of comparison",
          body: "'More worse', 'most worse', 'worser' and 'fasterest' are all wrong. Use one: worse, worst, faster, fastest.",
        },
        {
          title: "Most with than",
          body: "Than always goes with the comparative: 'more than', never 'most than'.",
        },
        {
          title: "Many with money",
          body: "Money and water cannot be counted one by one, so they never take many. Say 'more money', 'much water', but 'many coins'.",
        },
      ],
    },
  ],
};
