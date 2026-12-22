import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_LE_EQUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Equations and Word Problems",
  title: "Equations and Word Problems",
  oneLineDefinition:
    "A linear equation ties unknowns together with no squares or products, so two such conditions on two unknowns usually fix one pair of values, found by adding, subtracting or substituting.",
  whyItMatters:
    "Four questions in the bank, all EASY and all from the 2024 shifts. One asks where two lines meet, one asks whether two lines meet at all, and two are word problems that only need the right equation. Each is under half a minute once the sentence has become algebra.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslleeq-pair",
      name: "Solving a pair of equations",
      intuition:
        "Each equation on its own allows endless pairs of values. Two different conditions together usually leave just one pair that keeps both true, the way two roads crossing meet at a single spot.",
      definition:
        "- **Elimination**: make one letter carry the same number in both equations (multiply one or both), then add or subtract the equations so that letter drops out. Solve for the other letter and put it back.\n" +
        "- **Substitution**: when one equation already gives a letter on its own (such as \\(y = 2x - 1\\)), put that into the other equation.\n" +
        "- **Fast route (sum and difference)**: from \\(x + y = S\\) and \\(x - y = D\\), adding gives \\(x = \\frac{S + D}{2}\\) and subtracting gives \\(y = \\frac{S - D}{2}\\).\n" +
        "- **Fast route (swapped numbers)**: when the numbers on \\(x\\) and \\(y\\) swap places between the two equations, add them to get \\(x + y\\) and subtract them to get \\(x - y\\), then use the route above.\n" +
        "- **Fast route (options)**: when the options are full pairs, put each pair into BOTH equations. A pair that fits only one equation is a decoy.\n" +
        "- Check the answer in the equation you did not use last.",
      formula: {
        label: "Two equations from a sum and a difference",
        latex: "x + y = S,\\; x - y = D \\;\\Rightarrow\\; x = \\frac{S + D}{2},\\; y = \\frac{S - D}{2}",
        symbols: [
          { symbol: "S", meaning: "the sum of the two unknowns" },
          { symbol: "D", meaning: "the first unknown minus the second" },
        ],
      },
      authoredExample: {
        prompt: "Solve \\(2x + 3y = 23\\) and \\(3x + 2y = 22\\).",
        steps: [
          "The numbers 2 and 3 swap places, so add: \\(5x + 5y = 45\\), which gives \\(x + y = 9\\).",
          "Subtract the first from the second: \\(x - y = -1\\).",
          "Then \\(x = \\frac{9 - 1}{2} = 4\\) and \\(y = \\frac{9 + 1}{2} = 5\\).",
          "Check in the first equation: \\(8 + 15 = 23\\).",
        ],
        answer: "\\(x = 4,\\ y = 5\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(x + y = 17\\) and \\(x - y = 5\\).",
        steps: ["\\(x = \\frac{17 + 5}{2} = 11\\).", "\\(y = \\frac{17 - 5}{2} = 6\\)."],
        answer: "\\(x = 11,\\ y = 6\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(4x - y = 10\\) and \\(x + y = 5\\).", answer: "\\(x = 3,\\ y = 2\\) (adding gives \\(5x = 15\\))" },
        { prompt: "Solve \\(y = 2x - 1\\) and \\(3x + y = 14\\).", answer: "\\(x = 3,\\ y = 5\\) (\\(5x - 1 = 14\\))" },
        {
          prompt: "Solve \\(7x + 3y = 43\\) and \\(3x + 7y = 47\\).",
          answer: "\\(x = 4,\\ y = 5\\) (\\(x + y = 9\\) and \\(x - y = -1\\))",
        },
        {
          prompt: "Which of the pairs (2, 5), (3, 4) and (4, 3) satisfies both \\(x + y = 7\\) and \\(2x - y = 5\\)?",
          answer: "(4, 3)",
        },
      ],
      pyqExampleId: "d1fbc6ff-015b-4920-bb2f-ca794506d248",
      traps: [
        {
          title: "Testing an option in only one equation",
          body:
            "The pair (3, 4) satisfies \\(x + y = 7\\) but gives \\(2x - y = 2\\), not 5. Setters put such a pair among the options on purpose, so an option counts only when it fits both equations.",
        },
        {
          title: "Dropping a sign when subtracting",
          body:
            "Subtracting \\(x - 3y = 2\\) from \\(4x - 3y = 11\\) removes \\(y\\), because \\(-3y - (-3y) = 0\\), and leaves \\(3x = 9\\). Writing \\(-3y - 3y\\) keeps a \\(y\\) that should have gone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslleeq-count",
      name: "One solution, none or endless",
      intuition:
        "Two straight lines on a page can cross once, run side by side for ever, or lie one on top of the other. Those three pictures are the only ways a pair of linear equations can turn out.",
      definition:
        "Write both equations in the same form, \\(a_1x + b_1y = c_1\\) and \\(a_2x + b_2y = c_2\\), and compare the three ratios.\n\n" +
        "- \\(\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}\\): the lines cross once, so there is **exactly one** solution.\n" +
        "- \\(\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}\\): the lines are **parallel**, so there is **no** solution.\n" +
        "- All three ratios equal: the two equations are the **same line** (coincident), so there are **infinitely many** solutions.\n" +
        "- **Fast route**: look at the left sides first. If one left side is not a multiple of the other, the answer is one solution and you are done. Only when it is a multiple do the constants decide between parallel and the same line.\n" +
        "- **Finding a constant**: set the ratios the question needs equal to each other, solve, and then check the constant ratio still behaves as required.\n" +
        "- Two straight lines can never meet at exactly two points.",
      formula: {
        label: "The three cases from the coefficient ratios",
        latex:
          "\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}:\\ \\text{one} \\qquad \\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}:\\ \\text{none} \\qquad \\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}:\\ \\text{infinitely many}",
        symbols: [
          { symbol: "\\(a_1, b_1, c_1\\)", meaning: "the numbers on x, on y and the constant in the first equation" },
          { symbol: "\\(a_2, b_2, c_2\\)", meaning: "the same three numbers in the second equation" },
        ],
      },
      authoredExample: {
        prompt: "How many solutions do \\(3x - 5y = 7\\) and \\(9x - 15y = 21\\) have?",
        steps: [
          "\\(\\frac{a_1}{a_2} = \\frac{3}{9} = \\frac{1}{3}\\) and \\(\\frac{b_1}{b_2} = \\frac{-5}{-15} = \\frac{1}{3}\\), so the left sides are in proportion.",
          "\\(\\frac{c_1}{c_2} = \\frac{7}{21} = \\frac{1}{3}\\) as well.",
          "All three ratios match: the second equation is the first one times 3, the same line.",
        ],
        answer: "Infinitely many",
      },
      selfCheckExample: {
        prompt: "For what value of \\(k\\) do \\(2x + ky = 9\\) and \\(6x + 12y = 5\\) have no solution?",
        steps: [
          "Need \\(\\frac{2}{6} = \\frac{k}{12}\\), so \\(k = 4\\).",
          "Check the constants: \\(\\frac{9}{5} \\ne \\frac{1}{3}\\), so the lines are parallel, not the same.",
        ],
        answer: "\\(k = 4\\)",
      },
      practiceSet: [
        { prompt: "How many solutions do \\(2x + 3y = 8\\) and \\(4x - 3y = 1\\) have?", answer: "Exactly one (\\(\\frac{1}{2} \\ne \\frac{3}{-3}\\))" },
        {
          prompt: "How many solutions do \\(5x + 2y = 6\\) and \\(10x + 4y = 9\\) have?",
          answer: "None: the lines are parallel (\\(\\frac{1}{2} = \\frac{1}{2} \\ne \\frac{2}{3}\\))",
        },
        {
          prompt: "For what value of \\(k\\) do \\(kx + 6y = 12\\) and \\(2x + 3y = 6\\) have infinitely many solutions?",
          answer: "\\(k = 4\\) (every ratio must be 2)",
        },
        {
          prompt: "For which values of \\(p\\) do \\(px + 2y = 5\\) and \\(3x + y = 1\\) have exactly one solution?",
          answer: "Every value except \\(p = 6\\)",
        },
      ],
      pyqExampleId: "ebc4cb56-d351-4082-8860-aaa9252e2626",
      traps: [
        {
          title: "Calling proportional left sides the same line",
          body:
            "Matching ratios of the \\(x\\) and \\(y\\) numbers only say the lines have the same slope. They are the same line only if the constants are in that ratio too; otherwise they are parallel and never meet.",
        },
        {
          title: "Expecting two lines to meet twice",
          body:
            "Two straight lines meet once, never, or at every point. An option such as \"intersecting at two points\" can be struck out at sight.",
        },
        {
          title: "Taking ratios with the constants on different sides",
          body:
            "\\(x + 2y = 4\\) and \\(2x + 4y - 8 = 0\\) are the same line. Reading the constants as 4 and \\(-8\\) gives a ratio of \\(-\\frac{1}{2}\\) and the wrong verdict \"parallel\". Move both constants to the same side first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslleeq-word",
      name: "Turning words into equations",
      intuition:
        "A word problem is an equation written in sentences. Give the unknown a letter, turn each phrase into algebra in the order it is read, and the sentence \"is\" becomes the equals sign.",
      definition:
        "- Give a letter to the quantity asked for. If two quantities are tied together (they add up to 64), write the second with the same letter (\\(x\\) and \\(64 - x\\)) so only one unknown remains.\n" +
        "- Translate phrase by phrase: \"8 less than three times the larger\" is \\(3x - 8\\). Start from what follows \"than\", then add for \"more than\" or take away for \"less than\".\n" +
        "- **Fast route (sum and difference)**: two numbers with sum \\(S\\) and difference \\(D\\) are \\(\\frac{S + D}{2}\\) and \\(\\frac{S - D}{2}\\).\n" +
        "- **Fast route (closing a gap)**: when one amount rises by \\(r_1\\) each week and another falls by \\(r_2\\), the gap between them shrinks by \\(r_1 + r_2\\) a week, so they are equal after \\(\\text{gap} \\div (r_1 + r_2)\\) weeks. If both rise, the gap shrinks only by the difference of the two rates, and only if the smaller amount grows faster; otherwise they never meet.\n" +
        "- **Fast route (options)**: put each option back into the words. The right answer fits every sentence, not just the first.",
      formula: {
        label: "Sum and difference, and the time to close a gap",
        latex:
          "\\text{numbers} = \\frac{S + D}{2},\\ \\frac{S - D}{2} \\qquad \\text{time to be equal} = \\frac{\\text{gap}}{r_1 + r_2}",
        symbols: [
          { symbol: "S, D", meaning: "the sum and the difference of the two numbers" },
          { symbol: "\\(r_1, r_2\\)", meaning: "how fast one amount rises and the other falls, per week" },
        ],
      },
      authoredExample: {
        prompt:
          "Two numbers add up to 64. Five times the smaller number is 8 less than three times the larger. Find the two numbers.",
        steps: [
          "Let the larger be \\(x\\); the smaller is \\(64 - x\\).",
          "\"Five times the smaller is 8 less than three times the larger\": \\(5(64 - x) = 3x - 8\\).",
          "\\(320 - 5x = 3x - 8\\), so \\(8x = 328\\) and \\(x = 41\\). The smaller is \\(64 - 41 = 23\\).",
          "Check: \\(5 \\times 23 = 115\\) and \\(3 \\times 41 - 8 = 115\\).",
        ],
        answer: "41 and 23",
      },
      selfCheckExample: {
        prompt:
          "A tank holds 900 litres and loses 45 litres an hour. A second tank holds 150 litres and gains 30 litres an hour. After how many hours will they hold the same amount?",
        steps: [
          "The gap is \\(900 - 150 = 750\\) litres, and it shrinks by \\(45 + 30 = 75\\) litres an hour.",
          "\\(750 \\div 75 = 10\\) hours. Check: \\(900 - 450 = 450\\) and \\(150 + 300 = 450\\).",
        ],
        answer: "10 hours",
      },
      practiceSet: [
        { prompt: "Two numbers have a sum of 90 and a difference of 24. Find the two numbers.", answer: "57 and 33" },
        {
          prompt: "A pen costs ₹15 more than a pencil. Three pens and four pencils cost ₹185 in all. Find the cost of one pencil.",
          answer: "₹20 (\\(7p + 45 = 185\\))",
        },
        {
          prompt:
            "Amit has ₹2,000 and saves ₹500 a month. Bina has ₹5,000 and saves ₹200 a month. After how many months will they have the same amount?",
          answer: "10 months (gap 3,000 shrinks by 300 a month)",
        },
        {
          prompt:
            "A test has 40 questions, with 3 marks for a right answer and 1 mark taken off for a wrong one. A student attempts all 40 and scores 80. How many did he get right?",
          answer: "30 (\\(3r - (40 - r) = 80\\))",
        },
      ],
      pyqExampleId: "f7ce9183-8564-4864-bd21-89595a03b2b1",
      traps: [
        {
          title: "Putting \"more than\" on the wrong side",
          body:
            "\"Three times the larger is 20 more than twice the smaller\" means \\(3L = 2s + 20\\). Writing \\(3L + 20 = 2s\\) turns the sentence round and gives a different pair.",
        },
        {
          title: "Adding the rates when both amounts grow",
          body:
            "If both people are saving, the gap between them shrinks only by the difference of their monthly savings. Adding the two rates is right only when one amount rises while the other falls.",
        },
        {
          title: "Giving one number when two are asked",
          body:
            "With the larger number as \\(x\\), solving for \\(x\\) answers only half the question. The smaller is still the sum minus \\(x\\), and the options list both.",
        },
      ],
    },
  ],
};
