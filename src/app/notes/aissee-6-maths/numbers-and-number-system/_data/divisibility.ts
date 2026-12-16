import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_NN_DIVISIBILITY_NOTE: SubtopicNote = {
  subtopicName: "Divisibility",
  title: "Divisibility",
  oneLineDefinition:
    "A number is divisible by another when it divides with no remainder; short tests on the digits tell you this without dividing.",
  whyItMatters:
    "Six questions, four EASY and two MODERATE. Two use a single divisibility test or a remainder (which of four numbers divides by 3, marbles left over after sharing), and four ask what follows when a number is divisible by two numbers at once, or whether a product or sum is even.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6nndv-rules",
      name: "Divisibility tests and remainders",
      intuition:
        "You can tell whether a big number divides by 3 or 9 without dividing: just add its digits. For 2, 5 and 10 only the last digit matters. And when things are shared equally, the remainder is what is left over after everyone gets the same number.",
      definition:
        "- **Dividend = divisor × quotient + remainder**, and the remainder is always **less than the divisor**.\n" +
        "- **Sharing equally**: 150 marbles shared by 4 friends gives each 37 (4 × 37 = 148), and 2 are left over.\n" +
        "- For 3 and 9, **add the digits** and test the sum.\n" +
        "- For 4, test the **last two digits**; for 8, the **last three digits**.\n" +
        "- To fill a blank so that a number divides by 3, make the digit sum reach the next multiple of 3.",
      table: {
        columns: ["Divisible by", "Test"],
        rows: [
          { cells: ["2", "Last digit is 0, 2, 4, 6 or 8"] },
          { cells: ["3", "Sum of the digits divides by 3"] },
          { cells: ["4", "Last two digits divide by 4"] },
          { cells: ["5", "Last digit is 0 or 5"] },
          { cells: ["6", "Divides by both 2 and 3"] },
          { cells: ["8", "Last three digits divide by 8"] },
          { cells: ["9", "Sum of the digits divides by 9"] },
          { cells: ["10", "Last digit is 0"] },
        ],
        caption: "For 6, both tests must pass.",
      },
      selfCheckExample: {
        prompt: "Is 61,524 divisible by 3?",
        steps: ["6 + 1 + 5 + 2 + 4 = 18, and 18 divides by 3."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Is 4712 divisible by 4?", answer: "Yes: its last two digits, 12, divide by 4" },
        { prompt: "What is the remainder when 1000 is divided by 7?", answer: "7 × 142 = 994, so the remainder is 6" },
        { prompt: "Find the smallest digit for □ so that 47□2 is divisible by 3.", answer: "4 + 7 + 2 = 13; to reach 15, □ = 2" },
        { prompt: "Is 23,454 divisible by 9?", answer: "Yes: 2 + 3 + 4 + 5 + 4 = 18" },
      ],
      pyqExampleId: "de05e15b-ab0e-47cc-b5ea-b9b0f1d26989",
      traps: [
        {
          title: "Giving the quotient as the remainder",
          body: "Sharing 150 marbles among 4 friends gives 37 each, but the question about what is left over wants the remainder, 2.",
        },
        {
          title: "A remainder as big as the divisor",
          body: "Dividing by 7 can never leave 7 or more. If it does, one more can be shared to everyone.",
        },
        {
          title: "Testing 6 with one rule only",
          body: "15 divides by 3 but not by 2, so it does not divide by 6. Both tests must pass.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6nndv-both",
      name: "Divisible by two numbers, even and odd",
      intuition:
        "A number divisible by both 3 and 5 must be divisible by 15, because 3 and 5 share no factor except 1. But this only works when the two numbers share no factor. A number divisible by 2 and by 8 need not be divisible by 16: 8 itself is not. Even and odd numbers follow simple rules too: in any two numbers next to each other, one is even.",
      definition:
        "- If a number is divisible by two numbers that have **no common factor except 1**, it is divisible by their **product**.\n" +
        "- If the two numbers **share a factor** (like 2 and 8), this does not work.\n" +
        "- A number divisible by another is also divisible by **every factor** of it: divisible by 12 means divisible by 1, 2, 3, 4, 6 and 12.\n" +
        "- Divisible by 4 does **not** mean divisible by 8 (20 is not).\n" +
        "- **Even × any whole number is even**, so the product of two consecutive numbers is always even.\n" +
        "- **Odd + odd = even**, even + odd = odd. Two consecutive odd numbers always add to a **multiple of 4** (7 + 9 = 16).",
      table: {
        columns: ["Divisible by both", "Then also divisible by", "Examples"],
        rows: [
          { cells: ["2 and 3", "6", "18, 42"] },
          { cells: ["2 and 5", "10", "30, 70"] },
          { cells: ["3 and 4", "12", "24, 36"] },
          { cells: ["3 and 5", "15", "45, 60"] },
          { cells: ["4 and 9", "36", "72, 108"] },
        ],
        caption: "The two numbers must have no common factor except 1. A number divisible by 2 and 4 need not divide by 8: 12 does not.",
      },
      selfCheckExample: {
        prompt: "A number is divisible by both 2 and 9. By which number must it also be divisible?",
        steps: ["2 and 9 have no common factor except 1, so multiply them."],
        answer: "18",
      },
      practiceSet: [
        { prompt: "I am a multiple of both 3 and 4, and I lie between 30 and 40. Who am I?", answer: "36" },
        { prompt: "Is the product of 15 and 16 even or odd?", answer: "Even, because 16 is even" },
        { prompt: "A number is divisible by 4. Must it be divisible by 8?", answer: "No. 20 is divisible by 4 but not by 8" },
        { prompt: "Is the sum of the consecutive odd numbers 13 and 15 divisible by 4?", answer: "Yes: 13 + 15 = 28 = 4 × 7" },
      ],
      pyqExampleId: "96d1b66d-3e68-4b89-b185-1ffbfec07416",
      traps: [
        {
          title: "Multiplying numbers that share a factor",
          body: "A number divisible by 4 and 6 need not divide by 24: 12 divides by both but not by 24. The rule works only when the two numbers share no factor except 1.",
        },
        {
          title: "Thinking divisible by 4 means divisible by 8",
          body: "It works the other way round. Every multiple of 8 divides by 4, but 4, 12 and 20 do not divide by 8.",
        },
        {
          title: "Calling the product of two neighbours odd",
          body: "Of two consecutive numbers one is always even, so their product is always even: 7 × 8 = 56.",
        },
      ],
    },
  ],
};
