import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_SE_GATES_NOTE: SubtopicNote = {
  subtopicName: "Logic Gates",
  title: "Binary Numbers and Logic Gates",
  oneLineDefinition:
    "Digital circuits work in binary (base 2), using 0 and 1; logic gates combine binary inputs by fixed rules: OR (A + B), AND (A · B), NOT (Ā), NAND, NOR and XOR, each described by a truth table and a Boolean expression.",
  whyItMatters:
    "11 questions, the biggest page of this chapter: four from 2022, three each from 2024 and 2025, one from 2026. Five are short answers: the binary system (2022), decimal to binary for two numbers (2025), binary to decimal (2024), and truth tables with Boolean expressions of NOT and OR (2022) and of OR and AND (2026). The MCQs ask decimal to binary (2022, 2024), the NAND symbol (2022) and expression (2025), the gate for A · B (2024) and the gate that is true only for different inputs (2025). The present NCERT book has dropped this topic, but Bihar asks it every year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpse-binary",
      name: "The binary number system",
      intuition:
        "A digital circuit only knows two states, low and high voltage, so it counts with two digits. Each place is worth twice the place to its right, just as each decimal place is worth ten times.",
      definition:
        "- **Binary system:** base 2, digits 0 and 1. Place values from the right: \\(2^0 = 1\\), \\(2^1 = 2\\), \\(2^2 = 4\\), \\(2^3 = 8\\), \\(2^4 = 16\\), \\(2^5 = 32\\), ...\n" +
        "- **Binary to decimal:** multiply each digit by its place value and add.\n" +
        "- **Decimal to binary:** divide by 2 again and again; read the remainders from the **last to the first**.\n" +
        "- 0 and 1 match the two voltage levels (off and on) of digital circuits.",
      formula: { label: "Value of a binary number", latex: "(b_3 b_2 b_1 b_0)_2 = b_3 \\cdot 2^3 + b_2 \\cdot 2^2 + b_1 \\cdot 2^1 + b_0 \\cdot 2^0" },
      authoredExample: {
        prompt: "Convert 37 to binary, and \\((11010)_2\\) to decimal.",
        steps: [
          "37 ÷ 2 = 18 r 1; 18 ÷ 2 = 9 r 0; 9 ÷ 2 = 4 r 1; 4 ÷ 2 = 2 r 0; 2 ÷ 2 = 1 r 0; 1 ÷ 2 = 0 r 1. Reading upward: \\((100101)_2\\).",
          "\\((11010)_2 = 16 + 8 + 0 + 2 + 0 = 26\\).",
        ],
        answer: "(100101)₂; 26",
      },
      selfCheckExample: {
        prompt: "Convert \\((111)_2\\) to decimal.",
        steps: ["\\(4 + 2 + 1 = 7\\)."],
        answer: "7",
      },
      practiceSet: [
        { prompt: "What is the base of the binary system?", answer: "2" },
        { prompt: "Write 16 in binary.", answer: "(10000)₂" },
        { prompt: "Write (1010)₂ in decimal.", answer: "10" },
      ],
      pyqExampleId: "408e97a9-a033-4eb7-946b-69a7dd383f46",
      traps: [
        {
          title: "Remainders read top to bottom",
          body: "In repeated division the FIRST remainder is the last (rightmost) digit. Read the remainders from bottom to top.",
        },
        {
          title: "Place values multiplied by 10",
          body: "Binary place values double: 1, 2, 4, 8, 16, not 1, 10, 100.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhpse-gates",
      name: "Logic gates, truth tables and Boolean expressions",
      intuition:
        "A gate is a tiny decision rule. OR says yes if either input says yes; AND only if both do; NOT turns yes into no. Put a NOT after an AND or an OR and you get NAND or NOR.",
      definition:
        "- **Truth table:** lists the output Y for every combination of inputs.\n" +
        "- OR: \\(Y = A + B\\). AND: \\(Y = A \\cdot B\\). NOT: \\(Y = \\bar{A}\\).\n" +
        "- NAND: \\(Y = \\overline{A \\cdot B}\\) (AND then NOT; symbol = AND with a bubble). NOR: \\(Y = \\overline{A + B}\\).\n" +
        "- XOR: \\(Y = A\\bar{B} + \\bar{A}B\\), 1 only when the inputs differ.\n" +
        "- NAND and NOR are **universal** gates: any gate can be built from them.",
      table: {
        columns: ["Gate", "Boolean expression", "Y for AB = 00, 01, 10, 11", "Remember"],
        rows: [
          { cells: ["OR", "\\(Y = A + B\\)", "0, 1, 1, 1", "1 if any input is 1"] },
          { cells: ["AND", "\\(Y = A \\cdot B\\)", "0, 0, 0, 1", "1 only if both are 1"] },
          { cells: ["NOT", "\\(Y = \\bar{A}\\)", "A = 0 gives 1, A = 1 gives 0", "One input; inverts it"] },
          { cells: ["NAND", "\\(Y = \\overline{A \\cdot B}\\)", "1, 1, 1, 0", "AND then NOT; universal"] },
          { cells: ["NOR", "\\(Y = \\overline{A + B}\\)", "1, 0, 0, 0", "OR then NOT; universal"] },
          { cells: ["XOR", "\\(Y = A\\bar{B} + \\bar{A}B\\)", "0, 1, 1, 0", "1 only when inputs differ"], noteAmber: "Board 2022 and 2026 asked truth tables with Boolean expressions." },
        ],
      },
      practiceSet: [
        { prompt: "Which gate gives Y = A · B?", answer: "AND" },
        { prompt: "Which gate's output is 1 only when its inputs differ?", answer: "XOR" },
        { prompt: "Write the Boolean expression of a NOR gate.", answer: "\\(Y = \\overline{A + B}\\)" },
      ],
      pyqExampleId: "e38a8883-b2b4-4118-87de-f69fbf82eb5e",
      traps: [
        {
          title: "NAND written as (A + B) barred",
          body: "NAND is NOT-AND: the bar is over A · B. The bar over A + B is NOR.",
        },
        {
          title: "OR gives 2 for 1 + 1",
          body: "In Boolean OR, 1 + 1 = 1: the output is 1 when ANY input is 1.",
        },
        {
          title: "NAND symbol without the bubble",
          body: "The small circle at the output marks the NOT. Without it the symbol is a plain AND.",
        },
      ],
    },
  ],
};
