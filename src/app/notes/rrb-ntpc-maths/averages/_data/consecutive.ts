import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_AV_CONSECUTIVE_NOTE: SubtopicNote = {
  subtopicName: "Averages of Consecutive Numbers",
  title: "Averages of Consecutive Numbers",
  oneLineDefinition:
    "Numbers that rise by the same step have the middle number as their average, which is also half of the first plus the last.",
  whyItMatters:
    "Ten questions in the bank, all EASY, each from a different shift: the average of 1 to n, of the first n even numbers, of the first n multiples of a number, and of a short run of consecutive even numbers. Each one is a single formula, and the wrong options are the off-by-one slips (30 for 30.5, 62 for 63), so knowing the exact rule is the whole skill.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbavco-first",
      name: "One to n and the first n even or odd numbers",
      intuition:
        "Pair the first number with the last, the second with the second last, and so on. Every pair adds to the same amount, so every pair has the same average, and that is the average of the whole list.",
      definition:
        "- Natural numbers **1 to n**: average \\(= \\frac{n+1}{2}\\). It is a half whenever \\(n\\) is even.\n" +
        "- The **first n even numbers** (2, 4, ..., 2n): average \\(= n + 1\\).\n" +
        "- The **first n odd numbers** (1, 3, ..., 2n minus 1): average \\(= n\\).\n" +
        "- If you forget a rule, rebuild it from first plus last over 2: the first 10 even numbers run 2 to 20, and \\(\\frac{2 + 20}{2} = 11\\).",
      formula: {
        label: "Averages of the first n numbers",
        latex:
          "1 \\text{ to } n: \\frac{n+1}{2} \\qquad \\text{first } n \\text{ even}: n + 1 \\qquad \\text{first } n \\text{ odd}: n",
      },
      authoredExample: {
        prompt: "What is the average of all the natural numbers from 1 to 81?",
        steps: [
          "Rule: \\(\\frac{81 + 1}{2} = 41\\).",
          "Check by the sum: \\(\\frac{81 \\times 82}{2} = 3321\\), and \\(3321 \\div 81 = 41\\).",
        ],
        answer: "41",
      },
      selfCheckExample: {
        prompt: "What is the average of the first 45 even natural numbers?",
        steps: ["The first n even numbers average \\(n + 1\\), so \\(45 + 1 = 46\\).", "Check: they run 2 to 90, and \\(\\frac{2 + 90}{2} = 46\\)."],
        answer: "46",
      },
      practiceSet: [
        { prompt: "What is the average of the natural numbers from 1 to 90?", answer: "45.5" },
        { prompt: "What is the average of the first 25 odd natural numbers?", answer: "25" },
        { prompt: "What is the average of the first 70 even natural numbers?", answer: "71" },
        { prompt: "What is the average of the natural numbers from 1 to 101?", answer: "51" },
      ],
      pyqExampleId: "c10135c4-867b-4ffe-845a-7743a15d8bff",
      traps: [
        {
          title: "Using n over 2 for 1 to n",
          body:
            "The average of 1 to 60 is 61 over 2, which is 30.5. Half of 60, which is 30, is printed as a wrong option.",
        },
        {
          title: "Using n for the first n even numbers",
          body:
            "The first 62 even numbers average 63, one more than the count. The count itself is printed as a wrong option.",
        },
        {
          title: "Mixing the even and odd rules",
          body:
            "The first n odd numbers average n, but the first n even numbers average n + 1. Check with a tiny case: 1, 3, 5 average 3, while 2, 4, 6 average 4.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbavco-multiples",
      name: "The first n multiples of a number",
      intuition:
        "The first n multiples of 6 are just 1 to n, each multiplied by 6. Multiplying every value by 6 multiplies the average by 6, so take the average of 1 to n and scale it.",
      definition:
        "- First \\(n\\) multiples of \\(k\\): average \\(= k \\times \\frac{n+1}{2}\\).\n" +
        "- When \\(n\\) is odd this is the middle multiple: for 13 multiples, the 7th.\n" +
        "- Cross-check with first plus last over 2: \\(\\frac{k + nk}{2}\\).\n" +
        "- The first n even numbers are the first n multiples of 2, which is why their average is \\(n + 1\\).",
      formula: {
        label: "Average of the first n multiples of k",
        latex: "\\text{Average} = k \\times \\frac{n+1}{2}",
      },
      authoredExample: {
        prompt: "Find the average of the first 21 multiples of 6.",
        steps: [
          "\\(6 \\times \\frac{21 + 1}{2} = 6 \\times 11 = 66\\).",
          "Check: the multiples run 6 to 126, and \\(\\frac{6 + 126}{2} = 66\\).",
        ],
        answer: "66",
      },
      selfCheckExample: {
        prompt: "Find the average of the first 100 multiples of 3.",
        steps: ["\\(3 \\times \\frac{101}{2} = 151.5\\)."],
        answer: "151.5",
      },
      practiceSet: [
        { prompt: "What is the average of the first 15 multiples of 4?", answer: "\\(4 \\times 8 = 32\\)" },
        { prompt: "What is the average of the first 10 multiples of 5?", answer: "\\(5 \\times 5.5 = 27.5\\)" },
        { prompt: "What is the average of the first 9 multiples of 11?", answer: "\\(11 \\times 5 = 55\\)" },
        { prompt: "What is the average of the first 30 multiples of 2?", answer: "31" },
      ],
      pyqExampleId: "5a832bf8-23e5-4669-acb5-6c7b30789b79",
      traps: [
        {
          title: "Answering with the count or the number itself",
          body:
            "For the first 13 multiples of 8 the options include 13 and 8. Neither is an average: the answer is 8 times 7, which is 56.",
        },
        {
          title: "Using the last multiple instead of the middle",
          body:
            "The average is the middle of the list, half of the first plus the last, never the last multiple alone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbavco-run",
      name: "A short run of consecutive or evenly spaced numbers",
      intuition:
        "In an evenly spaced list the numbers stand balanced around the middle, like steps on both sides of a landing. Know the middle and the step, and you can walk out to the smallest or the largest number.",
      definition:
        "- Average \\(=\\) the middle number when the count is odd, and halfway between the two middle numbers when it is even. Both equal first plus last over 2.\n" +
        "- Step \\(d\\): 1 for consecutive integers, 2 for consecutive even or odd numbers.\n" +
        "- Smallest \\(=\\) average \\(- \\frac{(n-1)d}{2}\\); largest \\(=\\) average \\(+ \\frac{(n-1)d}{2}\\).\n" +
        "- With an even count of even numbers, the average is odd and is not in the list. That is a check, not an error.",
      formula: {
        label: "Smallest and largest from the average",
        latex:
          "\\text{Average} = \\frac{\\text{first} + \\text{last}}{2} \\qquad \\text{Smallest} = \\text{Average} - \\frac{(n-1)d}{2}",
      },
      authoredExample: {
        prompt: "The average of eight consecutive odd numbers is 64. What is the largest of them?",
        steps: [
          "Here \\(n = 8\\) and \\(d = 2\\), so the ends are \\(\\frac{7 \\times 2}{2} = 7\\) away from the average.",
          "Largest \\(= 64 + 7 = 71\\); smallest \\(= 64 - 7 = 57\\).",
          "Check: 57, 59, 61, 63, 65, 67, 69, 71 are eight numbers, and \\(\\frac{57 + 71}{2} = 64\\).",
        ],
        answer: "71",
      },
      selfCheckExample: {
        prompt: "Seven consecutive integers start at 40. What is their average?",
        steps: ["They run 40 to 46, so the average is \\(\\frac{40 + 46}{2} = 43\\), the middle (4th) number."],
        answer: "43",
      },
      practiceSet: [
        { prompt: "The average of five consecutive odd numbers is 51. What is the smallest?", answer: "\\(51 - 4 = 47\\)" },
        { prompt: "What is the average of 9, 13, 17, 21 and 25?", answer: "17, the middle number" },
        { prompt: "The average of four consecutive even numbers is 37. What is the largest?", answer: "\\(37 + 3 = 40\\)" },
        { prompt: "What is the average of six consecutive integers starting at 15?", answer: "\\(\\frac{15 + 20}{2} = 17.5\\)" },
      ],
      pyqExampleId: "137b8842-cd65-4865-8e56-52c7d3b906ed",
      traps: [
        {
          title: "Looking for the average inside an even-count list",
          body:
            "Six consecutive even numbers with an average of 91 do not include 91. The two middle numbers are 90 and 92, one on each side.",
        },
        {
          title: "Stepping by 1 between even or odd numbers",
          body:
            "Consecutive even numbers and consecutive odd numbers are 2 apart. Walking out from the average in steps of 1 lands on numbers that are not in the list.",
        },
      ],
    },
  ],
};
