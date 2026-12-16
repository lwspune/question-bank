import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_GR_ARTICLES_NOTE: SubtopicNote = {
  subtopicName: "Articles and Comparison",
  title: "Articles and Comparison",
  oneLineDefinition:
    "A and an go by the first sound of the next word, the points to one particular thing, and adjectives change form to compare two things or more.",
  whyItMatters:
    "7 questions are here: 4 EASY and 3 MODERATE. Four fill in articles (one of them 'the more loyal of the two'), one asks for a determiner, and two ask for a comparative or superlative form.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9grar-articles",
      name: "A, an, the and no article",
      intuition:
        "Use a or an when you mean any one thing, the first time you mention it. Use the when both you and the listener know which one you mean, or when there is only one of it. Choose between a and an by the first SOUND of the next word, not its first letter.",
      definition:
        "- **a** before a consonant sound: a book, a **u**niform (yoo), a **o**ne-rupee coin (wun).\n" +
        "- **an** before a vowel sound: an apple, an **h**onest man (the h is silent), an MLA (em).\n" +
        "- **the** for something already known or particular: the book on the table, the ceiling of this room.\n" +
        "- **the** for things that are one of a kind: the sun, the sky, the Prime Minister of India.\n" +
        "- **No article** before names of languages, subjects and most single names: English, Maths, Delhi. But 'the English language'.\n" +
        "- After **such** and **what** with a singular noun, use a or an: such a long day, what an idea.\n" +
        "- **Determiners for amount**: **a few** with things you can count (a few books), **a little** with things you cannot count (a little milk).",
      table: {
        columns: ["Phrase", "Why"],
        rows: [
          { cells: ["a useful book", "useful starts with a 'yoo' sound, a consonant sound"] },
          { cells: ["an hour", "the h is silent, so the sound is a vowel"] },
          { cells: ["the moon", "there is only one"] },
          { cells: ["I saw a dog. The dog was hungry.", "first mention a, then the"] },
          { cells: ["Hindi is spoken in many states.", "no article before a language"] },
          { cells: ["such an easy question", "such + an + vowel sound"] },
          { cells: ["a few friends", "friends can be counted"] },
          { cells: ["a little water", "water cannot be counted"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blanks: 'He is ______ honest boy and ______ pride of his school.'",
        steps: ["Honest starts with a vowel sound (the h is silent). The pride is a particular one, of his school."],
        answer: "an, the",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'She waited for ______ hour.' (a / an)", answer: "an (the h is silent)" },
        { prompt: "Fill the blank: 'He wore ______ uniform.' (a / an)", answer: "a (uniform starts with a 'yoo' sound)" },
        { prompt: "Fill the blank or write no article: '______ Hindi is easy to learn.'", answer: "no article" },
        { prompt: "Fill the blank: 'There is ______ little sugar left in the jar.' (a / the)", answer: "a" },
      ],
      pyqExampleId: "b5f40ed5-5efc-488e-95c8-34be179671a4",
      traps: [
        {
          title: "Going by the letter, not the sound",
          body: "An hour and an honest man take an because the h is silent. A university and a one-day match take a because they start with a consonant sound.",
        },
        {
          title: "The before a language",
          body: "Say 'English is easy', not 'The English is easy'. The comes only when the word language follows: the English language.",
        },
        {
          title: "A few with an uncountable noun",
          body: "A few goes with things you can count (a few pens). For things you cannot count, such as milk or advice, use a little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9grar-compare",
      name: "Comparative and superlative",
      intuition:
        "Adjectives have three degrees: tall (positive), taller (comparing two), tallest (the top of three or more). Short words add -er and -est, long words take more and most, and a few common words change completely.",
      definition:
        "- **Short words**: add **-er / -est** (tall, taller, tallest; big, bigger, biggest).\n" +
        "- **Long words**: use **more / most** (beautiful, more beautiful, most beautiful).\n" +
        "- **Irregular words** change completely: good, better, best; bad, worse, worst; many or much, more, most; little, less, least.\n" +
        "- A few words form the superlative with **-most**: inner, innermost; outer, outermost; upper, uppermost.\n" +
        "- Comparing **two** with 'of the two' takes **the**: 'He is the taller of the two.'\n" +
        "- Never double up: 'more taller' and 'most best' are wrong.",
      table: {
        columns: ["Positive", "Comparative", "Superlative"],
        rows: [
          { cells: ["tall", "taller", "tallest"] },
          { cells: ["beautiful", "more beautiful", "most beautiful"] },
          { cells: ["good", "better", "best"] },
          { cells: ["bad", "worse", "worst"] },
          { cells: ["many or much", "more", "most"] },
          { cells: ["little", "less", "least"] },
          { cells: ["inner", "inner (no change)", "innermost"] },
          { cells: ["outer", "outer (no change)", "outermost"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the superlative of 'bad'?",
        steps: ["Bad is irregular: bad, worse, worst."],
        answer: "worst",
      },
      practiceSet: [
        { prompt: "What is the comparative of 'good'?", answer: "better" },
        { prompt: "What is the superlative of 'little'?", answer: "least" },
        { prompt: "Fill the blank: 'Of the two sisters, Meena is ______ wiser.' (a / the)", answer: "the" },
        { prompt: "What is the superlative of 'outer'?", answer: "outermost" },
      ],
      pyqExampleId: "d43bec95-6300-404c-bb94-e509c8118612",
      traps: [
        {
          title: "Doubling the comparison",
          body: "'More better' and 'most tallest' are wrong. Use either -er/-est or more/most, never both.",
        },
        {
          title: "Adding -est to an irregular word",
          body: "Good, bad, many and little change completely: best, worst, most, least. 'Goodest' and 'baddest' are not standard English.",
        },
        {
          title: "Dropping the before 'of the two'",
          body: "When two things are compared with 'of the two', the comparative takes the: the cleverer of the two boys.",
        },
      ],
    },
  ],
};
