import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_SY_STATEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Statements, Conclusions and Arguments",
  title: "Statements, Conclusions and Arguments",
  oneLineDefinition:
    "Deciding what definitely follows from a statement.",
  whyItMatters:
    "5 questions, 5 of them EASY. A conclusion must follow for certain, not merely seem likely.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrsy-definite",
      name: "What definitely follows",
      intuition:
        "Ask: could the statement be true and this conclusion false? If yes, the conclusion does not follow.",
      definition:
        "- **Only what is stated**: do not add reasons, motives or facts.\n" +
        "- **One event**: it does not show a feeling or a habit.\n" +
        "- **Share of one thing**: a share of runs, marks or money is not a share of people.\n" +
        "- **Advice**: a statement that describes a fact does not tell you what to do.\n" +
        "- **General truth**: a saying may support a broad conclusion that only restates it.",
      formula: {
        label: "Test for a conclusion",
        latex: "\\text{statement true} \\Rightarrow \\text{conclusion must be true}",
      },
      authoredExample: {
        prompt: "Statement: The shop was closed on Monday. Conclusions: I. The owner was ill. II. The shop did no sales at its counter on Monday. Which follows?",
        steps: [
          "I gives a reason that is not stated.",
          "A closed shop sells nothing at its counter.",
        ],
        answer: "Only II",
      },
      selfCheckExample: {
        prompt: "Statement: Meena scored 90 of the class's 300 quiz points. Conclusions: I. Meena is 30 percent of the class. II. Meena scored 30 percent of the points. Which follows?",
        steps: [
          "I talks about people, not points.",
          "\\(\\dfrac{90}{300}=0.3\\).",
        ],
        answer: "Only II",
      },
      practiceSet: [
        { prompt: "\"Rain stopped the match.\" Does it follow that it rained?", answer: "Yes" },
        { prompt: "Same statement: did both teams dislike rain?", answer: "Not stated" },
        { prompt: "\"Some shops are shut.\" Does it follow that all are shut?", answer: "No" },
        { prompt: "\"Ravi left early.\" Does it follow that he was angry?", answer: "No" },
      ],
      pyqExampleId: "eeaa8940-320c-40c8-b3bf-2e149eea96c3",
      traps: [
        {
          title: "Reading a motive",
          body: "One act can have many causes. A conclusion about liking or disliking someone needs a stated reason.",
        },
        {
          title: "Share of runs as share of players",
          body: "A percentage belongs to the quantity named. Do not move it to another quantity.",
        },
        {
          title: "Advice from a fact",
          body: "A statement that things change does not say you should throw away what is old.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrsy-either",
      name: "Either I or II",
      intuition:
        "Sometimes neither conclusion is certain, but the two cover all cases between them. Then exactly one of them must be true.",
      definition:
        "- **Opposite pair**: \"X did\" and \"X did not\" are exact opposites.\n" +
        "- **Neither proved**: each alone is uncertain.\n" +
        "- **Then**: mark either I or II.\n" +
        "- **Not the converse**: \"only A marry B\" does not say every B marries an A.\n" +
        "- **Part of a group**: some or a percentage does not tell which group one person is in.",
      formula: {
        label: "Complementary pair",
        latex: "C\\ \\text{or not}\\ C\\ \\text{is always true}",
      },
      authoredExample: {
        prompt: "Statements: 40% of the students passed. Asha is a student. Conclusions: I. Asha passed. II. Asha did not pass. Answer?",
        steps: [
          "Only part passed, so neither is certain.",
          "The two are opposites.",
        ],
        answer: "Either I or II",
      },
      selfCheckExample: {
        prompt: "Statements: All members wear a badge. Kiran wears a badge. Conclusions: I. Kiran is a member. II. Kiran is not a member.",
        steps: [
          "A badge may be worn by others too.",
          "The two are exact opposites.",
        ],
        answer: "Either I or II",
      },
      practiceSet: [
        { prompt: "\"Kiran is tall\" and \"Kiran is not tall\": opposites?", answer: "Yes" },
        { prompt: "\"All cats are black\" and \"All cats are white\": opposites?", answer: "No" },
        { prompt: "All members wear a badge. Does a badge prove membership?", answer: "No" },
        { prompt: "Statement: every pilot is fit. Is every fit person a pilot?", answer: "No" },
      ],
      pyqExampleId: "a1d47e20-8277-4e3e-bf5d-b631ed69c3e6",
      traps: [
        {
          title: "Neither instead of either",
          body: "If the two conclusions are exact opposites, the answer \"neither\" cannot be right: one of them has to hold.",
        },
        {
          title: "Turning the statement round",
          body: "\"Only A do something to B\" does not mean every B receives it. Keep the direction.",
        },
        {
          title: "Likely is not certain",
          body: "A conclusion that sounds probable, such as a percentage making one choice more likely, still does not follow for one person.",
        },
      ],
    },
  ],
};
