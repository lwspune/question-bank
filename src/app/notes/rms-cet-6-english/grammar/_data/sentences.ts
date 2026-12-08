import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GR_SENTENCES_NOTE: SubtopicNote = {
  subtopicName: "Voice, Speech and Sentence Types",
  title: "Voice, Speech and Sentence Types",
  oneLineDefinition:
    "A sentence can be turned from active to passive, from direct to reported speech, and from one type to another (statement, question, command, exclamation) while keeping its meaning.",
  whyItMatters:
    "Twenty-five questions are here, the most MODERATE of any grammar page: seven EASY and eighteen MODERATE. Sixteen change voice or speech (ten active to passive, six direct to reported), and nine are about sentence types and question tags.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6grse-voice",
      name: "Passive voice and reported speech",
      intuition:
        "In the passive, the thing acted on becomes the subject and the doer moves after 'by'. In reported speech, the words move one step back in time and the pronouns change to the reporter's point of view.",
      definition:
        "- **Passive**: object + form of **be** (in the same tense) + **past participle** + by + doer.\n" +
        "- Tense keeps: bakes, is baked; baked, was baked; has baked, has been baked; will bake, will be baked.\n" +
        "- **Reported speech**: is to was, am to was, will to would, did to had done; today to that day, tomorrow to the next day, this to that.\n" +
        "- A reported question drops the question order: 'He asked where I was going', not 'where was I going'.\n" +
        "- An order becomes **told/ordered ... to**; a request becomes **requested ... to**.",
      formula: {
        label: "Active to passive",
        latex: "\\text{Object} + \\text{be (same tense)} + \\text{past participle} + \\text{by} + \\text{doer}",
        symbols: [
          { symbol: "be", meaning: "is, was, has been, will be, matching the active tense" },
          { symbol: "doer", meaning: "the active subject, often dropped when it is someone" },
        ],
      },
      authoredExample: {
        prompt: "Change to passive: 'Priya painted the gate.'",
        steps: [
          "Object 'the gate' becomes the subject; 'painted' is simple past, so use 'was'.",
          "Past participle: painted. Doer after 'by'.",
        ],
        answer: "The gate was painted by Priya.",
      },
      selfCheckExample: {
        prompt: "Change to reported speech: \"I am tired,\" said Neha.",
        steps: ["am becomes was; I becomes she."],
        answer: "Neha said that she was tired.",
      },
      practiceSet: [
        { prompt: "Change to passive: 'The boys will clean the room.'", answer: "The room will be cleaned by the boys." },
        { prompt: "Change to passive: 'Someone has opened the window.'", answer: "The window has been opened." },
        { prompt: "Change to reported speech: \"I will come tomorrow,\" said Ajay.", answer: "Ajay said that he would come the next day." },
        { prompt: "Change to reported speech: The teacher said to us, \"Sit down.\"", answer: "The teacher told us to sit down." },
      ],
      pyqExampleId: "b02d0879-ceb7-4632-83fc-edafb5c9b7e3",
      traps: [
        {
          title: "Changing the tense in the passive",
          body: "Keep the active tense: 'has stolen' becomes 'has been stolen', not 'was stolen'.",
        },
        {
          title: "Keeping the question mark",
          body: "A reported question is a statement: no question mark and no question order.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6grse-types",
      name: "Sentence types and question tags",
      intuition:
        "A sentence states, asks, orders or exclaims. A question tag is a tiny question at the end that flips the sentence: a positive sentence gets a negative tag, and a negative sentence a positive one.",
      definition:
        "- **Statement** (declarative): tells something. **Question** (interrogative): asks. **Command** (imperative): orders or requests. **Exclamation** (exclamatory): shows strong feeling, ending in '!'.\n" +
        "- A statement can be **affirmative** (yes) or **negative** (with not, never).\n" +
        "- **Question tags** repeat the helping verb with a pronoun, and flip positive and negative: 'It is hot, isn't it?' 'She can't swim, can she?'\n" +
        "- Words like **nobody, never, nothing** are negative, so they take a positive tag; nobody takes 'they'.",
      table: {
        columns: ["Sentence", "Tag"],
        rows: [
          { cells: ["You are ready,", "aren't you?"] },
          { cells: ["He likes mangoes,", "doesn't he?"] },
          { cells: ["They didn't come,", "did they?"] },
          { cells: ["Nothing happened,", "did it?"] },
          { cells: ["I am late,", "aren't I?"] },
        ],
      },
      selfCheckExample: {
        prompt: "Add the tag: 'She plays the flute, ___?'",
        steps: ["Positive sentence, present tense with plays: doesn't she."],
        answer: "doesn't she",
      },
      practiceSet: [
        { prompt: "Add the tag: 'You can't drive, ___?'", answer: "can you" },
        { prompt: "Name the type: 'Close the door.'", answer: "Imperative (command)" },
        { prompt: "Make it a question: 'She is from Goa.'", answer: "Is she from Goa?" },
        { prompt: "Name the type: 'How tall this tree is!'", answer: "Exclamatory" },
      ],
      pyqExampleId: "6526690f-2d21-4424-bef8-1fa3a6ccc443",
      traps: [
        {
          title: "Negative words without not",
          body: "Never, hardly, nobody and nothing make a sentence negative, so its tag is positive.",
        },
        {
          title: "Changing the meaning while changing the type",
          body: "When you turn a question into a statement or back, the meaning must stay the same; only the form changes.",
        },
      ],
    },
  ],
};
