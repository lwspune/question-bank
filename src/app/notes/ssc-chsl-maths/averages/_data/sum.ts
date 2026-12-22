import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_AV_SUM_NOTE: SubtopicNote = {
  subtopicName: "Sum and Mean",
  title: "Sum and Mean",
  oneLineDefinition:
    "An average is a total shared out equally: add the values and divide by how many there are, so the total is always the average times the count.",
  whyItMatters:
    "Fourteen questions in the bank, eleven EASY and three MODERATE, two from the 2024 shifts and twelve from the 2025 shifts. They ask for a missing value, the average after every value is changed the same way, the average of numbers in equal steps, or one number picked out of two overlapping parts. Each is one line of totals once you see which kind it is.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslavsu-total",
      name: "Average, total and a missing value",
      intuition:
        "Pour five jugs of different heights into one tank and share it back out equally: the level each jug gets is the average. Nothing is lost in the pouring, so the average times the number of jugs gives back the whole tank.",
      definition:
        "- **Average** \\(= \\frac{\\text{sum of the values}}{\\text{number of values}}\\), so **sum** \\(=\\) average \\(\\times\\) count.\n" +
        "- **A missing value**: the total the average needs, minus the total of the values you know. Use the NEW count for the needed total.\n" +
        "- **Fast route (deviations)**: pick a round value near the data, often the target average. Write each value as so much above or below it. The average is that value plus the sum of the deviations divided by the count. For a missing value, it must cancel the deviations of the others. This is always safe; it only shortens the adding.\n" +
        "- **Values tied to each other** (one is 25% more than another, one is double another): write every value with one letter, set their sum equal to average \\(\\times\\) count, and solve.\n" +
        "- **An average of zero** means the sum is zero, not that every value is zero. So out of \\(n\\) numbers at most \\(n - 1\\) can be negative: one positive number can balance all the rest.",
      formula: {
        label: "Average and total, and the average from an assumed value",
        latex: "\\text{Average} = \\frac{\\text{Sum}}{n} \\qquad \\text{Sum} = \\text{Average} \\times n \\qquad \\bar{x} = a + \\frac{\\sum (x - a)}{n}",
        symbols: [
          { symbol: "n", meaning: "the number of values" },
          { symbol: "a", meaning: "the round value you assume" },
          { symbol: "\\(\\bar{x}\\)", meaning: "the true average" },
        ],
      },
      authoredExample: {
        prompt:
          "A shopkeeper sold 46, 52, 39, 61 and 47 shirts on five days. How many must he sell on the sixth day so that his average for the six days is 50?",
        steps: [
          "Total needed for six days \\(= 6 \\times 50 = 300\\).",
          "Total of the five days \\(= 46 + 52 + 39 + 61 + 47 = 245\\).",
          "Sixth day \\(= 300 - 245 = 55\\).",
          "Check by deviations from 50: \\(-4 + 2 - 11 + 11 - 3 = -5\\), so the sixth day must be \\(+5\\), that is 55.",
        ],
        answer: "55 shirts",
      },
      selfCheckExample: {
        prompt: "Find the average of 38, 44, 51, 47 and 55.",
        steps: [
          "Take 47 as the guess. Deviations: \\(-9, -3, +4, 0, +8\\).",
          "They add to 0, so the guess is the average.",
        ],
        answer: "47",
      },
      practiceSet: [
        { prompt: "The average of 8 numbers is 23.5. Find their sum.", answer: "188 (\\(8 \\times 23.5\\))" },
        {
          prompt: "The average of four test scores is 72. Three of the scores are 68, 75 and 70. Find the fourth score.",
          answer: "75 (\\(288 - 213\\))",
        },
        {
          prompt: "Meena's marks in Hindi are 25% more than her marks in English. The average of the two is 81. Find her English marks.",
          answer: "72 (\\(2.25x = 162\\))",
        },
        { prompt: "Forty numbers have an average of zero. At most how many of them can be greater than zero?", answer: "39" },
      ],
      pyqExampleId: "28b0fe6f-4122-4311-a486-1a4c1a7aa2b0",
      traps: [
        {
          title: "Building the target total on the old count",
          body:
            "A six-day average of 50 needs a six-day total of \\(6 \\times 50 = 300\\). Multiplying 50 by the five days already known gives a target that is one whole day short.",
        },
        {
          title: "Reading an average of zero as all zeros",
          body:
            "Only the sum has to be zero. Many numbers can be negative as long as some positive ones balance them, and a single positive number is enough.",
        },
        {
          title: "Turning \"25% more\" round the wrong way",
          body:
            "If Hindi is 25% more than English, then Hindi is \\(1.25\\) times English. English is then 20% less than Hindi, not 25% less, because the percent is taken on a different base.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslavsu-scale",
      name: "Every value changed the same way",
      intuition:
        "If every student gets 5 grace marks, the class average goes up by exactly 5. If every mark is doubled, the average doubles. The average follows whatever is done to every value alike.",
      definition:
        "- Add \\(k\\) to every value: the average goes up by \\(k\\). Subtract \\(k\\): it goes down by \\(k\\).\n" +
        "- Multiply every value by \\(m\\): the average is multiplied by \\(m\\). Dividing works the same way.\n" +
        "- **Do the steps in the question's order.** Doubling and then adding 5 gives \\(2A + 5\\); adding 5 and then doubling gives \\(2A + 10\\).\n" +
        "- **Squares**: if each number is multiplied by \\(m\\) before it is squared, each square is multiplied by \\(m^2\\), so the average of the squares is too.\n" +
        "- **First n natural numbers**: their average is \\(\\frac{n + 1}{2}\\) and the average of their squares is \\(\\frac{(n + 1)(2n + 1)}{6}\\).\n" +
        "- This shortcut is safe only when every value gets the same change. If only some values change, go back to the total.",
      formula: {
        label: "A change made to every value, and the squares of 1 to n",
        latex: "x \\to mx + k \\;\\Rightarrow\\; \\bar{x} \\to m\\bar{x} + k \\qquad \\frac{1^2 + 2^2 + \\dots + n^2}{n} = \\frac{(n + 1)(2n + 1)}{6}",
        symbols: [
          { symbol: "m", meaning: "the number every value is multiplied by" },
          { symbol: "k", meaning: "the number added to every value after that" },
        ],
      },
      authoredExample: {
        prompt:
          "The average of 12 numbers is 15. Each number is multiplied by 3 and then 4 is subtracted from it. Find the new average.",
        steps: [
          "Multiplying by 3 makes the average \\(3 \\times 15 = 45\\).",
          "Subtracting 4 from every number makes it \\(45 - 4 = 41\\).",
          "Check by totals: \\(12 \\times 15 = 180\\), then \\(3 \\times 180 - 12 \\times 4 = 492\\), and \\(492 \\div 12 = 41\\).",
        ],
        answer: "41",
      },
      selfCheckExample: {
        prompt: "The average of 9 numbers is 40. Each number is increased by 6 and the result is then halved. Find the new average.",
        steps: ["Adding 6 first: \\(40 + 6 = 46\\).", "Halving: \\(46 \\div 2 = 23\\)."],
        answer: "23",
      },
      practiceSet: [
        { prompt: "The average of 20 numbers is 18. Each number is increased by 7. Find the new average.", answer: "25" },
        {
          prompt: "The average of 6 numbers is 14. Each number is first increased by 2 and then multiplied by 5. Find the new average.",
          answer: "80 (\\((14 + 2) \\times 5\\))",
        },
        { prompt: "Find the average of the squares of the first 5 natural numbers.", answer: "11 (\\(\\frac{6 \\times 11}{6}\\))" },
        {
          prompt: "The average of the squares of the first 5 natural numbers is 11. Each of the five numbers is tripled and then squared. Find the new average.",
          answer: "99 (\\(9 \\times 11\\))",
        },
      ],
      pyqExampleId: "0ce1f2b1-1b4e-4095-b29c-c5236b22076a",
      traps: [
        {
          title: "Doubling before squaring only doubles the squares",
          body:
            "When each number is doubled and then squared, each square becomes 4 times as big, so the average of the squares is multiplied by 4, not by 2.",
        },
        {
          title: "Swapping the order of the steps",
          body:
            "Adding 3 and then multiplying by 4 adds 12 to four times the average. Multiplying first and then adding 3 adds only 3. Follow the order the question gives.",
        },
        {
          title: "Using the shortcut when only some values change",
          body:
            "If 5 is added to only three of ten numbers, the average rises by \\(\\frac{15}{10} = 1.5\\), not by 5. The shortcut needs the same change on every value.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslavsu-steps",
      name: "Numbers in equal steps",
      intuition:
        "In 3, 5, 7, 9, 11 the numbers climb by the same step, so the ones below the middle are short by exactly what the ones above have extra. They cancel, and the middle number is the average.",
      definition:
        "- For any list with equal gaps (consecutive numbers, consecutive odd or even numbers, the multiples of a number in a range): average \\(= \\frac{\\text{first} + \\text{last}}{2}\\).\n" +
        "- With an odd count that is the middle term. With an even count it falls halfway between the two middle terms.\n" +
        "- **Standard lists**: 1 to \\(n\\) average \\(\\frac{n + 1}{2}\\); the first \\(n\\) odd numbers average \\(n\\); the first \\(n\\) even numbers average \\(n + 1\\).\n" +
        "- **The next block**: the next \\(k\\) terms of a list with gap \\(d\\) are each \\(k \\times d\\) larger, so their average is \\(k \\times d\\) larger. The block before is \\(k \\times d\\) smaller.\n" +
        "- The rule needs equal gaps. It does not work for squares, cubes or any list whose gaps grow.",
      formula: {
        label: "Average of a list in equal steps",
        latex: "\\text{Average} = \\frac{\\text{first} + \\text{last}}{2} \\qquad 1 + 2 + \\dots + n = \\frac{n(n + 1)}{2}",
      },
      authoredExample: {
        prompt: "Find the average of all multiples of 6 from 12 to 90.",
        steps: [
          "The multiples of 6 rise in equal steps, so the average is \\(\\frac{12 + 90}{2} = 51\\).",
          "Check: there are \\(\\frac{90 - 12}{6} + 1 = 14\\) terms with sum \\(14 \\times 51 = 714\\).",
        ],
        answer: "51",
      },
      selfCheckExample: {
        prompt: "The average of 7 consecutive even numbers is 54. Find the largest of them.",
        steps: ["With 7 terms, 54 is the middle (4th) term.", "Three steps of 2 above it: \\(54 + 6 = 60\\)."],
        answer: "60",
      },
      practiceSet: [
        { prompt: "Find the average of the natural numbers from 1 to 85.", answer: "43" },
        { prompt: "Find the average of the first 30 odd natural numbers.", answer: "30" },
        {
          prompt: "The average of 6 consecutive natural numbers is 20.5. Find the smallest of them.",
          answer: "18 (the numbers are 18 to 23)",
        },
        {
          prompt: "The average of 4 consecutive odd numbers is 30. Find the average of the next 4 consecutive odd numbers.",
          answer: "38 (\\(30 + 4 \\times 2\\))",
        },
      ],
      pyqExampleId: "85dbcd96-e3bb-4e60-afcf-9123f9e52c92",
      traps: [
        {
          title: "Taking n over 2 as the average of 1 to n",
          body:
            "The average of 1 to \\(n\\) is \\(\\frac{n + 1}{2}\\). For 1 to 85 it is 43, not 42.5.",
        },
        {
          title: "Moving a block by one gap only",
          body:
            "The next five consecutive odd numbers are each 10 more than the five before (five steps of 2), so their average is 10 more, not 2 more.",
        },
        {
          title: "Looking for one middle term in an even count",
          body:
            "Six consecutive numbers have no single middle term. Their average is a half number such as 20.5, sitting between the 3rd and 4th terms.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslavsu-overlap",
      name: "Parts of a list that overlap or leave a gap",
      intuition:
        "Split a row of numbers into a front part and a back part. If the two parts together are one short of the whole row, one number sits between them. If they are one too many, one number belongs to both.",
      definition:
        "- Turn every average into a total first: the whole list, the first part, the last part.\n" +
        "- **Count the parts' sizes.** If first \\(+\\) last \\(= n - 1\\), one number is left out in the middle: it is the whole total minus both part totals.\n" +
        "- If first \\(+\\) last \\(= n + 1\\), one number is counted in both parts: it is both part totals minus the whole total.\n" +
        "- **Fast route**: use deviations from the whole average. Each part's surplus or shortfall is its size times its gap from the whole average, and the single number makes up the rest.",
      formula: {
        label: "The number left out, or the number shared",
        latex: "\\text{left out} = S - S_{\\text{first}} - S_{\\text{last}} \\qquad \\text{shared} = S_{\\text{first}} + S_{\\text{last}} - S",
        symbols: [
          { symbol: "S", meaning: "the total of the whole list" },
          { symbol: "\\(S_{\\text{first}}\\)", meaning: "the total of the first part" },
          { symbol: "\\(S_{\\text{last}}\\)", meaning: "the total of the last part" },
        ],
      },
      authoredExample: {
        prompt:
          "The average of 9 numbers is 40. The average of the first 5 is 37 and the average of the last 5 is 44. Find the 5th number.",
        steps: [
          "The parts hold \\(5 + 5 = 10\\) numbers, one more than 9, so the 5th number is in both.",
          "Totals: whole \\(= 360\\), first five \\(= 185\\), last five \\(= 220\\).",
          "5th number \\(= 185 + 220 - 360 = 45\\).",
        ],
        answer: "45",
      },
      selfCheckExample: {
        prompt: "The average of 11 numbers is 30. The average of the first 5 is 27 and the average of the last 5 is 32. Find the 6th number.",
        steps: [
          "\\(5 + 5 = 10\\), one less than 11, so the 6th number is left out.",
          "Deviations from 30: first five \\(5 \\times (-3) = -15\\), last five \\(5 \\times 2 = +10\\). The 6th must make up \\(+5\\), so it is 35.",
        ],
        answer: "35",
      },
      practiceSet: [
        {
          prompt: "The average of 5 numbers is 60. The average of the first 2 is 55 and the average of the last 2 is 63. Find the 3rd number.",
          answer: "64 (\\(300 - 110 - 126\\))",
        },
        {
          prompt: "The average of 13 numbers is 25. The average of the first 7 is 24 and the average of the last 7 is 27. Find the 7th number.",
          answer: "32 (\\(168 + 189 - 325\\))",
        },
        {
          prompt: "The average of 3 numbers is 18. The first two average 15 and the last two average 21. Find the middle number.",
          answer: "18 (\\(30 + 42 - 54\\))",
        },
      ],
      pyqExampleId: "c0e105da-6b06-41c7-9433-cdd0b86991cc",
      traps: [
        {
          title: "Not checking whether a number is shared",
          body:
            "When the two parts hold one more number than the whole list, one number is counted twice. Add the part totals and subtract the whole total; do not subtract the parts from the whole.",
        },
        {
          title: "Averaging the two part averages",
          body:
            "The average of the first part's average and the last part's average is not the average of the whole list. Work in totals, because the parts overlap or leave a number out.",
        },
      ],
    },
  ],
};
