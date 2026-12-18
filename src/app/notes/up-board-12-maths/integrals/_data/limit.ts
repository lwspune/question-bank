import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IN_LIMIT_NOTE: SubtopicNote = {
  subtopicName: "Definite Integral as the Limit of a Sum",
  title: "Definite Integral as the Limit of a Sum",
  oneLineDefinition:
    "The definite integral from a to b is the limit of h[f(a) + f(a + h) + … + f(a + (n − 1)h)] as h → 0, with nh = b − a.",
  whyItMatters:
    "1 question, in 2023: ∫ x² dx from a to b as the limit of a sum. The method needs the sums of the first n natural numbers and of their squares.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmin-limitsum",
      name: "The integral as a limit of a sum",
      intuition:
        "Cut [a, b] into n strips of width h, add the areas of the rectangles, and let the strips get thinner. The limit of that sum is the area, which is the definite integral.",
      definition:
        "- \\(\\int_a^b f(x)\\,dx = \\lim_{h \\to 0} h\\left[f(a) + f(a + h) + \\cdots + f(a + (n - 1)h)\\right]\\), where \\(nh = b - a\\).\n" +
        "- \\(1 + 2 + \\cdots + (n - 1) = \\dfrac{n(n - 1)}{2}\\).\n" +
        "- \\(1^2 + 2^2 + \\cdots + (n - 1)^2 = \\dfrac{(n - 1)n(2n - 1)}{6}\\).\n" +
        "- Expand \\(f(a + rh)\\), add each power of r using these sums, write everything with \\(nh = b - a\\), then let \\(h \\to 0\\).",
      formula: {
        label: "Limit of a sum",
        latex: "\\int_a^b f(x)\\,dx = \\lim_{h \\to 0} h\\sum_{r = 0}^{n - 1} f(a + rh), \\qquad nh = b - a",
      },
      authoredExample: {
        prompt: "Find \\(\\int_0^2 x\\,dx\\) as the limit of a sum.",
        steps: [
          "\\(a = 0\\), \\(nh = 2\\). The sum is \\(h[0 + h + 2h + \\cdots + (n - 1)h] = h^2\\dfrac{n(n - 1)}{2}\\).",
          "Write it as \\(\\dfrac{nh(nh - h)}{2} = \\dfrac{2(2 - h)}{2}\\).",
          "As \\(h \\to 0\\) this tends to 2.",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_1^3 5\\,dx\\) as the limit of a sum.",
        steps: ["Every term is 5: \\(h \\cdot 5n = 5(nh) = 5 \\times 2\\)."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "Find ∫ (x + 1) dx from 0 to 3 as the limit of a sum.", answer: "15/2" },
        { prompt: "Find ∫ x dx from 1 to 2 as the limit of a sum.", answer: "3/2" },
      ],
      pyqExampleId: "e1465786-af1e-4bf9-92aa-46f652d8955e",
      traps: [
        {
          title: "The last term",
          body: "The sum runs from r = 0 to n − 1, so its last term is f(a + (n − 1)h), not f(b).",
        },
        {
          title: "Taking the limit too early",
          body: "Write every term with nh = b − a before letting h → 0. A lone n left over means a step was missed.",
        },
      ],
    },
  ],
};
