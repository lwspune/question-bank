import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_NS_KNOWING_NOTE: SubtopicNote = {
  subtopicName: "Knowing Our Numbers",
  title: "Knowing Our Numbers",
  oneLineDefinition:
    "Large and small numbers are written in standard form as k × 10ⁿ with k from 1 up to but not including 10, and numbers are also read through their uses (counting or ordering) and through numeration systems such as Roman numerals and base 60.",
  whyItMatters:
    "5 questions: one from August 2023, two from December 2024 and two from the 2026 papers. The papers ask which number is written in standard form, how to subtract two numbers given in standard form, when a number is used in the cardinal sense, which Roman numeral is written wrongly, and which numeration system a clock follows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mnskn-standard-form",
      name: "Standard form of large and small numbers",
      intuition:
        "Standard form keeps one non-zero digit before the decimal point and lets the power of 10 carry the size of the number.",
      definition:
        "- A number is in **standard form** (scientific notation) when it is written as \\(k \\times 10^{n}\\), where \\(1 \\le k < 10\\) and \\(n\\) is an integer.\n" +
        "- Moving the decimal point one place to the **left** raises the power of 10 by 1; moving it one place to the **right** lowers the power by 1. The value does not change.\n" +
        "- Very small numbers have a **negative** power: \\(0.000\\,0085 = 8.5 \\times 10^{-6}\\).\n" +
        "- To add or subtract, first write both numbers with the **same power of 10**, then add or subtract the front parts, then rewrite the result in standard form.",
      formula: {
        label: "Standard form",
        latex: "N = k \\times 10^{n}, \\quad 1 \\le k < 10, \\quad n \\text{ an integer}",
        symbols: [
          { symbol: "k", meaning: "the front number, at least 1 and less than 10" },
          { symbol: "n", meaning: "the power of 10, positive for large numbers and negative for small ones" },
        ],
      },
      authoredExample: {
        prompt: "Write \\((4.5 \\times 10^{8}) + (6.3 \\times 10^{7})\\) in standard form.",
        steps: [
          "Bring both terms to the same power of 10: \\(6.3 \\times 10^{7} = 0.63 \\times 10^{8}\\).",
          "Add the front parts: \\(4.5 + 0.63 = 5.13\\).",
          "So the sum is \\(5.13 \\times 10^{8}\\). The front number 5.13 lies between 1 and 10, so this is standard form.",
        ],
        answer: "\\(5.13 \\times 10^{8}\\)",
      },
      selfCheckExample: {
        prompt: "Write 0.0000372 in standard form.",
        steps: [
          "Move the decimal point to just after the first non-zero digit: 3.72.",
          "The point moved 5 places to the right, so the power of 10 is \\(-5\\).",
        ],
        answer: "\\(3.72 \\times 10^{-5}\\)",
      },
      practiceSet: [
        { prompt: "Write 230000000 in standard form.", answer: "\\(2.3 \\times 10^{8}\\)" },
        { prompt: "Is \\(12.5 \\times 10^{4}\\) in standard form? If not, rewrite it.", answer: "No, because 12.5 is not less than 10. It is \\(1.25 \\times 10^{5}\\)." },
        { prompt: "Find \\((7.2 \\times 10^{6}) - (5 \\times 10^{5})\\) in standard form.", answer: "\\(7.2 \\times 10^{6} - 0.5 \\times 10^{6} = 6.7 \\times 10^{6}\\)" },
        { prompt: "Write 0.0009 in standard form.", answer: "\\(9 \\times 10^{-4}\\)" },
      ],
      pyqExampleId: "0066d60a-30cd-415f-aa19-de8a3111a473",
      traps: [
        {
          title: "The front number must be from 1 up to 10",
          body: "\\(45 \\times 10^{3}\\) and \\(0.6 \\times 10^{15}\\) are correct values but not standard form, because 45 is 10 or more and 0.6 is less than 1. A negative power is allowed: \\(8.5 \\times 10^{-12}\\) is in standard form.",
        },
        {
          title: "Line up the powers before you subtract",
          body: "In \\(12.34 \\times 10^{10} - 5.67 \\times 10^{9}\\) you cannot subtract 5.67 from 12.34 straight away. Write both with \\(10^{11}\\): \\(1.234 - 0.0567 = 1.1773\\), so the answer is \\(1.1773 \\times 10^{11}\\) (August 2023).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2mnskn-numerals",
      name: "Uses of numbers and numeration systems",
      intuition:
        "A number can count, or it can give a place in a line. And a numeration system is just a rule for grouping: in tens, in sixties, or with the Roman letters.",
      definition:
        "- A number is used in the **cardinal** sense when it tells **how many**: 'there are 6 books on the shelf'. It is used in the **ordinal** sense when it tells a **position**: 'the 6th book'.\n" +
        "- 'The predecessor of 7' and 'the successor of 5' name the place of 6 in the counting order; they do not count a collection.\n" +
        "- **Roman numerals** use seven symbols: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.\n" +
        "- A symbol repeated is added (XX = 20), and no symbol is repeated more than three times. **V, L and D are never repeated.**\n" +
        "- A smaller symbol to the **right** of a bigger one is added (XV = 15); to the **left** it is subtracted (IX = 9). **V, L and D are never written to the left of a bigger symbol**, and I is subtracted only from V and X.\n" +
        "- Our usual numbers are the **decimal** system (base 10). The **sexagesimal** system counts in groups of 60: a clock has 60 seconds in a minute and 60 minutes in an hour.",
      table: {
        columns: ["System or use", "What it means", "Example"],
        rows: [
          {
            cells: ["Cardinal number", "Tells how many objects there are", "There are 6 pencils in the box"],
            pyqExampleId: "47a3205c-8d5d-453e-b791-9cfa1d298dc0",
            noteAmber: "December 2024 (15 Dec): 'There are 6 elements in a set' is the cardinal use.",
          },
          { cells: ["Ordinal number", "Tells a position in an order", "She sat in the 6th row"] },
          { cells: ["Roman numerals", "Seven letter symbols, added or subtracted", "XVII = 17, XL = 40, XC = 90"] },
          { cells: ["Decimal system (base 10)", "Each place is ten times the place to its right", "345 = 3 hundreds, 4 tens and 5 ones"] },
          {
            cells: ["Sexagesimal system (base 60)", "Counts in groups of 60", "60 seconds = 1 minute, 60 minutes = 1 hour"],
            pyqExampleId: "163e5ba3-d498-4241-bcd6-e1e51281f58b",
            noteAmber: "8 February 2026: clocks are based on the sexagesimal system.",
          },
          { cells: ["Binary system (base 2)", "Uses only the digits 0 and 1", "Two is written 10"] },
          { cells: ["Hexadecimal system (base 16)", "Counts in groups of 16", "Used in computers"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write 49 in Roman numerals.",
        steps: [
          "Split 49 into 40 + 9.",
          "40 is 10 less than 50: XL. 9 is 1 less than 10: IX.",
        ],
        answer: "XLIX",
      },
      practiceSet: [
        { prompt: "What number is CXLIV?", answer: "144", method: "C = 100, XL = 40, IV = 4." },
        { prompt: "Is IC a correct way to write 99?", answer: "No. I is subtracted only from V and X. 99 = XCIX." },
        { prompt: "In 'Ravi came 3rd in the race', is 3 used in the cardinal or the ordinal sense?", answer: "Ordinal: it gives his position." },
        { prompt: "How many minutes are there in 3 hours, and in groups of what size does a clock count minutes?", answer: "180 minutes; groups of 60 (sexagesimal)." },
      ],
      pyqExampleId: "fcbdc700-4106-4074-8542-097905a7c6f3",
      traps: [
        {
          title: "V, L and D are never subtracted",
          body: "VX, LC and DM are wrong. Ten is X, not VX, and 17 is XVII, not VXII. Only I, X and C stand to the left of a bigger symbol.",
        },
        {
          title: "Only a count is cardinal",
          body: "'The 6th row', 'the successor of 5' and 'the predecessor of 7' do not tell how many objects there are. Pick the option where 6 counts a collection.",
        },
      ],
    },
  ],
};
