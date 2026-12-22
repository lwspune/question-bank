import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EL_COMBINATIONS_NOTE: SubtopicNote = {
  subtopicName: "Resistors in Series and Parallel",
  title: "Resistors in Series and Parallel",
  oneLineDefinition:
    "In series the same current flows through every resistor and the resistances add; in parallel every resistor gets the same potential difference and the reciprocals add.",
  whyItMatters:
    "5 questions, one or more every year. The written answers asked you to derive the series formula for three resistors (2023), to give reasons why household appliances are joined in parallel (2023), to find the equivalent resistance of a drawn network (2024) and to find an ammeter reading (2026). A 2025 MCQ asked the equivalent resistance between two points of a small network.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsel-series-add",
      name: "Resistors in series",
      intuition:
        "Three narrow bridges on one road, one after another: every car must cross all three, and each bridge slows it further. In series every charge passes through every resistor, so the total resistance is the sum.",
      definition:
        "- **Series:** resistors joined end to end, so there is only one path for the current.\n" +
        "- The **same current** I flows through each resistor.\n" +
        "- The total potential difference is shared: \\(V = V_1 + V_2 + V_3\\).\n" +
        "- **Derivation (three resistors):**\n" +
        "- By Ohm's law, \\(V_1 = IR_1\\), \\(V_2 = IR_2\\), \\(V_3 = IR_3\\).\n" +
        "- For the equivalent resistor \\(R_s\\) across the same V and I, \\(V = IR_s\\).\n" +
        "- So \\(IR_s = IR_1 + IR_2 + IR_3\\). Cancel I to get \\(R_s = R_1 + R_2 + R_3\\).\n" +
        "- The equivalent resistance in series is **larger** than the largest single resistance.",
      formula: {
        label: "Equivalent resistance in series",
        latex: "R_s = R_1 + R_2 + R_3",
      },
      authoredExample: {
        prompt: "Resistors of 2 Ω, 4 Ω and 6 Ω are joined in series to a 9 V battery. Find the current and the potential difference across each resistor.",
        steps: [
          "Given: \\(R_1 = 2\\) Ω, \\(R_2 = 4\\) Ω, \\(R_3 = 6\\) Ω, \\(V = 9\\) V.",
          "\\(R_s = 2 + 4 + 6 = 12\\) Ω.",
          "\\(I = \\frac{V}{R_s} = \\frac{9}{12} = 0.75\\) A.",
          "\\(V_1 = 0.75 \\times 2 = 1.5\\) V, \\(V_2 = 0.75 \\times 4 = 3\\) V, \\(V_3 = 0.75 \\times 6 = 4.5\\) V. Check: 1.5 + 3 + 4.5 = 9 V.",
        ],
        answer: "0.75 A; 1.5 V, 3 V and 4.5 V",
      },
      selfCheckExample: {
        prompt: "A lamp of resistance 10 Ω and a resistor of 14 Ω are joined in series to a 12 V battery. Find the current in the circuit.",
        steps: [
          "\\(R_s = 10 + 14 = 24\\) Ω.",
          "\\(I = \\frac{12}{24} = 0.5\\) A.",
        ],
        answer: "0.5 A",
      },
      practiceSet: [
        { prompt: "In a series circuit, which quantity is the same for every resistor?", answer: "The current" },
        { prompt: "Find the equivalent resistance of 5 Ω, 15 Ω and 20 Ω in series.", answer: "40 Ω" },
        { prompt: "Why does every bulb in a series string go out when one fuses?", answer: "There is only one path, so the break stops the current everywhere" },
      ],
      pyqExampleId: "934314de-e6a9-40bc-95cc-0a94a465d25b",
      traps: [
        {
          title: "Derivation with the current changing",
          body: "In series the CURRENT is the same and the potential differences add. Starting the derivation with \\(I = I_1 + I_2 + I_3\\) is the parallel case and loses every step after it.",
        },
        {
          title: "Equivalent resistance smaller in series",
          body: "Joining resistors in series always gives MORE resistance than any one of them. A smaller answer means a slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsel-parallel-reciprocals",
      name: "Resistors in parallel and household wiring",
      intuition:
        "Opening more ticket windows at a station lets the queue move faster. Each resistor joined in parallel is another path for the current, so the total resistance falls.",
      definition:
        "- **Parallel:** resistors joined between the same two points, so the current has several paths.\n" +
        "- The **same potential difference** V acts across each resistor.\n" +
        "- The total current divides: \\(I = I_1 + I_2 + I_3\\).\n" +
        "- **Derivation:** by Ohm's law \\(I_1 = \\frac{V}{R_1}\\), \\(I_2 = \\frac{V}{R_2}\\), \\(I_3 = \\frac{V}{R_3}\\), and \\(I = \\frac{V}{R_p}\\). Substitute and cancel V: \\(\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}\\).\n" +
        "- The equivalent resistance in parallel is **less** than the smallest single resistance.\n" +
        "- **Why houses use parallel:** every appliance gets the full mains voltage; each can be switched on or off by itself; if one fails the others keep working; and the current divides, so each appliance, with its own resistance, draws the current it needs.",
      formula: {
        label: "Equivalent resistance in parallel",
        latex: "\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}",
      },
      authoredExample: {
        prompt: "Resistors of 20 Ω and 30 Ω are joined in parallel across a 12 V battery. Find the equivalent resistance, the total current and the current in each resistor.",
        steps: [
          "\\(\\frac{1}{R_p} = \\frac{1}{20} + \\frac{1}{30} = \\frac{3 + 2}{60} = \\frac{5}{60}\\), so \\(R_p = 12\\) Ω.",
          "Total current: \\(I = \\frac{12}{12} = 1\\) A.",
          "In the 20 Ω resistor: \\(\\frac{12}{20} = 0.6\\) A. In the 30 Ω resistor: \\(\\frac{12}{30} = 0.4\\) A.",
          "Check: 0.6 + 0.4 = 1 A.",
        ],
        answer: "12 Ω; 1 A in all, 0.6 A and 0.4 A in the branches",
      },
      selfCheckExample: {
        prompt: "Find the equivalent resistance of a 10 Ω and a 40 Ω resistor joined in parallel.",
        steps: [
          "\\(\\frac{1}{R_p} = \\frac{1}{10} + \\frac{1}{40} = \\frac{4 + 1}{40} = \\frac{5}{40}\\).",
          "\\(R_p = \\frac{40}{5} = 8\\) Ω.",
        ],
        answer: "8 Ω",
      },
      practiceSet: [
        { prompt: "In a parallel circuit, which quantity is the same for every resistor?", answer: "The potential difference" },
        { prompt: "Two 50 Ω resistors are joined in parallel. Find the equivalent resistance.", answer: "25 Ω" },
        { prompt: "Give one reason why a TV and a fan at home are joined in parallel.", answer: "Each gets the full mains voltage and can be switched on or off without affecting the other" },
      ],
      pyqExampleId: "3739b058-2717-444e-8ae9-3e4342510473",
      traps: [
        {
          title: "Stopping at 1/R",
          body: "After adding the reciprocals you have \\(\\frac{1}{R_p}\\), not \\(R_p\\). Turn the fraction over before writing the answer.",
        },
        {
          title: "Household reason without a reason",
          body: "\"Because it is safe\" earns nothing. Name a real point: same voltage for every appliance, separate switching, or the others working when one fails.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsel-network-steps",
      name: "Solving a mixed network step by step",
      intuition:
        "Untie a knotted rope one knot at a time. In a mixed network, first combine any group that is plainly in series or plainly in parallel, redraw, and repeat until one resistor is left.",
      definition:
        "- **Step 1:** find resistors that carry the same current with no branch between them; they are in series, so add them.\n" +
        "- **Step 2:** find branches that start and end at the same two points; they are in parallel, so add the reciprocals.\n" +
        "- **Step 3:** redraw with the combined value and repeat until one equivalent resistance remains.\n" +
        "- **Step 4:** if a battery is given, the ammeter in the main line reads \\(I = \\frac{V}{R_{\\text{total}}}\\).\n" +
        "- Shortcut for two in parallel: \\(R_p = \\frac{R_1 R_2}{R_1 + R_2}\\). For n equal resistors R in parallel, \\(R_p = \\frac{R}{n}\\).",
      formula: {
        label: "Two resistors in parallel",
        latex: "R_p = \\frac{R_1 R_2}{R_1 + R_2}",
      },
      authoredExample: {
        prompt: "Two 10 Ω resistors are joined in parallel, and this pair is joined in series with a 15 Ω resistor and a 6 V battery. Find the current from the battery.",
        steps: [
          "Parallel pair: \\(R_p = \\frac{10 \\times 10}{10 + 10} = 5\\) Ω.",
          "In series with 15 Ω: \\(R = 5 + 15 = 20\\) Ω.",
          "\\(I = \\frac{V}{R} = \\frac{6}{20} = 0.3\\) A.",
        ],
        answer: "0.3 A",
      },
      selfCheckExample: {
        prompt: "A 9 Ω and an 18 Ω resistor are in parallel, and the pair is in series with a 6 Ω resistor across an 18 V supply. What does an ammeter in the main line read?",
        steps: [
          "\\(R_p = \\frac{9 \\times 18}{9 + 18} = \\frac{162}{27} = 6\\) Ω.",
          "Total: \\(6 + 6 = 12\\) Ω.",
          "\\(I = \\frac{18}{12} = 1.5\\) A.",
        ],
        answer: "1.5 A",
      },
      practiceSet: [
        { prompt: "Five 30 Ω resistors are joined in parallel. Find the equivalent resistance.", answer: "6 Ω", method: "\\(R_p = \\frac{R}{n} = \\frac{30}{5}\\)" },
        { prompt: "A 15 Ω and a 10 Ω resistor are in parallel. Find the equivalent resistance.", answer: "6 Ω", method: "\\(\\frac{15 \\times 10}{15 + 10} = \\frac{150}{25}\\)" },
        { prompt: "Which meter reading is found by dividing the battery voltage by the total resistance?", answer: "The ammeter in the main line, which carries the whole current" },
      ],
      pyqExampleId: "e5a933d7-0da3-4eb7-9e66-fe7ebafac71f",
      traps: [
        {
          title: "Joining across a branch point",
          body: "Two resistors are in series only if nothing branches off between them. A resistor before the branch point is in series with the WHOLE parallel group, not with one arm of it.",
        },
        {
          title: "Answer with no unit",
          body: "Write Ω after a resistance and A after a current. A bare number in a numerical loses the last mark.",
        },
      ],
    },
  ],
};
