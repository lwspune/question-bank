import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CU_ROOTS_NOTE: SubtopicNote = {
  subtopicName: "Cube Roots",
  title: "Cube Roots",
  oneLineDefinition:
    "The cube root of a number is the number whose cube it is, so the cube root of 8 is 2 because 2 × 2 × 2 = 8.",
  whyItMatters:
    "Seven of the chapter's 13 questions are on this page. Four find a cube root (the ones digit of the cube root of 6859, the cube root of 2744, a larger number from the difference of two numbers, and three numbers in a ratio from the sum of their cubes), and three simplify an expression with square roots and cube roots.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9curo-find",
      name: "Finding a cube root",
      intuition:
        "Going from a number to its cube root undoes the cubing. Small cubes you know by heart. For a bigger perfect cube, there are two quick routes: split it into primes and take one from each group of three, or read the cube root's last digit from the cube's last digit and its first digit from the front part of the number.",
      definition:
        "- **Prime factor method**: group the primes in threes and take one from each group. 1728 = 2⁶ × 3³ gives ∛1728 = 2² × 3 = 12.\n" +
        "- **Last digit**: a cube ending in 1, 4, 5, 6, 9 or 0 has a cube root ending in the **same** digit. The pairs **2 and 8** swap, and **3 and 7** swap: a cube ending in 8 has a root ending in 2, and one ending in 3 has a root ending in 7.\n" +
        "- **Estimation** (for a perfect cube up to 6 digits): the last digit of the root comes from the rule above. Strike off the last three digits; the largest cube not more than what is left gives the **tens digit**.\n" +
        "- The cube root of a negative number is negative: ∛(−27) = −3.\n" +
        "- Numbers in a ratio a : b : c are ak, bk, ck, and their cubes add to (a³ + b³ + c³)k³.",
      formula: {
        label: "Cube root",
        latex: "\\sqrt[3]{p^{3a} \\times q^{3b}} = p^{a} \\times q^{b} \\qquad \\sqrt[3]{-x} = -\\sqrt[3]{x}",
        symbols: [
          { symbol: "p, q", meaning: "prime factors, grouped in threes" },
          { symbol: "x", meaning: "any number" },
        ],
      },
      authoredExample: {
        prompt: "Find the cube root of 10648, given that it is a perfect cube.",
        steps: [
          "The last digit is 8, so the cube root ends in 2.",
          "Strike off the last three digits (648): 10 is left. \\(2^3 = 8 \\le 10 < 27 = 3^3\\), so the tens digit is 2.",
          "The cube root is 22. Check: \\(22^3 = 484 \\times 22 = 10648\\).",
        ],
        answer: "22",
      },
      selfCheckExample: {
        prompt: "Find the cube root of 2197, given that it is a perfect cube.",
        steps: ["It ends in 7, so the root ends in 3. Striking off 197 leaves 2, and \\(1^3 \\le 2 < 2^3\\), so the tens digit is 1."],
        answer: "13",
      },
      practiceSet: [
        { prompt: "Find the cube root of 4913, given that it is a perfect cube.", answer: "Ends in 3, so the root ends in 7; 4 gives tens digit 1: 17" },
        { prompt: "Find the cube root of 1728 by prime factors.", answer: "2⁶ × 3³, so 2² × 3 = 12" },
        { prompt: "Three numbers are in the ratio 1 : 2 : 3 and the sum of their cubes is 972. Find the numbers.", answer: "36k³ = 972, k³ = 27, k = 3: 3, 6 and 9" },
        { prompt: "Find the cube root of 9261, given that it is a perfect cube.", answer: "Ends in 1, so the root ends in 1; 9 gives tens digit 2: 21" },
      ],
      pyqExampleId: "d2fe3924-2703-4d4a-9566-f50f3dc24ec5",
      traps: [
        {
          title: "Copying the last digit when it should swap",
          body: "A cube ending in 2 has a root ending in 8 (8³ = 512), and a cube ending in 7 has a root ending in 3 (3³ = 27). Only 2, 3, 7 and 8 swap.",
        },
        {
          title: "Dividing by 3 instead of taking the cube root",
          body: "The cube root of 27 is 3, not 9. A cube root asks which number cubed gives this, not a third of it.",
        },
        {
          title: "Cubing the ratio parts but forgetting k³",
          body: "For numbers 2k, 3k, 4k the cubes are 8k³, 27k³, 64k³. Every cube carries k³, so find k³ first and then its cube root k.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9curo-simplify",
      name: "Simplifying with roots",
      intuition:
        "An expression full of roots is easier than it looks. Work out each cube root and square root on its own, then do the sum inside, and only then take the outer root. For letters, a cube root just divides every power by 3.",
      definition:
        "- Work from the **inside out**: find each root, then multiply before you add or subtract, then take any outer root last.\n" +
        "- Do not mix up √ (square root: which number times itself gives this) and ∛ (cube root: which number cubed gives this).\n" +
        "- For powers, first simplify inside with **aᵐ ÷ aⁿ = aᵐ⁻ⁿ**, then **divide each power by 3**: ∛(a⁶b⁹) = a²b³.\n" +
        "- A minus sign inside a cube root comes out as a minus sign.\n" +
        "- The cube root of a product or a fraction is the product or fraction of the cube roots.",
      formula: {
        label: "Rules for cube roots",
        latex: "\\sqrt[3]{a^{3m}} = a^{m} \\qquad \\sqrt[3]{ab} = \\sqrt[3]{a}\\,\\sqrt[3]{b} \\qquad \\sqrt[3]{\\frac{a}{b}} = \\frac{\\sqrt[3]{a}}{\\sqrt[3]{b}}",
        symbols: [
          { symbol: "a, b", meaning: "numbers or letters" },
          { symbol: "m", meaning: "a whole number" },
        ],
      },
      authoredExample: {
        prompt: "Simplify \\(\\sqrt{\\sqrt[3]{1000} + 3 \\times \\sqrt[3]{27} + \\sqrt{36}}\\).",
        steps: [
          "\\(\\sqrt[3]{1000} = 10\\), \\(\\sqrt[3]{27} = 3\\) and \\(\\sqrt{36} = 6\\).",
          "Inside: \\(10 + 3 \\times 3 + 6 = 10 + 9 + 6 = 25\\).",
          "\\(\\sqrt{25} = 5\\).",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt: "Find the cube root of −512.",
        steps: ["\\(8^3 = 512\\), and the minus sign comes out."],
        answer: "−8",
      },
      practiceSet: [
        { prompt: "Simplify ∛125 × ∛8.", answer: "5 × 2 = 10" },
        { prompt: "Find the cube root of x⁶y⁹.", answer: "x²y³" },
        { prompt: "Find the cube root of −27a³ ÷ b⁶.", answer: "−3a ÷ b²" },
        { prompt: "Simplify √(∛512 + √64).", answer: "√(8 + 8) = √16 = 4" },
      ],
      pyqExampleId: "ca30a38c-ade4-4bda-9f3c-a398b5e4df08",
      traps: [
        {
          title: "Adding before multiplying",
          body: "In 10 + 3 × 3, multiply first: 10 + 9 = 19. Working left to right gives 39, which is wrong.",
        },
        {
          title: "Taking a square root where a cube root is written",
          body: "∛64 is 4 but √64 is 8. Look at the small 3 on the root sign before you work it out.",
        },
        {
          title: "Losing the minus sign",
          body: "The cube root of a negative number is negative: ∛(−64) = −4.",
        },
      ],
    },
  ],
};
