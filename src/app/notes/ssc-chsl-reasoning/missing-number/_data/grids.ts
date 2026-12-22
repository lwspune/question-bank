import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RMN_GRIDS_NOTE: SubtopicNote = {
  subtopicName: "Missing Number in Grids",
  title: "Missing Number in Grids",
  oneLineDefinition:
    "A grid or a set of small boxes hides one multiplication rule. Find it on a full line, prove it on a second, then work back to the gap.",
  whyItMatters:
    "Eleven questions in the bank, all from the November 2025 shifts: five EASY and six MODERATE. Seven give rows or columns of three numbers and a result, and four give three 2 by 2 boxes. Every one of the eleven is settled by a product: alone, doubled, or with a small number added or taken away.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrmngr-product",
      name: "The product of a line, then a multiplier",
      intuition:
        "When one number in each line is far bigger than the others put together, adding cannot reach it. Multiply the small numbers and compare: the result is the product itself, or the product doubled.",
      definition:
        "The order to try, on the first full line:\n" +
        "- **Find the result.** It is the biggest number of each line. If the last number of each row is the big one, the rule runs across; if the bottom row is the big one, it runs down each column.\n" +
        "- **Size check.** A result far above the sum of the others points to a product.\n" +
        "- **Multiply the full line and compare.** Same number: the rule is the plain product. Twice as big: product times 2. Three times as big: product times 3. Half as big: product halved.\n" +
        "- **Prove it on a second full line.** A rule seen on one line only is a guess.\n" +
        "- **Work back to the gap.** If a factor is missing, divide the result by everything you know, the multiplier included.\n" +
        "- **Fast route: divisibility.** The result must divide exactly by the known numbers and the multiplier. Try the options against that before working the line out. This is safe only when one option passes; if two pass, finish the sum.",
      formula: {
        label: "Product of a line",
        latex: "\\(a \\times b \\times c \\times k = d\\)",
        symbols: [
          { symbol: "\\(a, b, c\\)", meaning: "the three small numbers of the line" },
          { symbol: "\\(k\\)", meaning: "the multiplier, usually 1 or 2, sometimes 3 or a half" },
          { symbol: "\\(d\\)", meaning: "the result, the biggest number of the line" },
        ],
      },
      authoredExample: {
        prompt:
          "Find the missing number. Each row has three numbers and a result: (3, 4, 2, 48), (5, 2, 6, 120), (2, 9, ?, 144).",
        steps: [
          "The result is the last number of each row. 48 is far above \\(3 + 4 + 2 = 9\\), so try a product: \\(3 \\times 4 \\times 2 = 24\\), and 48 is twice 24.",
          "Prove it on row 2: \\(5 \\times 2 \\times 6 = 60\\), and \\(60 \\times 2 = 120\\). The rule is the product times 2.",
          "Row 3: \\(2 \\times 9 \\times ? \\times 2 = 144\\), so \\(36 \\times ? = 144\\) and \\(? = 4\\).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt:
          "Find the missing number. Each column has three numbers and a result at the bottom. Column 1: 2, 5, 3 and 30. Column 2: 4, 3, 6 and 72. Column 3: 7, ?, 2 and 56.",
        steps: [
          "The bottom numbers are the big ones, so the rule runs down each column.",
          "Column 1: \\(2 \\times 5 \\times 3 = 30\\). Column 2: \\(4 \\times 3 \\times 6 = 72\\). The rule is the plain product.",
          "Column 3: \\(7 \\times ? \\times 2 = 56\\), so \\(14 \\times ? = 56\\) and \\(? = 4\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        {
          prompt: "Find the missing number. Rows: (2, 3, 4, 24), (5, 1, 6, 30), (3, 3, ?, 27).",
          answer: "3",
          method: "Plain product: \\(9 \\times ? = 27\\).",
        },
        {
          prompt: "Find the missing number. Rows: (2, 5, 3, 90), (4, 1, 7, 84), (6, 2, 2, ?).",
          answer: "72",
          method: "Product times 3: \\(24 \\times 3\\).",
        },
        {
          prompt: "Find the missing number. Rows: (8, 3, 1, 12), (6, 5, 2, 30), (4, 7, ?, 42).",
          answer: "3",
          method: "Product halved: \\(28 \\times ? = 84\\).",
        },
        {
          prompt:
            "Find the missing number. Rows: (3, 6, 2, 72), (4, 5, 3, 120), (2, 7, ?, 140). Options: 3, 4, 5, 10.",
          answer: "5",
          method: "Product times 2: \\(28 \\times ? = 140\\). The 10 is the plain-product answer.",
        },
      ],
      pyqExampleId: "481d778d-ba74-443b-8b94-7a5d5b4ab66e",
      traps: [
        {
          title: "Forgetting the multiplier when a factor is missing",
          body:
            "If the full rows give double their product, divide the result by the known numbers AND by 2. SSC often prints the answer you get without the 2 as one of the options.",
        },
        {
          title: "Reading across when the rule runs down",
          body:
            "When the biggest numbers sit in the bottom row, the rule works on each column. Multiplying along a row then fits nothing.",
        },
        {
          title: "Trusting one line",
          body:
            "The row (2, 2, 2, 8) fits both the product and the sum plus 2. Only a second full line shows which rule the setter meant.",
        },
        {
          title: "Dividing by too little",
          body:
            "In \\(5 \\times 3 \\times ? \\times 2 = 60\\) the known part is \\(5 \\times 3 \\times 2 = 30\\), so the gap is 2. Dividing 60 by 15 alone gives 4, which is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmngr-shift",
      name: "Product plus or minus a fixed number",
      intuition:
        "Sometimes the product lands close to the result but not on it. If every full line misses by the same small amount, that amount is part of the rule.",
      definition:
        "- **Multiply each full line** and write the gap: result minus product.\n" +
        "- **Same gap on every full line:** the rule is product plus that gap (or minus, when the result is smaller).\n" +
        "- **Different gaps:** this is not the rule. Go back and try a multiplier, or check the direction (rows or columns).\n" +
        "- **Missing result:** multiply the last line and add or take away the gap.\n" +
        "- **Missing factor:** undo in reverse order. First take away the gap (or add it back), then divide by the known numbers.\n" +
        "- **Fast route:** the gap is usually 1 to 6. Once you know it, take it off every option result in your head and check which leaves a clean product.",
      formula: {
        label: "Product with a fixed change",
        latex: "\\(a \\times b \\times c \\pm m = d\\)",
        symbols: [
          { symbol: "\\(m\\)", meaning: "the fixed gap, the same on every line" },
          { symbol: "\\(d\\)", meaning: "the result" },
        ],
      },
      authoredExample: {
        prompt: "Find the missing number. Rows: (2, 3, 4, 27), (5, 2, 3, 33), (3, 3, 2, ?).",
        steps: [
          "Row 1: \\(2 \\times 3 \\times 4 = 24\\), and 27 is 3 more.",
          "Row 2: \\(5 \\times 2 \\times 3 = 30\\), and 33 is 3 more. The gap is the same, so the rule is product plus 3.",
          "Row 3: \\(3 \\times 3 \\times 2 + 3 = 18 + 3 = 21\\).",
        ],
        answer: "21",
      },
      selfCheckExample: {
        prompt:
          "Find the missing number. Each column has three numbers and a result at the bottom. Column 1: 4, 2, 6 and 46. Column 2: 3, 5, 3 and 43. Column 3: 2, 7, 4 and ?.",
        steps: [
          "Column 1: \\(4 \\times 2 \\times 6 = 48\\), and 46 is 2 less. Column 2: \\(3 \\times 5 \\times 3 = 45\\), and 43 is 2 less.",
          "The rule is product minus 2. Column 3: \\(2 \\times 7 \\times 4 - 2 = 56 - 2 = 54\\).",
        ],
        answer: "54",
      },
      practiceSet: [
        {
          prompt: "Find the missing number. Rows: (3, 2, 5, 34), (4, 4, 2, 36), (6, 1, 3, ?).",
          answer: "22",
          method: "Product plus 4: \\(18 + 4\\).",
        },
        {
          prompt: "Find the missing number. Rows: (5, 3, 2, 27), (2, 6, 4, 45), (7, 2, 2, ?).",
          answer: "25",
          method: "Product minus 3: \\(28 - 3\\).",
        },
        {
          prompt: "Find the missing number. Rows: (2, 4, 3, 30), (5, 3, 2, 36), (4, ?, 3, 54).",
          answer: "4",
          method: "Product plus 6: take 6 away first, \\(12 \\times ? = 48\\).",
        },
        {
          prompt: "Find the missing number. Rows: (3, 4, 2, 25), (2, 5, 5, 51), (6, 2, 4, ?).",
          answer: "49",
          method: "Product plus 1: \\(48 + 1\\).",
        },
      ],
      pyqExampleId: "7caf22a5-ebca-42ff-bba0-c8d4cf5a96c2",
      traps: [
        {
          title: "Accepting gaps that are not equal",
          body:
            "If one row is 3 above its product and the next is 5 above, the rule is not product plus a fixed number. Look for a multiplier or the other direction instead.",
        },
        {
          title: "Getting the sign of the gap wrong",
          body:
            "A result one below its product means minus 1. Adding 1 on the last line instead puts you 2 away from the answer, and that number is often an option.",
        },
        {
          title: "Dividing before taking off the gap",
          body:
            "With product plus 6 equal to 54 and one factor missing, take the 6 away first, then divide. Dividing 54 first gives no whole number and no rule.",
        },
        {
          title: "Multiplying only two of the three numbers",
          body:
            "In these grids the rule used all three small numbers of a line. If two of them alone seem to fit row 1, test row 2 before you rely on it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmngr-boxes",
      name: "Two by two boxes",
      intuition:
        "Each box holds four numbers. Two of them multiply, a third is added or taken away, and the fourth is the result. The job is to find which cells play which part, and the same cells play it in every box.",
      definition:
        "SSC prints each box as a small table: the first line is the top pair, the second line the bottom pair.\n" +
        "1. Take a full box. Its biggest number is usually the result.\n" +
        "2. Take each of the other three numbers away from the result in turn. If what is left equals the product of the remaining two, you have the rule. If nothing fits, add each one to the result instead: the rule may take a number away.\n" +
        "3. Write the rule by position, for example top left times top right plus bottom right gives bottom left.\n" +
        "4. Prove it on the second full box, with the same positions.\n" +
        "5. In the box with the gap, put the numbers in the same positions and solve. A missing factor: take the added number away first, then divide.\n" +
        "- In the bank the result sat bottom left in two questions and bottom right in two, so find it by size, never by place.",
      formula: {
        label: "Rule inside a box",
        latex: "\\(p \\times q \\pm r = s\\)",
        symbols: [
          { symbol: "\\(p, q\\)", meaning: "the two cells that multiply" },
          { symbol: "\\(r\\)", meaning: "the cell that is added or taken away" },
          { symbol: "\\(s\\)", meaning: "the result, usually the biggest cell" },
        ],
      },
      authoredExample: {
        prompt:
          "Find the missing number. Box 1 has 3 and 5 on top, 2 and 17 below. Box 2 has 6 and 2 on top, 4 and 16 below. Box 3 has 5 and 4 on top, 3 and ? below.",
        steps: [
          "Box 1: the biggest number is 17, bottom right. Take 2 away: 15, which is \\(3 \\times 5\\). So top left times top right plus bottom left gives bottom right.",
          "Box 2, same positions: \\(6 \\times 2 + 4 = 16\\). The rule holds.",
          "Box 3: \\(5 \\times 4 + 3 = 23\\).",
        ],
        answer: "23",
      },
      selfCheckExample: {
        prompt:
          "Find the missing number. Box 1 has 5 and 7 on top, 23 and 6 below. Box 2 has 4 and 3 on top, 33 and 9 below. Box 3 has 3 and 8 on top, ? and 7 below.",
        steps: [
          "Box 1: the result is 23, bottom left. Adding 7 gives 30, which is \\(5 \\times 6\\). So top left times bottom right minus top right gives bottom left.",
          "Box 2: \\(4 \\times 9 - 3 = 33\\). The rule holds.",
          "Box 3: \\(3 \\times 7 - 8 = 21 - 8 = 13\\).",
        ],
        answer: "13",
      },
      practiceSet: [
        {
          prompt:
            "Find the missing number. Box 1 has 6 and 4 on top, 5 and 19 below. Box 2 has 7 and 3 on top, 4 and 17 below. Box 3 has 5 and 5 on top, 8 and ? below.",
          answer: "17",
          method: "Top left times top right minus bottom left: \\(25 - 8\\).",
        },
        {
          prompt:
            "Find the missing number. Box 1 has 2 and 7 on top, 17 and 5 below. Box 2 has 3 and 4 on top, 22 and 6 below. Box 3 has 4 and ? on top, 30 and 6 below.",
          answer: "6",
          method: "Top left times bottom right plus top right gives bottom left: \\(24 + ? = 30\\).",
        },
        {
          prompt:
            "Find the missing number. Box 1 has 3 and 2 on top, 4 and 14 below. Box 2 has 5 and 1 on top, 6 and 31 below. Box 3 has 4 and 3 on top, 8 and ? below.",
          answer: "35",
          method: "Top left times bottom left plus top right: \\(32 + 3\\).",
        },
        {
          prompt:
            "Find the missing number. Box 1 has 4 and 3 on top, 5 and 17 below. Box 2 has 6 and 2 on top, 1 and 13 below. Box 3 has ? and 5 on top, 4 and 39 below.",
          answer: "7",
          method: "Top left times top right plus bottom left: \\(5 \\times ? = 35\\).",
        },
      ],
      pyqExampleId: "974f4bd6-388e-4859-aec1-9f104b6c2444",
      traps: [
        {
          title: "Changing the cells between boxes",
          body:
            "The cells that multiply must sit in the same places in every box. A rule that multiplies the top pair in one box and a column pair in the next is two rules, and neither is the answer.",
        },
        {
          title: "Taking the bottom right as the result every time",
          body:
            "The result can sit in any corner. Find it as the biggest number of a full box, then read the rule from there.",
        },
        {
          title: "Reading the box in the wrong order",
          body:
            "The first printed line is the top pair and the second line is the bottom pair. Mixing up top right and bottom left gives a rule that fits no box.",
        },
        {
          title: "Starting from the box with the gap",
          body:
            "The box with the question mark cannot prove any rule. Find the rule on a full box, check it on the other full box, and only then fill the gap.",
        },
      ],
    },
  ],
};
