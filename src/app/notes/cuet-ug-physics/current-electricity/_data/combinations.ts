import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_CE_COMBINATIONS_NOTE: SubtopicNote = {
  subtopicName: "Combination of Resistors and Electrical Power",
  title: "Resistors in Series and Parallel, and Electrical Power",
  oneLineDefinition:
    "Adding resistors in series and in parallel to reduce a network, a voltmeter that changes what it measures, and the power and heat a resistor uses.",
  whyItMatters:
    "This page has 4 questions, two in 2024 and two in 2025. Three reduce a network: a ladder network drawn in a figure, a voltmeter that loads the resistor it reads, and a wire cut into a triangle with a cell across one side. The fourth finds a resistance from the heat it gives out.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpce-series-parallel",
      name: "Resistors in series and in parallel",
      intuition:
        "In series the same current passes through every resistor, so the voltages add and so do the resistances. In parallel every resistor has the same voltage across it, so the currents add, and the combination is smaller than the smallest resistor. Most networks can be reduced by doing one of these two steps at a time.",
      definition:
        "- Series: \\(R = R_1 + R_2 + \\dots\\); same current, voltage shared in proportion to R.\n" +
        "- Parallel: \\(\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dots\\); same voltage, current shared in inverse proportion to R. For two: \\(R = \\dfrac{R_1R_2}{R_1 + R_2}\\). For n equal resistors R: \\(\\dfrac{R}{n}\\).\n" +
        "- Reduce from the far end of a ladder toward the terminals, one series or parallel step at a time.\n" +
        "- A wire cut into pieces: each piece's resistance is in proportion to its length.\n" +
        "- A voltmeter has its own resistance and sits in parallel with what it measures, so it lowers that part's resistance and reads less than the voltage without it.",
      formula: {
        label: "Series and parallel",
        latex: "R_{\\text{series}} = R_1 + R_2 + \\dots, \\qquad \\frac{1}{R_{\\text{parallel}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots",
      },
      authoredExample: {
        prompt:
          "Resistors of 2 Ω, 3 Ω and 6 Ω are connected in parallel, and this group is in series with a 4 Ω resistor across a 12 V battery of negligible internal resistance. Find the current drawn from the battery.",
        steps: [
          "Parallel group: \\(\\dfrac{1}{R} = \\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{6} = 1\\), so \\(R = 1\\ \\Omega\\).",
          "Total: \\(1 + 4 = 5\\ \\Omega\\).",
          "\\(I = \\dfrac{12}{5} = 2.4\\ \\text{A}\\).",
        ],
        answer: "2.4 A",
      },
      selfCheckExample: {
        prompt: "A uniform wire of resistance 9 Ω is bent into a circle. What is the resistance between two points at opposite ends of a diameter?",
        steps: [
          "The two halves are 4.5 Ω each, and they join the same two points, so they are in parallel.",
          "\\(R = \\dfrac{4.5}{2} = 2.25\\ \\Omega\\).",
        ],
        answer: "2.25 Ω",
      },
      practiceSet: [
        { prompt: "What is the equivalent of 6 Ω and 3 Ω in parallel?", answer: "2 Ω" },
        { prompt: "Five equal resistors of R each are joined in parallel. What is the combination?", answer: "R/5" },
        { prompt: "In a series circuit, which quantity is the same for every resistor?", answer: "The current" },
        { prompt: "Three 2 Ω resistors are available. What are the largest and smallest resistances they can make together?", answer: "6 Ω and 2/3 Ω" },
      ],
      pyqExampleId: "d5d3248e-c1f7-4296-902a-085e8d34a543",
      traps: [
        {
          title: "The smaller resistor takes the larger current in parallel",
          body: "Parallel branches share the same voltage, so the current divides in inverse proportion to resistance. In series it is the voltage that divides, in direct proportion.",
        },
        {
          title: "A voltmeter is a resistor too",
          body: "A voltmeter of finite resistance in parallel with a resistor lowers that part's resistance, so it reads less than the voltage across the resistor alone. Combine it in parallel before finding the current.",
        },
        {
          title: "The cell's internal resistance is part of the series total",
          body: "When a cell with internal resistance drives a network, add its internal resistance to the network's equivalent before dividing the emf.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpce-power",
      name: "Electrical energy and power in a resistor",
      intuition:
        "Charge loses potential energy as it passes through a resistor, and the resistor turns it into heat. The rate of this is the power. The three forms of the power formula say the same thing; pick the one whose quantities you know.",
      definition:
        "- \\(P = VI = I^{2}R = \\dfrac{V^{2}}{R}\\). Heat in time t: \\(H = Pt = I^{2}Rt\\).\n" +
        "- A rated appliance (P watts at V volts) has \\(R = \\dfrac{V^{2}}{P}\\).\n" +
        "- In series, where the current is the same, the larger resistance uses more power (\\(I^{2}R\\)). In parallel, where the voltage is the same, the smaller resistance uses more (\\(V^{2}/R\\)).\n" +
        "- 1 kWh \\(= 3.6 \\times 10^{6}\\) J.",
      formula: {
        label: "Power",
        latex: "P = VI = I^{2}R = \\frac{V^{2}}{R}, \\qquad H = I^{2}Rt",
      },
      authoredExample: {
        prompt: "A bulb is rated 60 W at 220 V. Find its resistance and the current it draws at that voltage.",
        steps: [
          "\\(R = \\dfrac{V^{2}}{P} = \\dfrac{220^{2}}{60} = \\dfrac{48400}{60} \\approx 807\\ \\Omega\\).",
          "\\(I = \\dfrac{P}{V} = \\dfrac{60}{220} \\approx 0.27\\ \\text{A}\\).",
        ],
        answer: "About 807 Ω and 0.27 A",
      },
      selfCheckExample: {
        prompt: "Bulbs rated 100 W and 60 W, both for 220 V, are joined in series across 220 V. Which glows brighter?",
        steps: [
          "The 60 W bulb has the larger resistance, since \\(R = V^{2}/P\\).",
          "In series the current is the same, so \\(P = I^{2}R\\) is larger for the larger resistance.",
        ],
        answer: "The 60 W bulb",
      },
      practiceSet: [
        { prompt: "How much heat does a 2 Ω resistor give out in 10 s when it carries 3 A?", answer: "180 J" },
        { prompt: "The voltage across a resistor is kept fixed and its resistance is halved. What happens to the power?", answer: "It doubles" },
        { prompt: "How many joules are there in 1 kWh?", answer: "\\(3.6 \\times 10^{6}\\) J" },
        { prompt: "Write the power in a resistor in terms of V and R.", answer: "\\(P = V^{2}/R\\)" },
      ],
      pyqExampleId: "ff3ac3d8-c133-4305-8282-21dd67780437",
      traps: [
        {
          title: "Energy is not power",
          body: "Joules over a time give watts first: divide the energy by the time before using \\(P = V^{2}/R\\).",
        },
        {
          title: "The brighter bulb in series is the lower-rated one",
          body: "Two bulbs rated for the same voltage, placed in series, share one current, so the one with the smaller wattage rating (larger resistance) glows brighter. In parallel the higher-rated one does.",
        },
      ],
    },
  ],
};
