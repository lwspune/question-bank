import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_BA_EQUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Simple Equations and Word Problems",
  title: "Simple Equations and Word Problems",
  oneLineDefinition:
    "An equation says two things are equal; you find the unknown by doing the same thing to both sides, and a word problem is solved by writing its sentence as an equation first.",
  whyItMatters:
    "Five of the nine questions are on this page, three EASY and two MODERATE: a missing number in ? × 12 = 1500, one more equation in a letter, the middle of three consecutive numbers that add to 51, the sum of three ages after 5 years, and how much water to move so two tanks are equal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6baeq-solve",
      name: "Solving a simple equation",
      intuition:
        "An equation is a balance with equal weights on both pans. Whatever you do to one pan you must do to the other, or it tips. To get the unknown alone, undo what is being done to it: undo × 12 by ÷ 12, undo + 5 by − 5.",
      definition:
        "- An **equation** has an equals sign: both sides have the same value.\n" +
        "- Do the **same operation to both sides** to keep it true.\n" +
        "- Undo with the **opposite** operation: + with −, × with ÷.\n" +
        "- A missing number in **? × b = c** is **c ÷ b**; in **? + b = c** it is **c − b**.\n" +
        "- **Check** by putting your answer back in.",
      formula: {
        label: "Undoing an operation",
        latex: "x \\times b = c \\Rightarrow x = \\frac{c}{b} \\qquad x + b = c \\Rightarrow x = c - b",
        symbols: [
          { symbol: "x", meaning: "the unknown" },
          { symbol: "b, c", meaning: "known numbers" },
        ],
      },
      authoredExample: {
        prompt: "Solve \\(4x + 7 = 31\\).",
        steps: [
          "Take 7 from both sides: \\(4x = 24\\).",
          "Divide both sides by 4: \\(x = 6\\). Check: \\(4 \\times 6 + 7 = 31\\).",
        ],
        answer: "\\(x = 6\\)",
      },
      selfCheckExample: {
        prompt: "Find the missing number: ? × 9 = 630.",
        steps: ["\\(630 \\div 9 = 70\\)."],
        answer: "70",
      },
      practiceSet: [
        { prompt: "Solve \\(x - 15 = 40\\).", answer: "55" },
        { prompt: "Solve \\(3y = 72\\).", answer: "24" },
        { prompt: "Solve \\(5a + 2 = 37\\).", answer: "7" },
        { prompt: "Find the missing number: ? ÷ 8 = 15.", answer: "120" },
      ],
      pyqExampleId: "69bd077f-8004-4458-a114-a19d4f5a435e",
      traps: [
        {
          title: "Doing it to one side only",
          body: "Taking 7 from the left but not the right breaks the balance. Every step happens to both sides.",
        },
        {
          title: "Multiplying when you should divide",
          body: "In ? × 12 = 1500 the missing number is 1500 ÷ 12 = 125, not 1500 × 12.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6baeq-words",
      name: "Word problems: consecutive numbers, ages and sharing",
      intuition:
        "Turn the sentence into maths one phrase at a time. \"Three consecutive numbers\" are n, n + 1 and n + 2. \"After 5 years\" adds 5 to each person's age. \"6 times as much\" means 6 parts against 1 part.",
      definition:
        "- **Consecutive numbers**: n, n + 1, n + 2, ... Three of them add to **3 × the middle one**.\n" +
        "- **Ages**: after t years EVERY person is t years older, so the sum of the ages of k people rises by **k × t**.\n" +
        "- **\"A has m times as much as B\"**: A is m parts and B is 1 part, (m + 1) parts in all.\n" +
        "- Write the equation, solve it, then read the question again for what it actually asks (the middle number, the amount to move).",
      formula: {
        label: "Three consecutive numbers",
        latex: "(n - 1) + n + (n + 1) = 3n",
        symbols: [
          { symbol: "n", meaning: "the middle number" },
        ],
      },
      authoredExample: {
        prompt: "The sum of the ages of four friends is 48 years. What will the sum of their ages be after 3 years?",
        steps: [
          "Each of the 4 friends is 3 years older: the sum rises by \\(4 \\times 3 = 12\\).",
          "\\(48 + 12 = 60\\).",
        ],
        answer: "60 years",
      },
      selfCheckExample: {
        prompt: "Three consecutive numbers add up to 72. Find the largest.",
        steps: ["The middle one is \\(72 \\div 3 = 24\\), so they are 23, 24, 25."],
        answer: "25",
      },
      practiceSet: [
        { prompt: "The sum of three consecutive numbers is 99. Find the smallest.", answer: "32" },
        { prompt: "The sum of the ages of two brothers is 30 years. What was the sum 4 years ago?", answer: "22 years" },
        { prompt: "Box A has 4 times as many marbles as Box B, and together they have 100. How many are in Box B?", answer: "20" },
        { prompt: "Jar P holds 3 times as much oil as Jar Q, and together they hold 80 litres. How much must move from P to Q to make them equal?", answer: "P has 60, Q has 20, so 20 litres" },
      ],
      pyqExampleId: "3b085af3-328e-4a7f-9c66-87e7ce905305",
      traps: [
        {
          title: "Adding the years only once",
          body: "After 5 years each of three people is 5 years older: the sum rises by 15, so 100 becomes 115, not 105.",
        },
        {
          title: "Answering the wrong number",
          body: "In the tank problem the tanks end at 70 litres each, but the answer is the amount MOVED (120 − 70 = 50), not 70.",
        },
        {
          title: "Counting parts wrongly",
          body: "\"A has 6 times as much as B\" makes 7 parts in all, not 6. With 140 litres in total, one part is 20 litres.",
        },
      ],
    },
  ],
};
