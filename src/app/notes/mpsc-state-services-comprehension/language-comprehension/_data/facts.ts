import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_LC_FACTS_NOTE: SubtopicNote = {
  subtopicName: "English Passages: Facts and Statements",
  title: "English Passages: Facts and Statements",
  oneLineDefinition:
    "Questions on the English-only passages that ask what the passage states or makes certain, mostly as statement sets.",
  whyItMatters:
    "These passages are printed in English alone, with no Marathi version to check against, so careful reading of English sentences decides the mark.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscslcfa-sets",
      name: "Statement sets on literary passages",
      intuition:
        "The method is the one for any statement set: mark each statement true or false against the passage, then read the codes. The passages here are essays, history and speeches, so the statements test exact wording.",
      definition:
        "- Mark every statement **T** or **F** before you look at the codes.\n" +
        "- In essays, watch **who** the statement is about: a passage on Golconda and Hyderabad gives each its own facts.\n" +
        "- A statement that mixes the right fact with the **wrong person or place** is false.\n" +
        "- Sets here run to five or six statements; two sure marks usually leave one code.",
      table: {
        columns: ["Question", "What decides it", "Code"],
        rows: [
          { cells: ["About Hyderabad, the passage states", "The thousand-year-old fort of the Kakatiyas is Golconda, not Hyderabad", "Only c and d"], pyqExampleId: "ff42b503-8a18-448f-ae1d-6e40b9e772bd" },
          { cells: ["Statements true in the context of the language passage", "Humankind has a history because of language: true", "c, d and f"], pyqExampleId: "049bbad8-0ae7-4465-bfeb-3613211c3275" },
          { cells: ["Ecological collapse: which statements are true", "Humans are 'hardly even aware' of the imbalance they cause, so (a) is false", "b and c"], pyqExampleId: "95098169-4ad0-4e6e-8dfa-394fecd7cbae" },
          { cells: ["According to the writer on foolish opinions", "Mankind is inclined to mistakes; theology holds only opinion; knowledge differs from opinion", "(b), (d) and (e)"], pyqExampleId: "ac3d1274-b5fd-4286-8c46-3b0c34b221c0" },
        ],
      },
      pyqExampleId: "ff42b503-8a18-448f-ae1d-6e40b9e772bd",
      selfCheckExample: {
        prompt: "A passage says: 'The fort was built a thousand years ago; the city beside it came four centuries later.' A statement says the city is a thousand years old. True or false?",
        steps: [
          "The thousand years belongs to the fort.",
          "The city came four centuries later, so it is about six hundred years old.",
        ],
        answer: "False: the right number attached to the wrong place.",
      },
      practiceSet: [
        { prompt: "A statement gives a true fact from the passage about the wrong person. How do you mark it?", answer: "False" },
      ],
      traps: [
        {
          title: "Facts swapped between two subjects",
          body: "When a passage describes two people or places side by side, the statements swap their facts. Tie every fact to its subject as you read.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscslcfa-certain",
      name: "What the passage makes certain",
      intuition:
        "'From the passage it is clear that' asks for what must be true, not what may be true. A grandson proves a child, not a son.",
      definition:
        "- **Clear from the passage** means it must follow from what is written, with nothing added.\n" +
        "- A statement that **could** be true but is not proved is not clear: mark it false.\n" +
        "- Work from the exact relation the passage gives: a grandson is a child's child, so there was at least one child, of either sex.",
      table: {
        columns: ["Passage gives", "Certain", "Not certain"],
        rows: [
          { cells: ["Rudramba Devi's grandson ruled after her", "She had at least one child", "That the child was a son; that she was a widow"], pyqExampleId: "7a958761-af29-49ff-a67a-9131f5fedbc1" },
          { cells: ["Eliza Doolittle must drop her Cockney to rise", "Language plays a part in social mobility", "That the example is about taboos"], pyqExampleId: "64bd79f9-3dac-45af-aaef-d46d7a62add0" },
        ],
      },
      pyqExampleId: "7a958761-af29-49ff-a67a-9131f5fedbc1",
      selfCheckExample: {
        prompt: "The passage says a minister's niece attended the event. Is it clear that the minister has a brother?",
        steps: [
          "A niece is the daughter of a brother or a sister.",
          "So the minister has at least one sibling, but which kind is not fixed.",
        ],
        answer: "No: only that the minister has a brother or a sister.",
      },
      practiceSet: [
        { prompt: "Does 'it is clear from the passage' allow a likely guess?", answer: "No: it must follow from what is written" },
      ],
      traps: [
        {
          title: "Likely is not certain",
          body: "The wrong statements are the reasonable guesses: a son rather than a daughter, a widow rather than a wife. Mark them false unless the passage proves them.",
        },
      ],
    },
  ],
};
