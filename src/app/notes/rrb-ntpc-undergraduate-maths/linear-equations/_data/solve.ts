import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_LE_SOLVE_NOTE: SubtopicNote = {
  subtopicName: "Solving Linear Systems",
  title: "Solving Linear Systems",
  oneLineDefinition:
    "Two equations in two unknowns are solved by removing one unknown: add or subtract the equations (elimination), or put one into the other (substitution).",
  whyItMatters:
    "Nine questions in the bank, eight EASY and one MODERATE. Each one states its two equations outright, as the prices of two items or as two facts about two numbers, so there is nothing to translate: the marks go to the student who picks the quickest way to remove one unknown. Two of the nine ask only for a total such as three of each item, and one addition settles those.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrulesv-elim",
      name: "Elimination and substitution",
      intuition:
        "Two equations about the same two unknowns can be combined. Scale them so that one unknown carries the same number in both, subtract, and that unknown is gone. When one equation already says what an unknown equals, put that straight into the other equation instead.",
      definition:
        "- **Elimination:** multiply each equation so one unknown has equal coefficients, then subtract. If its signs are opposite (\\(+2y\\) and \\(-2y\\)), add instead.\n" +
        "- **Substitution:** when an equation reads \\(y = \\ldots\\), or is one step from it, replace \\(y\\) in the other equation.\n" +
        "- Put the value you find into the simpler equation for the second unknown, then check both equations.\n" +
        "- **Fast route:** find only what is asked. If the stem wants the price of one notebook, remove the other item and stop there.\n" +
        "- **Fast route:** when both equations hold the same term (6 pens in each), subtract them as they stand. No scaling is needed.\n" +
        "- The formula below solves any pair at once, but on paper elimination is usually quicker.",
      formula: {
        label: "Two equations in two unknowns",
        latex:
          "a_1x + b_1y = c_1,\\; a_2x + b_2y = c_2 \\;\\Rightarrow\\; x = \\frac{c_1b_2 - c_2b_1}{a_1b_2 - a_2b_1}, \\quad y = \\frac{a_1c_2 - a_2c_1}{a_1b_2 - a_2b_1}",
        symbols: [
          { symbol: "\\(a_1, b_1, c_1\\)", meaning: "the numbers in the first equation" },
          { symbol: "\\(a_2, b_2, c_2\\)", meaning: "the numbers in the second equation" },
        ],
      },
      authoredExample: {
        prompt:
          "Four kilograms of rice and three kilograms of dal cost ₹520. Two kilograms of rice and five kilograms of dal cost ₹610. Find the price of one kilogram of dal.",
        steps: [
          "Write \\(4r + 3d = 520\\) and \\(2r + 5d = 610\\).",
          "Double the second equation so rice has the same coefficient: \\(4r + 10d = 1220\\).",
          "Subtract the first equation: \\(7d = 700\\), so \\(d = 100\\).",
          "Check: \\(r = (520 - 300) \\div 4 = 55\\), and \\(2 \\times 55 + 5 \\times 100 = 610\\).",
        ],
        answer: "₹100",
      },
      selfCheckExample: {
        prompt: "Solve \\(3x + 2y = 32\\) and \\(5x - 2y = 16\\).",
        steps: [
          "The y terms have opposite signs, so add: \\(8x = 48\\) and \\(x = 6\\).",
          "Then \\(2y = 32 - 18 = 14\\), so \\(y = 7\\).",
          "Check: \\(30 - 14 = 16\\).",
        ],
        answer: "x = 6, y = 7",
      },
      practiceSet: [
        { prompt: "Solve \\(x + y = 17\\) and \\(x - y = 5\\).", answer: "x = 11, y = 6", method: "Add: \\(2x = 22\\)." },
        {
          prompt: "Two pens and three erasers cost ₹46, and two pens and one eraser cost ₹34. Find the cost of one eraser.",
          answer: "₹6",
          method: "Subtract: \\(2e = 12\\).",
        },
        { prompt: "Solve \\(2x + 3y = 23\\) and \\(y = x + 1\\).", answer: "x = 4, y = 5", method: "Substitute: \\(5x + 3 = 23\\)." },
        {
          prompt: "Five bananas and two apples cost ₹70, and three bananas and four apples cost ₹84. Find the cost of one apple.",
          answer: "₹15",
          method: "Double the first: \\(10b + 4a = 140\\); subtract the second: \\(7b = 56\\), so \\(b = 8\\) and \\(2a = 30\\).",
        },
      ],
      pyqExampleId: "5315e15e-59f8-490f-bf3b-05920590c27f",
      traps: [
        {
          title: "Subtracting when the signs are opposite",
          body: "In \\(3x + 2y = 32\\) and \\(5x - 2y = 16\\) the y terms cancel only when the equations are added. Subtracting gives \\(-2x + 4y = 16\\), which removes nothing.",
        },
        {
          title: "Stopping at the wrong unknown",
          body: "Elimination hands you one unknown first. If the question asks for the other item, put the value back into an equation before you mark an answer.",
        },
        {
          title: "Scaling only part of an equation",
          body: "Doubling an equation doubles every term, the right side too: \\(2r + 5d = 610\\) doubled is \\(4r + 10d = 1220\\), not \\(4r + 10d = 610\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrulesv-numbers",
      name: "Two numbers from a sum or a difference",
      intuition:
        "A stem about two numbers gives two facts, and one of them is usually a plain sum or difference. Write the second number in terms of the first, and the other fact becomes one equation in one unknown.",
      definition:
        "- Call the smaller number s. A difference d makes the larger \\(s + d\\); a sum S makes it \\(S - s\\).\n" +
        "- Translate the second fact word by word. \"Three times the smaller exceeds twice the larger by 4\" is \\(3s - 2L = 4\\). \"Twice the larger is 7 more than the smaller\" is \\(2L = s + 7\\).\n" +
        "- **Fast route:** with a sum S and a difference D, the larger number is \\(\\frac{S + D}{2}\\) and the smaller \\(\\frac{S - D}{2}\\).\n" +
        "- **Fast route:** test the options. Take an option as the larger number, find the smaller from the first fact, and check the second fact. Usually only one option passes.\n" +
        "- The numbers need not be whole. A decimal option is not wrong for being a decimal.",
      formula: {
        label: "Sum and difference",
        latex: "\\text{larger} = \\frac{S + D}{2} \\qquad \\text{smaller} = \\frac{S - D}{2}",
        symbols: [
          { symbol: "S", meaning: "the sum of the two numbers" },
          { symbol: "D", meaning: "their difference" },
        ],
      },
      authoredExample: {
        prompt: "The sum of two numbers is 40. Four times the smaller is 5 more than the larger. Find the larger number.",
        steps: [
          "Let the smaller be s, so the larger is \\(40 - s\\).",
          "\\(4s = (40 - s) + 5\\), so \\(5s = 45\\) and \\(s = 9\\).",
          "The larger is \\(40 - 9 = 31\\).",
          "Check: \\(4 \\times 9 = 36 = 31 + 5\\).",
        ],
        answer: "31",
      },
      selfCheckExample: {
        prompt: "Two numbers differ by 6. Three times the smaller is 2 less than twice the larger. Find the smaller number.",
        steps: [
          "The larger is \\(s + 6\\), so \\(3s = 2(s + 6) - 2 = 2s + 10\\).",
          "So \\(s = 10\\) and the larger is 16.",
          "Check: \\(2 \\times 16 - 2 = 30 = 3 \\times 10\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "The sum of two numbers is 50 and their difference is 14. Find the larger number.", answer: "32", method: "\\((50 + 14) \\div 2\\)." },
        { prompt: "The sum of two numbers is 35 and their difference is 9. Find the smaller number.", answer: "13", method: "\\((35 - 9) \\div 2\\)." },
        {
          prompt: "Two numbers differ by 5. Twice the larger exceeds three times the smaller by 1. Find the larger number.",
          answer: "14",
          method: "\\(2(s + 5) - 3s = 1\\), so \\(s = 9\\).",
        },
        {
          prompt: "The sum of two numbers is 23, and twice the larger equals three times the smaller. Find the larger number.",
          answer: "13.8",
          method: "\\(2L = 3(23 - L)\\), so \\(5L = 69\\).",
        },
      ],
      pyqExampleId: "f70487a8-ca79-41b9-9351-e38e4df56112",
      traps: [
        {
          title: "Reading \"exceeds by\" the wrong way round",
          body: "\"Three times the smaller exceeds twice the larger by 4\" is \\(3s - 2L = 4\\). Writing \\(2L - 3s = 4\\) flips the sign and usually lands on a wrong option.",
        },
        {
          title: "Rejecting a decimal answer",
          body: "Two numbers need not be whole. A sum of 23 with twice the larger equal to three times the smaller gives 13.8 and 9.2, and both are correct.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrulesv-swap",
      name: "Swapped coefficients: add and subtract",
      intuition:
        "When two equations use the same two numbers in swapped places (7c + 4p and 4c + 7p), adding them gives a multiple of c + p, and subtracting gives a multiple of c − p. A question that asks for the same number of each item needs only the addition.",
      definition:
        "- For \\(ax + by = p\\) and \\(bx + ay = q\\): adding gives \\((a + b)(x + y) = p + q\\), and subtracting gives \\((a - b)(x - y) = p - q\\).\n" +
        "- **Fast route:** if the stem asks for k of each item, the answer is \\(k \\times \\frac{p + q}{a + b}\\). Neither price is needed.\n" +
        "- If it asks for one item alone, find \\(x + y\\) and \\(x - y\\) from the two results, then add and halve.\n" +
        "- **When it breaks:** the coefficients must be exactly swapped. For \\(5x + 3y\\) and \\(4x + 5y\\) the sum is \\(9x + 8y\\), not a multiple of \\(x + y\\), so solve by elimination.",
      formula: {
        label: "Swapped coefficients",
        latex: "(a + b)(x + y) = p + q \\qquad (a - b)(x - y) = p - q",
      },
      authoredExample: {
        prompt: "Seven cups and four plates cost ₹290, while four cups and seven plates cost ₹260. Find the cost of five cups and five plates.",
        steps: [
          "The coefficients 7 and 4 are swapped, so add: \\(11c + 11p = 550\\).",
          "So \\(c + p = 50\\), and five of each cost \\(5 \\times 50 = 250\\).",
          "Check: subtracting gives \\(3(c - p) = 30\\), so \\(c = 30\\) and \\(p = 20\\); then \\(210 + 80 = 290\\).",
        ],
        answer: "₹250",
      },
      selfCheckExample: {
        prompt: "Solve \\(6x + 2y = 52\\) and \\(2x + 6y = 44\\).",
        steps: [
          "Add: \\(8(x + y) = 96\\), so \\(x + y = 12\\).",
          "Subtract: \\(4(x - y) = 8\\), so \\(x - y = 2\\).",
          "So \\(x = 7\\) and \\(y = 5\\). Check: \\(42 + 10 = 52\\) and \\(14 + 30 = 44\\).",
        ],
        answer: "x = 7, y = 5",
      },
      practiceSet: [
        {
          prompt: "Three shirts and two caps cost ₹1,150, and two shirts and three caps cost ₹1,100. Find the cost of one shirt and one cap together.",
          answer: "₹450",
          method: "\\(5(s + c) = 2250\\).",
        },
        { prompt: "If \\(9x + 4y = 79\\) and \\(4x + 9y = 64\\), find \\(x - y\\).", answer: "3", method: "Subtract: \\(5(x - y) = 15\\)." },
        {
          prompt: "Six kites and five spools cost ₹265, and five kites and six spools cost ₹263. Find the cost of four kites and four spools.",
          answer: "₹192",
          method: "\\(11(k + s) = 528\\), so \\(k + s = 48\\).",
        },
      ],
      pyqExampleId: "6a5f433c-0c26-4764-a0ad-42bde1d99d65",
      traps: [
        {
          title: "Using the shortcut on coefficients that are not swapped",
          body: "Adding \\(5x + 3y\\) and \\(4x + 5y\\) gives \\(9x + 8y\\), which is not a multiple of \\(x + y\\). The add-and-subtract route needs the two numbers exactly swapped.",
        },
        {
          title: "Dividing by the wrong number",
          body: "After adding \\(7c + 4p\\) and \\(4c + 7p\\), divide by 11, the sum of the two coefficients, to get \\(c + p\\). Dividing by 7 or by 4 gives no meaningful price.",
        },
      ],
    },
  ],
};
