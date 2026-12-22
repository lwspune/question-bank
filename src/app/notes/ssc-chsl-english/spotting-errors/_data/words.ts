import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ESE_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Word Choice and Word Form",
  title: "Word Choice and Word Form",
  oneLineDefinition:
    "The slot in the sentence decides the kind of word it needs (adjective, adverb, noun), and the meaning decides between words that look alike.",
  whyItMatters:
    "Sixteen questions in the bank, 11 from the 2024 shifts and 5 from the 2025 shifts, and 15 of them EASY. The commonest slip is an adjective where an adverb belongs, or a made-up word such as fastly.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslesewd-adverb",
      name: "Adjective or adverb",
      intuition:
        "An adjective describes a noun (a careful driver). An adverb describes a verb (drives carefully). Ask what the word is telling you about: a thing, or an action.",
      definition:
        "- **After an action verb, an adverb:** behaved rudely, sings sweetly, worked hard.\n" +
        "- **Before a noun, an adjective:** a good speaker, a fast runner.\n" +
        "- **Good is the adjective, well is the adverb:** \"She is a good cook\"; \"She cooks well\".\n" +
        "- **Fast, hard and late are both adjective and adverb.** \"Fastly\" is not a word. Hardly and lately mean something else: hardly means almost not, lately means recently.\n" +
        "- **Better and best compare.** Use them only when the sentence compares two or more things.",
      authoredExample: {
        prompt: "Find the part with the error: (a) The children (b) waited patient (c) for their turn. (d) No error",
        steps: [
          "\"Patient\" tells us how the children waited, so it describes the verb \"waited\".",
          "A word that describes a verb must be an adverb: \"waited patiently\".",
        ],
        answer: "(b) waited patient",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: The new player bowls very ___. (a) good (b) well (c) goodly (d) best",
        steps: [
          "The blank describes how he bowls, a verb, so an adverb is needed.",
          "The adverb of good is well. Nothing is compared, so best does not fit.",
        ],
        answer: "(b) well",
      },
      practiceSet: [
        { prompt: "Choose: He drove ___ to reach on time. (fast / fastly)", answer: "fast" },
        { prompt: "Choose: She is a ___ dancer. (graceful / gracefully)", answer: "graceful" },
        { prompt: "What does \"He hardly studies\" mean?", answer: "He almost does not study." },
        { prompt: "Choose: They answered the officer ___. (polite / politely)", answer: "politely" },
      ],
      pyqExampleId: "b8a64b2d-aacc-464b-96bc-9e674d692fec",
      traps: [
        {
          title: "Adding -ly to fast",
          body: "Fast is already an adverb: \"He ran fast\". \"Fastly\" is not an English word, so an option that uses it is wrong.",
        },
        {
          title: "Hardly in place of hard",
          body: "\"He works hardly\" says he almost does not work. To praise his effort, write \"He works hard\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslesewd-form",
      name: "The right form of the word",
      intuition:
        "Many words come in a family: a noun, a verb, an adjective. Work out what job the slot does, then pick the family member that does that job.",
      definition:
        "- **After become, seem, feel, look: an adjective:** become responsible, look tired, feel hungry.\n" +
        "- **Before a noun: an adjective:** a leisurely walk, a dangerous road.\n" +
        "- **Ownership: an apostrophe:** the company's report; the boys' hostel (a plural that ends in s takes the apostrophe after the s).\n" +
        "- **One family:** responsibility (noun), responsible (adjective), responsibly (adverb).",
      authoredExample: {
        prompt: "Find the part with the error: (a) After the long walk, (b) the children felt (c) very hunger. (d) No error",
        steps: [
          "After feel, English needs an adjective that describes the children.",
          "Hunger is the noun; the adjective is hungry: \"felt very hungry\".",
        ],
        answer: "(c) very hunger",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: The ___ decision surprised everyone. (a) judges (b) judge's (c) judges's (d) judge",
        steps: [
          "The decision belongs to the judge, so the word must show ownership.",
          "For one judge, the apostrophe comes before the s: judge's.",
        ],
        answer: "(b) judge's",
      },
      practiceSet: [
        { prompt: "Correct the phrase: a danger road", answer: "a dangerous road" },
        { prompt: "Correct the phrase: my friends house (one friend)", answer: "my friend's house" },
        { prompt: "Correct the sentence: You should become more responsibility.", answer: "You should become more responsible." },
      ],
      pyqExampleId: "a5b2eed3-3e3d-4b85-ba25-1a6ed03f4923",
      traps: [
        {
          title: "Leaving out the apostrophe",
          body: "\"The teachers room\" for one teacher's room needs ownership marked: \"the teacher's room\".",
        },
        {
          title: "A noun after become",
          body: "\"Try to become more confidence\" puts a noun where an adjective belongs: \"become more confident\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslesewd-lookalike",
      name: "Words that look alike or go together",
      intuition:
        "Two kinds of word question come up. In one, the printed word looks or sounds like the right one (affect and effect). In the other, the word does not go with its partner (strong pain where English says severe pain).",
      definition:
        "- **Look-alikes:** go by the meaning, not the shape of the word.\n" +
        "- **Words that go together:** some words have fixed partners: severe pain, heavy rain, heavy traffic.\n" +
        "- **Speed move:** read the sentence once with each option. The one that keeps both the meaning and the grammar is the answer.",
      table: {
        columns: ["Word", "Meaning", "Sentence"],
        rows: [
          { cells: ["affect", "to influence (a verb)", "The noise affected his sleep."] },
          { cells: ["effect", "a result (a noun)", "The medicine had a quick effect."] },
          { cells: ["beside", "next to", "She sat beside her mother."] },
          { cells: ["besides", "in addition to", "Besides English, he speaks Tamil."] },
          { cells: ["habit", "one person's regular practice", "Reading before bed is my habit."] },
          { cells: ["custom", "a practice of a group or a society", "It is a custom to remove shoes at the door."] },
          { cells: ["illegible", "that cannot be read", "His illegible note confused everyone."] },
          { cells: ["eligible", "qualified for something", "She is eligible for the scholarship."] },
          { cells: ["severe", "very bad (pain, cold, shortage)", "He had a severe headache."] },
          { cells: ["typically", "in the usual way", "Such houses are typically built of brick."] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the correct word: The heat ___ the crops badly. (effected / affected)",
        steps: ["The sentence needs a verb meaning \"influenced\".", "The verb with that meaning is affect."],
        answer: "affected",
      },
      practiceSet: [
        { prompt: "Which word means \"in addition to\": beside or besides?", answer: "besides" },
        { prompt: "Which word describes writing that cannot be read: eligible or illegible?", answer: "illegible" },
        { prompt: "Which word fits: He had ___ pain in his knee. (strong / severe)", answer: "severe" },
        { prompt: "Which word fits: Waking early is my ___. (custom / habit)", answer: "habit" },
      ],
      pyqExampleId: "001ad7fa-3b66-4f9e-8ca9-66f293e74a1e",
      traps: [
        {
          title: "Effect used as the verb",
          body:
            "When the sentence needs a verb meaning to influence, the word is affect. Effect as a verb means to bring about, which is rare.",
        },
        {
          title: "Beside and besides",
          body: "One letter turns \"next to\" into \"as well as\". \"The shop beside the bank\" is a place; \"Besides tea, we sell coffee\" adds something.",
        },
      ],
    },
  ],
};
