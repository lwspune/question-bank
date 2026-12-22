import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RSE_ALPHANUMERIC_NOTE: SubtopicNote = {
  subtopicName: "Alphanumeric and Pattern Series",
  title: "Alphanumeric and Pattern Series",
  oneLineDefinition:
    "A term like FT93 is two letter series and one number series packed together: pull them apart, solve each with the methods of the earlier pages, and put the answer back together.",
  whyItMatters:
    "Sixteen questions, fifteen of them from the 2025 shifts, and half of them MODERATE. In nine, the letters and the number each follow a step rule of their own (one of these asks which term is wrong). In seven, the number belongs to a well-known family: squares or cubes of primes, plain cubes, or the Fibonacci numbers. Nothing here is new; it is every earlier page used at once.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrseal-split",
      name: "Letters and number as separate series",
      intuition:
        "RW20 looks frightening, but it is just R, then W, then 20. Follow the first letters down the list, then the second letters, then the numbers. Each part is a series you already know how to solve, and the options usually let you skip at least one part.",
      definition:
        "- **Split every term** into its first letter, second letter (if any) and number. Each part is its own series.\n" +
        "- **Letters:** use place numbers and going round past Z, as on the first page.\n" +
        "- **Numbers:** differences, then multiplying, then squares and cubes, as on the number pages. A ×1.5 step and a ×2 + 1 step both turn up.\n" +
        "- **Fast route:** look at the options before you solve. If they all have different numbers, the number alone gives the answer; if two share the number, one letter column settles it.\n" +
        "- **Wrong-term questions:** check each part separately; the term that breaks any one part is the wrong one, even if its other parts are fine.",
      authoredExample: {
        prompt: "What comes next: CM12, FK24, II48, LG96, ?",
        steps: [
          "First letters C, F, I, L are 3, 6, 9, 12: step +3, so next is 15, O.",
          "Second letters M, K, I, G are 13, 11, 9, 7: step \\(-2\\), so next is 5, E.",
          "Numbers 12, 24, 48, 96 double: next is 192.",
        ],
        answer: "OE192",
      },
      selfCheckExample: {
        prompt: "Fill the gap: B5, E9, ?, K17, N21",
        steps: [
          "Letters B, E, ?, K, N are 2, 5, ?, 11, 14: step +3, so the gap is 8, H.",
          "Numbers 5, 9, ?, 17, 21 rise by 4, so the gap is 13.",
        ],
        answer: "H13",
      },
      practiceSet: [
        { prompt: "What comes next: A2, C4, E6, G8, ?", answer: "I10", method: "Letters move 2 forward and the number goes up by 2." },
        { prompt: "What comes next: ZA10, YC20, XE30, ?", answer: "WG40", method: "First letters go back 1, second letters go forward 2, numbers rise by 10." },
        { prompt: "What comes next: PK7, RM14, TO28, ?", answer: "VQ56", method: "Both letters move 2 forward; the number doubles." },
        { prompt: "Which term is wrong in the series D3, G6, J9, L12, P15?", answer: "L12", method: "The letters should move 3 each time: D, G, J, M, P. The numbers are all fine, so L12 should be M12." },
      ],
      pyqExampleId: "04baa5ac-2d85-4fa9-8a57-db2632035432",
      traps: [
        {
          title: "Solving every part when one part decides",
          body:
            "If all four options carry different numbers, the number series alone gives the answer. Working out both letter columns as well is time you do not have at about 36 seconds a question.",
        },
        {
          title: "Checking only the numbers in a wrong-term question",
          body:
            "In a letter-number series the mistake can sit in a letter while every number is correct. Check each letter column too before you decide no term is broken.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrseal-families",
      name: "Famous number families inside letter terms",
      intuition:
        "Often the letters do something simple while the number does something you should recognise on sight: the squares of the primes, the cubes, or the Fibonacci numbers. Spot the family and the question is over.",
      definition:
        "- **Squares of primes:** 4, 9, 25, 49, 121, 169 (the squares of 2, 3, 5, 7, 11, 13).\n" +
        "- **Cubes of primes:** 8, 27, 125, 343, 1331.\n" +
        "- **Squares of even numbers:** 4, 16, 36, 64, 100.\n" +
        "- **Fibonacci numbers:** 1, 1, 2, 3, 5, 8, 13, 21, 34, each the sum of the two before. Their squares (1, 1, 4, 9, 25, 64, 169) turn up too.\n" +
        "- **The letters:** usually a fixed step (Z, Y, X or Z, X, V), letters that take turns (A, B, A, B), or steps that grow by one (A, C, F, J).",
      authoredExample: {
        prompt: "What comes next: C1, E4, G9, I16, ?",
        steps: [
          "Letters C, E, G, I move 2 forward, so next is K.",
          "Numbers 1, 4, 9, 16 are the squares of 1 to 4, so next is \\(5^2 = 25\\).",
        ],
        answer: "K25",
      },
      selfCheckExample: {
        prompt: "What comes next: Z2, X3, V5, T7, ?",
        steps: [
          "Letters go back 2: Z, X, V, T, so next is R.",
          "Numbers 2, 3, 5, 7 are the primes, so next is 11.",
        ],
        answer: "R11",
      },
      practiceSet: [
        { prompt: "What comes next: M1, N8, O27, ?", answer: "P64", method: "Letters move 1 forward; the numbers are the cubes 1, 8, 27, then 64." },
        { prompt: "What comes next: A2, B3, C5, D8, E13, ?", answer: "F21", method: "Each number is the sum of the two before it: \\(8 + 13 = 21\\)." },
        { prompt: "What comes next: K4, L9, M25, N49, ?", answer: "O121", method: "Numbers are the squares of the primes 2, 3, 5, 7, so next is \\(11^2\\)." },
      ],
      pyqExampleId: "19922874-1859-4a68-ade8-e451333c3688",
      traps: [
        {
          title: "Confusing squares with squares of primes",
          body:
            "4, 9, 25 skips 16, so it is not the plain squares. It is the squares of 2, 3, 5, and the next term is 49, not 36.",
        },
        {
          title: "Adding the wrong pair in a Fibonacci series",
          body:
            "In 2, 3, 5, 8, 13 each term is the sum of the two terms just before it. The next is \\(8 + 13 = 21\\), not \\(13 + 1\\) or \\(2 \\times 13\\).",
        },
      ],
    },
  ],
};
