import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_GR_TAGS_NOTE: SubtopicNote = {
  subtopicName: "Question Tags and Sentence Types",
  title: "Question Tags and Sentence Types",
  oneLineDefinition:
    "A question tag is the short question at the end of a sentence (isn't it?, did he?); every sentence is also one of four types: a statement, a question, a command or an exclamation.",
  whyItMatters:
    "Six questions are here: three EASY and three MODERATE. Five ask for the question tag that ends a sentence, and one asks which type a sentence is.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6grta-tags",
      name: "Question tags",
      intuition:
        "A question tag turns a sentence into a quick check: 'You are coming, aren't you?' It copies the sentence's helping verb, flips it from yes to no (or no to yes), and ends with the subject as a pronoun.",
      definition:
        "- A **positive** sentence takes a **negative** tag; a **negative** sentence takes a **positive** tag.\n" +
        "- Use the sentence's own helping verb (is, are, was, can, will, need). If there is none, use **do, does or did** in the same tense.\n" +
        "- Words like **no, never, nobody** and **nothing** make a sentence negative.\n" +
        "- The tag ends with a **pronoun**: Ravi becomes he; everything and nothing become it; nobody and everyone become they.\n" +
        "- A sentence that begins **There is** or **There was** keeps there in the tag.\n" +
        "- 'I am' takes **aren't I?**",
      formula: {
        label: "Question tag",
        latex: "\\text{Tag} = \\text{helping verb (opposite sign)} + \\text{pronoun} + ?",
        symbols: [
          { symbol: "helping verb", meaning: "the sentence's own helping verb, or do, does, did" },
          { symbol: "opposite sign", meaning: "positive sentence, negative tag; negative sentence, positive tag" },
          { symbol: "pronoun", meaning: "the subject of the sentence as a pronoun" },
        ],
      },
      authoredExample: {
        prompt: "Add the question tag: 'Your sister can swim, ___?'",
        steps: [
          "The sentence is positive, so the tag is negative.",
          "The helping verb is 'can', so the tag uses 'can't'.",
          "The subject 'your sister' becomes 'she'.",
        ],
        answer: "can't she?",
      },
      selfCheckExample: {
        prompt: "Add the question tag: 'Nobody came to the party, ___?'",
        steps: ["'Nobody' makes it negative, so the tag is positive. 'Came' has no helping verb and is past, so use 'did'. Nobody becomes 'they'."],
        answer: "did they?",
      },
      practiceSet: [
        { prompt: "Add the question tag: 'They are playing, ___?'", answer: "aren't they?" },
        { prompt: "Add the question tag: 'She never tells lies, ___?'", answer: "does she?" },
        { prompt: "Add the question tag: 'Your father works in a bank, ___?'", answer: "doesn't he?" },
        { prompt: "Add the question tag: 'There was a storm last night, ___?'", answer: "wasn't there?" },
      ],
      pyqExampleId: "84970bbc-0230-4354-92de-99b2a49bd53e",
      traps: [
        {
          title: "Missing the hidden negative",
          body: "A sentence with never, no or nobody is negative even without 'not'. 'He never comes late, does he?'",
        },
        {
          title: "Changing the tense",
          body: "The tag keeps the tense of the sentence. 'She went home, didn't she?', not 'doesn't she?'",
        },
        {
          title: "He or she for everything",
          body: "Everything and nothing take it in the tag: 'Nothing was lost, was it?'",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6grta-types",
      name: "Types of sentences",
      intuition:
        "Ask what the sentence does. Does it tell, ask, order or show a strong feeling? The answer is its type. The mark at the end helps, but the job decides.",
      definition:
        "- **Declarative** (a statement): tells a fact and ends with a full stop.\n" +
        "- **Interrogative** (a question): asks something and ends with a question mark.\n" +
        "- **Imperative** (a command or a request): tells someone to do something; it often starts with a verb and ends with a full stop.\n" +
        "- **Exclamatory**: shows a strong feeling and ends with an exclamation mark.",
      table: {
        columns: ["Type", "What it does", "Example"],
        rows: [
          { cells: ["Declarative", "tells a fact", "The sun is hot."] },
          { cells: ["Interrogative", "asks a question", "Where do you live?"] },
          { cells: ["Imperative", "gives an order or makes a request", "Shut the door."] },
          { cells: ["Exclamatory", "shows strong feeling", "What a lovely garden!"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the type of sentence: 'Please pass the salt.'",
        steps: ["It asks someone to do something."],
        answer: "Imperative",
      },
      practiceSet: [
        { prompt: "Name the type of sentence: 'How tall the tower is!'", answer: "Exclamatory" },
        { prompt: "Name the type of sentence: 'Did you finish your lunch?'", answer: "Interrogative" },
        { prompt: "Name the type of sentence: 'My school starts at eight.'", answer: "Declarative" },
        { prompt: "Name the type of sentence: 'Sit down quietly.'", answer: "Imperative" },
      ],
      pyqExampleId: "8bb77785-d7c4-4760-ae84-2956f2a609b8",
      traps: [
        {
          title: "A polite request is still imperative",
          body: "'Please open the window' asks someone to do something, so it is imperative even with please.",
        },
        {
          title: "Both end with a full stop",
          body: "A statement and a command can both end with a full stop. Ask whether the sentence tells a fact or tells someone to act.",
        },
      ],
    },
  ],
};
