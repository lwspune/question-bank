import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SA_JUMBLED_NOTE: SubtopicNote = {
  subtopicName: "Arranging Jumbled Words",
  title: "Arranging Jumbled Words",
  oneLineDefinition:
    "Jumbled pieces become a sentence when the subject comes first, the verb next and the rest after; some pieces join into a well-known saying instead.",
  whyItMatters:
    "All five questions of the chapter are here: two EASY and three MODERATE. Each gives four to six jumbled pieces to put in order; three make an everyday sentence and two make a well-known saying.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6saju-order",
      name: "Subject, verb, then the rest",
      intuition:
        "Every sentence tells who did what. Find the piece that can be the subject (a name, a pronoun, or a noun with the) and the verb, join them, then add the other pieces where they make sense. The options help: once the first two pieces are fixed, usually only one option is left.",
      definition:
        "- Find the **subject**: who or what the sentence is about.\n" +
        "- Put the **verb** right after it, then the **object** (who or what receives the action).\n" +
        "- Add **how**, **where** and **when** at the end, usually in that order.\n" +
        "- A describing word goes **before** its noun: 'a cold wind'.\n" +
        "- **and** goes between two words of the same kind, such as two verbs: 'laughed and clapped'.\n" +
        "- Small words such as **the**, **a** and **in the** begin a phrase; they never end the sentence.",
      formula: {
        label: "Usual order",
        latex: "\\text{Subject} + \\text{Verb} + \\text{Object} + \\text{How} + \\text{Where} + \\text{When}",
        symbols: [
          { symbol: "Subject", meaning: "who or what does the action" },
          { symbol: "Object", meaning: "who or what the action is done to" },
          { symbol: "When", meaning: "time words usually come last" },
        ],
      },
      authoredExample: {
        prompt: "Arrange: a kite (A) / flew (B) / the boy (C) / in the field (D) / yesterday (E)",
        steps: [
          "Subject and verb: the boy (C) flew (B).",
          "Object: a kite (A).",
          "Where, then when: in the field (D), yesterday (E).",
        ],
        answer: "CBADE: The boy flew a kite in the field yesterday.",
      },
      selfCheckExample: {
        prompt: "Arrange: milk (A) / the cat (B) / drank (C) / all the (D)",
        steps: ["Subject and verb: the cat drank. 'All the' must sit before its noun, milk."],
        answer: "BCDA: The cat drank all the milk.",
      },
      practiceSet: [
        { prompt: "Arrange: is (A) / a farmer (B) / my uncle (C)", answer: "CAB: My uncle is a farmer." },
        { prompt: "Arrange: sang (A) / and (B) / danced (C) / the girls (D)", answer: "DABC: The girls sang and danced." },
        { prompt: "Arrange: loudly (A) / barked (B) / the dog (C) / at night (D)", answer: "CBAD: The dog barked loudly at night." },
        { prompt: "Arrange: a cold (A) / blew (B) / wind (C) / all night (D)", answer: "ACBD: A cold wind blew all night." },
      ],
      pyqExampleId: "b5a19765-8882-4adf-9399-2f0d6f023c98",
      traps: [
        {
          title: "A describing word after its noun",
          body: "'Wind cold' is wrong. The describing word comes first: 'a cold wind'.",
        },
        {
          title: "Ending on a small word",
          body: "A sentence cannot end with 'the', 'a' or 'in the'. Such a piece always has its noun right after it.",
        },
        {
          title: "Two nouns that could be the subject",
          body: "Ask which one does the action of the verb. That one is the subject; the other is the object and comes after the verb.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6saju-sayings",
      name: "Well-known sayings",
      intuition:
        "Some jumbled pieces are the words of a saying you already know. Say the pieces to yourself; if a famous saying appears, that is the order, word for word.",
      definition:
        "- A **saying** (a proverb) has a fixed word order; do not make up a new one.\n" +
        "- Many sayings begin with **All**, **Where**, **A** or a noun such as **Honesty** or **Practice**.\n" +
        "- A piece like **it** at the end points back to a noun named earlier in the same sentence.\n" +
        "- If no saying comes to mind, fall back on subject, verb, then the rest.",
      table: {
        columns: ["Saying", "Meaning"],
        rows: [
          { cells: ["All that glitters is not gold.", "Things that look good are not always good."] },
          { cells: ["Honesty is the best policy.", "Being honest is always the wisest choice."] },
          { cells: ["Practice makes perfect.", "Doing something again and again makes you good at it."] },
          { cells: ["Where there is a will, there is a way.", "If you truly want something, you will find a way."] },
          { cells: ["Slow and steady wins the race.", "Steady work beats hurried work."] },
          { cells: ["A friend in need is a friend indeed.", "A true friend helps you in hard times."] },
          { cells: ["Time and tide wait for no man.", "Do not waste time; it will not wait for you."] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange: the best (A) / is (B) / honesty (C) / policy (D)",
        steps: ["The pieces make a known saying: Honesty is the best policy."],
        answer: "CBAD",
      },
      practiceSet: [
        { prompt: "Arrange: perfect (A) / makes (B) / practice (C)", answer: "CBA: Practice makes perfect." },
        { prompt: "Arrange: wins (A) / slow and steady (B) / the race (C)", answer: "BAC: Slow and steady wins the race." },
        { prompt: "Arrange: is a friend indeed (A) / a friend (B) / in need (C)", answer: "BCA: A friend in need is a friend indeed." },
        { prompt: "Arrange: there is a way (A) / there is a will (B) / where (C)", answer: "CBA: Where there is a will, there is a way." },
      ],
      pyqExampleId: "dcec2b9e-062b-442c-a9fc-1637d9c937a4",
      traps: [
        {
          title: "Right words, wrong order",
          body: "'For no man time and tide wait' has every word of the saying but not its order. The saying is 'Time and tide wait for no man'.",
        },
        {
          title: "Stopping at an order that makes some sense",
          body: "A jumbled set can make more than one sentence. When the pieces are a saying, only the saying's own order is the answer.",
        },
      ],
    },
  ],
};
