import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SI_DECIMALS_NOTE: SubtopicNote = {
  subtopicName: "Fractions and Decimals",
  title: "Fractions and Decimals",
  oneLineDefinition:
    "Write every term in one form, all decimals or all fractions, before you add, subtract, multiply or divide.",
  whyItMatters:
    "Sixteen questions in the bank, all EASY, each from a different shift. Most mix a mixed number with a decimal, and two are short word problems about a recipe and a solution. Knowing the quarters, eighths and sixteenths as decimals turns them into ten-second questions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusidc-equiv",
      name: "Fractions as decimals",
      intuition:
        "A fraction and a decimal are two spellings of the same number. Pick the spelling that makes the sum easiest, which is usually the one most of the terms already use.",
      definition:
        "- Quarters and fifths: \\(\\frac{1}{4} = 0.25\\), \\(\\frac{3}{4} = 0.75\\), \\(\\frac{1}{5} = 0.2\\), \\(\\frac{3}{5} = 0.6\\).\n" +
        "- Eighths: \\(\\frac{1}{8} = 0.125\\), so \\(\\frac{3}{8} = 0.375\\), \\(\\frac{5}{8} = 0.625\\) and \\(\\frac{7}{8} = 0.875\\).\n" +
        "- Sixteenths: \\(\\frac{1}{16} = 0.0625\\), so \\(\\frac{3}{16} = 0.1875\\) and \\(\\frac{9}{16} = 0.5625\\).\n" +
        "- A **mixed number** is a whole part plus a fraction: \\(4\\frac{3}{4} = 4 + \\frac{3}{4} = 4.75\\).\n" +
        "- Multiplication and division still come before addition and subtraction.\n" +
        "- **Fast route:** with several mixed numbers, add the whole parts and the fraction parts separately: \\(7\\frac{1}{4} + 7\\frac{3}{4} = 14 + 1 = 15\\). This is safe for a sum; when some terms are subtracted, keep each sign with its own fraction part.",
      formula: {
        label: "Eighths and sixteenths",
        latex: "\\frac{1}{8} = 0.125 \\qquad \\frac{1}{16} = 0.0625",
      },
      authoredExample: {
        prompt: "Find the value of \\(2.35 + 1\\frac{3}{8} - 0.6 + 2\\frac{1}{4}\\).",
        steps: [
          "Change the mixed numbers: \\(1\\frac{3}{8} = 1.375\\) and \\(2\\frac{1}{4} = 2.25\\).",
          "Add the positive terms: \\(2.35 + 1.375 + 2.25 = 5.975\\).",
          "Subtract: \\(5.975 - 0.6 = 5.375\\).",
        ],
        answer: "5.375",
      },
      selfCheckExample: {
        prompt: "Simplify: \\(9\\frac{1}{5} + 9\\frac{2}{5} + 9\\frac{4}{5}\\)",
        steps: [
          "Whole parts: \\(3 \\times 9 = 27\\).",
          "Fraction parts: \\(\\frac{1 + 2 + 4}{5} = \\frac{7}{5} = 1.4\\).",
          "Total \\(27 + 1.4 = 28.4\\).",
        ],
        answer: "28.4",
      },
      practiceSet: [
        { prompt: "Write \\(\\frac{5}{16}\\) as a decimal.", answer: "0.3125" },
        { prompt: "Simplify: \\(0.625 - \\frac{1}{8}\\)", answer: "0.5" },
        { prompt: "Add \\(\\frac{3}{5}\\) and 0.15.", answer: "0.75" },
        {
          prompt: "A tank gets 1.5 litres of water, then \\(\\frac{3}{4}\\) litre more, and then loses 0.5 litre. What is the net change?",
          answer: "An increase of 1.75 litres",
        },
        { prompt: "Simplify: \\(0.8 + 0.5 \\times 3\\)", answer: "2.3" },
      ],
      pyqExampleId: "74fd4400-e89f-4f6e-a06e-1523566c7445",
      traps: [
        {
          title: "Rounding an eighth",
          body:
            "\\(\\frac{3}{8} = 0.375\\) exactly. Rounding it to 0.38 makes the final total miss the right option by a small amount, which is easy to mistake for a different option.",
        },
        {
          title: "Adding before multiplying",
          body: "\\(0.5 + 0.25 \\times 4\\) is \\(0.5 + 1 = 1.5\\), not \\(0.75 \\times 4 = 3\\).",
        },
        {
          title: "Mixing up a sixteenth and a sixth",
          body: "\\(\\frac{1}{16} = 0.0625\\), but \\(\\frac{1}{6}\\) is about 0.167. Check the denominator before you write the decimal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusidc-point",
      name: "Multiplying and dividing decimals",
      intuition:
        "A decimal is a whole number with its point moved. Do the sum with whole numbers, then put the point back by counting places.",
      definition:
        "- **Multiplying:** multiply as whole numbers, then give the answer as many decimal places as the two numbers have together. For \\(0.3 \\times 0.07\\): \\(3 \\times 7 = 21\\), three places, so \\(0.021\\).\n" +
        "- **Dividing:** move the point in both numbers by the same number of places until the divisor is a whole number: \\(4.5 \\div 0.09 = 450 \\div 9 = 50\\).\n" +
        "- Dividing by 0.01 is the same as multiplying by 100; dividing by 0.1 is multiplying by 10.\n" +
        "- When a whole-number fact is given (\\(a \\times b = c\\)), a decimal version of it keeps the same digits. Count the places to put the point.\n" +
        "- **Fast route:** cancel before you multiply. \\(\\frac{270}{18} \\times \\frac{144}{12} = 15 \\times 12 = 180\\), with no long multiplication.",
      authoredExample: {
        prompt: "Given that \\(256 \\times 35 = 8960\\), find \\(8.96 \\div 3.5\\).",
        steps: [
          "From the fact, \\(8960 \\div 35 = 256\\).",
          "\\(8.96 = 8960 \\times 10^{-3}\\) and \\(3.5 = 35 \\times 10^{-1}\\).",
          "So \\(8.96 \\div 3.5 = 256 \\times 10^{-3 + 1} = 256 \\times 10^{-2} = 2.56\\).",
          "Check: \\(2.56 \\times 3.5 = 8.96\\).",
        ],
        answer: "2.56",
      },
      selfCheckExample: {
        prompt: "Simplify: \\(\\frac{0.48}{0.12} - \\frac{3}{4}\\)",
        steps: ["\\(\\frac{0.48}{0.12} = \\frac{48}{12} = 4\\) and \\(\\frac{3}{4} = 0.75\\).", "\\(4 - 0.75 = 3.25\\)."],
        answer: "3.25",
      },
      practiceSet: [
        { prompt: "What is \\(0.6 \\times 0.04\\)?", answer: "0.024" },
        { prompt: "What is \\(3.6 \\div 0.09\\)?", answer: "40" },
        { prompt: "What is \\(\\frac{1}{0.05}\\)?", answer: "20" },
        { prompt: "Given that \\(47 \\times 13 = 611\\), what is \\(4.7 \\times 1.3\\)?", answer: "6.11" },
      ],
      pyqExampleId: "8c1f56d9-b24b-4c1f-9916-23312efa5f05",
      traps: [
        {
          title: "Counting decimal places from one number only",
          body: "\\(0.4 \\times 0.3\\) has two decimal places in all, so it is 0.12, not 1.2.",
        },
        {
          title: "Moving the point in the divisor only",
          body:
            "For \\(2.4 \\div 0.6\\), moving the point in 0.6 alone gives \\(2.4 \\div 6 = 0.4\\). Move it in both numbers: \\(24 \\div 6 = 4\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusidc-missing",
      name: "Finding the missing number",
      intuition:
        "A missing-number question is an equation in disguise. Work out the side that has no blank, then undo the steps on the other side one at a time.",
      definition:
        "- Simplify the side with no question mark to a single number.\n" +
        "- On the side with the blank, undo the last operation first: undo \\(+\\) with \\(-\\), and \\(\\times\\) with \\(\\div\\).\n" +
        "- Factorials can appear: \\(4! = 24\\), \\(5! = 120\\), \\(6! = 720\\).\n" +
        "- **Fast route:** put each option into the blank and check. This is quick when the expression is short; on a long one, undoing the steps is faster.",
      formula: {
        label: "Factorial",
        latex: "n! = n \\times (n - 1) \\times \\cdots \\times 2 \\times 1",
      },
      authoredExample: {
        prompt: "What should replace ? in \\(? \\times 0.4 + 2.6 = 18 \\div 1.2 - 3^2\\)?",
        steps: [
          "Right side: \\(18 \\div 1.2 = 15\\) and \\(3^2 = 9\\), so it is \\(15 - 9 = 6\\).",
          "Left side: \\(? \\times 0.4 + 2.6 = 6\\). Undo the \\(+2.6\\): \\(? \\times 0.4 = 3.4\\).",
          "Undo the \\(\\times 0.4\\): \\(? = 3.4 \\div 0.4 = 8.5\\).",
        ],
        answer: "8.5",
      },
      selfCheckExample: {
        prompt: "What number should replace ? in \\(\\frac{?}{6} - 7 = 4! \\div 3\\)?",
        steps: [
          "\\(4! = 24\\) and \\(24 \\div 3 = 8\\).",
          "\\(\\frac{?}{6} = 8 + 7 = 15\\), so \\(? = 90\\).",
        ],
        answer: "90",
      },
      practiceSet: [
        { prompt: "Find ? if \\(5 \\times ? - 12 = 23\\).", answer: "7" },
        { prompt: "What is \\(5! \\div 4!\\)?", answer: "5" },
        { prompt: "Find ? if \\(? \\div 0.5 = 18\\).", answer: "9" },
      ],
      pyqExampleId: "a5136f50-2193-405d-8ea8-ffc723dbbc20",
      traps: [
        {
          title: "Undoing in the wrong order",
          body:
            "In \\(4 \\times ? + 6 = 30\\), take away 6 first and then divide by 4, so \\(? = 6\\). Dividing first and then subtracting gives 1.5.",
        },
      ],
    },
  ],
};
