import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_FD_FRACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Fractions",
  title: "Fractions",
  oneLineDefinition:
    "A fraction names equal parts of a whole: the bottom number says how many parts the whole is cut into and the top number how many are taken.",
  whyItMatters:
    "Nine of the fifteen questions are on this page, eight EASY and one MODERATE. Two ask what fraction is eaten or left (pizza slices, a watermelon in 18 parts), four use equivalent fractions or compare fractions, and three add or subtract, ending with 5 3/10 − 3 7/15.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6fdfr-part",
      name: "A fraction as part of a whole",
      intuition:
        "Cut a roti into 8 equal pieces and eat 3: you have eaten 3 out of 8 equal parts, written 3/8. The 5 pieces left are 5/8. Eaten and left together always make the whole, 8/8.",
      definition:
        "- In \\(\\frac{a}{b}\\), the **denominator b** is the number of equal parts in the whole and the **numerator a** is the number taken.\n" +
        "- The parts must be **equal**.\n" +
        "- **Fraction left = 1 − fraction used**, or count the parts left over the same denominator.\n" +
        "- A fraction with numerator smaller than denominator is **proper** (less than 1); larger is **improper** (more than 1).",
      formula: {
        label: "Part of a whole",
        latex: "\\text{fraction} = \\frac{\\text{parts taken}}{\\text{equal parts in the whole}}",
        symbols: [
          { symbol: "parts", meaning: "equal parts of one whole" },
        ],
      },
      authoredExample: {
        prompt: "A cake is cut into 12 equal pieces. Ravi eats 2 and Sara eats 5. What fraction of the cake is left?",
        steps: [
          "Eaten: \\(2 + 5 = 7\\) pieces. Left: \\(12 - 7 = 5\\) pieces.",
          "Fraction left \\(= \\frac{5}{12}\\).",
        ],
        answer: "\\(\\frac{5}{12}\\)",
      },
      selfCheckExample: {
        prompt: "A ribbon is cut into 10 equal pieces and 4 are used. What fraction is used?",
        steps: ["4 of 10 equal parts."],
        answer: "\\(\\frac{4}{10} = \\frac{2}{5}\\)",
      },
      practiceSet: [
        { prompt: "A box has 9 equal sweets and 2 are eaten. What fraction is left?", answer: "\\(\\frac{7}{9}\\)" },
        { prompt: "Is \\(\\frac{7}{4}\\) proper or improper?", answer: "Improper (more than 1)" },
        { prompt: "A field is split into 6 equal plots and 1 is planted with wheat. What fraction is not wheat?", answer: "\\(\\frac{5}{6}\\)" },
        { prompt: "What fraction of an hour is 15 minutes?", answer: "\\(\\frac{15}{60} = \\frac{1}{4}\\)" },
      ],
      pyqExampleId: "2d845679-46e5-46b2-b7e9-c8f2d7bbf6e8",
      traps: [
        {
          title: "Giving the fraction eaten when the fraction left is asked",
          body: "If 11 of 18 parts are eaten, 7 are left: the answer is 7/18, not 11/18. Read whether the question asks eaten or left.",
        },
        {
          title: "Turning the fraction upside down",
          body: "3 slices out of 8 is 3/8, never 8/3. The whole goes on the bottom.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6fdfr-compare",
      name: "Equivalent fractions and comparing",
      intuition:
        "Half a pizza cut into 2 pieces is the same amount as 2 pieces of a pizza cut into 4: 1/2 = 2/4. Multiplying the top and the bottom by the same number gives the same amount in smaller pieces.",
      definition:
        "- **Equivalent fractions**: multiply (or divide) the numerator AND the denominator by the **same** number: \\(\\frac{3}{4} = \\frac{18}{24}\\) (both × 6).\n" +
        "- To find a missing term, see what the known term was multiplied by, and do the same to the other.\n" +
        "- **Same numerator**: the bigger the denominator, the **smaller** the fraction (1/5 < 1/4 < 1/3 < 1/2).\n" +
        "- **Same denominator**: the bigger numerator is bigger.\n" +
        "- Otherwise **cross-multiply** or compare with 1: a proper fraction is less than any improper one.",
      formula: {
        label: "Equivalent fractions and cross-multiplying",
        latex: "\\frac{a}{b} = \\frac{a \\times k}{b \\times k} \\qquad \\frac{a}{b} < \\frac{c}{d} \\text{ when } a \\times d < b \\times c",
        symbols: [
          { symbol: "k", meaning: "any non-zero number" },
          { symbol: "a, b, c, d", meaning: "positive whole numbers" },
        ],
      },
      authoredExample: {
        prompt: "Which is greater, \\(\\frac{5}{6}\\) or \\(\\frac{7}{9}\\)?",
        steps: [
          "Cross-multiply: \\(5 \\times 9 = 45\\) and \\(6 \\times 7 = 42\\).",
          "45 > 42, so \\(\\frac{5}{6}\\) is greater.",
        ],
        answer: "\\(\\frac{5}{6}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\frac{2}{5} = \\frac{x}{20}\\), find x.",
        steps: ["5 × 4 = 20, so x = 2 × 4."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "If \\(\\frac{3}{7} = \\frac{15}{y}\\), find y.", answer: "35" },
        { prompt: "Which is the largest: \\(\\frac{1}{6}\\), \\(\\frac{1}{9}\\), \\(\\frac{1}{2}\\)?", answer: "\\(\\frac{1}{2}\\)" },
        { prompt: "Put < or > between \\(\\frac{4}{5}\\) and \\(\\frac{9}{7}\\).", answer: "<, since 4/5 is less than 1 and 9/7 is more than 1" },
        { prompt: "Write \\(\\frac{12}{16}\\) in its simplest form.", answer: "\\(\\frac{3}{4}\\)" },
      ],
      pyqExampleId: "c1ea6174-671a-4abb-9b83-fab3fa9c0c9e",
      traps: [
        {
          title: "Thinking a bigger denominator means a bigger fraction",
          body: "With the same numerator it is the other way round: 1/5 is smaller than 1/2, because the whole is cut into more pieces.",
        },
        {
          title: "Changing only one term",
          body: "To make an equivalent fraction, multiply BOTH numerator and denominator by the same number. 2/7 = 18/63 (both × 9).",
        },
        {
          title: "Adding instead of multiplying",
          body: "3/4 = x/24 does not mean adding 20 to the 4. 24 is 4 × 6, so x = 3 × 6 = 18.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6fdfr-add",
      name: "Adding and subtracting fractions",
      intuition:
        "You cannot add halves and thirds as they stand, just as you cannot add rupees and dollars. Change both into sixths (the same-sized pieces): 1/2 is 3/6 and 2/3 is 4/6, so together they are 7/6.",
      definition:
        "- **Same denominator**: add or subtract the numerators; keep the denominator.\n" +
        "- **Different denominators**: change both to the **LCM** of the denominators first.\n" +
        "- **Mixed numbers**: change to improper fractions: \\(5\\frac{3}{10} = \\frac{53}{10}\\) (5 × 10 + 3).\n" +
        "- Simplify the answer, and change an improper answer back to a mixed number if the options are mixed.",
      formula: {
        label: "Adding fractions",
        latex: "\\frac{a}{b} + \\frac{c}{d} = \\frac{a \\times d + c \\times b}{b \\times d} \\qquad p\\frac{q}{r} = \\frac{p \\times r + q}{r}",
        symbols: [
          { symbol: "p q/r", meaning: "a mixed number: whole part p, fraction q/r" },
        ],
      },
      authoredExample: {
        prompt: "Find \\(4\\frac{1}{4} - 2\\frac{5}{6}\\).",
        steps: [
          "\\(4\\frac{1}{4} = \\frac{17}{4} = \\frac{51}{12}\\) and \\(2\\frac{5}{6} = \\frac{17}{6} = \\frac{34}{12}\\).",
          "\\(\\frac{51}{12} - \\frac{34}{12} = \\frac{17}{12} = 1\\frac{5}{12}\\).",
        ],
        answer: "\\(1\\frac{5}{12}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\frac{1}{4} + \\frac{2}{3}\\).",
        steps: ["Twelfths: \\(\\frac{3}{12} + \\frac{8}{12}\\)."],
        answer: "\\(\\frac{11}{12}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\frac{3}{5} + \\frac{1}{10}\\).", answer: "\\(\\frac{7}{10}\\)" },
        { prompt: "Find \\(\\frac{5}{6} - \\frac{1}{4}\\).", answer: "\\(\\frac{7}{12}\\)" },
        { prompt: "Find \\(2\\frac{1}{3} + \\frac{1}{2}\\).", answer: "\\(\\frac{17}{6} = 2\\frac{5}{6}\\)" },
        { prompt: "Find \\(3\\frac{1}{2} - 1\\frac{3}{4}\\).", answer: "\\(1\\frac{3}{4}\\)" },
      ],
      pyqExampleId: "c58043cb-bbe2-4f38-99f0-0a000391d6ac",
      traps: [
        {
          title: "Adding tops and bottoms",
          body: "1/2 + 2/3 is NOT 3/5. Make the denominators equal first: 3/6 + 4/6 = 7/6.",
        },
        {
          title: "Losing the whole number of a mixed number",
          body: "1 1/5 is 6/5, not 1/5. Multiply the whole number by the denominator and add the top: 1 × 5 + 1 = 6.",
        },
      ],
    },
  ],
};
