import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_SE_GATES_NOTE: SubtopicNote = {
  subtopicName: "Logic Gates",
  title: "Logic Gates: Symbols, Truth Tables and NAND Circuits",
  oneLineDefinition:
    "A logic gate gives a 0 or 1 output by a fixed rule on its inputs: OR, AND and NOT are the basic gates, NAND and NOR are AND and OR followed by NOT, XOR gives 1 only when its inputs differ, and NAND or NOR alone can build every other gate.",
  whyItMatters:
    "2 questions: the symbol of the XOR gate (2020, old RBSE syllabus) and an MCQ on the output of a circuit of three NAND gates (2023). The present NCERT book no longer teaches logic gates, so give this page less time; know the symbols, the truth tables and how joined inputs turn a NAND into a NOT.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjpse-gate-table",
      name: "The gates, their symbols and truth tables",
      intuition:
        "Each gate is a tiny rule about yes and no. OR says yes if anyone says yes. AND says yes only if everyone does. NOT flips the answer. XOR is the odd one: it says yes only when the two inputs disagree.",
      definition:
        "- Inputs and outputs are 0 (low) or 1 (high). A **truth table** lists the output Y for every set of inputs.\n" +
        "- **OR:** \\(Y = A + B\\). **AND:** \\(Y = A \\cdot B\\). **NOT:** \\(Y = \\bar{A}\\).\n" +
        "- **NAND:** \\(Y = \\overline{A \\cdot B}\\). **NOR:** \\(Y = \\overline{A + B}\\). A small circle (bubble) at the output of a symbol stands for NOT.\n" +
        "- **XOR:** \\(Y = A \\oplus B = A\\bar{B} + \\bar{A}B\\). Its symbol is the OR shape with a second curved line drawn just behind the input side.",
      table: {
        columns: ["Gate", "Boolean expression", "Y for AB = 00, 01, 10, 11", "Shape of the symbol"],
        rows: [
          { cells: ["OR", "\\(Y = A + B\\)", "0, 1, 1, 1", "Curved input side, pointed output"] },
          { cells: ["AND", "\\(Y = A \\cdot B\\)", "0, 0, 0, 1", "Flat input side, round (D-shaped) output"] },
          { cells: ["NOT", "\\(Y = \\bar{A}\\)", "One input: A = 0 gives 1, A = 1 gives 0", "Triangle with a bubble at its tip"] },
          { cells: ["NAND", "\\(Y = \\overline{A \\cdot B}\\)", "1, 1, 1, 0", "AND shape with a bubble at the output"] },
          { cells: ["NOR", "\\(Y = \\overline{A + B}\\)", "1, 0, 0, 0", "OR shape with a bubble at the output"] },
          {
            cells: ["XOR", "\\(Y = A\\bar{B} + \\bar{A}B\\)", "0, 1, 1, 0", "OR shape with an extra curved line behind the inputs"],
            noteAmber: "Board 2020 asked you to draw the XOR symbol.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which gate gives an output of 1 only when both inputs are 1?", answer: "AND" },
        { prompt: "What is the output of a NOR gate when A = 0 and B = 0?", answer: "1" },
        { prompt: "What is the output of an XOR gate when A = 1 and B = 1?", answer: "0" },
      ],
      pyqExampleId: "04a81ffc-8748-4e5f-828b-391a5ecff162",
      traps: [
        {
          title: "XOR drawn as a plain OR",
          body: "The XOR symbol needs the EXTRA curved line behind the input side. Without it the examiner reads an OR gate.",
        },
        {
          title: "XOR output 1 for inputs 1, 1",
          body: "XOR gives 1 only when the inputs DIFFER. For 1 and 1 it gives 0; that is where it differs from OR.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpse-nand-circuits",
      name: "Building gates from NAND and NOR",
      intuition:
        "NAND and NOR are like a set of identical bricks from which any wall can be built. Tie a NAND's two inputs together and it can only flip its one input, so it becomes a NOT. Put NOTs in front of a third gate and De Morgan's rule tells you what the whole circuit has become.",
      definition:
        "- **NAND with its inputs joined:** \\(Y = \\overline{A \\cdot A} = \\bar{A}\\), a NOT gate. The same holds for a NOR with its inputs joined.\n" +
        "- **De Morgan's theorems:** \\(\\overline{A \\cdot B} = \\bar{A} + \\bar{B}\\) and \\(\\overline{A + B} = \\bar{A} \\cdot \\bar{B}\\).\n" +
        "- **NOT gates in front of a NAND** give \\(\\overline{\\bar{A} \\cdot \\bar{B}} = A + B\\): an OR gate.\n" +
        "- **NOT gates in front of a NOR** give \\(\\overline{\\bar{A} + \\bar{B}} = A \\cdot B\\): an AND gate.\n" +
        "- **A NAND followed by a NOT** gives \\(A \\cdot B\\): an AND gate. Because every gate can be made this way, NAND and NOR are called **universal gates**.\n" +
        "- Method: write the output of each gate in turn, from the inputs to Y, then simplify.",
      formula: {
        label: "De Morgan's theorems",
        latex: "\\overline{A \\cdot B} = \\bar{A} + \\bar{B}, \\qquad \\overline{A + B} = \\bar{A} \\cdot \\bar{B}",
      },
      authoredExample: {
        prompt: "Two NOR gates each have their inputs joined: one is fed A, the other B. Their outputs go into a third NOR gate. Find the output Y and name the gate the circuit acts as.",
        steps: [
          "A NOR with its inputs joined is a NOT: the first two gates give \\(\\bar{A}\\) and \\(\\bar{B}\\).",
          "The third NOR gives \\(Y = \\overline{\\bar{A} + \\bar{B}}\\).",
          "By De Morgan: \\(Y = \\bar{\\bar{A}} \\cdot \\bar{\\bar{B}} = A \\cdot B\\).",
          "Check with A = 1, B = 1: the first two give 0 and 0, the NOR of 0 and 0 is 1, which is \\(1 \\cdot 1\\).",
        ],
        answer: "Y = A · B, an AND gate",
      },
      selfCheckExample: {
        prompt: "The output of a NAND gate fed A and B goes into a NOT gate. What is the final output?",
        steps: ["The NAND gives \\(\\overline{A \\cdot B}\\); the NOT removes the bar."],
        answer: "Y = A · B (an AND gate)",
      },
      practiceSet: [
        { prompt: "A NAND gate has both inputs joined and fed 1. What is its output?", answer: "0" },
        { prompt: "Why are NAND and NOR called universal gates?", answer: "Any other gate can be built from NAND gates alone, or from NOR gates alone" },
        { prompt: "Write De Morgan's theorem for \\(\\overline{A + B}\\).", answer: "\\(\\overline{A + B} = \\bar{A} \\cdot \\bar{B}\\)" },
      ],
      pyqExampleId: "a9f1b38a-b793-4cc0-9fac-8a71d3aa20ef",
      traps: [
        {
          title: "Two inverted inputs into a NAND read as AND",
          body: "NOT gates feeding a NAND give OR, not AND: \\(\\overline{\\bar{A} \\cdot \\bar{B}} = A + B\\). It is the NOR with inverted inputs that gives AND.",
        },
        {
          title: "Breaking the bar wrongly",
          body: "When a bar is split by De Morgan the sign under it changes too: dot becomes plus and plus becomes dot. \\(\\overline{A \\cdot B}\\) is NOT \\(\\bar{A} \\cdot \\bar{B}\\).",
        },
      ],
    },
  ],
};
