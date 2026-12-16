import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_NS_PUZZLES_NOTE: SubtopicNote = {
  subtopicName: "Playing with Numbers",
  title: "Playing with Numbers",
  oneLineDefinition:
    "Writing a number in general form, such as 10a + b for a two-digit number, explains every reversed-digit fact, and letter sums are solved one column at a time from the units.",
  whyItMatters:
    "Six of the chapter's 15 questions are digit puzzles. Two ask what always divides the difference of a number and its reverse, and four find letters standing for digits in a sum or a product (one also uses the test for 9).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9nspu-reverse",
      name: "A number and its reverse",
      intuition:
        "73 is 7 tens and 3 ones, so 73 = 10 × 7 + 3. Reverse it and 37 = 10 × 3 + 7. Subtracting, the tens and ones swap places and what is left is always 9 times the difference of the digits.",
      definition:
        "- A two-digit number with tens digit a and units digit b is **10a + b**; its reverse is **10b + a**.\n" +
        "- **Sum** = 11(a + b): always a multiple of **11**.\n" +
        "- **Difference** = 9(a − b): always a multiple of **9**.\n" +
        "- A three-digit number abc is **100a + 10b + c**, and abc − cba = **99(a − c)**.",
      formula: {
        label: "Reversed digits",
        latex: "(10a + b) + (10b + a) = 11(a + b) \\qquad (10a + b) - (10b + a) = 9(a - b)",
        symbols: [
          { symbol: "a", meaning: "tens digit" },
          { symbol: "b", meaning: "units digit" },
        ],
      },
      authoredExample: {
        prompt: "The digits of a two-digit number add to 9. When the digits are reversed, the number falls by 27. Find the number.",
        steps: [
          "The fall is \\(9(a - b) = 27\\), so \\(a - b = 3\\).",
          "With \\(a + b = 9\\): \\(a = 6\\), \\(b = 3\\).",
          "Check: \\(63 - 36 = 27\\).",
        ],
        answer: "63",
      },
      selfCheckExample: {
        prompt: "A two-digit number and its reverse add to 132. What is the sum of its digits?",
        steps: ["\\(11(a + b) = 132\\)."],
        answer: "12",
      },
      practiceSet: [
        { prompt: "Is 74 − 47 a multiple of 9?", answer: "Yes: 27 = 9 × 3" },
        { prompt: "Find 853 − 358 using 99(a − c).", answer: "99 × 5 = 495" },
        { prompt: "A two-digit number minus its reverse is 54. Find the difference of its digits.", answer: "54 ÷ 9 = 6" },
        { prompt: "Which number always divides the sum of a two-digit number and its reverse?", answer: "11" },
      ],
      pyqExampleId: "269dc20c-e888-4851-bd59-1ae7f7d933ea",
      traps: [
        {
          title: "Swapping the 9 and the 11",
          body: "The SUM of a number and its reverse is a multiple of 11; the DIFFERENCE is a multiple of 9.",
        },
        {
          title: "Writing ab as a × b",
          body: "The two-digit number with digits a and b is 10a + b. The product a × b is a different thing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9nspu-letters",
      name: "Letters for digits",
      intuition:
        "In a letter sum every letter hides one digit, and the same letter is the same digit everywhere. Work like a detective from the units column, where nothing is carried in, and let each column narrow the choices for the next.",
      definition:
        "- Each letter is **one digit**, 0 to 9; the same letter is the same digit. A first digit cannot be 0.\n" +
        "- **Start at the units column** and write down any carry.\n" +
        "- \"A + A ends in 4\" means A = 2 or A = 7. Test **every** candidate in the next column.\n" +
        "- If the answer must be divisible by 3 or 9, use the digit sum to find a missing digit.\n" +
        "- Finish by **doing the whole sum** with your digits.",
      authoredExample: {
        prompt: "In the addition \\(A7 + 3A = 9B\\), A and B are digits. Find them.",
        steps: [
          "Tens column: \\(A + 3\\) plus any carry is 9. With no carry, \\(A = 6\\); but then the units \\(7 + 6 = 13\\) do carry 1. So that fails.",
          "With a carry of 1: \\(A + 4 = 9\\), so \\(A = 5\\). Units: \\(7 + 5 = 12\\), so \\(B = 2\\) and 1 is carried, as needed.",
          "Check: \\(57 + 35 = 92\\).",
        ],
        answer: "A = 5, B = 2",
      },
      selfCheckExample: {
        prompt: "A is a digit and A × 6 is the two-digit number 3A (tens digit 3, units digit A). Find A.",
        steps: ["\\(6A = 30 + A\\), so \\(5A = 30\\)."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "A is a digit and A + A + A is the two-digit number 1A. Find A.", answer: "3A = 10 + A, so A = 5 (5 + 5 + 5 = 15)" },
        { prompt: "B is a digit and 3B + B3 = 77, where 3B and B3 are two-digit numbers. Find B.", answer: "33 + 11B = 77, so B = 4 (34 + 43 = 77)" },
        { prompt: "P is a digit and 7 × P ends in 1. Find P.", answer: "3 (7 × 3 = 21)" },
        { prompt: "4k2 + 135 = 5m7, where k and m are digits and 5m7 is divisible by 9. Find k and m.", answer: "12 + m is a multiple of 9, so m = 6 and k = 3 (432 + 135 = 567)" },
      ],
      pyqExampleId: "369975f6-850f-4d62-989d-17b290f7fc8c",
      traps: [
        {
          title: "Forgetting the carry",
          body: "When a column adds to 10 or more, 1 goes into the next column. Most wrong options come from a lost carry.",
        },
        {
          title: "Testing only one candidate",
          body: "If A + A ends in 6, A may be 3 or 8. Try both in the next column before choosing.",
        },
      ],
    },
  ],
};
