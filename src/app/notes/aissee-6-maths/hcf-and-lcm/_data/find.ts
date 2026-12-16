import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_HL_FIND_NOTE: SubtopicNote = {
  subtopicName: "Finding HCF and LCM",
  title: "Finding HCF and LCM",
  oneLineDefinition:
    "The HCF is the biggest number that divides all the given numbers exactly; the LCM is the smallest number that all of them divide exactly.",
  whyItMatters:
    "Seven of the 12 questions are on this page, four EASY and three MODERATE. Two find an HCF or an LCM straight away, four are \"greatest length\" or \"biggest pack\" problems solved by the HCF, and one finds the least number that leaves the same remainder, solved by the LCM.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6hlfi-find",
      name: "Finding the HCF and the LCM",
      intuition:
        "Break each number into primes, like taking a toy apart into its pieces. The HCF is built from the pieces every number shares; the LCM is built from enough pieces to make every number.",
      definition:
        "- **Prime factors**: write each number as a product of primes, such as 36 = 2 × 2 × 3 × 3.\n" +
        "- **HCF** (Highest Common Factor): multiply the primes **common to all** the numbers, each taken the **fewest** times it appears.\n" +
        "- **LCM** (Lowest Common Multiple): multiply **every** prime that appears, each taken the **most** times it appears in any one number.\n" +
        "- Quick way for an HCF: try a big common factor. If the numbers left over share no factor, that factor is the HCF.\n" +
        "- The HCF is never bigger than the smallest number; the LCM is never smaller than the largest. If one number divides another, it adds nothing to the LCM.",
      authoredExample: {
        prompt: "Find the HCF and the LCM of 36 and 60.",
        steps: [
          "\\(36 = 2 \\times 2 \\times 3 \\times 3\\) and \\(60 = 2 \\times 2 \\times 3 \\times 5\\).",
          "HCF: common primes, fewest times: \\(2 \\times 2 \\times 3 = 12\\).",
          "LCM: every prime, most times: \\(2 \\times 2 \\times 3 \\times 3 \\times 5 = 180\\).",
        ],
        answer: "HCF 12, LCM 180",
      },
      selfCheckExample: {
        prompt: "Find the LCM of 4, 6 and 10.",
        steps: ["4 = 2 × 2, 6 = 2 × 3, 10 = 2 × 5; take 2 × 2 × 3 × 5."],
        answer: "60",
      },
      practiceSet: [
        { prompt: "Find the HCF of 48 and 72.", answer: "24" },
        { prompt: "Find the LCM of 6, 8 and 12.", answer: "24" },
        { prompt: "Find the HCF of 84, 126 and 210.", answer: "2 × 3 × 7 = 42" },
        { prompt: "Find the LCM of 5, 9 and 15.", answer: "45" },
      ],
      pyqExampleId: "baf2e7b3-c517-4fe8-afc0-5d6482d8234b",
      traps: [
        {
          title: "Multiplying the numbers to get the LCM",
          body: "The LCM of 3, 4 and 9 is 36, not 3 × 4 × 9 = 108. The 3 is already inside 9, so it adds nothing.",
        },
        {
          title: "An HCF bigger than the numbers",
          body: "The HCF divides every number, so it can be no bigger than the smallest one. If yours is bigger, you found a multiple, not a factor.",
        },
        {
          title: "Stopping at a common factor that is not the highest",
          body: "6 divides 90 and 150, but so does 30. After dividing by a common factor, check that the numbers left share nothing more.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6hlfi-hcfword",
      name: "Greatest length and biggest pack",
      intuition:
        "A tape that measures 240 cm and 300 cm exactly must fit into both a whole number of times, so its length divides both. Of all such lengths, the question wants the longest: that is the HCF.",
      definition:
        "- Words like **greatest, longest, largest, maximum** with \"divides\", \"measures exactly\" or \"equal packs\" mean the **HCF**.\n" +
        "- Change all lengths to the **same unit** first, usually cm (7.5 m = 750 cm), so there are no decimals.\n" +
        "- **Number of pieces** = each length ÷ the HCF, added up.\n" +
        "- Packs of **one colour only** with the same number in each: the pack size divides each colour's count, so the biggest pack is the HCF of the counts.",
      formula: {
        label: "Greatest length",
        latex: "\\text{greatest length} = \\text{HCF of the lengths}",
        symbols: [
          { symbol: "lengths", meaning: "all the lengths, in the same unit" },
        ],
      },
      authoredExample: {
        prompt: "Three ropes 4.2 m, 5.6 m and 7 m long are cut into pieces all of the same, greatest possible length. How long is each piece, and how many pieces are there?",
        steps: [
          "In cm: 420, 560 and 700.",
          "\\(420 = 140 \\times 3\\), \\(560 = 140 \\times 4\\), \\(700 = 140 \\times 5\\); 3, 4 and 5 share no factor, so the HCF is 140 cm.",
          "Pieces: \\(3 + 4 + 5 = 12\\).",
        ],
        answer: "140 cm each, 12 pieces",
      },
      selfCheckExample: {
        prompt: "A teacher has 45 pencils and 60 erasers. She makes packs with only one kind of item in each pack and the same number in every pack, as many as possible in each. How many items are in each pack?",
        steps: ["The pack size divides 45 and 60; the biggest such number is their HCF."],
        answer: "15",
      },
      practiceSet: [
        { prompt: "What is the longest tape that measures both 240 cm and 300 cm exactly?", answer: "60 cm" },
        { prompt: "Find the greatest length of tape that measures 6.3 m, 4.5 m and 3.6 m exactly.", answer: "HCF of 630, 450 and 360 = 90 cm" },
        { prompt: "Rice in bags of 75 kg and 120 kg is to be repacked into smaller bags, all of the same weight and as heavy as possible. Find the weight of each small bag.", answer: "15 kg" },
        { prompt: "Two tanks hold 1200 l and 900 l. Find the largest container that fills each tank an exact number of times.", answer: "300 l" },
      ],
      pyqExampleId: "b185876c-ebc6-4c5a-9fdb-8a3c5e3a67dd",
      traps: [
        {
          title: "Using the LCM for a greatest length",
          body: "The greatest length that divides several lengths is their HCF. The LCM is bigger than every length, so it cannot fit into any of them.",
        },
        {
          title: "Leaving metres as decimals",
          body: "7.5 m and 9.5 m are easier as 750 cm and 950 cm. Find the HCF in cm, then give the answer in the unit the question asks for.",
        },
        {
          title: "Giving the number of pieces for the length",
          body: "The HCF is the length of one piece. The number of pieces is each length divided by the HCF, added up. Read which one is asked.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6hlfi-lcmword",
      name: "The least number and things that meet again",
      intuition:
        "Two bells ring every 6 and every 8 minutes. They ring together again when the time is a multiple of both 6 and 8, and the first such time is 24 minutes: the LCM.",
      definition:
        "- Words like **least, smallest, first time together** with \"divisible by\" mean the **LCM**.\n" +
        "- **Least number divisible by** a, b and c = LCM of a, b and c.\n" +
        "- **Least number that leaves the same remainder r** when divided by a, b and c = **LCM + r**.\n" +
        "- Events that repeat every a and every b minutes happen together again after **LCM of a and b** minutes.",
      formula: {
        label: "Least number with a remainder",
        latex: "N = \\text{LCM}(a, b, c) + r",
        symbols: [
          { symbol: "a, b, c", meaning: "the divisors" },
          { symbol: "r", meaning: "the remainder left in every case" },
        ],
      },
      authoredExample: {
        prompt: "Find the least number which, when divided by 12, 15 and 20, leaves a remainder of 5 in each case.",
        steps: [
          "\\(12 = 2 \\times 2 \\times 3\\), \\(15 = 3 \\times 5\\), \\(20 = 2 \\times 2 \\times 5\\), so the LCM is \\(2 \\times 2 \\times 3 \\times 5 = 60\\).",
          "Add the remainder: \\(60 + 5 = 65\\).",
          "Check: \\(65 = 12 \\times 5 + 5 = 15 \\times 4 + 5 = 20 \\times 3 + 5\\).",
        ],
        answer: "65",
      },
      selfCheckExample: {
        prompt: "Two bells ring every 6 minutes and every 8 minutes. They ring together at 9:00 am. When do they next ring together?",
        steps: ["The LCM of 6 and 8 is 24 minutes."],
        answer: "9:24 am",
      },
      practiceSet: [
        { prompt: "Find the least number exactly divisible by 8, 12 and 18.", answer: "72" },
        { prompt: "Find the least number which leaves a remainder of 3 when divided by 4, 6 or 9.", answer: "36 + 3 = 39" },
        { prompt: "Three lights blink every 10, 15 and 20 seconds. They blink together now. After how many seconds do they next blink together?", answer: "60" },
        { prompt: "Find the least number which leaves a remainder of 7 when divided by 10, 15 or 25.", answer: "150 + 7 = 157" },
      ],
      pyqExampleId: "b4200d3a-3cd7-4958-8001-88fa8ec9cdc3",
      traps: [
        {
          title: "Taking away the remainder",
          body: "The number must be a remainder MORE than a common multiple, so add it: LCM + r, not LCM − r.",
        },
        {
          title: "Multiplying the divisors",
          body: "12 × 15 × 20 = 3600 is a common multiple but not the least one. The least is the LCM, 60.",
        },
        {
          title: "Using the HCF for \"least\"",
          body: "A number divisible by several numbers is at least as big as the largest of them, so it comes from the LCM, never the HCF.",
        },
      ],
    },
  ],
};
