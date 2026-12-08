import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_NS_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Numbers, Digits and Divisibility",
  title: "Numbers, Digits and Divisibility",
  oneLineDefinition:
    "Every number is built from digits by place value, so a digit puzzle or a divisibility question is solved by writing the number out as hundreds, tens and ones.",
  whyItMatters:
    "All seven questions of the chapter are on this page: three use place value (a digit puzzle, a sum of rotated three-digit numbers, place value against face value), and four test factors, multiples, divisibility and Roman numerals.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9nsnu-digits",
      name: "Place value and digit puzzles",
      intuition:
        "The number 472 is 4 hundreds, 7 tens and 2 ones: 400 + 70 + 2. Writing a number with letters the same way (abc = 100a + 10b + c) turns a digit puzzle into ordinary algebra, and shows patterns like abc + bca + cab = 111(a + b + c).",
      definition:
        "- **Face value** of a digit is the digit itself; **place value** is the digit times its place (in 5,372 the 3 has place value 300).\n" +
        "- A two-digit number ab is **10a + b**; a three-digit number abc is **100a + 10b + c**.\n" +
        "- **abc + bca + cab = 111(a + b + c)**, and 111 = 3 × 37.\n" +
        "- In a digit-sum puzzle, start with the **units column**: the units digits alone decide the last digit, and a carry moves to the tens.",
      formula: {
        label: "Rotated three-digit sum",
        latex: "\\overline{abc} + \\overline{bca} + \\overline{cab} = 111(a + b + c) = 3 \\times 37 \\times (a + b + c)",
        symbols: [
          { symbol: "a, b, c", meaning: "the three digits" },
        ],
      },
      authoredExample: {
        prompt: "In the sum 3A + 48 = B1 (A and B are digits), find A and B.",
        steps: [
          "Units column: \\(A + 8\\) must end in 1, so \\(A = 3\\) and 1 is carried.",
          "Tens column: \\(3 + 4 + 1 = 8\\), so \\(B = 8\\). Check: \\(33 + 48 = 81\\).",
        ],
        answer: "A = 3, B = 8",
      },
      selfCheckExample: {
        prompt: "Find the difference between the place value and the face value of 6 in 46,215.",
        steps: ["Place value 6000, face value 6."],
        answer: "5994",
      },
      practiceSet: [
        { prompt: "Find 241 + 412 + 124 using the 111 rule.", answer: "111 × 7 = 777" },
        { prompt: "What is the place value of 8 in 3,84,105?", answer: "80,000" },
        { prompt: "In 2A + 15 = 4B (A and B are digits), A = 8. Find B.", answer: "28 + 15 = 43, so B = 3 (8 + 5 = 13 carries 1)" },
        { prompt: "Is abc + bca + cab always divisible by 37?", answer: "Yes, it is 111(a + b + c) and 111 = 3 × 37" },
      ],
      pyqExampleId: "88a9ec19-e0de-4ab1-8245-8abbf6949f78",
      traps: [
        {
          title: "Mixing up place value and face value",
          body: "In 7,512 the face value of 5 is 5 and its place value is 500. Read which one the question asks for.",
        },
        {
          title: "Forgetting the carry",
          body: "In 2A + 39 = 6B with A = 4: 4 + 9 = 13, so B = 3 and 1 is carried, making the tens 2 + 3 + 1 = 6.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9nsnu-divisibility",
      name: "Factors, multiples, divisibility and Roman numerals",
      intuition:
        "A factor divides a number exactly; a multiple is the number times 1, 2, 3, and so on. A number has only a few factors but its multiples never end. Divisibility rules let you test a factor without dividing.",
      definition:
        "- Every number has a **finite** number of factors and an **infinite** number of multiples.\n" +
        "- If a number is divisible by n, it is divisible by **every factor of n** (divisible by 12 means divisible by 2, 3, 4 and 6).\n" +
        "- A six-digit number made by repeating a three-digit number (like 214214) is that number × **1001**, and **1001 = 7 × 11 × 13**.\n" +
        "- **Roman numerals**: I 1, V 5, X 10, L 50, C 100, D 500, M 1000. A smaller numeral before a larger one is **subtracted** (IX = 9, XC = 90, CM = 900).",
      table: {
        columns: ["Divisible by", "Test"],
        rows: [
          { cells: ["2", "last digit even"] },
          { cells: ["3", "sum of digits divisible by 3"] },
          { cells: ["4", "last two digits divisible by 4"] },
          { cells: ["5", "last digit 0 or 5"] },
          { cells: ["9", "sum of digits divisible by 9"] },
          { cells: ["11", "difference of the sums of alternate digits is 0 or divisible by 11"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write MDCCXLIV as a number.",
        steps: ["M 1000, D 500, CC 200, XL 40, IV 4."],
        answer: "1744",
      },
      practiceSet: [
        { prompt: "Is 5,346 divisible by 9?", answer: "Digit sum 18, so yes" },
        { prompt: "A number is divisible by 18. Must it be divisible by 6?", answer: "Yes, 6 is a factor of 18" },
        { prompt: "Write 1984 in Roman numerals.", answer: "MCMLXXXIV" },
        { prompt: "Is 528528 divisible by 13?", answer: "Yes: it is 528 × 1001, and 1001 = 7 × 11 × 13" },
      ],
      pyqExampleId: "973cf570-76d3-4475-82ea-822cabca4c42",
      traps: [
        {
          title: "Adding a smaller numeral that comes first",
          body: "In XL the X comes before the bigger L, so it is 50 − 10 = 40, not 60.",
        },
        {
          title: "Turning the rule around",
          body: "Divisible by 12 means divisible by 4. But divisible by 4 does NOT mean divisible by 12 (8 is not).",
        },
      ],
    },
  ],
};
