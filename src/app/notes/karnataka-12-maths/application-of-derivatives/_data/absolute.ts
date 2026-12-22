import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_AD_ABSOLUTE_NOTE: SubtopicNote = {
  subtopicName: "Absolute Maximum and Minimum on a Closed Interval",
  title: "Absolute Maximum and Minimum on a Closed Interval",
  oneLineDefinition:
    "On a closed interval a continuous function always has a greatest and a least value; list its values at the critical points inside and at both ends, then pick the largest and the smallest.",
  whyItMatters:
    "2 questions. A 1-mark MCQ in 2025 asked for the absolute maximum value of x³ on [−2, 2], and a 3-mark answer in 2026 (Exam 1) asked for the absolute maximum and minimum values of 2x³ − 15x² + 36x + 1 on [1, 5], an example from the NCERT book.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamad-ends",
      name: "A function that only rises or only falls: look at the ends",
      intuition:
        "If a function climbs all the way across a closed interval, its lowest point is at the left end and its highest at the right end. If it only falls, the other way round. Show the sign of f′ once and read the values at the ends.",
      definition:
        "- **Theorem:** a function continuous on \\([a, b]\\) has an absolute maximum value and an absolute minimum value, and takes each at least once in \\([a, b]\\).\n" +
        "- If f is increasing on \\([a, b]\\): absolute minimum \\(f(a)\\), absolute maximum \\(f(b)\\).\n" +
        "- If f is decreasing on \\([a, b]\\): absolute maximum \\(f(a)\\), absolute minimum \\(f(b)\\).\n" +
        "- A point where \\(f'(x) = 0\\) but f′ does not change sign (as for an odd power at 0) does not give the greatest or least value.",
      formula: {
        label: "Increasing on a closed interval",
        latex: "f \\text{ increasing on } [a, b] \\Rightarrow \\min = f(a),\\ \\max = f(b)",
      },
      authoredExample: {
        prompt: "Find the absolute maximum and absolute minimum values of \\(f(x) = 5 - 2x\\) on \\([-1, 4]\\).",
        steps: [
          "\\(f'(x) = -2 < 0\\), so f is decreasing on \\([-1, 4]\\).",
          "Absolute maximum at the left end: \\(f(-1) = 5 + 2 = 7\\).",
          "Absolute minimum at the right end: \\(f(4) = 5 - 8 = -3\\).",
        ],
        answer: "Absolute maximum 7 at \\(x = -1\\); absolute minimum \\(-3\\) at \\(x = 4\\)",
      },
      selfCheckExample: {
        prompt: "Find the absolute maximum and minimum values of \\(f(x) = x^5 + 4x\\) on \\([-1, 1]\\).",
        steps: [
          "\\(f'(x) = 5x^4 + 4 > 0\\), so f is increasing.",
          "\\(f(1) = 1 + 4 = 5\\) and \\(f(-1) = -1 - 4 = -5\\).",
        ],
        answer: "Absolute maximum 5 at \\(x = 1\\); absolute minimum \\(-5\\) at \\(x = -1\\)",
      },
      practiceSet: [
        { prompt: "Find the absolute maximum and minimum values of \\(f(x) = e^x\\) on \\([0, 3]\\).", answer: "Increasing, so maximum \\(e^3\\) at \\(x = 3\\) and minimum 1 at \\(x = 0\\)" },
        { prompt: "Find the absolute maximum and minimum values of \\(f(x) = -x^3\\) on \\([-1, 3]\\).", answer: "Decreasing, so maximum \\(f(-1) = 1\\) and minimum \\(f(3) = -27\\)" },
      ],
      pyqExampleId: "6c594501-aefc-4222-ab69-459013688114",
      traps: [
        {
          title: "Stopping at the critical point",
          body: "For \\(x^5\\) on \\([-1, 3]\\), \\(f'(0) = 0\\) gives the value 0, but the greatest value is \\(f(3) = 243\\). A flat point that is not a turn is never the answer here.",
        },
        {
          title: "The end point for its value",
          body: "For \\(x^3\\) on \\([-1, 4]\\) the maximum is at the end point \\(x = 4\\), and the maximum VALUE is \\(f(4) = 64\\). An MCQ lists both kinds of number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamad-shortlist",
      name: "The working rule on a closed interval",
      intuition:
        "The highest and lowest points of a graph over a closed interval are either at a turn inside or at one of the two ends. So make a short list of those x values, work out f at each, and pick the greatest and the least. Comparing values settles it, with no second derivative.",
      definition:
        "- **Step 1:** find all critical points of f in the interval: \\(f'(x) = 0\\) or f not differentiable.\n" +
        "- **Step 2:** take the two end points of the interval.\n" +
        "- **Step 3:** work out f at every point from Steps 1 and 2.\n" +
        "- **Step 4:** the greatest value is the **absolute maximum** value and the least is the **absolute minimum** value.\n" +
        "- A critical point outside \\([a, b]\\) is not on the list.\n" +
        "- **A 3-mark answer:** f′(x) factorised, the critical points in the interval, a table of values, and both answers with the x at which each occurs.",
      formula: {
        label: "Absolute maximum on [a, b]",
        latex: "\\max\\{f(a),\\ f(b),\\ f(c_1),\\ f(c_2),\\ \\dots\\}",
        symbols: [
          { symbol: "\\(a, b\\)", meaning: "the end points of the interval" },
          { symbol: "\\(c_1, c_2, \\dots\\)", meaning: "the critical points inside the interval" },
        ],
      },
      authoredExample: {
        prompt: "Find the absolute maximum and absolute minimum values of \\(f(x) = x^3 - 3x^2 - 9x + 5\\) on \\([-2, 4]\\).",
        steps: [
          "\\(f'(x) = 3x^2 - 6x - 9 = 3(x - 3)(x + 1)\\), so the critical points are \\(x = -1\\) and \\(x = 3\\), both in \\([-2, 4]\\).",
          "\\(f(-2) = -8 - 12 + 18 + 5 = 3\\).",
          "\\(f(-1) = -1 - 3 + 9 + 5 = 10\\).",
          "\\(f(3) = 27 - 27 - 27 + 5 = -22\\).",
          "\\(f(4) = 64 - 48 - 36 + 5 = -15\\).",
          "The greatest of these is 10 and the least is \\(-22\\).",
        ],
        answer: "Absolute maximum 10 at \\(x = -1\\); absolute minimum \\(-22\\) at \\(x = 3\\)",
      },
      selfCheckExample: {
        prompt: "Find the absolute maximum and minimum values of \\(f(x) = 2x^2 - 8x + 3\\) on \\([0, 5]\\).",
        steps: [
          "\\(f'(x) = 4x - 8 = 0\\) at \\(x = 2\\).",
          "\\(f(0) = 3\\), \\(f(2) = -5\\), \\(f(5) = 13\\).",
        ],
        answer: "Absolute maximum 13 at \\(x = 5\\); absolute minimum \\(-5\\) at \\(x = 2\\)",
      },
      practiceSet: [
        { prompt: "Find the absolute maximum and minimum values of \\(f(x) = x^3 - 27x\\) on \\([0, 4]\\).", answer: "Critical point \\(x = 3\\) (\\(-3\\) is outside): \\(f(0) = 0\\), \\(f(3) = -54\\), \\(f(4) = -44\\). Maximum 0, minimum \\(-54\\)" },
        { prompt: "Find the absolute maximum and minimum values of \\(f(x) = 4x - x^2\\) on \\([-1, 3]\\).", answer: "Critical point \\(x = 2\\): \\(f(-1) = -5\\), \\(f(2) = 4\\), \\(f(3) = 3\\). Maximum 4, minimum \\(-5\\)" },
      ],
      pyqExampleId: "f72ab191-a26f-43d6-b185-cd5aff2c6728",
      traps: [
        {
          title: "Leaving out the end points",
          body: "For \\(x^2 - 6x\\) on \\([0, 7]\\), the critical point \\(x = 3\\) gives the least value \\(-9\\), but the greatest value is at an end: \\(f(7) = 7\\), more than \\(f(0) = 0\\).",
        },
        {
          title: "A critical point outside the interval",
          body: "\\(x^3 - 27x\\) has critical points \\(\\pm 3\\). On \\([0, 4]\\), \\(x = -3\\) is outside, so its value \\(54\\) must not be counted as the maximum.",
        },
        {
          title: "Using a local maximum as the absolute one",
          body: "For \\(x^3 - 3x\\) on \\([-2, 3]\\), \\(x = -1\\) is a local maximum with value 2, but the end value \\(f(3) = 18\\) is larger. Compare every value in the list before naming the absolute maximum.",
        },
      ],
    },
  ],
};
