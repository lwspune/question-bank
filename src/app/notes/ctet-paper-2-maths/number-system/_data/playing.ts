import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_NS_PLAYING_NOTE: SubtopicNote = {
  subtopicName: "Playing with Numbers",
  title: "Playing with Numbers",
  oneLineDefinition:
    "Factors, multiples, prime factorisation, divisibility tests, HCF and LCM, perfect squares and letters standing for digits: the tools that let you answer a number question without long division.",
  whyItMatters:
    "22 questions: two from August 2023, twelve from the 2024 papers and eight from the 2026 papers, the biggest page of this chapter. The papers ask for a missing digit that makes a number divisible by 72, 88 or 3, which numbers pass the tests for 2, 3 and 11, exponents in a prime factorisation, the smallest non-factor of a product, HCF and LCM with ratios and remainders, the least number to add or subtract for a perfect square, the unit digit of a square, and multiplication puzzles with letters for digits.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mnspl-divisibility",
      name: "Divisibility tests and missing digits",
      intuition:
        "A divisibility test reads a few digits, or the digit sum, instead of doing the whole division. For a big divisor, split it into co-prime parts and run one test for each part.",
      definition:
        "- **2**: the last digit is even. **5**: the last digit is 0 or 5. **10**: the last digit is 0.\n" +
        "- **3**: the sum of the digits is divisible by 3. **9**: the sum of the digits is divisible by 9.\n" +
        "- **4**: the number formed by the last two digits is divisible by 4. **8**: the number formed by the last three digits is divisible by 8.\n" +
        "- **11**: the difference between the sum of the digits in odd places and the sum in even places (counting from the right) is 0 or a multiple of 11.\n" +
        "- For a bigger divisor, split it into **co-prime** factors and test each: \\(72 = 8 \\times 9\\), \\(88 = 8 \\times 11\\), \\(36 = 4 \\times 9\\), \\(6 = 2 \\times 3\\).\n" +
        "- For a **missing digit** \\(x\\), write the digit sum (or the last digits) with \\(x\\) in it and try the digits 0 to 9.",
      formula: {
        label: "Test for 11",
        latex: "(\\text{sum of digits in odd places}) - (\\text{sum of digits in even places}) = 0 \\text{ or a multiple of } 11",
      },
      authoredExample: {
        prompt: "The five-digit number \\(62x48\\) is divisible by 36. Find the digit \\(x\\).",
        steps: [
          "\\(36 = 4 \\times 9\\), and 4 and 9 are co-prime, so test both.",
          "For 4: the last two digits, 48, are divisible by 4. This holds for every \\(x\\).",
          "For 9: the digit sum \\(6 + 2 + x + 4 + 8 = 20 + x\\) must be a multiple of 9. The only digit that works is \\(x = 7\\) (sum 27).",
          "Check: \\(62748 = 36 \\times 1743\\).",
        ],
        answer: "\\(x = 7\\)",
      },
      selfCheckExample: {
        prompt: "Is 9768 divisible by 11?",
        steps: [
          "From the right, the digits in odd places are 8 and 7: sum 15. In even places, 6 and 9: sum 15.",
          "The difference is 0, so the number is divisible by 11 (\\(9768 = 11 \\times 888\\)).",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Is 5346 divisible by 6?", answer: "Yes: it is even and its digit sum 18 is divisible by 3." },
        { prompt: "Find the smallest digit \\(x\\) that makes \\(47x2\\) divisible by 9.", answer: "\\(x = 5\\)", method: "The digit sum \\(13 + x\\) must be 18." },
        { prompt: "Is 31416 divisible by 8?", answer: "Yes: \\(416 = 8 \\times 52\\)." },
        { prompt: "Which two co-prime tests together check divisibility by 45?", answer: "The tests for 5 and for 9" },
      ],
      pyqExampleId: "9e6a1413-06be-4232-9324-f09c2ad3f566",
      traps: [
        {
          title: "Split into co-prime factors only",
          body: "Do not test 72 with 6 and 12: they share the factor 6. The number 36 passes the tests for both 6 and 12 but is not divisible by 72. Use 8 and 9.",
        },
        {
          title: "Three digits for 8, two for 4",
          body: "1124 ends in 24, which is divisible by 4, but 124 is not divisible by 8, so 1124 is not divisible by 8.",
        },
        {
          title: "Every possible digit counts",
          body: "When the question asks for the sum of all possible values of a digit, include 0 if it works. In \\(3x15\\) divisible by 3, \\(x\\) can be 0, 3, 6 or 9 (1 March 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mnspl-factors",
      name: "Factors, multiples and prime factorisation",
      intuition:
        "Primes are the bricks every number is built from. Once a number is broken into its primes, its factors, its exponents and what divides it can all be read straight off.",
      definition:
        "- A **factor** of a number divides it exactly. A number has only a **finite** number of factors, and every factor is **less than or equal to** the number. 1 and the number itself are always factors.\n" +
        "- A **multiple** is the number times a natural number. Every multiple is **greater than or equal to** the number, and there are endlessly many multiples.\n" +
        "- A **prime** number has exactly two factors, 1 and itself. 1 is neither prime nor composite, and 2 is the only even prime.\n" +
        "- **Prime factorisation**: keep dividing by the smallest prime that divides, until the quotient is 1. Every number has only one prime factorisation, apart from the order of the factors.\n" +
        "- One number is divisible by another when the prime factorisation of the second is included in the prime factorisation of the first. A prime missing from the first number means it is not a factor.",
      formula: {
        label: "Prime factorisation in power form",
        latex: "N = p^{a} \\times q^{b} \\times r^{c} \\times \\cdots \\qquad (p, q, r \\text{ different primes})",
      },
      authoredExample: {
        prompt: "If \\(10800 = 2^{a} \\times 3^{b} \\times 5^{c}\\), find \\(a + b - c\\).",
        steps: [
          "Split into easy parts: \\(10800 = 108 \\times 100\\).",
          "\\(108 = 4 \\times 27 = 2^{2} \\times 3^{3}\\) and \\(100 = 2^{2} \\times 5^{2}\\).",
          "So \\(10800 = 2^{4} \\times 3^{3} \\times 5^{2}\\): \\(a = 4\\), \\(b = 3\\), \\(c = 2\\).",
          "\\(a + b - c = 4 + 3 - 2 = 5\\).",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt: "What is the smallest natural number that is not a factor of \\(2^{3} \\times 3^{2} \\times 5 \\times 7\\)?",
        steps: [
          "The primes present are 2, 3, 5 and 7, with \\(2^3 = 8\\) and \\(3^2 = 9\\) available, so 1 to 10 all divide it.",
          "11 is a prime that does not appear, so 11 is not a factor.",
        ],
        answer: "11",
      },
      practiceSet: [
        { prompt: "Write the prime factorisation of 1764.", answer: "\\(2^{2} \\times 3^{2} \\times 7^{2}\\)" },
        { prompt: "Is 210 a factor of \\(2 \\times 3^{2} \\times 5 \\times 7^{2}\\)?", answer: "Yes: \\(210 = 2 \\times 3 \\times 5 \\times 7\\), and each of these primes is present." },
        { prompt: "How many factors does 24 have?", answer: "8: 1, 2, 3, 4, 6, 8, 12 and 24" },
        { prompt: "Is 1 a prime number?", answer: "No. It has only one factor." },
      ],
      pyqExampleId: "e2ccea84-c6e5-48b0-8fb5-aad0c0b54eaa",
      traps: [
        {
          title: "A factor is never bigger than the number",
          body: "Every factor is less than or equal to the number, and every multiple is greater than or equal to it. 'Every factor is greater than the number' is false (December 2024).",
        },
        {
          title: "Break every factor down to primes",
          body: "\\(2^{2} \\times 9\\) is not finished: 9 is \\(3^{2}\\). Read the exponents only when every factor is prime.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mnspl-hcf-lcm",
      name: "HCF and LCM",
      intuition:
        "HCF is the biggest measure that fits each number exactly; LCM is the first meeting point of all their multiples.",
      definition:
        "- The **HCF** (highest common factor) is the largest number that divides each of the given numbers exactly.\n" +
        "- The **LCM** (lowest common multiple) is the smallest number that is a multiple of each of them.\n" +
        "- For two numbers, \\(\\text{HCF} \\times \\text{LCM} = \\) the product of the numbers, and the HCF always **divides** the LCM.\n" +
        "- Numbers in the ratio \\(a : b\\) (\\(a\\), \\(b\\) co-prime) are \\(ak\\) and \\(bk\\): their HCF is \\(k\\) and their LCM is \\(abk\\).\n" +
        "- Which one to use: the largest equal piece or the greatest number that divides is the **HCF**; when things happen together again, or a common distance in whole steps, is the **LCM**.\n" +
        "- A number divisible by each of several numbers is divisible by their LCM.\n" +
        "- The greatest number that divides given numbers leaving given **remainders**: subtract each remainder from its number, then take the HCF. It must be bigger than the remainders.",
      formula: {
        label: "HCF and LCM of two numbers",
        latex: "\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b",
      },
      authoredExample: {
        prompt:
          "Three bells ring every 6, 8 and 12 minutes. They ring together at 9:00 a.m. When will they next ring together?",
        steps: [
          "They ring together at a time that is a multiple of 6, 8 and 12, and we want the first such time: the LCM.",
          "\\(6 = 2 \\times 3\\), \\(8 = 2^{3}\\), \\(12 = 2^{2} \\times 3\\). The LCM takes the highest power of each prime: \\(2^{3} \\times 3 = 24\\).",
          "24 minutes after 9:00 a.m. is 9:24 a.m.",
        ],
        answer: "9:24 a.m.",
      },
      selfCheckExample: {
        prompt: "Two numbers are in the ratio 4 : 5 and their HCF is 6. Find their LCM.",
        steps: [
          "The numbers are \\(4 \\times 6 = 24\\) and \\(5 \\times 6 = 30\\).",
          "4 and 5 are co-prime, so the LCM is \\(4 \\times 5 \\times 6 = 120\\).",
        ],
        answer: "120",
      },
      practiceSet: [
        { prompt: "Find the HCF of 18 and 48.", answer: "6" },
        { prompt: "Find the LCM of 12, 15 and 20.", answer: "60" },
        { prompt: "Two numbers have HCF 8 and LCM 96. One of them is 32. Find the other.", answer: "24", method: "\\(8 \\times 96 \\div 32 = 24\\)." },
        { prompt: "How many numbers from 1 to 200 are divisible by both 4 and 6?", answer: "16", method: "LCM 12; \\(12 \\times 16 = 192\\) and \\(12 \\times 17 = 204\\)." },
      ],
      pyqExampleId: "d2eda70f-ef3b-4904-ad89-83d0703cd640",
      traps: [
        {
          title: "The HCF must divide the LCM",
          body: "If the LCM is 360 \\((2^{3} \\times 3^{2} \\times 5)\\), the HCF cannot be 48 \\((2^{4} \\times 3)\\), because 48 does not divide 360.",
        },
        {
          title: "A common distance in whole steps is an LCM",
          body: "When people with different step lengths must cover the same distance in complete steps, the least distance is the LCM of the step lengths, not the HCF (January 2024).",
        },
        {
          title: "Subtract the remainders first",
          body: "For a divisor that leaves remainders, take the HCF of the numbers after subtracting the remainders, never of the numbers themselves. Then check that the answer is bigger than each remainder.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mnspl-squares",
      name: "Perfect squares, square roots and unit digits",
      intuition:
        "Every number sits between two perfect squares. Find the two, and you know what to add or take away to land on one.",
      definition:
        "- A **perfect square** is a natural number of the form \\(n^2\\).\n" +
        "- For a number \\(N\\), find \\(n\\) with \\(n^2 \\le N < (n+1)^2\\). The least number to **subtract** is \\(N - n^2\\); the least number to **add** is \\((n+1)^2 - N\\).\n" +
        "- The unit digit of a square depends only on the unit digit of the number: 1 or 9 gives 1; 2 or 8 gives 4; 3 or 7 gives 9; 4 or 6 gives 6; 5 gives 5; 0 gives 0.\n" +
        "- So a perfect square never ends in 2, 3, 7 or 8.\n" +
        "- **Square root by prime factorisation**: pair equal primes and take one from each pair: \\(2025 = 3^4 \\times 5^2\\), so \\(\\sqrt{2025} = 3^2 \\times 5 = 45\\).\n" +
        "- \\(\\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab}\\), and \\(\\sqrt{k^2 m} = k\\sqrt{m}\\). Simplify each root, then cancel.",
      formula: {
        label: "Nearest perfect squares",
        latex: "n^2 \\le N < (n+1)^2: \\quad \\text{subtract } N - n^2, \\quad \\text{or add } (n+1)^2 - N",
      },
      authoredExample: {
        prompt: "Find the least number that must be subtracted from 1300 to make it a perfect square. What is the square root of the result?",
        steps: [
          "\\(36^2 = 1296\\) and \\(37^2 = 1369\\), so 1300 lies between them.",
          "To subtract, go down to the square below: \\(1300 - 1296 = 4\\).",
          "The perfect square is 1296, and \\(\\sqrt{1296} = 36\\).",
        ],
        answer: "Subtract 4; the square root is 36",
      },
      selfCheckExample: {
        prompt: "Can 6427 be a perfect square?",
        steps: [
          "Its unit digit is 7.",
          "No square ends in 7, so 6427 is not a perfect square.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Find the least number that must be added to 1000 to make a perfect square.", answer: "24", method: "\\(31^2 = 961\\), \\(32^2 = 1024\\)." },
        { prompt: "What is the unit digit of \\(87^2\\)?", answer: "9", method: "\\(7^2 = 49\\)." },
        { prompt: "Simplify \\(\\sqrt{72} \\times \\sqrt{2}\\).", answer: "12", method: "\\(\\sqrt{144} = 12\\)." },
        { prompt: "Find \\(\\sqrt{3136}\\) by prime factorisation.", answer: "56", method: "\\(3136 = 2^6 \\times 7^2\\), so the root is \\(2^3 \\times 7\\)." },
      ],
      pyqExampleId: "239df0a3-26a6-4f77-8afa-19d1fbe557c4",
      traps: [
        {
          title: "Subtract goes down, add goes up",
          body: "To subtract, use the perfect square just below the number; to add, use the one just above. Mixing them gives a wrong \\(x\\) and then a wrong \\(3x + 2\\) or \\(4x + 7\\).",
        },
        {
          title: "A number ending in 5",
          body: "Its square always ends in 5 (\\(15^2 = 225\\), \\(25^2 = 625\\)), never in 7. Learn the unit-digit pairs, and a question on the unit digit of a square becomes a quick check of ten digits.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mnspl-puzzles",
      name: "Letters for digits",
      intuition:
        "A letter puzzle is solved column by column, starting at the units place, where only a few digits can fit.",
      definition:
        "- Each letter stands for **one digit** from 0 to 9. The same letter is always the same digit, and the first digit of a number is never 0.\n" +
        "- Start with the **units column**: ask which digit gives the units digit shown. Only 0, 1, 5 and 6 give a square that ends in the same digit.\n" +
        "- A product ending in 0 with a factor 5 means the other factor is even.\n" +
        "- Use the **size** of the answer: the number of digits, or its first digits, limits the leading digit.\n" +
        "- The units test only narrows the choice. Multiply or add out each candidate to finish.",
      formula: {
        label: "Digits whose square ends in the same digit",
        latex: "d \\times d \\text{ ends in } d \\text{ only for } d = 0, 1, 5, 6",
      },
      authoredExample: {
        prompt:
          "Find the digits \\(A\\) and \\(B\\) in \\(\\begin{array}{r} A\\,7 \\\\ +\\ 4\\,B \\\\ \\hline 1\\,2\\,3 \\end{array}\\)",
        steps: [
          "Units column: \\(7 + B\\) ends in 3, so \\(7 + B = 13\\) and \\(B = 6\\), with 1 carried.",
          "Tens column: \\(A + 4 + 1 = 12\\), so \\(A = 7\\).",
          "Check: \\(77 + 46 = 123\\).",
        ],
        answer: "\\(A = 7\\), \\(B = 6\\)",
      },
      selfCheckExample: {
        prompt: "If \\(4A \\times 3 = 1B2\\), where \\(A\\) and \\(B\\) are digits, find \\(A\\) and \\(B\\).",
        steps: [
          "Units: \\(3 \\times A\\) ends in 2, so \\(A = 4\\) (\\(3 \\times 4 = 12\\)).",
          "\\(44 \\times 3 = 132\\), so \\(B = 3\\).",
        ],
        answer: "\\(A = 4\\), \\(B = 3\\)",
      },
      practiceSet: [
        { prompt: "Which digits \\(d\\) make \\(d \\times d\\) end in \\(d\\)?", answer: "0, 1, 5 and 6" },
        { prompt: "If \\(A + A + A = BA\\), where \\(BA\\) is a two-digit number, find \\(A\\) and \\(B\\).", answer: "\\(A = 5\\), \\(B = 1\\)", method: "\\(3A\\) ends in \\(A\\), so \\(A\\) is 0 or 5; 0 does not give a two-digit sum. \\(5 + 5 + 5 = 15\\)." },
        { prompt: "Find the digit \\(A\\) if \\(2A + A2 = 77\\).", answer: "\\(A = 5\\)", method: "\\(25 + 52 = 77\\)." },
        { prompt: "Can a number \\(AB \\times 5\\) end in the digit 3?", answer: "No: a multiple of 5 ends in 0 or 5." },
      ],
      pyqExampleId: "69630402-f5af-4d62-ae1c-8061df6f1083",
      traps: [
        {
          title: "Check every candidate in full",
          body: "The units column usually leaves two or more digits. Only one of them fits the whole sum or product, so work each one out before you choose.",
        },
        {
          title: "A leading digit is never 0",
          body: "In a number like \\(ABA\\), \\(A\\) cannot be 0. Drop that candidate at once.",
        },
      ],
    },
  ],
};
