import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EL_COMBINATIONS_NOTE: SubtopicNote = {
  subtopicName: "Resistors in Series and Parallel",
  title: "Resistors in Series and in Parallel",
  oneLineDefinition:
    "In series the resistances add, so the total is more than any one of them; in parallel the reciprocals add, so the total is less than the smallest one.",
  whyItMatters:
    "2 questions, both MCQs. The 2026 paper asked which combination increases resistance, and the 2024 paper asked how a combination was joined if removing one resistor raised the total resistance.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsel-series-adds",
      name: "Resistors in series",
      intuition:
        "Joining resistors end to end is like making one long wire. The current has to push through every one of them in turn, so the total opposition is the sum of all of them.",
      definition:
        "- In **series**, resistors are joined end to end, so there is only **one path** for the current.\n" +
        "- The **same current** flows through every resistor.\n" +
        "- The potential differences across the resistors **add up** to the total: \\(V = V_1 + V_2 + V_3\\).\n" +
        "- Total resistance: \\(R_s = R_1 + R_2 + R_3\\). It is **greater** than the largest single resistance.\n" +
        "- If one part of a series circuit breaks, the current stops everywhere.",
      formula: {
        label: "Series combination",
        latex: "R_s = R_1 + R_2 + R_3",
      },
      authoredExample: {
        prompt: "Resistors of 4 Ω, 6 Ω and 10 Ω are joined in series with a 10 V battery. Find the total resistance, the current, and the potential difference across the 6 Ω resistor.",
        steps: [
          "Given: \\(R_1 = 4\\ \\Omega\\), \\(R_2 = 6\\ \\Omega\\), \\(R_3 = 10\\ \\Omega\\), \\(V = 10\\) V.",
          "\\(R_s = 4 + 6 + 10 = 20\\ \\Omega\\).",
          "\\(I = \\dfrac{V}{R_s} = \\dfrac{10}{20} = 0.5\\) A, the same in every resistor.",
          "Across 6 Ω: \\(V_2 = I R_2 = 0.5 \\times 6 = 3\\) V.",
        ],
        answer: "20 Ω; 0.5 A; 3 V",
      },
      selfCheckExample: {
        prompt: "A 2 Ω and a 4 Ω resistor are joined in series across a 12 V battery. Find the current in the circuit.",
        steps: [
          "\\(R_s = 2 + 4 = 6\\ \\Omega\\).",
          "\\(I = \\dfrac{12}{6} = 2\\) A.",
        ],
        answer: "2 ampere",
      },
      practiceSet: [
        { prompt: "Three resistors of 5 Ω each are joined in series. Find the total resistance.", answer: "15 Ω" },
        { prompt: "Which quantity is the same for every resistor in a series combination?", answer: "The current" },
      ],
      pyqExampleId: "855b0f6f-40e3-4329-9976-3b5030dbe73d",
      traps: [
        {
          title: "Same potential difference in series",
          body: "In series the CURRENT is the same. The potential difference divides, a larger share across the larger resistor.",
        },
        {
          title: "Thinking parallel raises resistance",
          body: "Only series increases the total resistance. A parallel combination always gives less than the smallest resistor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsel-parallel-reciprocals",
      name: "Resistors in parallel",
      intuition:
        "Joining resistors side by side opens extra paths for the current, like adding more lanes to a road. More paths mean less total opposition, so the total resistance falls with every branch you add, and rises again when you take a branch away.",
      definition:
        "- In **parallel**, the resistors are joined between the same two points, so each gets the **same potential difference**.\n" +
        "- The total current divides among the branches: \\(I = I_1 + I_2 + I_3\\).\n" +
        "- \\(\\dfrac{1}{R_p} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dfrac{1}{R_3}\\). The total is **less** than the smallest resistance.\n" +
        "- **Removing a branch** takes one term away from the sum of reciprocals, so \\(\\dfrac{1}{R_p}\\) falls and \\(R_p\\) **rises**. Removing a resistor from series makes the total **fall**.\n" +
        "- Household appliances are joined in parallel: each gets the full supply voltage, and each can be switched on or off on its own.",
      formula: {
        label: "Parallel combination",
        latex: "\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}",
      },
      authoredExample: {
        prompt: "A 6 Ω and a 3 Ω resistor are joined in parallel. Find the total resistance. What does it become if the 3 Ω resistor is taken out?",
        steps: [
          "\\(\\dfrac{1}{R_p} = \\dfrac{1}{6} + \\dfrac{1}{3} = \\dfrac{1 + 2}{6} = \\dfrac{3}{6} = \\dfrac{1}{2}\\).",
          "\\(R_p = 2\\ \\Omega\\), less than 3 Ω, the smaller one.",
          "With the 3 Ω taken out, only the 6 Ω is left: the total rises from 2 Ω to 6 Ω.",
        ],
        answer: "2 Ω; it rises to 6 Ω",
      },
      selfCheckExample: {
        prompt: "Resistors of 12 Ω, 12 Ω and 6 Ω are joined in parallel. Find the total resistance.",
        steps: [
          "\\(\\dfrac{1}{R_p} = \\dfrac{1}{12} + \\dfrac{1}{12} + \\dfrac{1}{6} = \\dfrac{1 + 1 + 2}{12} = \\dfrac{4}{12} = \\dfrac{1}{3}\\).",
          "\\(R_p = 3\\ \\Omega\\).",
        ],
        answer: "3 Ω",
      },
      practiceSet: [
        { prompt: "Two 10 Ω resistors are joined in parallel. Find the total resistance.", answer: "5 Ω" },
        { prompt: "Which quantity is the same for every resistor in a parallel combination?", answer: "The potential difference" },
        { prompt: "Why are the lights and fans of a house joined in parallel?", answer: "Each gets the full supply voltage and can be switched on or off on its own" },
      ],
      pyqExampleId: "1fbacf1f-38f0-4aeb-9b24-e39ec8ff14c9",
      traps: [
        {
          title: "Forgetting to turn the answer over",
          body: "The sum gives 1/R, not R. After adding the fractions, take the reciprocal: 1/R = 1/2 means R = 2 Ω.",
        },
        {
          title: "\"Removing a resistor always lowers the total\"",
          body: "That is true only in series. In parallel, removing a branch raises the total resistance.",
        },
      ],
    },
  ],
};
