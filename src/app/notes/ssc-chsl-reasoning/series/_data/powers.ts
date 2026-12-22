import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RSE_POWERS_NOTE: SubtopicNote = {
  subtopicName: "Squares, Cubes and Primes",
  title: "Squares, Cubes and Primes",
  oneLineDefinition:
    "Some series are built from numbers you should know on sight: squares, cubes and primes, either as the terms themselves or as the gaps between them.",
  whyItMatters:
    "Eighteen questions, fifteen of them from the 2025 shifts. In eleven the terms are squares or cubes, often with a small number added, taken away or halved. In three the gaps are squares or cubes, and four are built on the prime numbers, three of them as pairs of numbers. Knowing the tables by heart turns every one of these into a few seconds' work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrsepo-terms",
      name: "Terms that sit on a square or a cube",
      intuition:
        "If you see 121, 169 or 343, a bell should ring before you do any arithmetic. And when a term is just next to such a number (99 is one less than 100), the series is usually that family moved up or down by a fixed amount.",
      definition:
        "- **Squares to know:** \\(11^2 = 121\\), \\(12^2 = 144\\), \\(13^2 = 169\\), \\(14^2 = 196\\), \\(15^2 = 225\\), \\(16^2 = 256\\), \\(17^2 = 289\\), \\(18^2 = 324\\), \\(19^2 = 361\\), \\(20^2 = 400\\), \\(25^2 = 625\\).\n" +
        "- **Cubes to know:** 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000, 1331, 1728, 2197, 2744, 3375 (the cubes of 1 to 15).\n" +
        "- **Near a power:** take the nearest square or cube from each term. If what is left is the same every time (+2, \\(-1\\)) or is the counting number itself (\\(n^3 + n\\)), you have the rule.\n" +
        "- **Fractions:** if every term has the same bottom number, solve the top numbers alone.\n" +
        "- **A useful check:** the gaps between consecutive squares are the odd numbers 3, 5, 7, 9, so squares and odd gaps go together.",
      formula: {
        label: "Gap between two consecutive squares",
        latex: "(n + 1)^2 - n^2 = 2n + 1",
        symbols: [{ symbol: "\\(n\\)", meaning: "any counting number" }],
      },
      authoredExample: {
        prompt: "What comes next: 3, 10, 29, 66, ?",
        steps: [
          "Nearest cubes: 1, 8, 27, 64. Each term is 2 more.",
          "So the terms are \\(n^3 + 2\\) for n = 1, 2, 3, 4.",
          "Next: \\(5^3 + 2 = 125 + 2 = 127\\).",
        ],
        answer: "127",
      },
      selfCheckExample: {
        prompt: "Fill the gap: 48, 63, ?, 99, 120",
        steps: [
          "48, 63, 99 and 120 are one less than 49, 64, 100 and 121.",
          "These are \\(7^2, 8^2, 10^2, 11^2\\), so the gap is \\(9^2 - 1 = 80\\).",
        ],
        answer: "80",
      },
      practiceSet: [
        { prompt: "What comes next: 121, 144, 169, 196, ?", answer: "225", method: "The squares of 11, 12, 13, 14, so next is \\(15^2\\)." },
        { prompt: "What comes next: 2, 9, 28, 65, ?", answer: "126", method: "Each term is a cube plus 1: \\(5^3 + 1 = 126\\)." },
        { prompt: "Which of these is not a perfect cube: 343, 512, 900, 1000?", answer: "900", method: "343, 512 and 1000 are the cubes of 7, 8 and 10; 900 is \\(30^2\\), a square." },
        { prompt: "What comes next: 1/3, 8/3, 27/3, ?", answer: "64/3", method: "The top numbers are the cubes 1, 8, 27, so next is 64 over the same 3." },
        { prompt: "What comes next: 0, 6, 24, 60, ?", answer: "120", method: "Each term is \\(n^3 - n\\): \\(125 - 5 = 120\\)." },
      ],
      pyqExampleId: "b9433f3f-a23e-4dc7-bb9c-543406149e6d",
      traps: [
        {
          title: "Missing a square hidden by a small change",
          body:
            "24, 35, 48 do not look like squares, but they are 25, 36, 49 minus 1. Whenever terms sit just beside known squares or cubes, test the family before you try differences.",
        },
        {
          title: "Squaring the wrong thing",
          body:
            "12, 27, 48, 75 are 3 times the squares 4, 9, 16, 25, so the next is \\(3 \\times 36 = 108\\). They are not squares of 3n. Divide out a common factor first and the squares appear.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsepo-gaps",
      name: "Gaps that are squares or cubes",
      intuition:
        "Sometimes the terms are ordinary numbers and the gaps between them carry the pattern. If the gaps read 4, 9, 16 or 1, 8, 27, the next gap is the next square or cube.",
      definition:
        "- **Write the differences first**, as on the differences page.\n" +
        "- **Recognise the gap family:** 1, 4, 9, 16, 25 are squares; 9, 25, 49 are squares of odd numbers; 1, 8, 27, 64 are cubes.\n" +
        "- **Falling series:** the gaps may be taken away, so 500 to 499 to 491 is \\(-1, -8\\), the cubes again.\n" +
        "- **A second-difference clue:** gaps of 1, 4, 9, 16 rise by 3, 5, 7, which are odd numbers. If you see odd second differences, think squares.",
      authoredExample: {
        prompt: "What comes next: 10, 14, 23, 39, 64, ?",
        steps: [
          "Gaps: 4, 9, 16, 25. These are \\(2^2, 3^2, 4^2, 5^2\\).",
          "The next gap is \\(6^2 = 36\\).",
          "\\(64 + 36 = 100\\).",
        ],
        answer: "100",
      },
      selfCheckExample: {
        prompt: "What comes next: 500, 499, 491, 464, ?",
        steps: [
          "Drops: 1, 8, 27, the cubes of 1, 2, 3.",
          "The next drop is \\(4^3 = 64\\): \\(464 - 64 = 400\\).",
        ],
        answer: "400",
      },
      practiceSet: [
        { prompt: "What comes next: 2, 3, 7, 16, 32, ?", answer: "57", method: "Gaps 1, 4, 9, 16 are squares; the next gap is 25." },
        { prompt: "What comes next: 5, 6, 14, 41, ?", answer: "105", method: "Gaps 1, 8, 27 are cubes; the next gap is 64." },
      ],
      pyqExampleId: "6f1c59f1-9933-4617-acc3-dc5c5f700623",
      traps: [
        {
          title: "Expecting square gaps to rise evenly",
          body:
            "Gaps of 1, 4, 9, 16 rise by 3, 5, 7, so they fail the equal-second-difference test. That is not a dead end: odd second differences are the sign of square gaps.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsepo-primes",
      name: "Prime numbers and pairs of numbers",
      intuition:
        "Primes are the numbers with no factors but 1 and themselves, and they have no neat gap rule, which is exactly why SSC uses them. If the gaps look random but every term is odd and hard to divide, list the primes.",
      definition:
        "- **Primes under 50:** 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.\n" +
        "- **Odd numbers that are not prime:** 9, 15, 21, 25, 27, 33, 35, 39, 45, 49. These are the usual wrong options. And 1 is not a prime.\n" +
        "- **Pairs like (3, 9):** read the first numbers as one series and the second numbers as another. Each can be its own family: a prime with its square, a square with a prime, or a prime with a step series.\n" +
        "- **Order inside a pair matters:** an option with the right two numbers the wrong way round is wrong.",
      authoredExample: {
        prompt: "What comes next: 13, 17, 19, 23, ?",
        steps: [
          "The gaps 4, 2, 4 follow no easy rule, and every term is prime.",
          "These are the primes after 11 in order: 13, 17, 19, 23.",
          "The next prime is 29 (24 to 28 all have factors).",
        ],
        answer: "29",
      },
      selfCheckExample: {
        prompt: "Fill the gap: (2, 8), (3, 27), (5, 125), ?, (11, 1331)",
        steps: [
          "First numbers 2, 3, 5, ?, 11 are primes, so the gap is 7.",
          "Each second number is the cube of the first: \\(7^3 = 343\\).",
        ],
        answer: "(7, 343)",
      },
      practiceSet: [
        { prompt: "What is the next prime number after 31?", answer: "37", method: "32, 34, 36 are even, 33 is 3 times 11 and 35 is 5 times 7." },
        { prompt: "Fill the gap: (1, 3), (4, 5), (9, 7), ?, (25, 11)", answer: "(16, 9)", method: "First numbers are the squares 1, 4, 9, 16, 25; second numbers are the odd numbers 3, 5, 7, 9, 11." },
        { prompt: "Which of these is a prime number: 27, 29, 33, 39?", answer: "29", method: "27 is 3 times 9, 33 is 3 times 11, 39 is 3 times 13." },
      ],
      pyqExampleId: "d01a902d-747d-497d-85e8-fec042476f27",
      traps: [
        {
          title: "Counting an odd number as prime",
          body:
            "After 7 comes 11, not 9, because 9 is 3 times 3. Options built on 9, 15, 21 or 27 catch students who treat every odd number as prime.",
        },
        {
          title: "Accepting a pair the wrong way round",
          body:
            "If the pattern gives (64, 17), the option (17, 64) holds the same numbers but is wrong. Check which number belongs in which place.",
        },
      ],
    },
  ],
};
