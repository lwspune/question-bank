import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_HL_LCM_NOTE: SubtopicNote = {
  subtopicName: "Finding the LCM",
  title: "Finding the LCM",
  oneLineDefinition:
    "The LCM (lowest common multiple) of numbers is the smallest number that all of them divide into exactly.",
  whyItMatters:
    "The busiest page: eight of the sixteen questions, five EASY and three MODERATE. Four find an LCM (of 5, 10, 15, 25; of 20, 48, 45; of 40 and 550; the first two common multiples of 9 and 12), two are things happening together again (church bells, two friends exercising), and two ask for the least number leaving the same remainder.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6hllc-primes",
      name: "LCM by prime factors",
      intuition:
        "Multiples of 4 are 4, 8, 12, 16, ...; multiples of 6 are 6, 12, 18, .... The first number on both lists is 12: the LCM. For bigger numbers, break each into primes and take every prime that appears anywhere, as many times as it appears most.",
      definition:
        "- **Multiple**: a number got by multiplying, such as 9, 18, 27, ... for 9.\n" +
        "- **LCM**: the **lowest** multiple **common** to all the numbers.\n" +
        "- **By prime factors**: the LCM is the product of **every prime** that appears, each to its **highest** power.\n" +
        "- The LCM is never smaller than the largest number.\n" +
        "- **Common multiples** are the multiples of the LCM: LCM, 2 × LCM, 3 × LCM, ....",
      formula: {
        label: "LCM by prime factors",
        latex: "\\text{LCM} = \\text{product of every prime, each to its highest power}",
        symbols: [
          { symbol: "every prime", meaning: "a prime that appears in ANY of the numbers" },
        ],
      },
      authoredExample: {
        prompt: "Find the LCM of 18, 30 and 45.",
        steps: [
          "\\(18 = 2 \\times 3^2\\), \\(30 = 2 \\times 3 \\times 5\\), \\(45 = 3^2 \\times 5\\).",
          "Highest powers: \\(2^1\\), \\(3^2\\), \\(5^1\\).",
          "LCM \\(= 2 \\times 9 \\times 5 = 90\\).",
        ],
        answer: "90",
      },
      selfCheckExample: {
        prompt: "Find the LCM of 6 and 8.",
        steps: ["Multiples of 8: 8, 16, 24; 24 is the first one 6 also divides."],
        answer: "24",
      },
      practiceSet: [
        { prompt: "Find the LCM of 12 and 15.", answer: "60" },
        { prompt: "Find the LCM of 4, 6 and 10.", answer: "60" },
        { prompt: "Find the sum of the first two common multiples of 6 and 10.", answer: "30 + 60 = 90" },
        { prompt: "Find the smallest number that 8, 12 and 20 all divide exactly.", answer: "120" },
      ],
      pyqExampleId: "7bcfd98b-e498-48bf-a8e8-cd743c6787fe",
      traps: [
        {
          title: "Multiplying all the numbers together",
          body: "The product is a common multiple but usually not the LOWEST. 9 × 12 = 108, but the LCM of 9 and 12 is 36.",
        },
        {
          title: "Taking the lowest power of each prime",
          body: "Lowest powers give the HCF. For the LCM take the HIGHEST power: \\(2^3\\) from 40, \\(5^2\\) and 11 from 550, so 2200.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6hllc-together",
      name: "When things happen together again",
      intuition:
        "One bell rings every 10 minutes and another every 15. They ring together now. The next time they ring together must be a multiple of 10 AND of 15, and the first such time is the LCM, 30 minutes.",
      definition:
        "- Bells, lights, buses or people repeating at different intervals come together again after the **LCM** of the intervals.\n" +
        "- Add that LCM to the starting time to get the clock time.\n" +
        "- The **smallest number divisible by** given numbers is also their LCM.",
      formula: {
        label: "Together again",
        latex: "\\text{next meeting} = \\text{start} + \\text{LCM of the intervals}",
        symbols: [
          { symbol: "intervals", meaning: "the repeat times, all in the same unit" },
        ],
      },
      authoredExample: {
        prompt: "Three traffic lights change every 20, 30 and 40 seconds. They change together at 9:00 am. When do they next change together?",
        steps: [
          "LCM of 20, 30, 40: \\(20 = 2^2 \\times 5\\), \\(30 = 2 \\times 3 \\times 5\\), \\(40 = 2^3 \\times 5\\), so LCM \\(= 2^3 \\times 3 \\times 5 = 120\\) seconds.",
          "120 seconds = 2 minutes after 9:00 am.",
        ],
        answer: "9:02 am",
      },
      selfCheckExample: {
        prompt: "Two buses leave a stop every 6 and 9 minutes. They leave together now. After how many minutes do they next leave together?",
        steps: ["LCM of 6 and 9 is 18."],
        answer: "18 minutes",
      },
      practiceSet: [
        { prompt: "Two bells ring every 4 and 6 minutes. They ring together at 10:00 am. When do they next ring together?", answer: "10:12 am" },
        { prompt: "Rita swims every 3 days and Mona every 5 days. Both swam today. After how many days will they swim together again?", answer: "15" },
        { prompt: "Three lights flash every 2, 3 and 5 seconds. After how many seconds do they flash together again?", answer: "30" },
        { prompt: "Find the smallest number that 4, 9 and 12 all divide exactly.", answer: "36" },
      ],
      pyqExampleId: "c69a797b-67a6-4e47-af73-4eb3b3cc6c46",
      traps: [
        {
          title: "Adding the intervals",
          body: "Bells at 10, 12 and 15 minutes meet again after the LCM, 60 minutes, not after 10 + 12 + 15 = 37.",
        },
        {
          title: "Forgetting to add to the start time",
          body: "The LCM is how long until they meet. Ringing together at 8:30 am and meeting after 60 minutes means 9:30 am.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6hllc-remainder",
      name: "The least number leaving a remainder",
      intuition:
        "72 is divided exactly by 24 and by 36. One more than 72, 73, leaves remainder 1 with both; eight more, 80, leaves remainder 8 with both. So to leave the same remainder r, take the LCM and add r.",
      definition:
        "- The least number that leaves the **same remainder r** when divided by several numbers is **LCM + r**.\n" +
        "- The remainder must be **smaller** than every divisor.\n" +
        "- Check one division: 150 ÷ 12 = 12 remainder 6.",
      formula: {
        label: "Least number with remainder r",
        latex: "N = \\text{LCM} + r",
        symbols: [
          { symbol: "r", meaning: "the same remainder in each case" },
        ],
      },
      authoredExample: {
        prompt: "Find the least number which leaves remainder 3 when divided by 8, 10 and 12.",
        steps: [
          "LCM of 8, 10, 12: \\(2^3 \\times 3 \\times 5 = 120\\).",
          "Add the remainder: \\(120 + 3 = 123\\). Check: 123 ÷ 10 = 12 remainder 3.",
        ],
        answer: "123",
      },
      selfCheckExample: {
        prompt: "Find the least number that leaves remainder 2 when divided by 5 and 6.",
        steps: ["LCM of 5 and 6 is 30; add 2."],
        answer: "32",
      },
      practiceSet: [
        { prompt: "Find the least number that leaves remainder 1 when divided by 2, 3 and 4.", answer: "13" },
        { prompt: "Find the least number that leaves remainder 5 when divided by 9 and 12.", answer: "41" },
        { prompt: "Find the least number that leaves remainder 4 when divided by 6, 10 and 15.", answer: "34" },
        { prompt: "Find the least number that leaves remainder 7 when divided by 15 and 20.", answer: "67" },
      ],
      pyqExampleId: "4657e7dc-6841-4748-8401-6d554aebb4ff",
      traps: [
        {
          title: "Subtracting the remainder",
          body: "To LEAVE a remainder you add it to the LCM: 144 + 6 = 150, not 144 − 6.",
        },
      ],
    },
  ],
};
