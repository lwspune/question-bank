import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_CE_COMBINATION_NOTE: SubtopicNote = {
  subtopicName: "Combination of Resistors",
  title: "Combination of Resistors",
  oneLineDefinition:
    "Resistances add in series and add as reciprocals in parallel; a network is reduced one group at a time, from the innermost series or parallel group outwards.",
  whyItMatters:
    "10 questions, from every paper from 2023 to 2026. Five are one-mark MCQs on the rules: n equal resistors in series against parallel (2023, 2024, 2026), finding a broken resistor from two parallel values (2026), and which of two parallel resistors carries more current (2026). A wire bent into a circle came in 2025. Four give a network in a figure: a wire with a voltmeter across a quarter of it (2023), a stretched wire cut into three parts (2023), a switch opened and closed (2024), and the total resistance with the current from the cell (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppce-series-parallel",
      name: "The series and parallel rules",
      intuition:
        "In series the current has to pass through every resistor in turn, so the resistances add. In parallel the current has several paths to choose from, so the combination is easier to pass than any single path, and smaller than the smallest resistor.",
      definition:
        "- **Series** (same current, voltages add): \\(R = R_1 + R_2 + R_3 + \\dots\\)\n" +
        "- **Parallel** (same voltage, currents add): \\(\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dots\\); for two, \\(R = \\dfrac{R_1R_2}{R_1 + R_2}\\).\n" +
        "- **n equal resistors R:** series nR, parallel R/n, so series/parallel = n².\n" +
        "- In parallel the current divides inversely as the resistance: the SMALLER resistor carries MORE current.\n" +
        "- **A uniform wire of resistance R bent into a circle:** between the ends of a diameter, two halves of R/2 in parallel give R/4.",
      formula: {
        label: "Series and parallel",
        latex: "R_{\\text{series}} = R_1 + R_2 + \\dots, \\qquad \\frac{1}{R_{\\text{parallel}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots",
      },
      authoredExample: {
        prompt: "Two resistors give 9 Ω in series and 2 Ω in parallel. Find them.",
        steps: [
          "\\(R_1 + R_2 = 9\\) and \\(\\dfrac{R_1R_2}{R_1 + R_2} = 2\\), so \\(R_1R_2 = 18\\).",
          "\\(R_1\\) and \\(R_2\\) are the roots of \\(x^2 - 9x + 18 = 0\\): x = 6 or 3.",
        ],
        answer: "6 Ω and 3 Ω",
      },
      selfCheckExample: {
        prompt: "Four equal resistors give \\(R_1\\) in series and \\(R_2\\) in parallel. Find \\(R_1/R_2\\).",
        steps: ["\\(\\dfrac{4R}{R/4} = 16\\)."],
        answer: "16",
      },
      practiceSet: [
        { prompt: "A 12 Ω wire is bent into a circle. What is the resistance between the ends of a diameter?", answer: "3 Ω" },
        { prompt: "Is a parallel combination larger or smaller than its smallest resistor?", answer: "Smaller" },
      ],
      pyqExampleId: "aa2f6950-0515-485f-8cb1-b48e6fac8106",
      traps: [
        {
          title: "n instead of n²",
          body: "Series gives nR and parallel R/n, so their ratio is n², not n. Five equal resistors give 25.",
        },
        {
          title: "More current through the bigger resistor",
          body: "In parallel the voltage is the same, so I = V/R is LARGER for the smaller resistor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppce-network",
      name: "Reducing a network drawn in a figure",
      intuition:
        "A network in a figure looks tangled until you trace which ends meet at the same wire. Resistors whose two ends both join the same pair of points are in parallel; resistors joined end to end with nothing branching off between them are in series. Reduce the innermost group first and redraw.",
      definition:
        "- Label the junctions. Points joined by a plain wire are the same point.\n" +
        "- Two resistors between the same two points are in parallel; one after another with no branch in between are in series.\n" +
        "- Replace each group by its equivalent and redraw, until one resistance is left; then \\(I = \\dfrac{V}{R}\\) from the cell.\n" +
        "- Work back outwards for the current in each part: same current through a series group, split inversely as R in a parallel group.\n" +
        "- A closed switch puts a wire across whatever it bridges, shorting it out.\n" +
        "- A voltmeter of finite resistance joined across part of a wire is in parallel with that part.",
      formula: {
        label: "Current from the cell after reducing",
        latex: "I = \\frac{V}{R_{\\text{eq}}}, \\qquad I_1 = I\\,\\frac{R_2}{R_1 + R_2}\\ \\text{(two in parallel)}",
      },
      authoredExample: {
        prompt: "A 6 Ω and a 12 Ω resistor are in parallel, and this pair is in series with a 2 Ω resistor across a 12 V cell. Find the current from the cell and the current in the 12 Ω resistor.",
        steps: [
          "Parallel pair: \\(\\dfrac{6 \\times 12}{6 + 12} = 4\\ \\Omega\\).",
          "Total: \\(4 + 2 = 6\\ \\Omega\\), so \\(I = \\dfrac{12}{6} = 2\\) A.",
          "Current in 12 Ω: \\(2 \\times \\dfrac{6}{6 + 12} = \\dfrac{2}{3}\\) A.",
        ],
        answer: "2 A from the cell; 2/3 A in the 12 Ω resistor",
      },
      selfCheckExample: {
        prompt: "In the example above, what is the potential difference across the 6 Ω resistor?",
        steps: ["The parallel pair has 4 Ω carrying 2 A, so 8 V across it."],
        answer: "8 V",
      },
      practiceSet: [
        { prompt: "A switch is closed across a resistor. What happens to that resistor?", answer: "It is shorted: no current flows through it" },
        { prompt: "How does the current divide between two resistors in parallel?", answer: "Inversely as their resistances" },
      ],
      pyqExampleId: "559741bb-4248-489f-8914-ff33966def61",
      traps: [
        {
          title: "Judging by how the figure looks",
          body: "Resistors drawn side by side are not always in parallel. Check that BOTH ends of each meet at the same two points.",
        },
        {
          title: "Splitting the current the wrong way",
          body: "In a parallel pair the current in R₁ is I × R₂/(R₁ + R₂): the OTHER resistor goes on top.",
        },
      ],
    },
  ],
};
