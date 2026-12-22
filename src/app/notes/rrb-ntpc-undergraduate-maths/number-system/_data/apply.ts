import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_NS_APPLY_NOTE: SubtopicNote = {
  subtopicName: "HCF and LCM Applications and Remainder Recipes",
  title: "HCF and LCM Applications and Remainder Recipes",
  oneLineDefinition:
    "Things that repeat and meet again need the LCM; the biggest equal piece that fits several lengths needs the HCF; a number leaving the same remainder from several divisors is a multiple of their LCM plus that remainder.",
  whyItMatters:
    "Twenty questions in the bank, ten of them MODERATE. Nine are one template: the largest four-digit number that leaves a fixed remainder when divided by three numbers. Its only catch is the step back when adding the remainder would pass 9,999. The rest are bells and trains meeting again, equal pieces of rope or cloth, and remainders that differ from divisor to divisor.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrunsap-together",
      name: "Events that happen together again",
      intuition:
        "A bell ringing every 12 minutes rings at the multiples of 12. Two bells ring together at the times that are multiples of both, and the first such time is their LCM.",
      definition:
        "- Things that repeat every \\(a\\), \\(b\\) and \\(c\\) units happen together again every \\(\\text{LCM}(a, b, c)\\) units.\n" +
        "- **How many times in a window T** (not counting the start): the whole number part of \\(T \\div \\text{LCM}\\).\n" +
        "- If the window ends exactly on a meeting and the stem says 'before' that time, do not count it.\n" +
        "- Keep one unit throughout and convert at the end: 3,600 seconds is an hour, 60 minutes is an hour.",
      formula: {
        label: "Meeting again",
        latex: "\\text{meet every } \\text{LCM}(a, b, c) \\qquad \\text{times in } T = \\left\\lfloor \\frac{T}{\\text{LCM}} \\right\\rfloor",
      },
      authoredExample: {
        prompt: "Three lights blink every 20, 30 and 45 seconds. They blink together at 8:00:00. When do they next blink together?",
        steps: [
          "\\(20 = 2^2 \\times 5\\), \\(30 = 2 \\times 3 \\times 5\\), \\(45 = 3^2 \\times 5\\).",
          "LCM \\(= 2^2 \\times 3^2 \\times 5 = 180\\) seconds \\(= 3\\) minutes.",
        ],
        answer: "8:03:00",
      },
      selfCheckExample: {
        prompt: "Two buses leave a depot every 16 and 24 minutes. Both leave together at 7:00 AM. How many more times do they leave together before 11:00 AM?",
        steps: [
          "They leave together every \\(\\text{LCM}(16, 24) = 48\\) minutes.",
          "From 7:00 to 11:00 is 240 minutes, and \\(240 \\div 48 = 5\\) exactly.",
          "The fifth meeting is at 11:00 itself, which is not before 11:00, so count 7:48, 8:36, 9:24 and 10:12.",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Two bells ring every 9 and 12 minutes. After how many minutes do they first ring together again?", answer: "36" },
        { prompt: "Three alarms sound every 10, 15 and 25 minutes. After how many minutes do they first sound together again?", answer: "150", method: "\\(2 \\times 3 \\times 5^2 = 150\\)." },
        { prompt: "Write 9,000 seconds in hours and minutes.", answer: "2 hours 30 minutes", method: "\\(9000 = 2 \\times 3600 + 1800\\)." },
        {
          prompt: "Two lights flash every 8 and 14 seconds and start together. How many more times do they flash together in the next 3 minutes?",
          answer: "3",
          method: "LCM 56 seconds; \\(180 \\div 56 = 3\\) with 12 left over.",
        },
      ],
      pyqExampleId: "1affc702-f5ad-44c1-ae1e-8573d8ed3454",
      traps: [
        {
          title: "Counting the starting moment",
          body: "'How many times will they sound together again' leaves out the moment they started together. Count only the meetings after it.",
        },
        {
          title: "Adding the intervals",
          body: "Bells every 9 and 12 minutes do not meet after 21 minutes. They meet at the first common multiple, 36 minutes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunsap-pieces",
      name: "The greatest equal piece, and the same remainder",
      intuition:
        "A piece length that measures every rope exactly must divide every length, and the greatest such length is their HCF. When several numbers leave the same remainder, taking one from another cancels that remainder, so the divisor goes exactly into the differences.",
      definition:
        "- **Greatest equal length, size or quantity** that measures several amounts exactly: the HCF. Convert everything to one unit first (cm, mL).\n" +
        "- **Greatest number dividing a, b and c with the same remainder:** the HCF of the differences \\(b - a\\), \\(c - b\\) (and \\(c - a\\)).\n" +
        "- **Greatest number leaving remainders \\(r_1\\) and \\(r_2\\) from a and b:** \\(\\text{HCF}(a - r_1, b - r_2)\\).\n" +
        "- Number of pieces = each amount divided by the piece size, added up.",
      formula: {
        label: "HCF with remainders",
        latex: "\\text{HCF}(a - r_1,\\, b - r_2) \\qquad \\text{same remainder: } \\text{HCF}(b - a,\\, c - b)",
      },
      authoredExample: {
        prompt: "Three tanks hold 84, 120 and 156 litres. What is the largest bucket that can empty each tank in an exact number of fills?",
        steps: [
          "\\(84 = 2^2 \\times 3 \\times 7\\), \\(120 = 2^3 \\times 3 \\times 5\\), \\(156 = 2^2 \\times 3 \\times 13\\).",
          "HCF \\(= 2^2 \\times 3 = 12\\) litres (7, 10 and 13 fills).",
        ],
        answer: "12 litres",
      },
      selfCheckExample: {
        prompt: "Find the greatest number that divides 77, 147 and 252 leaving the same remainder in each case.",
        steps: [
          "Differences: \\(147 - 77 = 70\\), \\(252 - 147 = 105\\), \\(252 - 77 = 175\\).",
          "\\(\\text{HCF}(70, 105, 175) = 35\\).",
          "Check: 77, 147 and 252 all leave 7 on division by 35.",
        ],
        answer: "35",
      },
      practiceSet: [
        {
          prompt: "What is the greatest length of tape that measures 3 m 60 cm and 4 m 80 cm exactly?",
          answer: "1 m 20 cm",
          method: "\\(\\text{HCF}(360, 480) = 120\\) cm.",
        },
        { prompt: "Find the greatest number that divides 43 and 91 leaving remainder 7 in each case.", answer: "12", method: "\\(\\text{HCF}(36, 84) = 12\\)." },
        { prompt: "Find the greatest number that divides 65 and 101 leaving remainders 5 and 11.", answer: "30", method: "\\(\\text{HCF}(60, 90) = 30\\)." },
        {
          prompt: "Ribbons of 48 cm and 72 cm are cut into equal pieces, as long as possible. How many pieces are there in all?",
          answer: "5",
          method: "Piece 24 cm: \\(2 + 3 = 5\\) pieces.",
        },
      ],
      pyqExampleId: "a270636b-11ca-4fca-b79f-489ebf2bc539",
      traps: [
        {
          title: "Taking the LCM for the greatest piece",
          body: "The greatest piece that fits into every length is a common factor, so it is the HCF. The LCM is the shortest length that every piece fits into, which is a different question.",
        },
        {
          title: "Dividing the numbers instead of their differences",
          body: "For the same remainder, find the HCF of the differences. The HCF of 77, 147 and 252 is 7, which leaves remainder 0, not a common non-zero remainder.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunsap-remainder",
      name: "The same remainder from several divisors",
      intuition:
        "A number that leaves 4 when divided by 9, 12 and 15 is 4 more than a number they all divide, and the numbers they all divide are the multiples of their LCM. So the answer is always a multiple of the LCM with the remainder added on.",
      definition:
        "- A number leaving remainder \\(r\\) on division by \\(a\\), \\(b\\) and \\(c\\) is \\(\\text{LCM} \\times m + r\\).\n" +
        "- **Smallest such number** (above r itself): \\(\\text{LCM} + r\\).\n" +
        "- **Largest four-digit:** divide 9999 by the LCM: \\(9999 = \\text{LCM} \\times q + s\\). The answer is \\(\\text{LCM} \\times q + r\\), **unless** \\(r > s\\), when that passes 9999: then use \\(\\text{LCM} \\times (q - 1) + r\\).\n" +
        "- **Smallest n-digit number exactly divisible:** the first multiple of the LCM at or above 10...0.\n" +
        "- **Fast route for the options:** subtract the remainder from each option and test the result with the divisibility rules; a wrong option fails at once.",
      formula: {
        label: "Same remainder from several divisors",
        latex: "N = \\text{LCM} \\times m + r",
      },
      authoredExample: {
        prompt: "Find the largest four-digit number that leaves remainder 4 when divided by 9, 12 and 15.",
        steps: [
          "\\(\\text{LCM}(9, 12, 15) = 180\\).",
          "\\(9999 = 180 \\times 55 + 99\\), so the largest four-digit multiple of 180 is 9900.",
          "\\(9900 + 4 = 9904\\), still four digits. Check: \\(9900\\) is divisible by 9, 12 and 15.",
        ],
        answer: "9904",
      },
      selfCheckExample: {
        prompt: "Find the largest four-digit number that leaves remainder 6 when divided by 14, 28 and 49.",
        steps: [
          "\\(\\text{LCM}(14, 28, 49) = 2^2 \\times 7^2 = 196\\).",
          "\\(9999 = 196 \\times 51 + 3\\). Adding 6 to 9996 gives 10002, five digits.",
          "Step back one multiple: \\(196 \\times 50 + 6 = 9806\\).",
        ],
        answer: "9806",
      },
      practiceSet: [
        { prompt: "Find the smallest number that leaves remainder 2 when divided by 4, 6 and 10.", answer: "62", method: "\\(\\text{LCM} = 60\\), plus 2." },
        { prompt: "Find the smallest four-digit number exactly divisible by 18 and 24.", answer: "1008", method: "LCM 72: \\(72 \\times 13 = 936\\), \\(72 \\times 14 = 1008\\)." },
        { prompt: "Find the largest three-digit number that leaves remainder 3 when divided by 5, 6 and 8.", answer: "963", method: "LCM 120: \\(120 \\times 8 = 960\\), plus 3." },
        { prompt: "Find the smallest number greater than 1 that leaves remainder 1 when divided by 2, 3, 4, 5 and 6.", answer: "61", method: "\\(\\text{LCM} = 60\\), plus 1." },
      ],
      pyqExampleId: "f2bbe5a9-fe6c-4565-b563-37a592de3997",
      traps: [
        {
          title: "Adding the remainder past 9,999",
          body: "When the remainder is bigger than what 9999 leaves on the LCM, adding it to the last multiple gives five digits. Step back one multiple of the LCM before adding.",
        },
        {
          title: "Forgetting the remainder at the end",
          body: "A multiple of the LCM leaves remainder 0 on every divisor. The answer needs the remainder added; the bare multiple is often printed as a wrong option.",
        },
        {
          title: "Using the HCF for a remainder recipe",
          body: "A number that every divisor goes into, plus a remainder, is built on the LCM. The HCF belongs to the greatest-divisor questions.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrunsap-deficit",
      name: "Different remainders from different divisors",
      intuition:
        "When each remainder falls short of its divisor by the same amount g, the number is g short of a common multiple. When the shortfalls differ, there is no such shortcut, but listing the numbers that fit one condition finds the answer in a few steps.",
      definition:
        "- **Constant gap:** if divisor minus remainder is the same \\(g\\) for every divisor, the number is \\(\\text{LCM} \\times m - g\\); the smallest is \\(\\text{LCM} - g\\).\n" +
        "- **Gaps that differ:** list the numbers that leave the first remainder (\\(r_1, r_1 + a, r_1 + 2a, \\dots\\)) and test each against the second divisor.\n" +
        "- Once one answer is found, the rest come every LCM: add the LCM to get the next.",
      formula: {
        label: "Constant gap",
        latex: "N = \\text{LCM} \\times m - g",
        symbols: [{ symbol: "g", meaning: "divisor minus remainder, the same for every divisor" }],
      },
      authoredExample: {
        prompt: "Find the smallest number that leaves remainders 3, 5 and 7 when divided by 4, 6 and 8.",
        steps: [
          "Each remainder is 1 less than its divisor, so the gap is 1.",
          "\\(\\text{LCM}(4, 6, 8) = 24\\), and the number is \\(24 - 1 = 23\\).",
          "Check: \\(23 = 4 \\times 5 + 3 = 6 \\times 3 + 5 = 8 \\times 2 + 7\\).",
        ],
        answer: "23",
      },
      selfCheckExample: {
        prompt: "Find the smallest number that leaves remainder 1 when divided by 4 and remainder 4 when divided by 9.",
        steps: [
          "The gaps are 3 and 5, so list: numbers leaving 1 on 4 are 1, 5, 9, 13, ...",
          "Their remainders on 9 are 1, 5, 0, 4. The first with remainder 4 is 13.",
        ],
        answer: "13",
      },
      practiceSet: [
        { prompt: "Find the smallest number that leaves remainders 1, 2 and 3 when divided by 2, 3 and 4.", answer: "11", method: "Gap 1: \\(12 - 1 = 11\\)." },
        { prompt: "Find the smallest number that leaves remainders 4, 6 and 8 when divided by 6, 8 and 10.", answer: "118", method: "Gap 2: \\(120 - 2 = 118\\)." },
        { prompt: "Find the smallest number that leaves remainder 2 when divided by 3 and remainder 1 when divided by 5.", answer: "11", method: "List 2, 5, 8, 11: 11 leaves 1 on 5." },
        {
          prompt: "The smallest number that leaves remainder 3 on division by 4 and remainder 4 on division by 5 is 19. What is the next such number?",
          answer: "39",
          method: "Add the LCM, 20.",
        },
      ],
      pyqExampleId: "ab690c71-8fb5-48c4-b2c5-de910dc8dc4d",
      traps: [
        {
          title: "Using the gap rule when the gaps differ",
          body: "Remainders 1 on 4 and 4 on 9 have gaps 3 and 5, so LCM minus a gap fails: \\(36 - 3 = 33\\) leaves 6 on 9. List the candidates instead.",
        },
        {
          title: "Taking the next number in the list as the next answer",
          body: "After the first answer, the next one is the first plus the LCM of the divisors, not the next number that fits one condition only.",
        },
      ],
    },
  ],
};
