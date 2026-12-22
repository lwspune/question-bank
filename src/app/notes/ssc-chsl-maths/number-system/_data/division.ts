import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_NS_DIVISION_NOTE: SubtopicNote = {
  subtopicName: "Remainders, Factors and Perfect Squares",
  title: "Remainders, Factors and Perfect Squares",
  oneLineDefinition:
    "Every division gives a quotient and a remainder smaller than the divisor, and a number's prime factors tell you how many divisors it has and whether it is a perfect square.",
  whyItMatters:
    "Nine questions in the bank, eight of them EASY: the remainder by a factor of the divisor, the remainder of a power, the multiple nearest a number, how many multiples or perfect squares lie in a range, how many divisors leave a given remainder, which number is not a perfect square, and the last digit of a square root. Each turns into one line once the right fact is in hand, so none needs a long calculation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslnsdv-algorithm",
      name: "The division algorithm and working with remainders",
      intuition:
        "A division packs a number into full groups of the divisor and leaves a few over. If you know only what is left over, you still know a lot: anything the full groups are a multiple of can be ignored, and only the leftover decides the new remainder.",
      definition:
        "- **Division algorithm:** \\(N = d \\times q + r\\), with \\(0 \\le r < d\\). The remainder is always smaller than the divisor.\n" +
        "- **Remainder by a factor:** if \\(N\\) leaves \\(r\\) on division by \\(d\\), and \\(m\\) is a factor of \\(d\\), then \\(N\\) leaves the same remainder as \\(r\\) on division by \\(m\\). This works ONLY when \\(m\\) divides \\(d\\).\n" +
        "- **Replace a number by its remainder:** in a sum, a product or a power, each number may be swapped for its remainder before you calculate.\n" +
        "- **One more than the divisor:** \\((d + 1)^n\\) leaves remainder 1 on division by \\(d\\), for every \\(n\\).\n" +
        "- **One less than the divisor:** \\((d - 1)^n\\) leaves 1 when \\(n\\) is even and \\(d - 1\\) when \\(n\\) is odd.\n" +
        "- **Nearest multiple:** divide to get the remainder \\(r\\). The multiple below is \\(N - r\\), the one above is \\(N + (d - r)\\); pick the closer.",
      formula: {
        label: "Division algorithm and the remainder of a power",
        latex: "N = d \\times q + r,\\ 0 \\le r < d; \\qquad (d + 1)^{n} = d \\times k + 1",
      },
      authoredExample: {
        prompt:
          "A number leaves a remainder of 53 when it is divided by 336. What remainder does it leave when it is divided by 24?",
        steps: [
          "\\(336 = 24 \\times 14\\), so 24 is a factor of 336 and the full groups of 336 leave nothing over on division by 24.",
          "Only the 53 matters: \\(53 = 2 \\times 24 + 5\\).",
          "The remainder is 5. (Check with the number \\(336 + 53 = 389 = 16 \\times 24 + 5\\).)",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt: "What remainder does \\(13^{5} + 2\\) leave when it is divided by 6?",
        steps: [
          "\\(13 = 2 \\times 6 + 1\\), so 13 leaves 1, and \\(13^5\\) leaves \\(1^5 = 1\\).",
          "Add the 2: the remainder is \\(1 + 2 = 3\\), which is less than 6.",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Which multiple of 23 is nearest to 500?", answer: "506 (483 is 17 away, 506 only 6)" },
        { prompt: "A number leaves a remainder of 29 when divided by 120. What remainder does it leave when divided by 12?", answer: "5" },
        { prompt: "What remainder does \\(6^{11}\\) leave when divided by 5?", answer: "1, since 6 is one more than 5" },
        { prompt: "What remainder does \\(9^{7}\\) leave when divided by 10?", answer: "9, since 9 is one less than 10 and 7 is odd" },
      ],
      pyqExampleId: "cc09675f-7267-4cc9-8273-d6ee495589fd",
      traps: [
        {
          title: "Using a divisor that is not a factor",
          body:
            "A remainder on division by 336 settles the remainder by 24, 48 or 112, which divide 336. It says nothing about division by 50, which does not.",
        },
        {
          title: "Leaving a remainder bigger than the divisor",
          body:
            "The remainder must be smaller than the divisor. If the working gives 53 for a division by 24, take out the full 24s: the remainder is 5.",
        },
        {
          title: "Taking the lower multiple out of habit",
          body:
            "The nearest multiple can lie above the number. If the remainder is more than half the divisor, the next multiple up is the closer one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslnsdv-range",
      name: "Counting multiples and perfect squares in a range",
      intuition:
        "To count multiples of 7 up to 200, ask how many full 7s fit in 200. A range is then just one count minus another. Squares are counted the same way, through their roots: count the roots, not the squares.",
      definition:
        "- Multiples of \\(k\\) from 1 to \\(N\\): \\(\\left\\lfloor \\frac{N}{k} \\right\\rfloor\\), the whole part of \\(N \\div k\\).\n" +
        "- Multiples of \\(k\\) from \\(A\\) to \\(B\\), both included: \\(\\left\\lfloor \\frac{B}{k} \\right\\rfloor - \\left\\lfloor \\frac{A - 1}{k} \\right\\rfloor\\).\n" +
        "- 'Strictly between' leaves out the two ends, so drop an end that is itself a multiple.\n" +
        "- **Divisible by several numbers** means a multiple of their LCM: 2, 3 and 4 give 12, not 24. The product is the LCM only when the numbers share no factor.\n" +
        "- **Perfect squares from A to B:** find the smallest whole number whose square is at least A and the largest whose square is at most B. The count is last minus first plus 1.\n" +
        "- **Fast route:** for a short range, just list the multiples. Listing five numbers is quicker than any formula.",
      formula: {
        label: "Multiples of k from A to B",
        latex:
          "\\left\\lfloor \\frac{B}{k} \\right\\rfloor - \\left\\lfloor \\frac{A - 1}{k} \\right\\rfloor, \\qquad \\text{whole numbers from } m \\text{ to } n = n - m + 1",
      },
      authoredExample: {
        prompt: "How many numbers from 100 to 300, both included, are divisible by both 6 and 8?",
        steps: [
          "A number divisible by 6 and 8 is a multiple of their LCM, 24 (not 48).",
          "\\(\\left\\lfloor \\frac{300}{24} \\right\\rfloor = 12\\) and \\(\\left\\lfloor \\frac{99}{24} \\right\\rfloor = 4\\).",
          "\\(12 - 4 = 8\\). (They are 120, 144, 168, 192, 216, 240, 264 and 288.)",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "How many perfect squares lie from 500 to 1500, both included?",
        steps: [
          "\\(22^2 = 484\\) is too small and \\(23^2 = 529\\), so the first root is 23.",
          "\\(38^2 = 1444\\) and \\(39^2 = 1521\\) is too big, so the last root is 38.",
          "Count: \\(38 - 23 + 1 = 16\\).",
        ],
        answer: "16",
      },
      practiceSet: [
        { prompt: "How many multiples of 7 lie from 1 to 200?", answer: "28 (the last is 196)" },
        { prompt: "How many numbers strictly between 50 and 90 are divisible by 9?", answer: "4: 54, 63, 72 and 81" },
        { prompt: "How many perfect squares lie from 1 to 400, both included?", answer: "20" },
        { prompt: "What is the smallest natural number divisible by 4, 6 and 10?", answer: "60, their LCM" },
      ],
      pyqExampleId: "9e3f95ed-9d55-4477-b2d8-82eaa108c81a",
      traps: [
        {
          title: "Multiplying the divisors instead of taking the LCM",
          body:
            "Divisible by 4 and by 6 means a multiple of 12, not 24. The product gives the right answer only when the numbers share no factor, as 4 and 9 do.",
        },
        {
          title: "Losing one in the count",
          body:
            "From 23 to 38 there are 16 whole numbers, not 15. Counting both ends means last minus first PLUS 1.",
        },
        {
          title: "Counting the ends of a 'between' range",
          body:
            "Strictly between 30 and 60, the multiples of 10 are 40 and 50 only. The 30 and the 60 are ends, so they are left out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslnsdv-factors",
      name: "Prime factorisation: divisors and perfect squares",
      intuition:
        "Once a number is written as a product of prime powers, every divisor is just a choice of how much of each prime to take. And a perfect square is a number whose primes all come in pairs, so an odd power anywhere rules it out at once.",
      definition:
        "- Write \\(N = p^a \\times q^b \\times r^c\\) with \\(p, q, r\\) prime. Then \\(N\\) has \\((a + 1)(b + 1)(c + 1)\\) divisors, counting 1 and \\(N\\).\n" +
        "- \\(N\\) is a **perfect square** exactly when every power \\(a, b, c\\) is even, and a **perfect cube** when every power is a multiple of 3.\n" +
        "- **'n divides N and leaves remainder r':** then \\(n\\) divides \\(N - r\\) and \\(n > r\\). Count the divisors of \\(N - r\\) and drop those not bigger than \\(r\\).\n" +
        "- **Last digits of squares:** a square ends only in 0, 1, 4, 5, 6 or 9, never in 2, 3, 7 or 8.\n" +
        "- **Last digit of a square root:** a square ending in 1 has a root ending in 1 or 9; in 4, a root ending in 2 or 8; in 9, in 3 or 7; in 6, in 4 or 6; in 5, in 5.\n" +
        "- **Fast route for a square root:** fix the tens between two round squares, use the last digit for the two choices, then compare with the square of the 5 between them. For 7056: \\(80^2 = 6400\\) and \\(90^2 = 8100\\), it ends in 6 so the root is 84 or 86, and \\(85^2 = 7225\\) is above 7056, so the root is 84.",
      formula: {
        label: "Number of divisors from the prime powers",
        latex: "N = p^{a} q^{b} r^{c} \\Rightarrow \\text{number of divisors} = (a + 1)(b + 1)(c + 1)",
      },
      authoredExample: {
        prompt: "How many divisors does 360 have, and is 360 a perfect square?",
        steps: [
          "\\(360 = 8 \\times 45 = 2^3 \\times 3^2 \\times 5\\).",
          "Divisors: \\((3 + 1)(2 + 1)(1 + 1) = 4 \\times 3 \\times 2 = 24\\).",
          "The powers 3 and 1 are odd, so 360 is not a perfect square.",
        ],
        answer: "24 divisors; not a perfect square",
      },
      selfCheckExample: {
        prompt: "Find the square root of 5329.",
        steps: [
          "\\(70^2 = 4900\\) and \\(80^2 = 6400\\), so the root is in the seventies.",
          "5329 ends in 9, so the root ends in 3 or 7: 73 or 77.",
          "\\(75^2 = 5625\\) is above 5329, so the root is below 75: it is 73.",
        ],
        answer: "73",
      },
      practiceSet: [
        { prompt: "How many divisors does 72 have?", answer: "12, since \\(72 = 2^3 \\times 3^2\\)" },
        { prompt: "Can a perfect square end in the digit 7?", answer: "No" },
        { prompt: "Is \\(2^{4} \\times 3^{2} \\times 7^{2}\\) a perfect square?", answer: "Yes: every power is even" },
        { prompt: "When 100 is divided by a natural number n, the remainder is 4. How many values can n take?", answer: "8: the divisors of 96 bigger than 4" },
      ],
      pyqExampleId: "47a1ae8c-e060-4c20-98c8-ccdf0c3bdf4d",
      traps: [
        {
          title: "Forgetting the 1 in each bracket",
          body:
            "\\(2^3\\) has four divisors (1, 2, 4, 8), not three. Each power gives one more choice than its size, because taking none of that prime is also a choice.",
        },
        {
          title: "Counting divisors that are too small",
          body:
            "A divisor that leaves remainder 4 must be bigger than 4. When 100 leaves remainder 4, the divisors 1, 2, 3 and 4 of 96 do not count.",
        },
        {
          title: "Trusting the last digit alone",
          body:
            "A last digit of 2, 3, 7 or 8 rules a square out, but a good last digit proves nothing: 46 ends in 6 and is not a square. Check the prime powers or bracket it between squares.",
        },
      ],
    },
  ],
};
