import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SA_ARRANGE_NOTE: SubtopicNote = {
  subtopicName: "Arranging Jumbled Sentences",
  title: "Arranging Jumbled Sentences",
  oneLineDefinition:
    "Jumbled words or phrases become a sentence when the subject comes first, the verb next and the rest after, with the pieces that always stick together kept side by side.",
  whyItMatters:
    "All seven questions of the chapter are on this page: 3 EASY and 4 MODERATE. Three give loose words and offer four whole sentences to choose from, and four give lettered or numbered pieces where an order code is the answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9saar-order",
      name: "Subject, verb, then the rest",
      intuition:
        "Every sentence tells who did what. Find the piece that can be the subject and the piece that holds the verb, join them, then add the other pieces where they make sense. A subject can be long ('The colour of the walls'), so keep a phrase with 'of' together with its noun.",
      definition:
        "- Find the **subject**: who or what the sentence is about. It may be a whole phrase: 'The leader of the team'.\n" +
        "- Put the **verb** right after it, then the **object or complement**.\n" +
        "- Add **how**, **where** and **when** at the end, usually in that order.\n" +
        "- A **comparison** with than comes after the word it compares: 'was taller than I thought'.\n" +
        "- A statement does not start with is or was; that order makes a question.\n" +
        "- The right sentence uses **every** given word **once** and makes good sense: check that the cause comes before its effect.",
      formula: {
        label: "Usual order",
        latex: "\\text{Subject} + \\text{Verb} + \\text{Object} + \\text{How} + \\text{Where} + \\text{When}",
        symbols: [
          { symbol: "Subject", meaning: "who or what the sentence is about, with its describing phrase" },
          { symbol: "Object", meaning: "who or what the action is done to, or what the subject is" },
          { symbol: "When", meaning: "time words usually come last" },
        ],
      },
      authoredExample: {
        prompt: "Arrange: in the garden (A) / my grandmother (B) / every morning (C) / waters the plants (D)",
        steps: [
          "Subject: my grandmother (B). Verb and object: waters the plants (D).",
          "Where comes before when: in the garden (A), then every morning (C).",
        ],
        answer: "BDAC: My grandmother waters the plants in the garden every morning.",
      },
      selfCheckExample: {
        prompt: "Arrange: the captain of (A) / was very proud (B) / the winning team (C) / of his players (D)",
        steps: ["The subject is a phrase: the captain of the winning team. The verb part follows."],
        answer: "ACBD: The captain of the winning team was very proud of his players.",
      },
      practiceSet: [
        { prompt: "Arrange: is (A) / the tallest building (B) / in the city (C) / this tower (D)", answer: "DABC: This tower is the tallest building in the city." },
        { prompt: "Arrange the words into a sentence: fruit / every / she / day / eats", answer: "She eats fruit every day." },
        { prompt: "Arrange: than we thought (A) / was much longer (B) / to the hills (C) / the road (D)", answer: "DCBA: The road to the hills was much longer than we thought." },
        { prompt: "Arrange the words into a sentence: causes / smoke / factory / breathing / problems", answer: "Factory smoke causes breathing problems." },
      ],
      pyqExampleId: "585e626b-15e5-40e1-8ed5-b833d20d4211",
      traps: [
        {
          title: "Starting with the verb",
          body: "'Is the best player in the school Ravi' is a question order. A statement starts with its subject: Ravi is the best player in the school.",
        },
        {
          title: "Splitting a long subject",
          body: "A phrase like 'the price of' cannot stand alone; it must be followed at once by its noun. Keep 'of' phrases together.",
        },
        {
          title: "Reversing cause and effect",
          body: "Two options can use the same words with cause and effect swapped. Pick the one that makes sense in the real world: smoke causes illness, not the other way round.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9saar-pieces",
      name: "Pieces that stick together, and order codes",
      intuition:
        "Some pieces always go together, so find those pairs first: a, then a describing word, then its noun; to see, then who, then the action; these days at the end. Once two or three pieces are fixed, check the options: usually only one starts the right way and keeps the pairs together.",
      definition:
        "- **a / an / the + describing words + noun**: a bright sunny morning.\n" +
        "- An **opinion** word (lovely, beautiful) comes before a **fact** word (cold, old, red): a lovely old house.\n" +
        "- **to + see / watch / hear + person + action**: to watch the boys play.\n" +
        "- **a majority of / a lot of + noun**: a lot of people.\n" +
        "- Time phrases such as **these days**, **every day** go at the end.\n" +
        "- With an order code (BDAC), **fix the first piece**, strike out options that do not start with it, then test the rest of each code by reading it aloud.",
      table: {
        columns: ["Pieces", "Sentence"],
        rows: [
          { cells: ["old (A) / a (B) / lovely (C) / house (D)", "a lovely old house (BCAD)"] },
          { cells: ["to hear (A) / him (B) / sing (C)", "to hear him sing (ABC)"] },
          { cells: ["of students (A) / a lot (B) / walk to school (C)", "A lot of students walk to school. (BAC)"] },
          { cells: ["these days (A) / use phones (B) / most people (C)", "Most people use phones these days. (CBA)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange: morning (A) / a (B) / sunny (C) / lovely (D) / it was (E)",
        steps: ["It was a, then the opinion word lovely, then the fact word sunny, then the noun."],
        answer: "EBDCA: It was a lovely sunny morning.",
      },
      practiceSet: [
        { prompt: "Arrange: the children (A) / came out (B) / to watch (C) / dance (D) / the clowns (E)", answer: "ABCED: The children came out to watch the clowns dance." },
        { prompt: "Arrange: red (A) / a (B) / beautiful (C) / car (D)", answer: "BCAD: a beautiful red car" },
        { prompt: "Arrange: these days (A) / read newspapers (B) / few people (C)", answer: "CBA: Few people read newspapers these days." },
        { prompt: "Arrange: of the class (A) / most (B) / went on the trip (C)", answer: "BAC: Most of the class went on the trip." },
      ],
      pyqExampleId: "27ba7e05-5a82-4ace-b63c-0104c22e24f5",
      traps: [
        {
          title: "Fact word before opinion word",
          body: "'A cold beautiful day' sounds wrong. The opinion word comes first: a beautiful cold day.",
        },
        {
          title: "Putting the person after the action",
          body: "'To watch play the boys' is wrong. After see or watch, the person comes before the action: to watch the boys play.",
        },
        {
          title: "Choosing a code without reading it",
          body: "Two codes can share the first three letters. Read each remaining code as a sentence before you mark it.",
        },
      ],
    },
  ],
};
