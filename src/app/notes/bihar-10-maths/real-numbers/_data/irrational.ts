import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_RN_IRRATIONAL_NOTE: SubtopicNote = {
  subtopicName: "Irrational Numbers and Proof by Contradiction",
  title: "Irrational Numbers: Proofs, Quick Tests and Surds",
  oneLineDefinition:
    "An irrational number is one that no fraction p/q of integers (q not zero) can equal; a proof starts by pretending it is such a fraction and ends in a contradiction.",
  whyItMatters:
    "9 questions, the biggest page of the chapter, from every paper of 2024 to 2026. Three were Section B written answers: proofs that (√2 + 2)² is irrational (2024) and that 5 − √3 is irrational (2025), and a surd expression to simplify (2026). Six were Section A MCQs: whether a sum, product or root is rational or irrational, the meaning of p/q, and the square of 3 − 2√5.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmrn-proof",
      name: "Proving a number is irrational",
      intuition:
        "You may use the fact that √2, √3 and √5 are irrational. Pretend your number is a fraction and move things around until the root stands alone. The other side is still a fraction, which would make the root a fraction. That is false, so your number cannot be a fraction.",
      definition:
        "- **Rational:** can be written as \\(\\dfrac{p}{q}\\), where \\(p\\) and \\(q\\) are integers and \\(q \\ne 0\\).\n" +
        "- You may quote that \\(\\sqrt{2}\\), \\(\\sqrt{3}\\) and \\(\\sqrt{5}\\) are irrational; the book proves them.\n" +
        "- **Assume** the number is rational: write it as \\(\\dfrac{p}{q}\\) with \\(q \\ne 0\\).\n" +
        "- **Rearrange** so that the root is alone on one side.\n" +
        "- **Say why** the other side is rational: integers on top and bottom, and the bottom is not zero.\n" +
        "- **Contradiction:** the root would then be rational, but it is irrational. So the assumption was false.\n" +
        "- If the number is a square such as \\((\\sqrt{3} + 1)^2\\), expand it first: \\(4 + 2\\sqrt{3}\\).",
      formula: {
        label: "Root on its own",
        latex: "\\sqrt{n} = \\dfrac{p - mq}{kq}",
      },
      authoredExample: {
        prompt: "Prove that \\(7 + 2\\sqrt{3}\\) is irrational.",
        steps: [
          "Suppose \\(7 + 2\\sqrt{3}\\) is rational: \\(7 + 2\\sqrt{3} = \\dfrac{p}{q}\\), with integers \\(p, q\\) and \\(q \\ne 0\\).",
          "Then \\(2\\sqrt{3} = \\dfrac{p}{q} - 7 = \\dfrac{p - 7q}{q}\\), so \\(\\sqrt{3} = \\dfrac{p - 7q}{2q}\\).",
          "\\(p - 7q\\) and \\(2q\\) are integers and \\(2q \\ne 0\\), so \\(\\sqrt{3}\\) would be rational.",
          "But \\(\\sqrt{3}\\) is irrational. This contradiction shows the assumption was wrong.",
        ],
        answer: "Hence \\(7 + 2\\sqrt{3}\\) is irrational.",
      },
      selfCheckExample: {
        prompt: "Prove that \\((\\sqrt{5} - 1)^2\\) is irrational.",
        steps: [
          "\\((\\sqrt{5} - 1)^2 = 5 - 2\\sqrt{5} + 1 = 6 - 2\\sqrt{5}\\).",
          "Suppose \\(6 - 2\\sqrt{5} = \\dfrac{p}{q}\\), \\(q \\ne 0\\). Then \\(\\sqrt{5} = \\dfrac{6q - p}{2q}\\), which is rational.",
          "This contradicts the fact that \\(\\sqrt{5}\\) is irrational.",
        ],
        answer: "Hence \\((\\sqrt{5} - 1)^2\\) is irrational.",
      },
      practiceSet: [
        { prompt: "Prove that \\(4 - 3\\sqrt{2}\\) is irrational.", answer: "If \\(4 - 3\\sqrt{2} = \\dfrac{p}{q}\\), then \\(\\sqrt{2} = \\dfrac{4q - p}{3q}\\) would be rational, a contradiction" },
        { prompt: "Prove that \\(6\\sqrt{5}\\) is irrational.", answer: "If \\(6\\sqrt{5} = \\dfrac{p}{q}\\), then \\(\\sqrt{5} = \\dfrac{p}{6q}\\) would be rational, a contradiction" },
      ],
      pyqExampleId: "46b1f135-0bf8-42f7-bc20-36dba7802e54",
      traps: [
        {
          title: "Stopping before the contradiction",
          body: "A proof that ends at \\(\\sqrt{3} = \\dfrac{p - 7q}{2q}\\) is not finished. Say that this makes \\(\\sqrt{3}\\) rational, that \\(\\sqrt{3}\\) is irrational, and so the assumption was false.",
        },
        {
          title: "Leaving out q ≠ 0",
          body: "A rational number needs a non-zero denominator. Write \\(q \\ne 0\\) when you assume the fraction, and say the new denominator is not zero too.",
        },
        {
          title: "Squaring without the middle term",
          body: "\\((\\sqrt{2} + 3)^2 = 2 + 6\\sqrt{2} + 9 = 11 + 6\\sqrt{2}\\). Writing just \\(2 + 9 = 11\\) drops the middle term and wrongly makes the number look rational.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btmrn-classify",
      name: "Rational or irrational: quick tests",
      intuition:
        "A square root is irrational unless the number under it is a perfect square (or a fraction of two perfect squares). Shifting an irrational by a rational, or scaling it by a rational that is not zero, leaves it irrational. Two irrationals together can go either way, so work them out.",
      definition:
        "- **Rational numbers:** integers, fractions, terminating and repeating decimals, roots of perfect squares.\n" +
        "- **Irrational numbers:** roots of non-square whole numbers such as \\(\\sqrt{2}\\), \\(\\sqrt{7}\\), \\(\\sqrt{10}\\), and decimals that neither end nor repeat.\n" +
        "- Rational \\(\\pm\\) irrational is irrational. Non-zero rational \\(\\times\\) irrational is irrational.\n" +
        "- Irrational \\(\\times\\) irrational can be rational or irrational: simplify it to decide.",
      table: {
        columns: ["Kind of number", "Example", "Rational or irrational"],
        rows: [
          { cells: ["Root of a perfect square", "√49 = 7", "Rational"] },
          { cells: ["Root of a fraction of perfect squares", "√(25/36) = 5/6", "Rational"] },
          { cells: ["Root of a prime", "√11", "Irrational"] },
          { cells: ["Rational plus irrational", "2 + √7", "Irrational"] },
          { cells: ["Non-zero rational times irrational", "5√3", "Irrational"] },
          { cells: ["Two surds that multiply to a square", "√8 × √2 = 4", "Rational"] },
          { cells: ["Two surds that do not", "√6 × √10 = 2√15", "Irrational"] },
        ],
      },
      practiceSet: [
        { prompt: "Is \\(\\sqrt{6} \\times \\sqrt{24}\\) rational or irrational?", answer: "Rational: it is \\(\\sqrt{144} = 12\\)" },
        { prompt: "Is \\(3 + \\sqrt{49}\\) rational or irrational?", answer: "Rational: it is \\(3 + 7 = 10\\)" },
        { prompt: "Is \\(2\\sqrt{3} \\times \\sqrt{5}\\) rational or irrational?", answer: "Irrational: it is \\(2\\sqrt{15}\\)" },
      ],
      pyqExampleId: "a2ba2a6f-a6d8-48c7-ba32-e137945d776d",
      traps: [
        {
          title: "Two irrationals always give an irrational",
          body: "\\(\\sqrt{8} \\times \\sqrt{2} = \\sqrt{16} = 4\\), which is rational. Multiply out and simplify before you answer.",
        },
        {
          title: "Calling a root irrational on sight",
          body: "\\(\\sqrt{81}\\) and \\(\\sqrt{\\dfrac{16}{25}}\\) are roots, but both are rational: 9 and \\(\\dfrac{4}{5}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmrn-surds",
      name: "Simplifying surd expressions",
      intuition:
        "Pull the biggest perfect square out of each root: √27 is √9 × √3, which is 3√3. Once every root is a multiple of the same surd, add, subtract and cancel them like like terms in algebra.",
      definition:
        "- \\(\\sqrt{ab} = \\sqrt{a} \\times \\sqrt{b}\\) for positive \\(a\\) and \\(b\\).\n" +
        "- Simplify each root: \\(\\sqrt{50} = 5\\sqrt{2}\\), \\(\\sqrt{48} = 4\\sqrt{3}\\).\n" +
        "- Like surds add: \\(3\\sqrt{2} + 5\\sqrt{2} = 8\\sqrt{2}\\). Unlike surds do not: \\(\\sqrt{2} + \\sqrt{3}\\) stays as it is.\n" +
        "- Squares: \\((a \\pm b\\sqrt{c})^2 = a^2 \\pm 2ab\\sqrt{c} + b^2 c\\).\n" +
        "- This is Class 9 work that the Bihar paper sets inside this chapter.",
      formula: {
        label: "Square of a surd binomial",
        latex: "(a + b\\sqrt{c})^2 = a^2 + 2ab\\sqrt{c} + b^2 c",
      },
      authoredExample: {
        prompt: "Simplify \\(\\dfrac{3\\sqrt{50} + 2\\sqrt{8}}{\\sqrt{2}}\\).",
        steps: [
          "\\(3\\sqrt{50} = 3 \\times 5\\sqrt{2} = 15\\sqrt{2}\\)",
          "\\(2\\sqrt{8} = 2 \\times 2\\sqrt{2} = 4\\sqrt{2}\\)",
          "Top: \\(15\\sqrt{2} + 4\\sqrt{2} = 19\\sqrt{2}\\), so the value is \\(\\dfrac{19\\sqrt{2}}{\\sqrt{2}}\\).",
        ],
        answer: "\\(19\\)",
      },
      selfCheckExample: {
        prompt: "Expand \\((1 + 4\\sqrt{3})^2\\).",
        steps: [
          "\\(a = 1\\), \\(b = 4\\), \\(c = 3\\).",
          "\\(1 + 2 \\times 1 \\times 4\\sqrt{3} + 16 \\times 3 = 1 + 8\\sqrt{3} + 48\\)",
        ],
        answer: "\\(49 + 8\\sqrt{3}\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\(\\sqrt{75} - \\sqrt{12}\\).", answer: "\\(5\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3}\\)" },
        { prompt: "Find \\((\\sqrt{7} + 2)(\\sqrt{7} - 2)\\).", answer: "\\(7 - 4 = 3\\)" },
      ],
      pyqExampleId: "02cb4a01-9ac5-49c3-be19-1682f2713721",
      traps: [
        {
          title: "Adding the numbers under the roots",
          body: "\\(\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7\\), not \\(\\sqrt{25} = 5\\). Roots add only when they are like surds.",
        },
        {
          title: "Squaring only part of a term",
          body: "\\((2\\sqrt{5})^2 = 4 \\times 5 = 20\\). Squaring just the 2 (to get \\(4\\sqrt{5}\\)) or just the root (to get 10) is wrong.",
        },
      ],
    },
  ],
};
