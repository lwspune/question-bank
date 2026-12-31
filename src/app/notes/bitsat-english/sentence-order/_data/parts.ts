import type { SubtopicNote } from "@/app/notes/_types";

export const BITE_SO_PARTS_NOTE: SubtopicNote = {
  subtopicName: "Jumbled Parts of a Sentence",
  title: "Jumbled Parts of a Sentence",
  oneLineDefinition:
    "Putting the parts of one sentence back in order.",
  whyItMatters:
    "2 questions, 2 of them MODERATE. Grammar fixes most of the joints, so match each subject with its verb.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "biteso-joins",
      name: "Find the joints of the sentence",
      intuition:
        "A sentence has a skeleton: subject, verb and the rest. Build the skeleton first and then hang the describing parts on it.",
      definition:
        "- **Opening words**: the words already given outside the brackets must be followed by something that fits them.\n" +
        "- **which, who, whose**: the part that starts with these sits right after the noun it describes.\n" +
        "- **so ... that, such ... that**: the that part comes after the so part.\n" +
        "- **in the sense, the fact, the idea**: a that clause usually follows.\n" +
        "- **Verb needs object**: a part ending in a verb wants its object next.",
      formula: {
        label: "Typical frame of a long sentence",
        latex: "\\text{Subject}+\\text{which ...}+\\text{Verb}+\\text{that ...}",
      },
      authoredExample: {
        prompt: "The sentence begins \"Water,\" and the parts are: (P) is now scarce (Q) which every home needs (R) in many towns (S) during the summer months. Put them in order.",
        steps: [
          "\"which\" describes water: Q first.",
          "P gives the verb.",
          "R tells where and S tells when.",
        ],
        answer: "Q P R S",
      },
      selfCheckExample: {
        prompt: "Start: \"The boy\". (P) won the race (Q) who lives next door (R) by a wide margin (S) held on Sunday. Order?",
        steps: [
          "\"who\" describes the boy: Q.",
          "Then the verb P, and \"held on Sunday\" describes the race.",
          "R closes.",
        ],
        answer: "Q P S R",
      },
      practiceSet: [
        { prompt: "\"He spoke so fast\": which comes next, a \"that\" clause or a \"which\" noun?", answer: "that clause" },
        { prompt: "A part ends \"a gap that divides\". What must follow?", answer: "the things divided" },
        { prompt: "Where does a \"whose\" clause go?", answer: "just after its noun" },
        { prompt: "A part starts \"as in sport\". What kind of part is it?", answer: "a comparison placed by the idea it compares" },
      ],
      pyqExampleId: "668c2fa8-23f8-420f-a4dc-2c046a0b5a67",
      traps: [
        {
          title: "A verb left without a subject",
          body: "Read your order as one full sentence. If a verb such as \"is\" or \"separates\" has no subject or object beside it, a part is out of place.",
        },
        {
          title: "Comparison in the wrong place",
          body: "A short phrase beginning with \"as in\" compares. It goes right next to the idea it is compared with, not at the end of the sentence by habit.",
        },
        {
          title: "Relative clause far from its noun",
          body: "A part beginning with \"which\" describes the noun just before it. If another noun slips in between, the sentence says something odd.",
        },
        {
          title: "Checking only the start",
          body: "Two options can begin with the same letter. Read the last two parts as well before you decide.",
        },
      ],
    },
  ],
};
