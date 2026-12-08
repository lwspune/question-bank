import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_SA_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Word Order",
  title: "Word Order",
  oneLineDefinition:
    "An English sentence usually runs subject, verb, object, then how, where and when; find the subject and verb first and the rest falls into place.",
  whyItMatters:
    "All seven questions are here: one EASY and six MODERATE. Five give four or five jumbled pieces of a sentence to put in order, and two give four versions of a long sentence and ask which one has the right word order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6saor-jumbled",
      name: "Ordering jumbled words",
      intuition:
        "Every sentence answers who does what. Find the piece that can be the subject (a name, a pronoun or a noun with the) and the verb, put them together, and then add the other pieces where they make sense.",
      definition:
        "- Find the **subject**: who or what the sentence is about.\n" +
        "- Put the **verb** right after it, then the **object**.\n" +
        "- Add **how** (manner), **where** (place) and **when** (time), usually in that order at the end.\n" +
        "- Small words stick to the word after them: **the**, **a**, **of**, **for** start a phrase.\n" +
        "- **Check the options**: once you have the first two pieces, only one or two options are left.",
      formula: {
        label: "Usual order",
        latex: "\\text{Subject} + \\text{Verb} + \\text{Object} + \\text{How} + \\text{Where} + \\text{When}",
        symbols: [
          { symbol: "Subject", meaning: "who or what does the action" },
          { symbol: "When", meaning: "time words usually come last" },
        ],
      },
      authoredExample: {
        prompt: "Arrange: the cat (A) / slept (B) / on the sofa (C) / all afternoon (D) / quietly (E)",
        steps: [
          "Subject and verb: the cat (A) slept (B).",
          "How, where, when: quietly (E), on the sofa (C), all afternoon (D).",
        ],
        answer: "ABECD: The cat slept quietly on the sofa all afternoon.",
      },
      selfCheckExample: {
        prompt: "Arrange: football (A) / every evening (B) / we (C) / play (D)",
        steps: ["Subject and verb: we play. Object: football. Time last."],
        answer: "CDAB: We play football every evening.",
      },
      practiceSet: [
        { prompt: "Arrange: is (A) / my sister (B) / a doctor (C)", answer: "BAC: My sister is a doctor." },
        { prompt: "Arrange: the bus (A) / late (B) / came (C) / today (D)", answer: "ACBD: The bus came late today." },
        { prompt: "Arrange: of (A) / the capital (B) / India (C) / New Delhi is (D)", answer: "DBAC: New Delhi is the capital of India." },
        { prompt: "Arrange: in the garden (A) / the children (B) / happily (C) / played (D)", answer: "BDCA: The children played happily in the garden." },
      ],
      pyqExampleId: "77c11c0b-256d-4dc8-b049-7c44230d90cf",
      traps: [
        {
          title: "Starting with a small word",
          body: "A piece like 'of' or 'for' cannot start a sentence. If an option begins with one, drop it.",
        },
        {
          title: "Two pieces that both look like the subject",
          body: "If two nouns could be the subject, ask which one does the action of the verb. The other is the object.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6saor-order",
      name: "Choosing the sentence with correct order",
      intuition:
        "All four versions use the same words. Read each one aloud in your head: the right one sounds natural, with the main idea first and the extra parts after it.",
      definition:
        "- The **main clause** (who did what) usually comes first; a reason or contrast follows it.\n" +
        "- A word like **that**, **because** or **when** starts a part that explains the main clause.\n" +
        "- A contrast with **not** goes after the thing it is compared with: 'made for walking, not for running'.\n" +
        "- Adjectives come **before** the noun: 'a tall tree', not 'a tree tall'.",
      table: {
        columns: ["Awkward order", "Natural order"],
        rows: [
          { cells: ["Happy she was to see us.", "She was happy to see us."] },
          { cells: ["Because it rained, wet we got.", "We got wet because it rained."] },
          { cells: ["Not for running, these shoes are for walking.", "These shoes are for walking, not for running."] },
          { cells: ["He bought a shirt blue.", "He bought a blue shirt."] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is correct: 'Late was the train.' or 'The train was late.'?",
        steps: ["Subject first, then the verb."],
        answer: "The train was late.",
      },
      practiceSet: [
        { prompt: "Correct the order: 'Ice cream she likes very much.'", answer: "She likes ice cream very much." },
        { prompt: "Correct the order: 'My bag heavy is.'", answer: "My bag is heavy." },
        { prompt: "Correct the order: 'Because he was ill, school he missed.'", answer: "He missed school because he was ill." },
        { prompt: "Correct the order: 'We saw a bird yellow.'", answer: "We saw a yellow bird." },
      ],
      pyqExampleId: "28aeb9eb-4c2a-4bb4-822f-4d6f14a0c000",
      traps: [
        {
          title: "A comma does not fix a broken order",
          body: "Moving a comma around does not make a jumbled sentence right. Check that the subject and verb sit together.",
        },
      ],
    },
  ],
};
