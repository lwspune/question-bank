import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EL_COMBINATIONS_NOTE: SubtopicNote = {
  subtopicName: "Resistors in Series and Parallel",
  title: "Resistors in Series, in Parallel and Mixed",
  oneLineDefinition:
    "In series the same current flows through every resistor and the resistances add; in parallel the same potential difference acts across each and the reciprocals add, so the total is less than the smallest.",
  whyItMatters:
    "18 questions, the biggest page in the chapter. Most are written numericals on a circuit figure: reduce the parallel groups, add the series ones, then use Ohm's law. The MCQs ask which combination gives the most or least resistance, or the resistance of a wire cut and joined in parallel.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsel-series",
      name: "Resistors in series",
      intuition:
        "Resistors in series are like toll gates one after another on the same road: every car passes every gate, and the delays add up. So the current is the same everywhere, and the total resistance is the sum.",
      definition:
        "- **Series:** resistors joined **end to end**, one after another, so the **same current** flows through each.\n" +
        "- The potential difference **divides**: \\(V = V_1 + V_2 + V_3\\).\n" +
        "- With \\(V = IR\\) for each: \\(IR_s = IR_1 + IR_2 + IR_3\\), so the resistances **add**.\n" +
        "- The total is **greater than the largest** resistance. n equal resistances R in series give nR, the **maximum** possible.\n" +
        "- If one resistor in a series circuit breaks, the whole circuit stops.\n" +
        "- **Diagram:** R1, R2 and R3 in one line, with a battery, plug key and ammeter in series and a voltmeter across the combination.",
      formula: {
        label: "Series combination",
        latex: "R_s = R_1 + R_2 + R_3",
      },
      authoredExample: {
        prompt: "Resistors of 4 Ω, 6 Ω and 10 Ω are joined in series to a 10 V battery. Find the current and the potential difference across the 6 Ω resistor.",
        steps: [
          "\\(R_s = 4 + 6 + 10 = 20\\) Ω.",
          "\\(I = \\frac{V}{R_s} = \\frac{10}{20} = 0.5\\) A, the same through each.",
          "Across 6 Ω: \\(V = IR = 0.5 \\times 6 = 3\\) V.",
        ],
        answer: "0.5 A; 3 V",
      },
      practiceSet: [
        { prompt: "Which quantity is the same for every resistor in series?", answer: "The current" },
        { prompt: "Four 5 Ω resistors are joined in series. What is the total?", answer: "20 Ω" },
        { prompt: "Which combination of equal resistances gives the most resistance?", answer: "Series" },
      ],
      pyqExampleId: "fe0d9ac7-0eab-4050-9a42-18268f811162",
      traps: [
        {
          title: "Formula without the derivation",
          body: "Explain-with-formula questions expect the steps: same I, V = V1 + V2 + V3, put V = IR, cancel I.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsel-parallel",
      name: "Resistors in parallel",
      intuition:
        "Parallel resistors are like extra lanes opened side by side on a highway: each new lane lets more traffic through, so the total resistance drops. Every lane spans the same two points, so each gets the full voltage.",
      definition:
        "- **Parallel:** resistors joined **between the same two points**, so the **same potential difference** acts across each.\n" +
        "- The current **divides**: \\(I = I_1 + I_2 + I_3\\).\n" +
        "- With \\(I = \\frac{V}{R}\\) for each, the **reciprocals add**.\n" +
        "- The total is **less than the smallest** resistance. n equal resistances R in parallel give R/n, the **least** possible.\n" +
        "- **Cut and joined:** a wire of resistance R cut into n equal parts has R/n in each part; joined in parallel they give R/n², so R/R' = n².\n" +
        "- Household appliances are joined in parallel: each gets the full voltage and can be switched on or off alone.",
      formula: {
        label: "Parallel combination",
        latex: "\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3} \\qquad \\text{two only: } R_p = \\frac{R_1 R_2}{R_1 + R_2}",
      },
      authoredExample: {
        prompt: "Resistors of 6 Ω and 12 Ω are joined in parallel across a 12 V battery. Find the total resistance and the current from the battery.",
        steps: [
          "\\(\\frac{1}{R_p} = \\frac{1}{6} + \\frac{1}{12} = \\frac{2 + 1}{12} = \\frac{3}{12}\\), so \\(R_p = 4\\) Ω.",
          "\\(I = \\frac{V}{R_p} = \\frac{12}{4} = 3\\) A.",
          "Check: 6 Ω takes 2 A and 12 Ω takes 1 A, total 3 A.",
        ],
        answer: "4 Ω; 3 A",
      },
      practiceSet: [
        { prompt: "Which quantity is the same for every resistor in parallel?", answer: "The potential difference" },
        { prompt: "Three 12 Ω resistors are joined in parallel. What is the total?", answer: "4 Ω" },
        { prompt: "A 12 Ω wire is cut into three equal parts joined in parallel. Find the new resistance.", answer: "4/3 Ω, about 1.33 Ω" },
      ],
      pyqExampleId: "9dc313c0-7eea-493a-b26b-6a7989b7ffe5",
      traps: [
        {
          title: "Forgetting to flip the reciprocal",
          body: "The sum gives 1/Rp. Turn it over at the end: 1/Rp = 1/5 means Rp = 5 Ω, not 0.2 Ω.",
        },
        {
          title: "Cutting before joining",
          body: "Cut first: each piece has R/n. Only then combine the pieces in parallel.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsel-mixed",
      name: "Mixed circuits: reducing step by step",
      intuition:
        "A tangled circuit is just series and parallel groups nested inside each other. Shrink each parallel group to one equivalent resistor, then add up what is left in series, and the circuit becomes one resistor and one battery.",
      definition:
        "- Step 1: find each group of resistors that is in **parallel**, and replace it by its equivalent.\n" +
        "- Step 2: **add** the resistances now in **series** to get the total.\n" +
        "- Step 3: total current from the battery: \\(I = \\frac{V}{R_{\\text{total}}}\\).\n" +
        "- Step 4: the whole current passes through every resistor in series with the battery; its potential difference is \\(IR\\).\n" +
        "- Step 5: a parallel group shares the remaining potential difference; the current in each branch is \\(\\frac{V}{R}\\).\n" +
        "- To find an unknown R: total resistance = V/I first, then subtract the known parts.",
      formula: {
        label: "The method",
        latex: "R_{\\text{total}} = R_{\\text{series parts}} + R_p \\qquad I = \\frac{V}{R_{\\text{total}}}",
      },
      authoredExample: {
        prompt: "A 3 Ω resistor and a 6 Ω resistor in parallel are joined in series with a 4 Ω resistor across a 12 V battery. Find the current from the battery and the potential difference across the 4 Ω resistor.",
        steps: [
          "Parallel group: \\(R_p = \\frac{3 \\times 6}{3 + 6} = 2\\) Ω.",
          "Total: \\(R = 2 + 4 = 6\\) Ω, so \\(I = \\frac{12}{6} = 2\\) A.",
          "Across 4 Ω: \\(V = 2 \\times 4 = 8\\) V (the other 4 V is across the parallel pair).",
        ],
        answer: "2 A; 8 V",
      },
      practiceSet: [
        { prompt: "Two 10 Ω resistors in parallel are in series with a 5 Ω resistor. Find the total resistance.", answer: "10 Ω" },
        { prompt: "A circuit draws 3 A from a 9 V battery. What is its total resistance?", answer: "3 Ω" },
        { prompt: "In a circuit, which resistor carries the whole battery current?", answer: "Any resistor in series with the battery" },
      ],
      pyqExampleId: "cb418e6b-9e69-47b9-bd05-058028a352c8",
      traps: [
        {
          title: "Adding parallel resistors straight",
          body: "Combine each parallel group with reciprocals first. Adding 20, 30 and 60 straight gives 110 Ω instead of 10 Ω.",
        },
        {
          title: "Battery voltage across one resistor",
          body: "In a mixed circuit no single resistor gets the full battery voltage unless it alone spans the battery. Find the current first, then V = IR.",
        },
      ],
    },
  ],
};
