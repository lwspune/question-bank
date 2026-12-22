import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_LR_ANALOGY_NOTE: SubtopicNote = {
  subtopicName: "Analogies",
  title: "Analogies",
  oneLineDefinition:
    "An analogy compares two things; an argument from analogy goes further and infers that because they share some features, they probably share another.",
  whyItMatters:
    "3 questions, from three of the 20 shifts. Two ask you to name the argument from analogy from its form or from an example, and one asks whether a vivid comparison is an argument at all.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ugnlral-argument",
      name: "The argument from analogy",
      intuition:
        "If two things are alike in several ways we know about, we guess they are alike in one more way. The guess can be good or poor, never certain, so the argument is inductive.",
      definition:
        "- **Form:** A has features X and Y. B has features X and Y. A also has feature Z. So B probably has Z.\n" +
        "- It is an **inductive** argument: it is strong or weak, never valid or invalid.\n" +
        "- It grows **stronger** with more cases compared, more likenesses that are relevant to Z, fewer relevant differences, and a more modest conclusion.\n" +
        "- It grows **weaker** when the likenesses have nothing to do with Z, or when an important difference is ignored.\n" +
        "- **Method:** look for two things compared, a list of shared features, and a new feature carried from one to the other. All three present means an argument from analogy.",
      authoredExample: {
        prompt:
          "\"My last two phones from this maker had the same processor and the same battery, and both lasted five years. This new phone has that processor and that battery, so it will probably last five years too.\" What kind of argument is this?",
        steps: [
          "Things compared: the two old phones and the new phone.",
          "Shared features: the same processor and the same battery.",
          "New feature carried across: lasting five years, known for the old phones and inferred for the new one.",
          "The conclusion is claimed as probable, from likeness: an argument from analogy, which is inductive.",
        ],
        answer: "An argument from analogy (inductive)",
      },
      selfCheckExample: {
        prompt:
          "\"Rats share most of our organs and much of our body chemistry. This drug lowered blood pressure in rats, so it will probably lower blood pressure in people.\" Name the pattern and one thing that would weaken it.",
        steps: [
          "Two kinds of creature are compared on shared features (organs, body chemistry), and a further feature (the drug's effect) is carried from one to the other.",
          "That is an argument from analogy.",
          "It is weakened by a relevant difference, for example if people break the drug down in a way rats do not.",
        ],
        answer: "Argument from analogy; a relevant difference between rats and people would weaken it.",
      },
      practiceSet: [
        { prompt: "Is an argument from analogy deductive or inductive?", answer: "Inductive" },
        { prompt: "Does adding more relevant likenesses make an analogy stronger or weaker?", answer: "Stronger" },
        { prompt: "\"The earth and Mars both orbit the sun and have seasons; the earth has life, so Mars may have life.\" Which pattern?", answer: "Argument from analogy" },
        { prompt: "Can an argument from analogy be called valid?", answer: "No. It is strong or weak, since its conclusion is only probable." },
      ],
      pyqExampleId: "ac58ae97-6779-4715-be88-b10dba1f09c4",
      traps: [
        {
          title: "A comparison that reaches a conclusion is not just a description",
          body: "'A young mind is like soft clay, so it should be shaped with care' draws a conclusion about minds from a likeness to clay. When a comparison is used to support a claim, it is an argument from analogy, not a causal argument or a definition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnlral-uses",
      name: "Analogy without argument",
      intuition:
        "Most comparisons are there to paint a picture or to explain, not to prove anything. Ask whether a conclusion is being drawn; if not, the sentence contains an analogy but is not an argument.",
      definition:
        "- An analogy may be **literary** (a metaphor or simile that makes a description vivid), **explanatory** (it explains the unfamiliar through the familiar) or **argumentative** (it infers a conclusion).\n" +
        "- Only the argumentative use is an argument. The other two simply contain an analogy.\n" +
        "- Since a non-argument has no premises and conclusion, it cannot be valid, invalid, sound or unsound.",
      table: {
        columns: ["Use", "What it does", "Example"],
        rows: [
          { cells: ["Literary", "Makes a description vivid", "Her laugh was a burst of sunshine"] },
          { cells: ["Explanatory", "Explains the unfamiliar by the familiar", "The heart works like a pump"] },
          { cells: ["Argumentative", "Infers a further likeness", "Both cars share an engine; this one is reliable, so that one probably is"] },
        ],
      },
      selfCheckExample: {
        prompt: "\"The internet is a vast library with no librarian.\" Does this contain an analogy, an argument from analogy, or both?",
        steps: [
          "The internet is compared to a library: there is an analogy.",
          "Nothing is concluded from the comparison: no premises support a claim.",
        ],
        answer: "It contains an analogy only; it is not an argument.",
      },
      practiceSet: [
        { prompt: "Can a metaphor be a sound argument?", answer: "No. A metaphor that draws no conclusion is not an argument at all." },
        { prompt: "\"An atom is like a tiny solar system.\" Which use of analogy?", answer: "Explanatory" },
        { prompt: "Which use of analogy is an argument?", answer: "The argumentative use, which infers a conclusion" },
        { prompt: "\"Time is a thief.\" Argument or not?", answer: "Not an argument: a literary analogy." },
      ],
      pyqExampleId: "6b3c0fb0-c14e-47cf-914a-72a7b21d639f",
      traps: [
        {
          title: "Valid and sound need an argument",
          body: "Options that call a metaphor 'valid but not sound' or 'valid and sound' are wrong before you look further: validity belongs only to arguments, and a vivid comparison that draws no conclusion is not one.",
        },
      ],
    },
  ],
};
