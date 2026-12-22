import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_AI_CUBES_NOTE: SubtopicNote = {
  subtopicName: "Cube Identities",
  title: "Cube Identities",
  oneLineDefinition:
    "A sum or difference of cubes splits into a simple factor times a quadratic, and three cubes whose bases add to zero sum to three times their product.",
  whyItMatters:
    "Eighteen questions in the bank, 11 EASY and 7 MODERATE. Sixteen ask for three cubes whose bases add to zero, so the answer is 3abc and no cube need be worked out. The other two are long decimal fractions that cancel to a single sum or difference once the right factor form is spotted.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruaicu-twocubes",
      name: "Factoring two cubes and cancelling the quadratic",
      intuition:
        "A sum of two cubes always has the factor a + b, and a difference of two cubes always has the factor a − b. The other factor is a quadratic, and a long fraction is often built so that this quadratic is its denominator.",
      definition:
        "- \\(a^3 + b^3 = (a + b)(a^2 - ab + b^2)\\): a plus sign outside, a minus sign on the middle term inside.\n" +
        "- \\(a^3 - b^3 = (a - b)(a^2 + ab + b^2)\\): a minus sign outside, a plus sign on the middle term inside.\n" +
        "- So \\(\\dfrac{a^3 + b^3}{a^2 - ab + b^2} = a + b\\) and \\(\\dfrac{a^3 - b^3}{a^2 + ab + b^2} = a - b\\).\n" +
        "- The cube of a sum or difference: \\((a + b)^3 = a^3 + b^3 + 3ab(a + b)\\) and \\((a - b)^3 = a^3 - b^3 - 3ab(a - b)\\).\n" +
        "- **Speed move:** in a fraction, write \\(2.5 \\times 2.5 \\times 2.5\\) as \\(a^3\\) and \\(2.5 \\times 1.5\\) as \\(ab\\), then match the pattern before doing any multiplication.",
      formula: {
        label: "Two-cube identities",
        latex:
          "a^3 + b^3 = (a + b)(a^2 - ab + b^2) \\qquad a^3 - b^3 = (a - b)(a^2 + ab + b^2) \\\\ a^3 + b^3 = (a + b)^3 - 3ab(a + b) \\qquad a^3 - b^3 = (a - b)^3 + 3ab(a - b)",
      },
      authoredExample: {
        prompt: "Find the value of \\(\\dfrac{0.8^3 + 0.3^3}{0.8^2 - 0.8 \\times 0.3 + 0.3^2}\\).",
        steps: [
          "Take \\(a = 0.8\\) and \\(b = 0.3\\). The numerator is \\(a^3 + b^3\\) and the denominator is \\(a^2 - ab + b^2\\).",
          "These are the two factors of \\(a^3 + b^3\\) apart from \\(a + b\\), so the fraction is \\(a + b\\).",
          "\\(0.8 + 0.3 = 1.1\\).",
        ],
        answer: "\\(1.1\\)",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\dfrac{5.6^3 - 2.6^3}{5.6^2 + 5.6 \\times 2.6 + 2.6^2}\\).",
        steps: ["The pattern is \\(\\frac{a^3 - b^3}{a^2 + ab + b^2} = a - b\\).", "\\(5.6 - 2.6 = 3\\)."],
        answer: "\\(3\\)",
      },
      practiceSet: [
        { prompt: "If \\(a + b = 5\\) and \\(ab = 6\\), find \\(a^3 + b^3\\).", answer: "\\(125 - 3 \\times 6 \\times 5 = 35\\)" },
        { prompt: "If \\(a - b = 3\\) and \\(ab = 10\\), find \\(a^3 - b^3\\).", answer: "\\(27 + 3 \\times 10 \\times 3 = 117\\)" },
        { prompt: "Find the value of \\(\\dfrac{7^3 + 3^3}{7^2 - 7 \\times 3 + 3^2}\\).", answer: "\\(7 + 3 = 10\\)" },
        { prompt: "Find \\(101^3\\) by writing 101 as \\(100 + 1\\).", answer: "\\(1000000 + 30000 + 300 + 1 = 1030301\\)" },
      ],
      pyqExampleId: "69049a20-533c-4fc3-b27a-ca7db23cd59c",
      traps: [
        {
          title: "Pairing the wrong middle sign",
          body:
            "\\(a^3 - b^3\\) cancels only with \\(a^2 + ab + b^2\\), and \\(a^3 + b^3\\) only with \\(a^2 - ab + b^2\\). If the signs do not pair this way, the fraction does not reduce to \\(a \\pm b\\).",
        },
        {
          title: "Cubing a sum term by term",
          body:
            "\\((a + b)^3\\) is not \\(a^3 + b^3\\): it carries the extra \\(3ab(a + b)\\). With \\(a = 2\\) and \\(b = 3\\), \\((a + b)^3 = 125\\) but \\(a^3 + b^3 = 35\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruaicu-factor",
      name: "Three cubes less 3abc, written as a product",
      intuition:
        "Three cubes less three times the product of the three bases always has a + b + c as a factor. The other factor is the sum of the squares less the three pairwise products, so a fraction built from these two parts is just a + b + c.",
      definition:
        "- \\(a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)\\).\n" +
        "- The second factor equals half the sum of the squared differences: \\(\\frac{1}{2}[(a - b)^2 + (b - c)^2 + (c - a)^2]\\).\n" +
        "- So the fraction with the second factor as its denominator is \\(a + b + c\\), and with the squared differences as its denominator it is \\(\\frac{a + b + c}{2}\\).\n" +
        "- The pairwise products come from the square of the sum: \\(ab + bc + ca = \\frac{(a + b + c)^2 - (a^2 + b^2 + c^2)}{2}\\).\n" +
        "- If \\(a = b = c\\), the second factor is zero, so the whole expression is zero.",
      formula: {
        label: "Three-cube factor form",
        latex:
          "a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) \\\\ a^2 + b^2 + c^2 - ab - bc - ca = \\tfrac{1}{2}[(a - b)^2 + (b - c)^2 + (c - a)^2]",
      },
      authoredExample: {
        prompt:
          "Find the value of \\(\\dfrac{3.1^3 + 2.4^3 + 1.5^3 - 3 \\times 3.1 \\times 2.4 \\times 1.5}{3.1^2 + 2.4^2 + 1.5^2 - 3.1 \\times 2.4 - 2.4 \\times 1.5 - 1.5 \\times 3.1}\\).",
        steps: [
          "Take \\(a = 3.1\\), \\(b = 2.4\\), \\(c = 1.5\\). The numerator is \\(a^3 + b^3 + c^3 - 3abc\\).",
          "The denominator is \\(a^2 + b^2 + c^2 - ab - bc - ca\\), the second factor of the numerator.",
          "So the fraction is \\(a + b + c = 3.1 + 2.4 + 1.5 = 7\\).",
        ],
        answer: "\\(7\\)",
      },
      selfCheckExample: {
        prompt:
          "Find the value of \\(\\dfrac{0.6^3 + 0.5^3 + 0.9^3 - 3 \\times 0.6 \\times 0.5 \\times 0.9}{0.6^2 + 0.5^2 + 0.9^2 - 0.6 \\times 0.5 - 0.5 \\times 0.9 - 0.9 \\times 0.6}\\).",
        steps: ["The fraction is \\(a + b + c\\).", "\\(0.6 + 0.5 + 0.9 = 2\\)."],
        answer: "\\(2\\)",
      },
      practiceSet: [
        { prompt: "Find \\(4^3 + 4^3 + 4^3 - 3 \\times 4 \\times 4 \\times 4\\).", answer: "\\(0\\), since all three bases are equal" },
        {
          prompt: "If \\(a + b + c = 9\\) and \\(a^2 + b^2 + c^2 = 35\\), find \\(ab + bc + ca\\).",
          answer: "\\(\\frac{81 - 35}{2} = 23\\)",
        },
        {
          prompt: "If \\(a + b + c = 9\\) and \\(a^2 + b^2 + c^2 = 35\\), find \\(a^3 + b^3 + c^3 - 3abc\\).",
          answer: "\\(ab + bc + ca = 23\\), so \\(9 \\times (35 - 23) = 108\\)",
        },
        {
          prompt:
            "Find the value of \\(\\dfrac{4.2^3 + 2.5^3 + 1.3^3 - 3 \\times 4.2 \\times 2.5 \\times 1.3}{(4.2 - 2.5)^2 + (2.5 - 1.3)^2 + (1.3 - 4.2)^2}\\).",
          answer: "\\(\\frac{4.2 + 2.5 + 1.3}{2} = 4\\)",
        },
      ],
      pyqExampleId: "23e639e2-e700-4b0d-96d0-8a8a2d169296",
      traps: [
        {
          title: "Dropping the half with squared differences",
          body:
            "The sum \\((a - b)^2 + (b - c)^2 + (c - a)^2\\) is twice \\(a^2 + b^2 + c^2 - ab - bc - ca\\). Over that denominator the fraction is \\(\\frac{a + b + c}{2}\\), not \\(a + b + c\\).",
        },
        {
          title: "Plus signs in the second factor",
          body:
            "The pairwise products are subtracted: \\(a^2 + b^2 + c^2 - ab - bc - ca\\). A denominator with \\(+ab + bc + ca\\) does not cancel with the numerator.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruaicu-zerosum",
      name: "Bases that add to zero: the answer is 3abc",
      intuition:
        "If the three bases add to zero, the factor a + b + c is zero, so a³ + b³ + c³ − 3abc is zero. That leaves the sum of the three cubes equal to 3abc: one short product replaces three big cubes.",
      definition:
        "1. **Add the bases with their signs.** In \\(19^3 + (-8)^3 + (-11)^3\\), \\(19 - 8 - 11 = 0\\).\n" +
        "2. **Multiply** \\(3 \\times a \\times b \\times c\\), keeping the signs. Two negative bases give a positive answer; one or three give a negative one.\n" +
        "3. **Eliminate by divisibility.** The answer 3abc is divisible by 3 and by each base. Test the options for 3 (digit sum) and for the largest base: in every question of this type in the bank, that test leaves exactly one option.\n\n" +
        "**When it is safe:** only when the bases add to exactly zero. If they do not, the answer is \\(3abc + (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)\\), so work the cubes directly.\n\n" +
        "The same fact gives two more results: \\((x - y)^3 + (y - z)^3 + (z - x)^3 = 3(x - y)(y - z)(z - x)\\), because the three brackets add to zero; and dividing \\(a^3 + b^3 + c^3 = 3abc\\) by \\(abc\\) gives \\(\\frac{a^2}{bc} + \\frac{b^2}{ca} + \\frac{c^2}{ab} = 3\\).",
      formula: {
        label: "The zero-sum cube rule",
        latex:
          "a + b + c = 0 \\Rightarrow a^3 + b^3 + c^3 = 3abc \\\\ (x - y)^3 + (y - z)^3 + (z - x)^3 = 3(x - y)(y - z)(z - x)",
      },
      authoredExample: {
        prompt: "Evaluate \\(19^3 + (-8)^3 + (-11)^3\\). The options are 4986, 5016, 5044 and 5106.",
        steps: [
          "\\(19 + (-8) + (-11) = 0\\), so the sum of the cubes is \\(3abc\\).",
          "\\(3 \\times 19 \\times (-8) \\times (-11) = 3 \\times 19 \\times 88 = 5016\\).",
          "Quick check by elimination: 5044 has digit sum 13, so it is not divisible by 3. Of 4986, 5016 and 5106, only 5016 is divisible by 19 (\\(19 \\times 264\\)).",
        ],
        answer: "\\(5016\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(26^3 + (-21)^3 + (-5)^3\\).",
        steps: ["\\(26 - 21 - 5 = 0\\).", "\\(3 \\times 26 \\times (-21) \\times (-5) = 3 \\times 26 \\times 105 = 8190\\)."],
        answer: "\\(8190\\)",
      },
      practiceSet: [
        { prompt: "Evaluate \\(15^3 + (-9)^3 + (-6)^3\\).", answer: "\\(3 \\times 15 \\times 9 \\times 6 = 2430\\)" },
        { prompt: "Evaluate \\(12^3 - 7^3 - 5^3\\).", answer: "\\(12 - 7 - 5 = 0\\), so \\(3 \\times 12 \\times 7 \\times 5 = 1260\\)" },
        {
          prompt: "Find \\((x - y)^3 + (y - z)^3 + (z - x)^3\\) when \\(x = 5\\), \\(y = 3\\) and \\(z = 1\\).",
          answer: "\\(3 \\times 2 \\times 2 \\times (-4) = -48\\)",
        },
        {
          prompt: "If \\(a + b + c = 0\\) and none of them is zero, find \\(\\frac{a^2}{bc} + \\frac{b^2}{ca} + \\frac{c^2}{ab}\\).",
          answer: "\\(3\\)",
        },
      ],
      pyqExampleId: "d7be521a-90e9-417b-b03f-74fb680ce09f",
      traps: [
        {
          title: "Losing the sign of 3abc",
          body:
            "Keep every sign in the product. \\(10^3 + (-4)^3 + (-6)^3 = 720\\), but \\((-10)^3 + 4^3 + 6^3 = -720\\): one negative base makes the answer negative.",
        },
        {
          title: "Using 3abc when the bases do not add to zero",
          body:
            "\\(24^3 + 5^3 + (-19)^3\\) has bases adding to 10, not 0, so it is not \\(3abc\\). Check the sum of the bases before using the shortcut.",
        },
        {
          title: "Reading a³ + b³ + c³ = 3abc backwards",
          body:
            "If the sum of three cubes equals 3abc, then either the bases add to zero or all three are equal. Do not conclude that a + b + c must be zero.",
        },
      ],
    },
  ],
};
