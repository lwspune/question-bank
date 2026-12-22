import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_EL_COMBINATIONS_NOTE: SubtopicNote = {
  subtopicName: "Resistors in Series and Parallel",
  title: "Resistors in Series and in Parallel",
  oneLineDefinition:
    "In series the same current flows through every resistor and Rs = R₁ + R₂ + R₃; in parallel every resistor gets the same potential difference and 1/Rp = 1/R₁ + 1/R₂ + 1/R₃.",
  whyItMatters:
    "4 questions, one every year. 2023 gave three resistors in parallel and asked the current in each, the total current and the total resistance. A 2024 MCQ asked the ratio of series to parallel resistance for four equal resistors. 2025 asked how an ammeter and a voltmeter are joined and why home appliances are joined in parallel, and 2026 asked which of two resistors in series carries more current.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsel-series",
      name: "Resistors in series",
      intuition:
        "Resistors in series sit one after another on a single road. Every charge has to pass through all of them, so the current is the same everywhere and the total resistance is the sum.",
      definition:
        "- In **series**, resistors are joined end to end, so there is **only one path** for the current.\n" +
        "- The **current is the same** through every resistor, whatever their resistances.\n" +
        "- The potential difference **divides**: \\(V = V_1 + V_2 + V_3\\).\n" +
        "- Equivalent resistance: \\(R_s = R_1 + R_2 + R_3\\). It is **larger than the largest** single resistor.\n" +
        "- For \\(n\\) equal resistors of resistance \\(R\\): \\(R_s = nR\\) and \\(R_p = \\frac{R}{n}\\), so \\(\\frac{R_s}{R_p} = n^2\\).\n" +
        "- If one part fails, the circuit breaks and **nothing works**, as in a string of series fairy lights.",
      formula: {
        label: "Series combination",
        latex: "R_s = R_1 + R_2 + R_3",
        symbols: [
          { symbol: "\\(R_s\\)", meaning: "equivalent resistance in series, in ohm" },
          { symbol: "\\(R_1, R_2, R_3\\)", meaning: "the separate resistances, in ohm" },
        ],
      },
      authoredExample: {
        prompt: "Resistors of 3 Ω, 5 Ω and 7 Ω are joined in series to a 9 V battery. Find the total resistance, the current, and the potential difference across the 5 Ω resistor.",
        steps: [
          "Given: \\(R_1 = 3\\) Ω, \\(R_2 = 5\\) Ω, \\(R_3 = 7\\) Ω, \\(V = 9\\) V.",
          "Total resistance: \\(R_s = 3 + 5 + 7 = 15\\) Ω.",
          "Current: \\(I = \\frac{V}{R_s} = \\frac{9}{15} = 0.6\\) A, the same in every resistor.",
          "Across 5 Ω: \\(V_2 = IR_2 = 0.6 \\times 5 = 3\\) V.",
        ],
        answer: "15 Ω, 0.6 A, 3 V",
      },
      selfCheckExample: {
        prompt: "A 10 Ω resistor and a 15 Ω resistor are joined in series to a 5 V battery. Find the current and the potential difference across the 15 Ω resistor.",
        steps: [
          "\\(R_s = 10 + 15 = 25\\) Ω.",
          "\\(I = \\frac{5}{25} = 0.2\\) A.",
          "\\(V = 0.2 \\times 15 = 3\\) V.",
        ],
        answer: "0.2 A and 3 V",
      },
      practiceSet: [
        { prompt: "In a series circuit, which is the same for every resistor: the current or the potential difference?", answer: "The current" },
        { prompt: "Three 5 Ω resistors are joined in series. Find the equivalent resistance.", answer: "15 Ω" },
        { prompt: "The bulbs of a string of fairy lights are in series. What happens when one bulb fuses?", answer: "All the bulbs go off, because the only path for the current is broken." },
      ],
      pyqExampleId: "ae160e9b-8d88-488b-b15b-3ac46be8e082",
      traps: [
        {
          title: "More current through the bigger resistor",
          body: "In series there is one path, so the current is the same in a small and a large resistor. Only the potential difference across each differs.",
        },
        {
          title: "Ratio taken as n in place of n squared",
          body: "For n equal resistors, series gives n times R and parallel gives R divided by n, so the ratio is n squared, not n.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsel-parallel",
      name: "Resistors in parallel",
      intuition:
        "Resistors in parallel are like several gates side by side into a ground. Each gate gets the same push, the crowd splits among them, and more gates let more people through, so the total resistance goes down.",
      definition:
        "- In **parallel**, the resistors are joined between the **same two points**, so each one is a separate path.\n" +
        "- The **potential difference is the same** across every resistor.\n" +
        "- The current **divides**: \\(I = I_1 + I_2 + I_3\\), and each branch carries \\(I_1 = \\frac{V}{R_1}\\), and so on.\n" +
        "- Equivalent resistance: \\(\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}\\). It is **smaller than the smallest** single resistor.\n" +
        "- Board layout: find each branch current, add them for the total current, then \\(R_p = \\frac{V}{I}\\); check it with the reciprocal rule.",
      formula: {
        label: "Parallel combination",
        latex: "\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}",
        symbols: [
          { symbol: "\\(R_p\\)", meaning: "equivalent resistance in parallel, in ohm" },
        ],
      },
      authoredExample: {
        prompt: "Resistors of 3 Ω, 9 Ω and 18 Ω are joined in parallel to a 9 V battery. Find the current in each resistor, the total current and the equivalent resistance.",
        steps: [
          "Given: \\(V = 9\\) V across each resistor.",
          "\\(I_1 = \\frac{9}{3} = 3\\) A, \\(I_2 = \\frac{9}{9} = 1\\) A, \\(I_3 = \\frac{9}{18} = 0.5\\) A.",
          "Total current: \\(I = 3 + 1 + 0.5 = 4.5\\) A.",
          "\\(R_p = \\frac{V}{I} = \\frac{9}{4.5} = 2\\) Ω.",
          "Check: \\(\\frac{1}{3} + \\frac{1}{9} + \\frac{1}{18} = \\frac{6 + 2 + 1}{18} = \\frac{1}{2}\\), so \\(R_p = 2\\) Ω.",
        ],
        answer: "3 A, 1 A, 0.5 A; total 4.5 A; 2 Ω",
      },
      selfCheckExample: {
        prompt: "A 36 Ω resistor and a 12 Ω resistor are joined in parallel. Find their equivalent resistance.",
        steps: [
          "\\(\\frac{1}{R_p} = \\frac{1}{36} + \\frac{1}{12} = \\frac{1 + 3}{36} = \\frac{4}{36}\\).",
          "\\(R_p = \\frac{36}{4} = 9\\) Ω.",
        ],
        answer: "9 ohm",
      },
      practiceSet: [
        { prompt: "Two 14 Ω resistors are joined in parallel. Find the equivalent resistance.", answer: "7 Ω" },
        { prompt: "In a parallel circuit, what is the same across every branch?", answer: "The potential difference" },
        { prompt: "Is the equivalent resistance of a parallel group more or less than its smallest resistor?", answer: "Less" },
      ],
      pyqExampleId: "01606fa0-42f1-485a-8a52-98b1ccca6ad3",
      traps: [
        {
          title: "Forgetting to turn 1/Rp over",
          body: "Adding the reciprocals gives 1/Rp, not Rp. Take the reciprocal of the sum before you write the answer.",
        },
        {
          title: "Same current assumed in every branch",
          body: "In parallel the potential difference is shared, not the current. A smaller resistor carries a larger current.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsel-series-vs-parallel",
      name: "Series and parallel: meters and home wiring",
      intuition:
        "Most written answers on this page are comparisons. Learn the two columns side by side and you can answer \"how is it joined\" and \"give reasons\" questions in a few lines.",
      definition:
        "- An **ammeter** is joined in **series** and measures the current in the circuit.\n" +
        "- A **voltmeter** is joined in **parallel** across a part and measures the potential difference between its two ends.\n" +
        "- Home appliances are joined in **parallel**. For a \"give reasons\" answer, write at least two separate reasons, each on its own line.",
      table: {
        columns: ["Point", "Series", "Parallel"],
        rows: [
          { cells: ["Current", "Same through every part", "Divides among the branches"] },
          { cells: ["Potential difference", "Divides among the parts", "Same across every branch"] },
          { cells: ["Equivalent resistance", "Sum of the resistances, more than the largest", "Less than the smallest resistance"] },
          { cells: ["If one part fails", "The circuit breaks and every part stops", "The other parts keep working"] },
          {
            cells: ["Meter joined this way", "Ammeter, which measures current", "Voltmeter, which measures potential difference"],
            noteAmber: "Board 2025 asked how an ammeter and a voltmeter are joined and what each measures.",
          },
          {
            cells: ["Home appliances", "Not used: a bulb and a heater need very different currents", "Used: each appliance gets the full mains voltage, has its own switch and draws the current it needs"],
            noteAmber: "Board 2025 asked why appliances at home are joined in parallel.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Give one reason why a fan and a bulb at home are joined in parallel.", answer: "Each gets the full mains voltage and can be switched on or off without affecting the other." },
        { prompt: "How is a voltmeter joined to measure the potential difference across a resistor?", answer: "In parallel, across the two ends of the resistor" },
      ],
      pyqExampleId: "87b1ff3e-95f5-47f7-a0e2-f6fce0631106",
      traps: [
        {
          title: "Only one reason given",
          body: "A \"give reasons\" part is marked per reason. Full voltage to each appliance, separate switches, and the others working when one fails are three separate points.",
        },
        {
          title: "Function of the meter left out",
          body: "When a question asks how a meter is joined and its function, write both: the way it is joined and what it measures.",
        },
      ],
    },
  ],
};
