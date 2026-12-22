import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SI_BRACKETS_NOTE: SubtopicNote = {
  subtopicName: "BODMAS and Brackets",
  title: "BODMAS and Brackets",
  oneLineDefinition:
    "Clear the brackets first, then powers and roots, then multiply and divide from left to right, and add and subtract last.",
  whyItMatters:
    "Twelve questions in the bank, all EASY, each from a different shift. They are quick marks only when the order is right: the four options usually sit one or two apart, so a single slip in a sign or a step lands on a printed wrong answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusibr-order",
      name: "The order of operations",
      intuition:
        "A long expression is a queue of small jobs. Everyone agrees on the order in which the jobs are done, so the same expression always gives the same answer, whoever works it.",
      definition:
        "- **B**rackets first, then **O**rders (powers and roots), then **D**ivision and **M**ultiplication, then **A**ddition and **S**ubtraction.\n" +
        "- Division and multiplication have the same rank: work them from left to right as they appear. Addition and subtraction also share one rank.\n" +
        "- A root sign acts like a bracket: \\(\\sqrt{5^2} = \\sqrt{25} = 5\\).\n" +
        "- When two products share a factor, take it out: \\(a \\times c - b \\times c = (a - b) \\times c\\).\n" +
        "- **Fast route:** once every product and quotient is worked out, add all the positive terms, add all the negative terms, and subtract once. Never group terms before the products are done.",
      formula: {
        label: "Order of operations",
        latex: "\\text{Brackets} \\to \\text{Powers and roots} \\to \\times, \\div \\to +, -",
      },
      authoredExample: {
        prompt: "Simplify: \\(7^2 - 48 \\div 6 \\times 2 + \\sqrt{121}\\)",
        steps: [
          "Powers and roots: \\(7^2 = 49\\) and \\(\\sqrt{121} = 11\\).",
          "Division and multiplication, left to right: \\(48 \\div 6 = 8\\), then \\(8 \\times 2 = 16\\).",
          "Now \\(49 - 16 + 11\\).",
          "Fast route: positives \\(49 + 11 = 60\\), negatives \\(16\\), so \\(60 - 16 = 44\\).",
        ],
        answer: "44",
      },
      selfCheckExample: {
        prompt: "Simplify: \\(25 \\times 12 - 15 \\times 12 + 40\\)",
        steps: [
          "Full method: \\(300 - 180 + 40 = 160\\).",
          "Fast route: take out the common 12, \\((25 - 15) \\times 12 = 120\\), then add 40.",
        ],
        answer: "160",
      },
      practiceSet: [
        { prompt: "Simplify: \\(24 \\div 4 \\times 3\\)", answer: "18" },
        { prompt: "Simplify: \\(5 + 3 \\times 6 - 4\\)", answer: "19" },
        { prompt: "Simplify: \\(6^2 - \\sqrt{64} \\times 3\\)", answer: "12" },
        {
          prompt: "A shop sells 14 pens a day at ₹9 each. How much money does it take in over 30 days?",
          answer: "₹3,780",
        },
      ],
      pyqExampleId: "f860b6fd-9da6-4787-a6e2-bc9fd8015bfc",
      traps: [
        {
          title: "Multiplying before dividing every time",
          body:
            "Division and multiplication share one rank. \\(40 \\div 5 \\times 2\\) is \\(8 \\times 2 = 16\\), not \\(40 \\div 10 = 4\\). Work them in the order they are written.",
        },
        {
          title: "Adding first when a subtraction comes before it",
          body:
            "\\(20 - 8 + 2\\) is read left to right: \\(12 + 2 = 14\\). Doing \\(8 + 2\\) first gives 10, which is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusibr-nested",
      name: "Brackets from the inside out",
      intuition:
        "Nested brackets are boxes inside boxes. Open the smallest box first and write down its value; the next box then becomes a short sum of its own.",
      definition:
        "- Clear brackets in the order ( ), then { }, then [ ]: always the innermost first.\n" +
        "- Inside each bracket, the order of operations applies again.\n" +
        "- A minus sign in front of a bracket changes the sign of every term inside when the bracket is removed: \\(15 - (6 - 2) = 15 - 6 + 2 = 11\\).\n" +
        "- A negative number times a bracket: work the bracket, then multiply and keep the sign, \\(-4 \\times (3 + 5) = -32\\).\n" +
        "- **Check:** when the options differ only in the last digit, redo the units digits of each step. This catches a slip in adding or multiplying whole numbers, but it does not replace the working, and it fails once a division gives a remainder.",
      authoredExample: {
        prompt: "Simplify: \\(40 - [5 \\times \\{18 - (3 + 7)\\} - 25]\\)",
        steps: [
          "Innermost: \\(3 + 7 = 10\\).",
          "Curly bracket: \\(18 - 10 = 8\\).",
          "Square bracket: \\(5 \\times 8 - 25 = 40 - 25 = 15\\).",
          "Finally \\(40 - 15 = 25\\).",
        ],
        answer: "25",
      },
      selfCheckExample: {
        prompt: "Simplify: \\(12 - 3 \\times [8 - (2 + 4)] + 6\\)",
        steps: [
          "\\(2 + 4 = 6\\), so the square bracket is \\(8 - 6 = 2\\).",
          "\\(3 \\times 2 = 6\\), then \\(12 - 6 + 6 = 12\\).",
        ],
        answer: "12",
      },
      practiceSet: [
        { prompt: "Simplify: \\(50 - (14 - 6)\\)", answer: "42" },
        { prompt: "Simplify: \\(20 + [-3 \\times (11 - 4)]\\)", answer: "\\(-1\\)" },
        { prompt: "Simplify: \\(\\{(4^2 - 6) \\times 3\\} \\div 5\\)", answer: "6" },
        { prompt: "Simplify: \\(9 - [4 + \\{7 - (5 - 1)\\}]\\)", answer: "2" },
      ],
      pyqExampleId: "686fb280-11c3-471a-a903-baf458bc1322",
      traps: [
        {
          title: "Removing a bracket after a minus sign without changing signs",
          body:
            "\\(30 - (8 - 3)\\) is \\(30 - 5 = 25\\). Writing \\(30 - 8 - 3 = 19\\) forgets that the minus in front turns the \\(-3\\) into \\(+3\\).",
        },
        {
          title: "Losing the minus sign of a product",
          body:
            "\\(10 + [-7 \\times (2 + 4)]\\) is \\(10 - 42 = -32\\). Dropping the sign of \\(-7\\) gives 52.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusibr-bar",
      name: "The bar and the word of",
      intuition:
        "Two older signs still turn up in RRB papers. A bar drawn over numbers is the tightest bracket of all, and the word 'of' is a multiplication that is done before an ordinary division.",
      definition:
        "- A **bar** over part of an expression, as in \\(\\overline{7 - 3}\\), is worked first, even before ( ).\n" +
        "- The full bracket order is: bar, then ( ), then { }, then [ ].\n" +
        "- **'of'** means multiply, and it comes before \\(\\div\\) and \\(\\times\\): \\(24 \\div 2 \\text{ of } 3 = 24 \\div 6 = 4\\). Reading it as \\(24 \\div 2 \\times 3\\) gives 36.\n" +
        "- '3 of 2' inside a bracket is simply the product 6.",
      authoredExample: {
        prompt: "Simplify: \\(20 - [9 - \\{6 - \\overline{5 - 2}\\}]\\)",
        steps: [
          "Bar first: \\(5 - 2 = 3\\).",
          "Curly bracket: \\(6 - 3 = 3\\).",
          "Square bracket: \\(9 - 3 = 6\\).",
          "Finally \\(20 - 6 = 14\\).",
        ],
        answer: "14",
      },
      selfCheckExample: {
        prompt: "Simplify: \\(45 \\div 3 \\text{ of } 5 + 4\\)",
        steps: ["'of' first: \\(3 \\text{ of } 5 = 15\\).", "\\(45 \\div 15 = 3\\), and \\(3 + 4 = 7\\)."],
        answer: "7",
      },
      practiceSet: [
        { prompt: "What is \\(60 \\div 4 \\text{ of } 5\\)?", answer: "3" },
        { prompt: "Simplify: \\(8 - \\overline{6 - 4}\\)", answer: "6" },
        { prompt: "Simplify: \\(14 - (9 - \\overline{5 - 3})\\)", answer: "7" },
        { prompt: "What is \\(\\frac{1}{2} \\text{ of } 18 + 3\\)?", answer: "12" },
      ],
      pyqExampleId: "ee327958-a904-4032-ab16-a5a69873b77b",
      traps: [
        {
          title: "Treating 'of' as an ordinary times sign",
          body:
            "\\(48 \\div 4 \\text{ of } 3\\) is \\(48 \\div 12 = 4\\). Working left to right as if 'of' were \\(\\times\\) gives \\(12 \\times 3 = 36\\).",
        },
        {
          title: "Skipping the bar",
          body:
            "In \\(10 - \\overline{6 - 2}\\) the bar groups \\(6 - 2\\), so the value is \\(10 - 4 = 6\\), not \\(10 - 6 - 2 = 2\\).",
        },
      ],
    },
  ],
};
