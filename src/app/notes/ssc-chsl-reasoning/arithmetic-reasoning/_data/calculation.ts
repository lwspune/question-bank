import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RAR_CALCULATION_NOTE: SubtopicNote = {
  subtopicName: "Calculation and Number Facts",
  title: "Calculation and Number Facts",
  oneLineDefinition:
    "Settle number questions with three tools: divide by the product of two primes, build an LCM from prime powers, and work any sum in the order brackets, powers, times and divide, then add and take away.",
  whyItMatters:
    "Eight questions, all EASY and all from the 2025 shifts. Two ask which number or pair is divisible by two primes at once, two ask about primes or an LCM, and four are plain working: one substitution, one decimal sum, a decimal written as a fraction and one length taken from another. Each should take under twenty seconds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrarca-divisible",
      name: "Divisible by two numbers at once",
      intuition:
        "A number that 13 goes into and 17 goes into must hold both as factors. Since 13 and 17 share nothing, it holds 221 as a factor. So you test one division, not two.",
      definition:
        "- **Co-prime test:** when the two divisors share no factor (13 and 17, 11 and 13, 3 and 5), a number divisible by both is divisible by their product.\n" +
        "- **When they share a factor:** use the LCM, not the product. A number divisible by 4 and 6 need only be divisible by 12, not 24.\n" +
        "- **Fast route:** write the first few multiples of the product and look for them in the options. For 11 and 13 that is 143, 286, 429, 572; for 13 and 17 it is 221, 442, 663, 884.\n" +
        "- **Useful product:** \\(7 \\times 11 \\times 13 = 1001\\), so any number of the form abcabc is divisible by all three.\n" +
        "- **For a pair of numbers:** both must pass. Test the number that appears in two options first; if it fails, both those options go.",
      formula: {
        label: "Divisible by both when the divisors share no factor",
        latex: "\\text{HCF}(a, b) = 1 \\;\\Rightarrow\\; \\text{divisible by } a \\text{ and } b \\text{ means divisible by } ab",
        symbols: [
          { symbol: "\\(a, b\\)", meaning: "the two divisors named in the question" },
          { symbol: "HCF", meaning: "highest common factor" },
        ],
      },
      authoredExample: {
        prompt: "Which of these numbers is divisible by both 7 and 11: 462, 506, 594, 638?",
        steps: [
          "7 and 11 share no factor, so the number must be a multiple of \\(7 \\times 11 = 77\\).",
          "Multiples of 77: 385, 462, 539, 616.",
          "Only 462 is in the list (\\(462 = 6 \\times 77\\)).",
        ],
        answer: "462",
      },
      selfCheckExample: {
        prompt: "Which pair has both numbers divisible by 3 and by 5: (45, 70), (60, 105), (75, 92), (30, 128)?",
        steps: [
          "3 and 5 share no factor, so each number must be a multiple of 15.",
          "70, 92 and 128 are not multiples of 15, which rules out three pairs.",
          "\\(60 = 4 \\times 15\\) and \\(105 = 7 \\times 15\\).",
        ],
        answer: "(60, 105)",
      },
      practiceSet: [
        { prompt: "Which of 238, 255, 289, 323 is divisible by both 2 and 17?", answer: "238", method: "It must be an even multiple of 17, a multiple of 34: \\(238 = 7 \\times 34\\). The other three are odd." },
        { prompt: "What is the smallest three-digit number divisible by both 9 and 11?", answer: "198", method: "9 and 11 share no factor, so use multiples of 99: 99 has two digits, \\(2 \\times 99 = 198\\)." },
        { prompt: "What is the smallest number divisible by both 4 and 6?", answer: "12", method: "4 and 6 share the factor 2, so take their LCM, 12, not the product 24." },
        { prompt: "Is 2002 divisible by 7, 11 and 13?", answer: "Yes", method: "\\(2002 = 2 \\times 1001 = 2 \\times 7 \\times 11 \\times 13\\)." },
      ],
      pyqExampleId: "032b26ea-01b3-4c39-b25e-fccf11301ac3",
      traps: [
        {
          title: "Multiplying divisors that share a factor",
          body:
            "Divisible by 6 and by 9 does not mean divisible by 54. The two share a 3, so the test is the LCM, 18: the number 36 passes both and is not a multiple of 54.",
        },
        {
          title: "Checking only one number of a pair",
          body:
            "When the options are pairs, a pair counts only if both its numbers pass. A pair with one good number and one near miss, such as 286 next to 287 when the test is 143, is the usual wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrarca-primes",
      name: "Primes, composites and the LCM",
      intuition:
        "Every whole number above 1 is either prime or built from primes. Once you write numbers as prime powers, the LCM is just the biggest power of each prime that appears.",
      definition:
        "- **Prime:** exactly two factors, 1 and itself. 2 is the only even prime. 1 is neither prime nor composite.\n" +
        "- **Composite:** more than two factors. The smallest composite is 4; the smallest odd composite is 9, because 3, 5 and 7 are prime.\n" +
        "- **Primes under 30:** 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.\n" +
        "- **LCM:** write each number as prime powers and take the highest power of every prime. **HCF:** take the lowest power of the primes they share.\n" +
        "- **Two numbers only:** HCF times LCM equals the product of the two numbers. This fails for three numbers.\n" +
        "- **Fast route:** the LCM is a multiple of the largest number, so try the largest number's multiples in turn until all the others divide it.",
      formula: {
        label: "HCF and LCM of two numbers",
        latex: "\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b",
        symbols: [
          { symbol: "\\(a, b\\)", meaning: "the two numbers" },
          { symbol: "LCM", meaning: "least common multiple" },
        ],
      },
      authoredExample: {
        prompt: "Find the LCM of 8, 12 and 18.",
        steps: [
          "\\(8 = 2^3\\), \\(12 = 2^2 \\times 3\\), \\(18 = 2 \\times 3^2\\).",
          "Highest power of 2 is \\(2^3\\); highest power of 3 is \\(3^2\\).",
          "LCM \\(= 8 \\times 9 = 72\\). Check by the fast route: 18 and 36 fail for 8, 54 fails too, 72 works for all three.",
        ],
        answer: "72",
      },
      selfCheckExample: {
        prompt: "What is the product of the largest one-digit prime and the smallest two-digit prime?",
        steps: [
          "The one-digit primes are 2, 3, 5 and 7, so the largest is 7.",
          "10 is composite and 11 is prime, so the smallest two-digit prime is 11.",
          "\\(7 \\times 11 = 77\\).",
        ],
        answer: "77",
      },
      practiceSet: [
        { prompt: "What is the LCM of 10, 15 and 20?", answer: "60", method: "Multiples of 20: 20, 40, 60. Only 60 is also divisible by 15." },
        { prompt: "What is the HCF of 24 and 36?", answer: "12", method: "\\(24 = 2^3 \\times 3\\), \\(36 = 2^2 \\times 3^2\\); lowest shared powers give \\(2^2 \\times 3 = 12\\)." },
        { prompt: "Two numbers have HCF 6 and LCM 72. One of them is 18. What is the other?", answer: "24", method: "\\(6 \\times 72 = 432\\), and \\(432 \\div 18 = 24\\)." },
        { prompt: "What is the sum of all prime numbers between 10 and 20?", answer: "60", method: "11, 13, 17 and 19 are the primes there: \\(11 + 13 + 17 + 19 = 60\\)." },
      ],
      pyqExampleId: "f9d90cf4-5e56-49a2-898a-9fec13af289b",
      traps: [
        {
          title: "Counting 1 as a prime",
          body:
            "1 has only one factor, so it is not prime. The smallest prime is 2, and a question about the smallest prime always means 2.",
        },
        {
          title: "Taking 15 as the smallest odd composite",
          body:
            "9 has the factors 1, 3 and 9, so it is composite and smaller than 15. Run through 3, 5, 7, 9 before you answer.",
        },
        {
          title: "Using HCF times LCM on three numbers",
          body:
            "For 2, 3 and 4 the HCF is 1 and the LCM is 12, but the product is 24. The product rule holds for exactly two numbers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrarca-working",
      name: "Decimals, fractions and the order of working",
      intuition:
        "These questions test care, not ideas. The marks are lost by adding before multiplying, by dropping a minus sign, or by stopping one step short of the simplest fraction.",
      definition:
        "- **Order of working:** brackets, then powers, then multiply and divide from left to right, then add and take away from left to right.\n" +
        "- **Substituting a negative:** put the value in brackets. With \\(p = -3\\), \\(p^2 = (-3)^2 = 9\\), a positive number.\n" +
        "- **Decimal to fraction:** write the digits over 10, 100 or 1000 (one zero for each decimal place), then divide top and bottom by their HCF.\n" +
        "- **Fractions to know by sight:** 0.25 is 1/4, 0.75 is 3/4, 0.2 is 1/5, 0.125 is 1/8, 0.05 is 1/20.\n" +
        "- **Fast route:** when the question says simplest form, strike out any option with a decimal inside it or a top and bottom that still share a factor.",
      formula: {
        label: "Two digits after the point",
        latex: "0.ab = \\frac{ab}{100} \\qquad (-a)^2 = a^2",
        symbols: [
          { symbol: "\\(ab\\)", meaning: "the two digits after the decimal point, read as one number" },
        ],
      },
      authoredExample: {
        prompt: "If a = \\(-2\\) and b = 5, find the value of \\(3a^2 + 2b - 7\\).",
        steps: [
          "\\(a^2 = (-2)^2 = 4\\), so \\(3a^2 = 12\\).",
          "\\(2b = 10\\).",
          "\\(12 + 10 - 7 = 15\\).",
        ],
        answer: "15",
      },
      selfCheckExample: {
        prompt: "Write 0.36 as a fraction in its simplest form.",
        steps: [
          "\\(0.36 = \\frac{36}{100}\\).",
          "The HCF of 36 and 100 is 4, so divide both by 4.",
        ],
        answer: "9/25",
      },
      practiceSet: [
        { prompt: "Find the value of \\(1.5 \\times 6.4 - 2.6 + 3.2\\).", answer: "10.2", method: "Multiply first: \\(1.5 \\times 6.4 = 9.6\\). Then \\(9.6 - 2.6 = 7\\) and \\(7 + 3.2 = 10.2\\)." },
        { prompt: "If x = \\(-4\\), find the value of \\(x^2 - 3x\\).", answer: "28", method: "\\((-4)^2 = 16\\) and \\(-3 \\times (-4) = 12\\), so \\(16 + 12 = 28\\)." },
        { prompt: "Write 0.625 as a fraction in its simplest form.", answer: "5/8", method: "\\(\\frac{625}{1000}\\); divide both by 125." },
        { prompt: "A rope is 12 metres long and 3.75 metres are cut off. How much rope is left?", answer: "8.25 metres", method: "Line up the points: \\(12.00 - 3.75 = 8.25\\)." },
      ],
      pyqExampleId: "318076e2-21b3-47d0-ae60-98bf2c620fde",
      traps: [
        {
          title: "Squaring a negative into a negative",
          body:
            "With p = \\(-3\\), \\(p^2\\) is \\((-3)^2 = 9\\), not \\(-9\\). Put the value in brackets before you square it.",
        },
        {
          title: "Adding before multiplying",
          body:
            "In \\(4 + 2 \\times 5\\), the multiplication comes first, giving 14. Working left to right gives 30, which is often one of the options.",
        },
        {
          title: "Stopping at a fraction that is not simplest",
          body:
            "45/100 equals 0.45, but it is not in simplest form while 45 and 100 still share 5. The simplest form is 9/20.",
        },
      ],
    },
  ],
};
