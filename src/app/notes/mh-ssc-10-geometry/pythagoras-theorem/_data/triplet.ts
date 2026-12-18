import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_PY_TRIPLET_NOTE: SubtopicNote = {
  subtopicName: "Pythagorean Triplet",
  title: "Pythagorean Triplets and the Formula that Makes Them",
  oneLineDefinition:
    "Three natural numbers form a Pythagorean triplet when the square of the largest equals the sum of the squares of the other two; any two natural numbers a > b give one through a formula.",
  whyItMatters:
    "8 questions, five of them from board papers: a choose-the-triplet MCQ in 2019, 2024 (written as a date), 2025 and 2026, and in 2022 a five-mark proof that sides built from two numbers a and b make a right angled triangle, with two triplets to find. Another 2026 triplet MCQ sits on the Pythagoras theorem page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssg-py-triplet-test",
      name: "Testing a Pythagorean triplet",
      intuition:
        "A triplet is three whole numbers that can be the sides of a right angled triangle. Pick the largest, square it, and see whether it equals the other two squares added.",
      definition:
        "- **Pythagorean triplet:** in a triplet of natural numbers, if the square of the largest number is equal to the sum of the squares of the remaining two numbers, the triplet is a Pythagorean triplet.\n" +
        "- The book's example: in \\((11, 60, 61)\\), \\(11^2 = 121\\), \\(60^2 = 3600\\), \\(61^2 = 3721\\) and \\(121 + 3600 = 3721\\).\n" +
        "- Triplets the book asks you to know: \\((3, 4, 5)\\), \\((5, 12, 13)\\), \\((8, 15, 17)\\), \\((7, 24, 25)\\), \\((11, 60, 61)\\).\n" +
        "- **The numbers can be written in any order.** In \\((3, 5, 4)\\) the largest number is 5, so test \\(3^2 + 4^2 = 5^2\\).\n" +
        "- A **date** such as 15/08/17 is read as the three numbers 15, 8 and 17.\n" +
        "- In an MCQ, test every option: write the sum of the two smaller squares and the square of the largest side by side.",
      formula: {
        label: "Test for a triplet (c is the largest number)",
        latex: "c^2 = a^2 + b^2",
      },
      authoredExample: {
        prompt: "Is \\((20, 21, 29)\\) a Pythagorean triplet? Give a reason.",
        steps: [
          "The largest number is 29.",
          "\\(20^2 + 21^2 = 400 + 441 = 841\\)",
          "\\(29^2 = 841\\)",
          "\\(29^2 = 20^2 + 21^2\\), so the square of the largest number equals the sum of the squares of the other two.",
        ],
        answer: "Yes, (20, 21, 29) is a Pythagorean triplet",
      },
      selfCheckExample: {
        prompt: "Is \\((6, 9, 11)\\) a Pythagorean triplet?",
        steps: [
          "The largest number is 11, and \\(11^2 = 121\\).",
          "\\(6^2 + 9^2 = 36 + 81 = 117\\)",
          "\\(117 \\neq 121\\).",
        ],
        answer: "No, (6, 9, 11) is not a Pythagorean triplet",
      },
      practiceSet: [
        { prompt: "Is \\((12, 35, 37)\\) a Pythagorean triplet?", answer: "\\(144 + 1225 = 1369 = 37^2\\): yes" },
        { prompt: "Is \\((7, 24, 26)\\) a Pythagorean triplet?", answer: "\\(49 + 576 = 625\\) but \\(26^2 = 676\\): no" },
        { prompt: "Does the date 13/12/05 make a Pythagorean triplet?", answer: "Largest 13: \\(12^2 + 5^2 = 144 + 25 = 169 = 13^2\\), so yes" },
      ],
      pyqExampleId: "15bc30c5-4bb7-4410-abc7-ece07a79534c",
      traps: [
        {
          title: "Squaring the last number instead of the largest",
          body: "In \\((3, 5, 4)\\) the last number is 4, but the test uses the largest, 5: \\(3^2 + 4^2 = 25 = 5^2\\). Testing \\(3^2 + 5^2\\) against \\(4^2\\) wrongly rejects a true triplet.",
        },
        {
          title: "Adding the numbers instead of their squares",
          body: "A triplet is about squares. \\((2, 3, 5)\\) has \\(2 + 3 = 5\\), but \\(2^2 + 3^2 = 13 \\neq 25\\), so it is not a triplet.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssg-py-triplet-formula",
      name: "The formula that makes triplets",
      intuition:
        "Choose any two natural numbers, the bigger one first. Three simple expressions in them always give a triplet, so you can make as many as you like.",
      definition:
        "- **Formula:** if \\(a\\) and \\(b\\) are natural numbers and \\(a > b\\), then \\((a^2 + b^2),\\ (a^2 - b^2),\\ (2ab)\\) is a Pythagorean triplet.\n" +
        "- **Proof outline:** \\((a^2 + b^2)^2 = a^4 + 2a^2b^2 + b^4\\) ... (I); \\((a^2 - b^2)^2 = a^4 - 2a^2b^2 + b^4\\) ... (II); \\((2ab)^2 = 4a^2b^2\\) ... (III).\n" +
        "- Adding (II) and (III) gives \\(a^4 + 2a^2b^2 + b^4\\), which is (I). So \\((a^2 + b^2)^2 = (a^2 - b^2)^2 + (2ab)^2\\).\n" +
        "- \\(a^2 + b^2\\) is always the largest of the three, so it is the hypotenuse.\n" +
        "- When the three numbers are the sides of a triangle, end the proof with: by the **converse of Pythagoras theorem**, the triangle is right angled.\n" +
        "- The book's example: \\(a = 5,\\ b = 3\\) gives \\(34,\\ 16,\\ 30\\).",
      formula: {
        label: "Triplet from two natural numbers a > b",
        latex: "(a^2 + b^2)^2 = (a^2 - b^2)^2 + (2ab)^2",
      },
      authoredExample: {
        prompt: "Take \\(a = 4\\) and \\(b = 3\\) in the formula and write the triplet. Check it.",
        steps: [
          "\\(a^2 + b^2 = 16 + 9 = 25\\)",
          "\\(a^2 - b^2 = 16 - 9 = 7\\)",
          "\\(2ab = 2 \\times 4 \\times 3 = 24\\)",
          "Check: \\(7^2 + 24^2 = 49 + 576 = 625 = 25^2\\).",
        ],
        answer: "The triplet is (7, 24, 25)",
      },
      selfCheckExample: {
        prompt: "Find the triplet given by \\(a = 7\\) and \\(b = 2\\).",
        steps: [
          "\\(a^2 + b^2 = 49 + 4 = 53\\), \\(a^2 - b^2 = 49 - 4 = 45\\), \\(2ab = 28\\).",
          "\\(45^2 + 28^2 = 2025 + 784 = 2809 = 53^2\\).",
        ],
        answer: "(28, 45, 53)",
      },
      practiceSet: [
        { prompt: "Write the triplet given by \\(a = 5\\) and \\(b = 4\\).", answer: "\\(a^2 + b^2 = 41\\), \\(a^2 - b^2 = 9\\), \\(2ab = 40\\): \\((9, 40, 41)\\)" },
        { prompt: "Which values of \\(a\\) and \\(b\\) in the formula give the triplet \\((16, 30, 34)\\)?", answer: "\\(a^2 + b^2 = 34\\) and \\(2ab = 30\\) give \\(a = 5,\\ b = 3\\)" },
      ],
      pyqExampleId: "2a418f9e-ed50-430e-86b4-5c1e8c1837c0",
      traps: [
        {
          title: "Taking a smaller than or equal to b",
          body: "The formula needs \\(a > b\\). With \\(a = b\\), \\(a^2 - b^2 = 0\\), which cannot be a side.",
        },
        {
          title: "Ending the proof without its reason",
          body: "After showing \\((a^2 - b^2)^2 + (2ab)^2 = (a^2 + b^2)^2\\), write 'by the converse of Pythagoras theorem, the triangle is right angled'. The algebra alone does not answer the question.",
        },
      ],
    },
  ],
};
