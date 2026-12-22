import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_QE_DISCRIMINANT_NOTE: SubtopicNote = {
  subtopicName: "Discriminant and Extreme Values",
  title: "Discriminant and Extreme Values",
  oneLineDefinition:
    "The discriminant b² − 4ac tells you what kind of roots a quadratic has, and the same coefficients give its greatest or least value.",
  whyItMatters:
    "Eight questions in the bank, four EASY and four MODERATE. Three ask about equal roots or the nature of the roots, one asks when a quadratic stays positive for every x, and four ask for a greatest or least value. Each one is a single short calculation once you know which formula to use.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbqedv-nature",
      name: "The discriminant and the nature of the roots",
      intuition:
        "The part under the square root in the quadratic formula decides everything. If it is positive, you get two different roots. If it is zero, the plus and minus give the same root twice. If it is negative, there is no real square root, so there are no real roots.",
      definition:
        "- The **discriminant** of \\(ax^2 + bx + c = 0\\) is \\(D = b^2 - 4ac\\).\n" +
        "- \\(D > 0\\): two different real roots. When a, b and c are rational, the roots are **rational** if D is a perfect square and **irrational** if it is not.\n" +
        "- \\(D = 0\\): two equal real roots, each \\(-\\frac{b}{2a}\\). The quadratic is a perfect square.\n" +
        "- \\(D < 0\\): no real roots.\n" +
        "- **Equal roots with an unknown k:** set \\(D = 0\\) and solve for k. A squared k gives two values.\n" +
        "- Put the equation in standard form first. An equation such as \\(x + \\frac{1}{x} = 3\\) must be multiplied by x before you read a, b and c.\n" +
        "- **Speed move:** \\(x^2 + kx + c\\) is a perfect square exactly when \\(k = \\pm 2\\sqrt{c}\\), so equal roots need \\(k^2 = 4c\\).",
      formula: {
        label: "The discriminant",
        latex: "D = b^2 - 4ac,\\quad D = 0 \\Rightarrow x = -\\frac{b}{2a}",
      },
      authoredExample: {
        prompt: "For what values of m does \\(x^2 - 2(m + 1)x + 9 = 0\\) have equal roots?",
        steps: [
          "Here \\(a = 1\\), \\(b = -2(m + 1)\\) and \\(c = 9\\).",
          "Equal roots: \\(4(m + 1)^2 - 36 = 0\\), so \\((m + 1)^2 = 9\\) and \\(m + 1 = \\pm 3\\).",
          "So \\(m = 2\\) or \\(m = -4\\).",
          "Check \\(m = 2\\): \\(x^2 - 6x + 9 = (x - 3)^2\\). Check \\(m = -4\\): \\(x^2 + 6x + 9 = (x + 3)^2\\).",
        ],
        answer: "\\(m = 2\\) or \\(m = -4\\)",
      },
      selfCheckExample: {
        prompt: "What is the nature of the roots of \\(2x^2 - 7x + 3 = 0\\)?",
        steps: [
          "\\(D = 49 - 24 = 25\\), which is positive and a perfect square.",
          "So the roots are real, different and rational (they are 3 and \\(\\frac{1}{2}\\)).",
        ],
        answer: "Real, distinct and rational",
      },
      practiceSet: [
        {
          prompt: "What is the nature of the roots of \\(x^2 + 4x + 7 = 0\\)?",
          answer: "No real roots, since \\(D = 16 - 28 = -12\\)",
        },
        {
          prompt: "What is the nature of the roots of \\(3x^2 - 5x - 1 = 0\\)?",
          answer: "Real, distinct and irrational, since \\(D = 25 + 12 = 37\\) is not a perfect square",
        },
        {
          prompt: "For what values of k does \\(4x^2 + kx + 25 = 0\\) have equal roots?",
          answer: "\\(k^2 = 400\\), so \\(k = \\pm 20\\)",
        },
        {
          prompt: "What is the nature of the roots of \\(x + \\frac{1}{x} = 3\\)?",
          answer: "Real, distinct and irrational: \\(x^2 - 3x + 1 = 0\\) has \\(D = 5\\)",
        },
      ],
      pyqExampleId: "f235d47e-1eda-4440-978b-900e6bce8785",
      traps: [
        {
          title: "Calling every positive discriminant rational",
          body:
            "A positive D only promises two different real roots. They are rational only when D is a perfect square. \\(D = 21\\) gives irrational roots.",
        },
        {
          title: "Keeping only the positive value of k",
          body:
            "Equal roots usually lead to \\(k^2\\) equal to a number, and that has two square roots. \\(k^2 = 196\\) gives \\(k = 14\\) and \\(k = -14\\); an option that lists only one is incomplete.",
        },
        {
          title: "Reading a, b and c before tidying up",
          body:
            "Clear fractions and move every term to one side first. Multiplying \\(x - \\frac{2}{x} = 5\\) by x gives \\(x^2 - 5x - 2 = 0\\), so b is \\(-5\\) and c is \\(-2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbqedv-sign",
      name: "When a quadratic keeps one sign",
      intuition:
        "Picture the graph of a quadratic. If a is positive it opens upwards like a cup. A cup that never touches the x axis sits wholly above it, so the expression is positive for every x. Never touching the axis means no real roots, which means a negative discriminant.",
      definition:
        "- \\(ax^2 + bx + c > 0\\) for **every** x exactly when \\(a > 0\\) and \\(D < 0\\).\n" +
        "- \\(ax^2 + bx + c < 0\\) for every x exactly when \\(a < 0\\) and \\(D < 0\\).\n" +
        "- **Never negative** (it may touch zero): \\(a > 0\\) and \\(D \\le 0\\).\n" +
        "- **Method:** check the sign of a, write \\(b^2 - 4ac < 0\\) and solve that for the unknown.\n" +
        "- At \\(D = 0\\) the expression is zero at one value of x, so a question that says \"always positive\" keeps the strict sign and leaves the end points out.",
      formula: {
        label: "Positive for every x",
        latex: "a > 0 \\ \\text{and} \\ b^2 - 4ac < 0",
      },
      authoredExample: {
        prompt: "For what values of m is \\(x^2 + mx + 16\\) positive for every x?",
        steps: [
          "The coefficient of \\(x^2\\) is 1, which is positive.",
          "Need \\(m^2 - 64 < 0\\), so \\(m^2 < 64\\).",
          "So \\(-8 < m < 8\\). At \\(m = 8\\) the expression is \\((x + 4)^2\\), which is 0 at \\(x = -4\\), so 8 is left out.",
        ],
        answer: "\\(-8 < m < 8\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(2x^2 - 3x + 5\\) positive for every real x?",
        steps: ["\\(a = 2 > 0\\) and \\(D = 9 - 40 = -31 < 0\\).", "So the cup opens upwards and never meets the x axis."],
        answer: "Yes",
      },
      practiceSet: [
        {
          prompt: "For what values of k is \\(3x^2 + kx + 12\\) positive for every x?",
          answer: "\\(k^2 < 144\\), so \\(-12 < k < 12\\)",
        },
        {
          prompt: "Is \\(-x^2 + 4x - 5\\) negative for every real x?",
          answer: "Yes: \\(a = -1 < 0\\) and \\(D = 16 - 20 = -4 < 0\\)",
        },
        {
          prompt: "For what values of p is \\(x^2 - 6x + p\\) never negative?",
          answer: "\\(36 - 4p \\le 0\\), so \\(p \\ge 9\\)",
        },
      ],
      pyqExampleId: "3bca0c33-733d-488a-b24c-a4697ed1d12d",
      traps: [
        {
          title: "Including the end points",
          body:
            "When D is exactly zero the expression touches zero once, so it is not positive there. \"Always positive\" needs \\(D < 0\\), and the range of the unknown has strict signs at both ends.",
        },
        {
          title: "Ignoring the sign of a",
          body:
            "A negative discriminant alone only says there are no real roots. The sign of a then decides whether the expression is positive for every x or negative for every x.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbqedv-extreme",
      name: "Greatest and least value",
      intuition:
        "The graph of a quadratic turns round at one point, its vertex. A cup (a positive) has its lowest point there, and an upside-down cup (a negative) has its highest point there. So the least or greatest value is the value at the vertex, and it can be written straight from a, b and c.",
      definition:
        "- The vertex is at \\(x = -\\frac{b}{2a}\\). Put that x back in to get the value.\n" +
        "- \\(a > 0\\): the value there is the **least** value, and there is no greatest. \\(a < 0\\): it is the **greatest** value, and there is no least.\n" +
        "- **Shortcut:** the value at the vertex is \\(\\frac{4ac - b^2}{4a}\\), the same as \\(c - \\frac{b^2}{4a}\\). It comes from completing the square, \\(a\\left(x + \\frac{b}{2a}\\right)^2 + c - \\frac{b^2}{4a}\\).\n" +
        "- Expand and collect the expression into \\(ax^2 + bx + c\\) before you read a, b and c.\n" +
        "- **On a limited range** of x: if the vertex lies inside the range, use it; if it lies outside, the extreme value is at an end of the range, so work out both ends.\n" +
        "- **Speed move:** \\(c - \\frac{b^2}{4a}\\) avoids squaring a fraction of x. Mind the sign: when a is negative, the second term is added.",
      formula: {
        label: "Vertex and extreme value",
        latex: "x = -\\frac{b}{2a},\\quad \\text{value} = \\frac{4ac - b^2}{4a} = c - \\frac{b^2}{4a}",
      },
      authoredExample: {
        prompt: "Find the least value of \\(4x^2 - 12x + 11\\).",
        steps: [
          "\\(a = 4 > 0\\), so there is a least value. The vertex is at \\(x = \\frac{12}{8} = \\frac{3}{2}\\).",
          "Value: \\(4 \\times \\frac{9}{4} - 12 \\times \\frac{3}{2} + 11 = 9 - 18 + 11 = 2\\).",
          "Check with the shortcut: \\(11 - \\frac{144}{16} = 11 - 9 = 2\\).",
        ],
        answer: "2, at \\(x = \\frac{3}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the greatest value of \\(-2x^2 + 8x + 3\\).",
        steps: [
          "\\(a = -2 < 0\\), so there is a greatest value, at \\(x = \\frac{-8}{-4} = 2\\).",
          "Value: \\(-8 + 16 + 3 = 11\\). Shortcut: \\(3 - \\frac{64}{-8} = 3 + 8 = 11\\).",
        ],
        answer: "11",
      },
      practiceSet: [
        { prompt: "Find the least value of \\(x^2 + 10x + 30\\).", answer: "\\(30 - \\frac{100}{4} = 5\\), at \\(x = -5\\)" },
        {
          prompt: "Find the greatest value of \\(5 + 6x - 3x^2\\).",
          answer: "\\(5 - \\frac{36}{-12} = 8\\), at \\(x = 1\\)",
        },
        {
          prompt: "Find the least value of \\(x^2 - 6x + 10\\) for \\(0 \\le x \\le 2\\).",
          answer: "2, at \\(x = 2\\): the vertex \\(x = 3\\) is outside the range, and the ends give 10 and 2",
        },
        {
          prompt: "Find the greatest value of \\(3(x - 2) - x^2 + 7\\).",
          answer: "It is \\(-x^2 + 3x + 1\\), so \\(1 + \\frac{9}{4} = \\frac{13}{4}\\), at \\(x = \\frac{3}{2}\\)",
        },
      ],
      pyqExampleId: "3d4aae34-6906-4b6c-8aeb-0db201cd12cf",
      traps: [
        {
          title: "Giving the x value as the answer",
          body:
            "\\(x = -\\frac{b}{2a}\\) only tells you where the extreme value happens. The question wants the value of the expression there, so put x back in.",
        },
        {
          title: "Asking for the wrong kind of extreme",
          body:
            "With a positive \\(x^2\\) coefficient the expression has a least value and grows without end, so it has no greatest value. With a negative one it has a greatest value and no least.",
        },
        {
          title: "Using a vertex outside the range",
          body:
            "When x is limited to a range, the vertex only counts if it lies inside. For \\(x^2 - 8x + 20\\) on \\(0 \\le x \\le 3\\) the vertex at 4 is outside, so the least value is 5, at the end \\(x = 3\\).",
        },
        {
          title: "A sign slip in the shortcut",
          body:
            "In \\(c - \\frac{b^2}{4a}\\), a negative a makes \\(4a\\) negative, so the term is added. For \\(-3x^2 + 12x + 1\\) the value is \\(1 + 12 = 13\\), not \\(1 - 12\\).",
        },
      ],
    },
  ],
};
