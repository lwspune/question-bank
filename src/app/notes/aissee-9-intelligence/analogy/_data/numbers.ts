import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_AN_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Numbers and Letter Values",
  title: "Numbers and Letter Values",
  oneLineDefinition:
    "In a number analogy the first number turns into the second by one rule, most often a square, a cube or a power with a small number added; letters join in through their places in the alphabet.",
  whyItMatters:
    "Eleven of the twenty-nine questions, three EASY and eight MODERATE, the biggest page of the chapter. Four join squares, cubes and powers (a square to a cube, one square to the next), three use a power with a number added or a plain multiplication, and four turn letters into numbers by their places.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9annu-powers",
      name: "Squares, cubes and powers",
      intuition:
        "Class 9 number pairs are nearly always built from squares and cubes. When you see 49, 64, 125 or 343, think of it as a square or a cube straight away. Then the link between the two numbers is easy to read: the same base raised to a new power, or the next number squared.",
      definition:
        "- Know the **squares** up to \\(20^2 = 400\\) and the **cubes** up to \\(12^3 = 1728\\).\n" +
        "- Common links: \\(n^2 : n^3\\), \\(n^3 : n^2\\), \\(n : n^2\\), \\(n^2 : (n + 1)^2\\), and one base to a higher power such as \\(n : n^5\\).\n" +
        "- Write **both** numbers of the first pair as powers of the same base, then do the same to the third number.\n" +
        "- In a \"which pair is like\" question, test the rule on **every** option.",
      formula: {
        label: "Powers to know",
        latex: "n^2 = n \\times n, \\quad n^3 = n \\times n \\times n, \\quad 2^5 = 32, \\quad 3^4 = 81, \\quad 3^5 = 243",
        symbols: [
          { symbol: "n²", meaning: "the square of n" },
          { symbol: "n³", meaning: "the cube of n" },
        ],
      },
      authoredExample: {
        prompt: "16 : 64 :: 49 : ?",
        steps: [
          "16 is \\(4^2\\) and 64 is \\(4^3\\): a square goes to the cube of the same number.",
          "49 is \\(7^2\\), so the answer is \\(7^3 = 343\\).",
        ],
        answer: "343",
      },
      selfCheckExample: {
        prompt: "121 : 144 :: 169 : ?",
        steps: ["121 is \\(11^2\\) and 144 is \\(12^2\\), the next square. 169 is \\(13^2\\), so the answer is \\(14^2\\)."],
        answer: "196",
      },
      practiceSet: [
        { prompt: "8 : 64 :: 9 : ?", answer: "81", method: "A number to its square." },
        { prompt: "2 : 16 :: 3 : ?", answer: "81", method: "\\(2^4 = 16\\), so \\(3^4 = 81\\)." },
        { prompt: "64 : 16 :: 125 : ?", answer: "25", method: "\\(4^3 : 4^2\\), so \\(5^3 : 5^2\\)." },
        { prompt: "196 : 14 :: 289 : ?", answer: "17", method: "A square to its square root." },
      ],
      pyqExampleId: "4290a723-e8a5-4ecb-acc6-e9cd9a4848da",
      traps: [
        {
          title: "Seeing only a multiplication",
          body: "8 to 4 looks like halving, but 27 to 9 is not a half. Both are a cube to a square (\\(2^3 : 2^2\\) and \\(3^3 : 3^2\\)), which is why they match.",
        },
        {
          title: "Squaring when the pair cubes",
          body: "Check which power the first pair uses. 100 to 1000 is \\(10^2\\) to \\(10^3\\), so 64, which is \\(8^2\\), goes to \\(8^3 = 512\\), not to another square.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9annu-rules",
      name: "A power with a number added",
      intuition:
        "When the second number is just beside a square or a cube, the rule is that power plus or minus a small number: 11 is 9 + 2, 30 is 27 + 3. Find the power first, then the small change, and check the rule on every pair you are given.",
      definition:
        "- Find the **nearest square or cube** to the second number, then the **small change** (\\(n^2 + 2\\), \\(n^3 + 3\\), \\(n^2 - 1\\)).\n" +
        "- The added part can depend on the number itself: \\(n^2 + n\\), \\(n^3 - n\\).\n" +
        "- A plain **multiplication** (\\(\\times 3\\), \\(\\times 4\\)) is a rule too.\n" +
        "- When a question gives **two** finished pairs, the rule must fit **both**. When it gives one, use the options to decide.",
      formula: {
        label: "Common rules",
        latex: "n^2 + k, \\quad n^3 + k, \\quad n^2 + n = n(n + 1), \\quad n^3 - n",
        symbols: [{ symbol: "k", meaning: "a small fixed number added or taken away" }],
      },
      authoredExample: {
        prompt: "2 : 6 :: 4 : 20 :: 6 : ?",
        steps: [
          "Try \\(\\times 3\\): \\(2 \\times 3 = 6\\), but \\(4 \\times 3 = 12\\), not 20. So it is not a multiplication.",
          "Try \\(n^2 + n\\): \\(4 + 2 = 6\\) and \\(16 + 4 = 20\\). Both pairs fit.",
          "So \\(6^2 + 6 = 36 + 6 = 42\\).",
        ],
        answer: "42",
      },
      selfCheckExample: {
        prompt: "3 : 8 :: 5 : 24 :: 9 : ?",
        steps: ["\\(3^2 - 1 = 8\\) and \\(5^2 - 1 = 24\\), so the answer is \\(9^2 - 1\\)."],
        answer: "80",
      },
      practiceSet: [
        { prompt: "4 : 17 :: 5 : 26 :: 6 : ?", answer: "37", method: "\\(n^2 + 1\\)." },
        { prompt: "2 : 6 :: 3 : 24 :: 4 : ?", answer: "60", method: "\\(n^3 - n\\): \\(64 - 4 = 60\\)." },
        { prompt: "7 : 56 :: 9 : 90 :: 5 : ?", answer: "30", method: "\\(n(n + 1)\\): \\(5 \\times 6 = 30\\)." },
        { prompt: "6 : 18 :: 8 : 24 :: 11 : ?", answer: "33", method: "Multiply by 3." },
      ],
      pyqExampleId: "efcbbca2-d83b-49a1-8448-84c7940ead56",
      traps: [
        {
          title: "Stopping at the first rule that fits one pair",
          body: "Many rules fit a single pair: 2 to 6 is \\(\\times 3\\) and also \\(2^2 + 2\\). When a second pair is given, keep only the rule that fits it too.",
        },
        {
          title: "Forgetting the small change",
          body: "If 3 goes to 11, the answer for 7 is not \\(7^2 = 49\\). The pair is \\(3^2 + 2\\), so 7 goes to \\(49 + 2 = 51\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9annu-values",
      name: "Letters as numbers",
      intuition:
        "A letter can stand for its place number. Sometimes the number is the place itself, sometimes the place counted from the end of the alphabet, sometimes the places added together, and sometimes the place squared or cubed. Work out which one gives the number in the first pair.",
      definition:
        "- **Place from the front:** A = 1, B = 2, ..., Z = 26.\n" +
        "- **Place from the end:** Z = 1, Y = 2, ...; it is **27 − place from the front**.\n" +
        "- **Opposite letters:** pairs whose places add to 27 (A and Z, B and Y, M and N).\n" +
        "- A word can stand for the **sum** of its letters' places.\n" +
        "- A letter can stand for its place **squared or cubed** (F = 6, so F : 216 is \\(6^3\\)).",
      formula: {
        label: "Place from the end",
        latex: "\\text{place from the end} = 27 - \\text{place from the front}",
      },
      authoredExample: {
        prompt: "BOX : 41 :: SUN : ?",
        steps: [
          "B = 2, O = 15, X = 24, and \\(2 + 15 + 24 = 41\\): the word is the sum of its letters' places.",
          "S = 19, U = 21, N = 14, so \\(19 + 21 + 14 = 54\\).",
        ],
        answer: "54",
      },
      selfCheckExample: {
        prompt: "W : 4 :: P : ?",
        steps: ["W is 23rd from the front and \\(27 - 23 = 4\\), its place from the end. P is 16th, so \\(27 - 16\\)."],
        answer: "11",
      },
      practiceSet: [
        { prompt: "AB : 3 :: HI : ?", answer: "17", method: "Add the places: 8 + 9." },
        { prompt: "C : 9 :: E : ?", answer: "25", method: "The place squared: \\(5^2\\)." },
        { prompt: "DOG : 26 :: PIG : ?", answer: "32", method: "16 + 9 + 7." },
        { prompt: "Which letter is the opposite of H, so that the two places add to 27?", answer: "S", method: "H is 8, and 27 − 8 = 19, which is S." },
      ],
      pyqExampleId: "ee86b6ed-8ec5-4509-b62d-a60876cc158f",
      traps: [
        {
          title: "Taking 26 away instead of 27",
          body: "The place from the end is 27 − place. Z is 26th from the front and 1st from the end: 27 − 26 = 1, while 26 − 26 would give 0.",
        },
        {
          title: "Adding when the letter is cubed",
          body: "Check the size of the number. 216 is far too big to be the place of one letter; it is the place cubed (F = 6 and \\(6^3 = 216\\)).",
        },
      ],
    },
  ],
};
