import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_RN_IRRATIONAL_NOTE: SubtopicNote = {
  subtopicName: "Irrational Numbers and Proof by Contradiction",
  title: "Proving a Number Is Irrational by Contradiction",
  oneLineDefinition:
    "No fraction of two integers equals an irrational number, so the proof starts by pretending the number is such a fraction and ends by showing the pretence leads to something false.",
  whyItMatters:
    "4 questions, one 2-mark proof in every paper from 2023 to 2026, and each time a whole number plus a root: 5 + √3 in 2023 and again in 2026, 3 + √2 in 2024 and 6 + √2 in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmrn-root-prime",
      name: "Why the root of a prime is irrational",
      intuition:
        "Every other proof on this page leans on one fact: √2, √3, √5 and the root of any prime are irrational. The book proves it by supposing the root is a fraction in lowest terms and then finding a common factor on top and bottom, which lowest terms cannot have.",
      definition:
        "- **Theorem:** if a prime \\(p\\) divides \\(a^2\\), then \\(p\\) divides \\(a\\) (\\(a\\) a positive integer).\n" +
        "- Suppose \\(\\sqrt{p} = \\dfrac{a}{b}\\), with \\(a\\) and \\(b\\) coprime (no common factor other than 1) and \\(b \\neq 0\\).\n" +
        "- Then \\(pb^2 = a^2\\), so \\(p\\) divides \\(a^2\\) and hence \\(a\\). Write \\(a = pc\\).\n" +
        "- Then \\(pb^2 = p^2c^2\\), so \\(b^2 = pc^2\\), and \\(p\\) divides \\(b\\) too.\n" +
        "- So \\(p\\) is a common factor of \\(a\\) and \\(b\\), against their being coprime. Hence \\(\\sqrt{p}\\) is irrational.",
      formula: {
        label: "The step that drives the proof",
        latex: "p \\mid a^2 \\;\\Rightarrow\\; p \\mid a \\quad (p \\text{ prime})",
      },
      authoredExample: {
        prompt: "Prove that \\(\\sqrt{5}\\) is irrational.",
        steps: [
          "Suppose, to the contrary, that \\(\\sqrt{5} = \\dfrac{a}{b}\\), where \\(a\\) and \\(b\\) are coprime integers and \\(b \\neq 0\\).",
          "Then \\(\\sqrt{5}\\,b = a\\), and squaring, \\(5b^2 = a^2\\). So 5 divides \\(a^2\\), and therefore 5 divides \\(a\\).",
          "Write \\(a = 5c\\). Then \\(5b^2 = 25c^2\\), so \\(b^2 = 5c^2\\). So 5 divides \\(b^2\\), and therefore 5 divides \\(b\\).",
          "Now 5 divides both \\(a\\) and \\(b\\), which contradicts that they are coprime.",
        ],
        answer: "Hence \\(\\sqrt{5}\\) is irrational.",
      },
      selfCheckExample: {
        prompt: "A positive integer \\(a\\) has \\(a^2\\) divisible by 7. Must \\(a\\) be divisible by 7, and must \\(a^2\\) be divisible by 49?",
        steps: [
          "7 is a prime, so 7 divides \\(a\\): \\(a = 7c\\).",
          "Then \\(a^2 = 49c^2\\).",
        ],
        answer: "Yes to both: 7 divides \\(a\\), and 49 divides \\(a^2\\)",
      },
      practiceSet: [
        { prompt: "In the proof that \\(\\sqrt{3}\\) is irrational, the line \\(3b^2 = a^2\\) has just been written. What is the next step?", answer: "3 divides \\(a^2\\), so 3 divides \\(a\\); write \\(a = 3c\\)" },
        { prompt: "Why are \\(a\\) and \\(b\\) taken coprime at the start of the proof?", answer: "Any fraction can be cut down to lowest terms. Then finding a common factor of \\(a\\) and \\(b\\) is the contradiction" },
      ],
      traps: [
        {
          title: "Stopping at \\(p\\) divides \\(a\\)",
          body: "Half the proof is not a contradiction yet. You must go on to show \\(p\\) also divides \\(b\\); only then do \\(a\\) and \\(b\\) share a factor.",
        },
        {
          title: "Forgetting to say coprime",
          body: "The contradiction is with \"\\(a\\) and \\(b\\) have no common factor\". If that is not written at the start, the last line has nothing to contradict.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmrn-number-plus-root",
      name: "Proof that a whole number plus a root is irrational",
      intuition:
        "Here you may quote that √2 or √3 is irrational. Pretend the whole sum is a fraction. Taking a whole number away from a fraction still leaves a fraction, so the root would be a fraction too, which it is not.",
      definition:
        "- **Line 1:** suppose the number is rational: \\(m + \\sqrt{p} = \\dfrac{a}{b}\\), with \\(a\\), \\(b\\) integers and \\(b \\neq 0\\).\n" +
        "- **Line 2:** make the root the subject: \\(\\sqrt{p} = \\dfrac{a}{b} - m = \\dfrac{a - mb}{b}\\).\n" +
        "- **Line 3:** the right side is rational, because \\(a - mb\\) and \\(b\\) are integers and \\(b \\neq 0\\).\n" +
        "- **Line 4:** so \\(\\sqrt{p}\\) would be rational. But \\(\\sqrt{p}\\) is irrational. This contradiction shows the number is irrational.",
      formula: {
        label: "Make the root the subject",
        latex: "m + k\\sqrt{p} = \\frac{a}{b} \\;\\Rightarrow\\; \\sqrt{p} = \\frac{a - mb}{kb}",
      },
      authoredExample: {
        prompt: "Prove that \\(4 - 2\\sqrt{7}\\) is irrational.",
        steps: [
          "Suppose, to the contrary, that \\(4 - 2\\sqrt{7}\\) is rational: \\(4 - 2\\sqrt{7} = \\dfrac{a}{b}\\), where \\(a\\), \\(b\\) are integers and \\(b \\neq 0\\).",
          "Then \\(2\\sqrt{7} = 4 - \\dfrac{a}{b} = \\dfrac{4b - a}{b}\\), so \\(\\sqrt{7} = \\dfrac{4b - a}{2b}\\).",
          "\\(4b - a\\) and \\(2b\\) are integers and \\(2b \\neq 0\\), so the right side is rational, and \\(\\sqrt{7}\\) would be rational.",
          "But \\(\\sqrt{7}\\) is irrational, since 7 is a prime. This is a contradiction.",
        ],
        answer: "Hence \\(4 - 2\\sqrt{7}\\) is irrational.",
      },
      selfCheckExample: {
        prompt: "Prove that \\(2\\sqrt{11}\\) is irrational.",
        steps: [
          "Suppose \\(2\\sqrt{11} = \\dfrac{a}{b}\\), with integers \\(a\\), \\(b\\) and \\(b \\neq 0\\).",
          "Then \\(\\sqrt{11} = \\dfrac{a}{2b}\\), which is rational. But \\(\\sqrt{11}\\) is irrational: a contradiction.",
        ],
        answer: "Hence \\(2\\sqrt{11}\\) is irrational.",
      },
      practiceSet: [
        { prompt: "Prove that \\(\\dfrac{1}{\\sqrt{7}}\\) is irrational.", answer: "If \\(\\dfrac{1}{\\sqrt{7}} = \\dfrac{a}{b}\\) (with \\(a \\neq 0\\)), then \\(\\sqrt{7} = \\dfrac{b}{a}\\) would be rational, a contradiction" },
        { prompt: "Is \\(4 + \\sqrt{9}\\) rational or irrational?", answer: "Rational: \\(\\sqrt{9} = 3\\), so it is 7" },
        { prompt: "Is \\(\\sqrt{2} \\times \\sqrt{8}\\) rational or irrational?", answer: "Rational: \\(\\sqrt{16} = 4\\)" },
      ],
      pyqExampleId: "72034263-f7e9-4c8b-aaf4-610e9010bd7c",
      traps: [
        {
          title: "No contradiction written",
          body: "Stopping at \\(\\sqrt{p} = \\dfrac{a - mb}{b}\\) loses the last mark. Say that this makes the root rational, that the root is irrational, and so the supposition was false.",
        },
        {
          title: "Leaving out \\(b \\neq 0\\)",
          body: "A fraction with 0 at the bottom means nothing, so the examiner looks for \\(b \\neq 0\\) twice: in your first line, and where you call the new fraction rational.",
        },
        {
          title: "A wrong sign when the whole number moves",
          body: "Moving \\(m\\) to the other side gives \\(\\dfrac{a}{b} - m = \\dfrac{a - mb}{b}\\). Writing \\(a - m\\) on top forgets to multiply \\(m\\) by \\(b\\).",
        },
      ],
    },
  ],
};
