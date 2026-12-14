import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_AT_SIMPLIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Simplification and Word Equations",
  title: "Simplification and Word Equations",
  oneLineDefinition:
    "Simplify in the right order with the identities that make big numbers cancel, take fractions of a whole, and turn short stories into one equation or work them backwards.",
  whyItMatters:
    "Thirty-one questions in the bank: fourteen simplify numbers, decimals and roots, six take fractions of a whole, and eleven are short word problems.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgatsi-bodmas",
      name: "Order of operations and the identities that cancel",
      intuition:
        "Most simplification questions are built so that an identity does the work. Spot (a² − b²) or a sum of cubes and the ugly decimals fall away.",
      definition:
        "1. **Order:** brackets, then division and multiplication from left to right, then addition and subtraction.\n" +
        "2. **(a² − b²) ÷ (a − b) = a + b.**\n" +
        "3. **(a³ + b³) ÷ (a² − ab + b²) = a + b**, and a ratio of two sums of cubes with every term doubled is (1/2)³.\n" +
        "- **Three reciprocals of products:** 1/(ab) + 1/(bc) − 1/(ac) = (c + a − b) ÷ (abc). If c + a = b the whole thing is 0.\n" +
        "- **√(x − 2√y):** find two numbers that add to x and multiply to y; the root is √p − √q.\n" +
        "- **Surds:** take out square factors first: √245 = 7√5.",
      authoredExample: {
        prompt: "Simplify (6.73² − 3.27²) ÷ (6.73 − 3.27).",
        steps: [
          "This is (a² − b²) ÷ (a − b) with a = 6.73 and b = 3.27.",
          "It equals a + b.",
          "6.73 + 3.27 = 10.",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt: "Simplify (√72 + √50) ÷ √8.",
        steps: ["√72 = 6√2, √50 = 5√2, √8 = 2√2.", "11√2 ÷ 2√2 = 5.5."],
        answer: "5.5",
      },
      practiceSet: [
        { prompt: "Find 40 − 12 ÷ 4 × 2 + 5.", answer: "39", method: "12 ÷ 4 = 3, × 2 = 6; 40 − 6 + 5." },
        { prompt: "Find √(11 − 2√30).", answer: "√6 − √5", method: "6 + 5 = 11 and 6 × 5 = 30." },
        { prompt: "Find 2.5 × 0.04.", answer: "0.1", method: "25 × 4 = 100, with three decimal places." },
      ],
      pyqExampleId: "34799691-47c1-4d31-81ea-efdd0eab2b46",
      traps: [
        {
          title: "Left to right with + and ×",
          body: "In 50 + 10 × 10, multiply first: 150. Working from the left gives 600, and it is always an option.",
        },
        {
          title: "Counting decimal places",
          body: "A product has as many decimal places as its factors together. 0.03 × 0.2 has three places: 0.006, not 0.06.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatsi-fractions",
      name: "Fractions of a whole",
      intuition:
        "When a story gives two fractions of the same whole and a number for the gap between them, that number is the difference of the fractions times the whole.",
      definition:
        "1. Name the whole W.\n" +
        "2. **Gap between two fractions:** (first − second) × W = the number given.\n" +
        "3. **Fractions of parts:** a fraction of the girls is a fraction of a fraction of the class; multiply them.\n" +
        "- **Mixed units:** carry upward when adding: 30 days make a month in these questions, 12 months a year.\n" +
        "- **Sharing equally into pieces:** split each share into unit fractions, such as 7/12 = 1/3 + 1/4.",
      authoredExample: {
        prompt: "A drum is 5/6 full. After 40 litres are used it is 1/3 full. What does the drum hold when full?",
        steps: [
          "The 40 litres were 5/6 − 1/3 = 5/6 − 2/6 = 1/2 of the drum.",
          "Half the drum is 40 litres.",
          "Full drum = 80 litres.",
        ],
        answer: "80 litres",
      },
      selfCheckExample: {
        prompt: "In a hall, 2/3 of the people are adults. 1/4 of the adults and 1/2 of the children leave. What fraction of the people are still there?",
        steps: ["Adults still there: 2/3 × 3/4 = 1/2.", "Children still there: 1/3 × 1/2 = 1/6.", "1/2 + 1/6 = 2/3."],
        answer: "2/3",
      },
      practiceSet: [
        { prompt: "Four friends share some oranges equally and each eats 3. One-quarter of all the oranges are left. How many oranges were there?", answer: "16", method: "They ate 12, which is three-quarters." },
        { prompt: "Add 1 year 7 months 20 days and 2 years 6 months 15 days, taking a month as 30 days.", answer: "4 years 2 months 5 days", method: "35 days = 1 month 5 days; 14 months = 1 year 2 months." },
      ],
      pyqExampleId: "e9a6ed2c-dd23-460e-9824-c1ca35e5511c",
      traps: [
        {
          title: "Using one fraction alone",
          body: "The number of litres taken out matches the change in the fraction, not the starting or ending fraction.",
        },
        {
          title: "Adding fractions of different wholes",
          body: "1/3 of the girls and 1/5 of the boys cannot be added as 1/3 + 1/5. Turn each into a fraction of the whole class first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatsi-words",
      name: "Short stories into one equation, or worked backwards",
      intuition:
        "A word problem is a sentence of arithmetic. When the story runs forward to an end you know, run it backwards and undo each step in reverse order.",
      definition:
        "1. **Forward:** name the unknown, write one equation per fact, solve.\n" +
        "2. **Backwards:** start from the end value and undo each step from the last to the first: a doubling becomes halving, giving away 100 becomes adding 100.\n" +
        "3. **A list growing by the same step** (an arithmetic progression): the sum of n terms is n ÷ 2 × (2 × first + (n − 1) × step).\n" +
        "- **Doubling growth:** from 0.1% to full is about 1,000 times, and 2¹⁰ = 1,024, so about 10 doublings.\n" +
        "- **Heads and legs, corners of shapes:** count each kind with its own number (a cow has 4 legs, a triangle 3 corners) and add.",
      authoredExample: {
        prompt: "A man spends half his money and then ₹ 20 more at each of three shops. He has nothing left at the end. How much did he start with?",
        steps: [
          "After the third shop: 0. Before paying ₹ 20 there he had 20; before halving, 40.",
          "Before the second shop's ₹ 20: 60; before halving, 120.",
          "Before the first shop's ₹ 20: 140; before halving, 280.",
        ],
        answer: "₹ 280",
      },
      selfCheckExample: {
        prompt: "A fine is ₹ 100 for the first late day, ₹ 120 for the second, ₹ 140 for the third, and so on. The total fine is ₹ 1,900. For how many days was the work late?",
        steps: ["n ÷ 2 × (200 + 20(n − 1)) = 1,900, so n (180 + 20n) = 3,800.", "n² + 9n − 190 = 0, and n = 10 fits: 100 + 90 = 190."],
        answer: "10 days",
      },
      practiceSet: [
        { prompt: "A box holds as many pentagons as squares, and the corners of all of them add up to 135. How many squares are there?", answer: "15", method: "Each pair has 4 + 5 = 9 corners." },
        { prompt: "A tray of germs doubles every 5 minutes and is full at 2:00 p.m. When was it a quarter full?", answer: "1:50 p.m.", method: "Two doublings before full." },
      ],
      pyqExampleId: "53ce06f7-aa40-46bb-830e-e5b61bbeb4bd",
      traps: [
        {
          title: "Undoing in the wrong order",
          body: "Working backwards, undo the last step first. Halving before adding back the gift gives a different, wrong start.",
        },
        {
          title: "A question that cannot be settled",
          body: "Heads-and-legs needs two facts. With only 'legs exceed heads by a number', many answers fit; check that the facts pin down one value before solving.",
        },
      ],
    },
  ],
};
