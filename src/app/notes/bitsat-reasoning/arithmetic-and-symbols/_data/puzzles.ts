import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_AR_PUZZLES_NOTE: SubtopicNote = {
  subtopicName: "Missing Numbers, Puzzles and Symbols",
  title: "Missing Numbers, Puzzles and Symbols",
  oneLineDefinition:
    "Changed signs, number sets and short word puzzles.",
  whyItMatters:
    "5 questions, 5 of them EASY. Careful working is all they need.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrar-signs",
      name: "Signs with new meanings",
      intuition:
        "Replace every sign before you calculate anything. Then the usual order of operations applies.",
      definition:
        "- **Rewrite first**: write the whole line again with the true signs.\n" +
        "- **Order**: brackets, then division and multiplication, then addition and subtraction.\n" +
        "- **Same level**: division and multiplication go left to right.\n" +
        "- **Sign names**: read carefully which symbol means which operation.",
      visualizationSlug: "ssc-bodmas-row",
      formula: {
        label: "Order of work",
        latex: "\\text{brackets}\\to\\ \\times\\div\\ \\to\\ +-",
      },
      authoredExample: {
        prompt: "If \\(+\\) means \\(\\times\\), \\(-\\) means \\(+\\), \\(\\times\\) means \\(\\div\\) and \\(\\div\\) means \\(-\\), find \\(12+3-8\\times2\\div5\\).",
        steps: [
          "Rewrite: \\(12\\times3+8\\div2-5\\).",
          "\\(36+4-5=35\\).",
        ],
        answer: "\\(35\\)",
      },
      selfCheckExample: {
        prompt: "If \\(-\\) means \\(\\div\\) and \\(\\times\\) means \\(+\\), find \\(20-4\\times3\\).",
        steps: [
          "Rewrite: \\(20\\div4+3\\).",
        ],
        answer: "\\(8\\)",
      },
      practiceSet: [
        { prompt: "\\(+\\) means \\(\\times\\): value of \\(8+2\\)?", answer: "\\(16\\)" },
        { prompt: "\\(-\\) means \\(+\\): value of \\(9-6\\)?", answer: "\\(15\\)" },
        { prompt: "Value of \\(6+4\\times2\\) (usual signs)?", answer: "\\(14\\)" },
        { prompt: "Value of \\(18\\div3\\times2\\)?", answer: "\\(12\\)" },
      ],
      pyqExampleId: "c7b3852a-79f5-4e0f-b89e-d69206880114",
      traps: [
        {
          title: "Changing only some signs",
          body: "A sign left as it was gives a wrong option. Replace all of them in one go.",
        },
        {
          title: "Left to right only",
          body: "Do multiplication and division before addition and subtraction.",
        },
        {
          title: "Meaning reversed",
          body: "\"A means B\" says that the printed A stands for B. Do not replace B with A.",
        },
        {
          title: "Fraction dropped",
          body: "A division that leaves a fraction is still exact. Keep the order so that it divides cleanly, then add.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrar-sets",
      name: "Number sets with a rule",
      intuition:
        "All the given sets share one rule between their numbers. Find it, then test each option.",
      definition:
        "- **Sum**: the third may be the first plus the second.\n" +
        "- **Difference**: the third may be the second minus the first.\n" +
        "- **Product**: the third may be a product of the first two.\n" +
        "- **Test both given sets**: the rule must hold for each.\n" +
        "- **One failing number** rejects an option.",
      formula: {
        label: "Typical rules",
        latex: "c=a+b,\\quad c=b-a,\\quad c=ab",
      },
      authoredExample: {
        prompt: "\\((14,23,37)\\) and \\((25,31,56)\\) follow a rule. Which set does too: \\((42,19,61)\\) or \\((40,22,58)\\)?",
        steps: [
          "The third is the sum of the first two.",
          "\\(42+19=61\\) but \\(40+22=62\\).",
        ],
        answer: "\\((42,19,61)\\)",
      },
      selfCheckExample: {
        prompt: "\\((4,7,28)\\) and \\((5,9,45)\\) follow a rule. Fill in \\((6,8,?)\\).",
        steps: [
          "The third is the product.",
        ],
        answer: "\\(48\\)",
      },
      practiceSet: [
        { prompt: "\\((9,20,11)\\): rule?", answer: "\\(c=b-a\\)" },
        { prompt: "\\((3,4,12)\\): rule?", answer: "\\(c=ab\\)" },
        { prompt: "\\((5,6,?)\\) with \\(c=a+b\\)?", answer: "\\(11\\)" },
        { prompt: "\\((30,75,?)\\) with \\(c=b-a\\)?", answer: "\\(45\\)" },
      ],
      pyqExampleId: "e5af596b-0665-4741-a0bf-b7f8749a5794",
      traps: [
        {
          title: "Rule from one set",
          body: "One set can fit several rules. Keep only the rule that also fits the second.",
        },
        {
          title: "Close but wrong",
          body: "Options often miss by a small amount. Do the subtraction for each one.",
        },
        {
          title: "Stopping at the first fit",
          body: "Check every option. A second one may look right after a slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrar-story",
      name: "Short word problems",
      intuition:
        "Turn the story into one equation. Choose the unknown that makes the others easy to write.",
      definition:
        "- **Shares**: write every share in terms of the smallest.\n" +
        "- **Ages**: product or sum gives an equation; answer the age asked, today or in the past.\n" +
        "- **Average**: total \\(=\\) average \\(\\times\\) count.\n" +
        "- **Wrong entries**: take out the wrong values and put in the right ones.\n" +
        "- **Check**: the answer must satisfy the story.",
      formula: {
        label: "Corrected average",
        latex: "\\bar x_{\\text{c}}=\\dfrac{N\\bar x-\\text{wrong}+\\text{right}}{N}",
      },
      authoredExample: {
        prompt: "Rs 1800 is shared so that A gets 3 times B, and C gets twice B. Find the share of A.",
        steps: [
          "Let B get \\(x\\). Then \\(3x+x+2x=1800\\).",
          "\\(x=300\\) and A gets 900.",
        ],
        answer: "Rs 900",
      },
      selfCheckExample: {
        prompt: "The average of 20 marks is 45. A mark of 63 was entered as 36. Find the correct average.",
        steps: [
          "The total rises by \\(27\\).",
          "\\(45+\\dfrac{27}{20}=46.35\\).",
        ],
        answer: "\\(46.35\\)",
      },
      practiceSet: [
        { prompt: "Average of 10 numbers is 7. Total?", answer: "\\(70\\)" },
        { prompt: "A gets twice B and together 90. A?", answer: "\\(60\\)" },
        { prompt: "Two numbers differ by 4 and multiply to 32. Larger?", answer: "\\(8\\)" },
        { prompt: "Average 30 of 5 numbers, one raised by 10: new average?", answer: "\\(32\\)" },
      ],
      pyqExampleId: "b10eb66d-15a8-4232-9a9c-38f7c1989746",
      traps: [
        {
          title: "Answering the unknown, not the question",
          body: "You may solve for today's age while the question asks for an earlier one. Read the last line again.",
        },
        {
          title: "Wrong way round",
          body: "In a correction, subtract the wrong values and add the right ones.",
        },
        {
          title: "Stopping at one share",
          body: "The first value found is often the smallest share. Multiply to get the person asked.",
        },
        {
          title: "Count changed by mistake",
          body: "A wrong entry changes the total, not the number of students. Keep the same divisor.",
        },
        {
          title: "Unchecked root",
          body: "An age equation can give a negative root. An age must be positive, so drop it.",
        },
      ],
    },
  ],
};
