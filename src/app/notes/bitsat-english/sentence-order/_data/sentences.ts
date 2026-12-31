import type { SubtopicNote } from "@/app/notes/_types";

export const BITE_SO_SENTENCES_NOTE: SubtopicNote = {
  subtopicName: "Jumbled Sentences",
  title: "Jumbled Sentences",
  oneLineDefinition:
    "Arranging four sentences into one clear paragraph.",
  whyItMatters:
    "7 questions, 3 of them EASY. A good opener plus one sure pair usually leaves a single option.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "biteso-opener",
      name: "Find the opening sentence",
      intuition:
        "The first sentence must make sense to someone who has read nothing before it. It names the topic in full.",
      definition:
        "- **Opener**: introduces the topic, a person by full name, or a general belief.\n" +
        "- **Not an opener**: starts with it, they, this, these, however, yet, also, as a result.\n" +
        "- **Time order**: old beliefs and past years come before new ones.\n" +
        "- **General to particular**: a broad statement, then detail, then the result.\n" +
        "- **Closer**: a final judgement or wider effect.",
      formula: {
        label: "Shape of a short paragraph",
        latex: "\\text{Topic}\\to\\text{Detail}\\to\\text{Effect}\\to\\text{Close}",
      },
      authoredExample: {
        prompt: "Order: A. It was slow and costly. B. Long ago, people sent messages by runners. C. Today we send them in seconds. D. The telegraph changed this.",
        steps: [
          "B opens: it names the topic and the oldest time.",
          "A says \"It\", meaning the runner method.",
          "D says \"this\", and C is the latest stage.",
        ],
        answer: "B A D C",
      },
      selfCheckExample: {
        prompt: "Order: A. They then carry it to the hive. B. Bees visit flowers. C. There they turn it into honey. D. They collect nectar from them.",
        steps: [
          "B names bees and opens.",
          "D: \"them\" means flowers.",
          "A then C: \"There\" means the hive.",
        ],
        answer: "B D A C",
      },
      practiceSet: [
        { prompt: "Can a sentence starting with \"These results\" open a paragraph?", answer: "No" },
        { prompt: "Which opens: \"Ravi Kumar is a farmer.\" or \"He grows rice.\"?", answer: "Ravi Kumar is a farmer." },
        { prompt: "A sentence starts with \"Later\". Is it early or late?", answer: "late" },
        { prompt: "\"Also\" shows that a similar point came ...?", answer: "before it" },
      ],
      pyqExampleId: "beaf9c4d-42b5-4dae-b180-b79170d550a1",
      traps: [
        {
          title: "Opening with a pointer word",
          body: "A sentence that says \"it\" or \"they\" needs the noun to come first. Cross out options that begin with such a sentence.",
        },
        {
          title: "Ending on a new topic",
          body: "A sentence that defines or introduces something cannot come last. Check the first and last letters of each option.",
        },
        {
          title: "Full name after the short one",
          body: "A person or thing is named in full first and referred to briefly later. The sentence with the short form cannot lead.",
        },
        {
          title: "Choosing the longest sentence",
          body: "Length says nothing about order. A short general statement often opens the paragraph.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "biteso-links",
      name: "Follow the linking words",
      intuition:
        "Linking words are hooks. Each hook tells you what the sentence before it must have said.",
      definition:
        "- **this thesis, these powers**: the thing must have just been named or stated.\n" +
        "- **others, another view**: a first view has come before.\n" +
        "- **however, yet, but**: a contrast with the sentence before.\n" +
        "- **as a result, consequently**: a cause has come before.\n" +
        "- **Fix pairs**: find two sentences that must be together, then check the options for that pair.",
      formula: {
        label: "Test a pair, then cut options",
        latex: "\\text{Sure pair } XY \\Rightarrow \\text{keep only options with } XY",
      },
      authoredExample: {
        prompt: "Order: A. However, it also wastes time. B. The mobile phone is useful. C. So we should set limits on its use. D. It helps us reach people quickly.",
        steps: [
          "B opens and D explains \"useful\".",
          "A contrasts with that.",
          "C gives the conclusion.",
        ],
        answer: "B D A C",
      },
      selfCheckExample: {
        prompt: "Order: A. As a result, the wells ran dry. B. The village used far too much water. C. Now it saves every drop of rain. D. This forced the people to think again.",
        steps: [
          "B is the cause, A the result.",
          "D: \"This\" means the dry wells.",
          "C is the new habit.",
        ],
        answer: "B A D C",
      },
      practiceSet: [
        { prompt: "Pair \"Some say yes\" with \"Others say no\". Which is first?", answer: "Some say yes" },
        { prompt: "\"Consequently\" points back to a cause or a result?", answer: "a cause" },
        { prompt: "A sentence begins \"Such a policy\". What came before?", answer: "a mention of the policy" },
        { prompt: "If P must precede Q, can \"Q R P S\" be right?", answer: "No" },
      ],
      pyqExampleId: "38c53417-08e8-499d-abb2-ae83a4482ee3",
      traps: [
        {
          title: "Reply placed before the claim",
          body: "A sentence that starts with \"However\" or \"There are others\" answers an earlier one. It can never come before the view it answers.",
        },
        {
          title: "Numbers moved to the front",
          body: "Figures and data usually support a point already made. An option that opens with statistics about an unexplained problem is weak.",
        },
        {
          title: "Cause and result swapped",
          body: "In a story of events, check which could not have happened without the other, and keep the cause first.",
        },
        {
          title: "Reading all four orders in full",
          body: "It takes long and blurs your memory. Fix one pair and remove the options that break it.",
        },
      ],
    },
  ],
};
