import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_SI_BODMAS_NOTE: SubtopicNote = {
  subtopicName: "BODMAS and Brackets",
  title: "BODMAS and Brackets",
  oneLineDefinition:
    "A line with several signs has one value only when you do division and multiplication before addition and subtraction, and keep each minus sign with the number it belongs to.",
  whyItMatters:
    "Twenty-five questions in the bank, all EASY. Nine are short whole-number chains such as 16 + 20 ÷ 4 − 3 × 4, fifteen put negative numbers in brackets, and one is a word problem about a monthly salary. In every chain the wrong options sit within three of the right value, so a single sign slip lands on one of them and costs a third of a mark.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbsibo-order",
      name: "Division and multiplication before addition and subtraction",
      intuition:
        "Read 7 + 3 × 2 aloud and one person says 20 while another says 13. The rule settles it: the strong signs (× and ÷) act first and glue their two numbers into one value, and only then do the weak signs (+ and −) join the pieces together.",
      definition:
        "- **Brackets** first, then **Orders** (powers and roots), then **Division** and **Multiplication**, then **Addition** and **Subtraction**.\n" +
        "- Division and multiplication have the **same rank**: work them from left to right. Addition and subtraction also share a rank.\n" +
        "- **Method:** find each block joined by \\(\\times\\) or \\(\\div\\), replace it by its value, then add and subtract what is left.\n" +
        "- **Fast route:** once the blocks are done, add up all the plus terms, add up all the minus terms, and subtract once.\n" +
        "- **Fast check:** compare the plus blocks with the minus blocks before you choose. In \\(16 + 20 \\div 4 - 3 \\times 4\\) the minus block (12) is bigger than the plus block (5), so the answer must be below 16.\n" +
        "- **Word problems:** write the whole statement as one expression first, then simplify it. Saving for 10 of 12 months is (income minus spending) times 10.",
      formula: {
        label: "Order of operations",
        latex: "\\text{B} \\to \\text{O} \\to \\{\\div,\\ \\times\\}_{\\text{left to right}} \\to \\{+,\\ -\\}_{\\text{left to right}}",
      },
      authoredExample: {
        prompt: "Simplify \\(27 + 42 \\div 7 - 5 \\times 3 + 8\\).",
        steps: [
          "There are two strong-sign blocks: \\(42 \\div 7 = 6\\) and \\(5 \\times 3 = 15\\).",
          "The line is now \\(27 + 6 - 15 + 8\\).",
          "Plus terms: \\(27 + 6 + 8 = 41\\). Minus terms: \\(15\\).",
          "So the value is \\(41 - 15 = 26\\).",
        ],
        answer: "26",
      },
      selfCheckExample: {
        prompt: "Simplify \\(50 - 36 \\div 9 \\times 2 + 4 \\times 5\\).",
        steps: [
          "Left to right in the first block: \\(36 \\div 9 = 4\\), then \\(4 \\times 2 = 8\\).",
          "Second block: \\(4 \\times 5 = 20\\).",
          "\\(50 - 8 + 20 = 62\\).",
        ],
        answer: "62",
      },
      practiceSet: [
        { prompt: "What is \\(9 + 12 \\div 3\\)?", answer: "13" },
        { prompt: "What is \\(30 - 4 \\times 6 + 2\\)?", answer: "8", method: "\\(4 \\times 6 = 24\\), then \\(30 - 24 + 2 = 8\\)." },
        { prompt: "What is \\(18 \\div 3 \\times 2 - 5\\)?", answer: "7", method: "Left to right: \\(18 \\div 3 = 6\\), \\(6 \\times 2 = 12\\), then \\(12 - 5 = 7\\)." },
        {
          prompt: "A clerk earns ₹15000 a month and spends ₹9000 of it each month. How much does he save in 8 months?",
          answer: "₹48000",
          method: "One month saves \\(15000 - 9000 = 6000\\), so 8 months save \\(8 \\times 6000 = 48000\\).",
        },
      ],
      pyqExampleId: "4f2b21a5-ce3d-42fb-8c29-aefc7f9c13e6",
      traps: [
        {
          title: "Working straight from left to right",
          body:
            "\\(10 + 6 \\times 2\\) is \\(10 + 12 = 22\\). Reading it from left to right as \\(16 \\times 2 = 32\\) ignores the rule that multiplication comes before addition.",
        },
        {
          title: "Doing every multiplication before any division",
          body:
            "\\(40 \\div 5 \\times 2\\) is \\(8 \\times 2 = 16\\), because division and multiplication share one rank and go left to right. Multiplying first gives \\(40 \\div 10 = 4\\), which is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbsibo-signs",
      name: "Negative numbers inside brackets",
      intuition:
        "RRB writes a negative number inside brackets, like (−56) ÷ (−14), so that the minus that belongs to a number is not confused with the minus that means subtract. Each bracket is one signed number, and the signs between the brackets are the operations.",
      definition:
        "- **Multiplying or dividing:** two numbers with the same sign give a plus, different signs give a minus. So \\((-8) \\times (-3) = 24\\) and \\((-20) \\div 4 = -5\\).\n" +
        "- **Subtracting a negative is adding:** \\(a - (-b) = a + b\\). **Adding a negative is subtracting:** \\(a + (-b) = a - b\\).\n" +
        "- **Method:** work out each \\(\\times\\) or \\(\\div\\) block with its own sign first, write the whole line as a list of signed numbers, then combine them.\n" +
        "- **Fast route:** the sign of a term is set by counting its minus signs, including the operation sign in front of it. An even count gives plus, an odd count gives minus. In \\(-\\,(-60) \\div (-6)\\) there are three, so the term is \\(-10\\).\n" +
        "- **Fast check:** when every term turns out negative, the answer is simply minus the total of their sizes.",
      formula: {
        label: "Sign rules",
        latex: "(-a)(-b) = ab \\qquad \\frac{-a}{b} = -\\frac{a}{b} \\qquad a - (-b) = a + b \\qquad a + (-b) = a - b",
      },
      authoredExample: {
        prompt: "Evaluate \\((-12) - (-45) \\div (-9) + (-3) \\times 5\\).",
        steps: [
          "Division first: \\((-45) \\div (-9) = 5\\). The minus in front of it makes that term \\(-5\\).",
          "Multiplication: \\((-3) \\times 5 = -15\\), and adding \\(-15\\) is subtracting 15.",
          "The line is now \\(-12 - 5 - 15\\). All three terms are negative, so the answer is minus their total: \\(-(12 + 5 + 15) = -32\\).",
        ],
        answer: "\\(-32\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\((-7) + (-48) \\div (-6) - (-2) \\times 4\\).",
        steps: [
          "\\((-48) \\div (-6) = 8\\), and the plus in front keeps it \\(+8\\).",
          "\\((-2) \\times 4 = -8\\), and subtracting \\(-8\\) gives \\(+8\\).",
          "\\(-7 + 8 + 8 = 9\\).",
        ],
        answer: "9",
      },
      practiceSet: [
        { prompt: "What is \\((-5) \\times (-6)\\)?", answer: "30" },
        { prompt: "What is \\((-72) \\div 8\\)?", answer: "\\(-9\\)" },
        { prompt: "What is \\(10 - (-4)\\)?", answer: "14" },
        {
          prompt: "Evaluate \\((-6) - (-36) \\div (-4) + (-1) \\times 7\\).",
          answer: "\\(-22\\)",
          method: "\\((-36) \\div (-4) = 9\\), so that term is \\(-9\\); \\((-1) \\times 7 = -7\\). Then \\(-6 - 9 - 7 = -22\\).",
        },
      ],
      pyqExampleId: "1d843f7c-a9f1-4102-a07e-d3b0124d60a1",
      traps: [
        {
          title: "Seeing two minus signs and writing a plus too early",
          body:
            "In \\(5 - (-24) \\div (-6)\\), the division comes first and gives \\(+4\\), so the value is \\(5 - 4 = 1\\). Turning the first two minus signs into a plus before dividing gives \\(5 + 4 = 9\\), a wrong option.",
        },
        {
          title: "Dropping the sign of a product",
          body:
            "\\((-3) \\times 7\\) is \\(-21\\). Writing it as 21 and adding it moves the answer by 42, far from the right option.",
        },
      ],
    },
  ],
};
