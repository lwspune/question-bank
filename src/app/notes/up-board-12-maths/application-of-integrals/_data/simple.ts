import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_AI_SIMPLE_NOTE: SubtopicNote = {
  subtopicName: "Area Under Simple Curves",
  title: "Area Under Simple Curves",
  oneLineDefinition:
    "The area between a curve y = f(x), the x-axis and two vertical lines is the integral of |f(x)|; for a circle or an ellipse, find one quarter and multiply by 4.",
  whyItMatters:
    "16 questions: 1 in 2023, 6 in 2024, 3 in 2025 and 6 in 2026. Twelve are areas of circles and ellipses: the general ellipse x²/a² + y²/b² = 1 in 2024, 2025 and 2026, four more with numbers (two in 2024, two in 2025), the circle x² + y² = a² (or r²) twice in 2024 and once in 2026, and a shifted circle in 2024 and 2026. The other four: y = sin x on [0, 2π] twice in 2026, the line y = 3x + 2 from x = −1 to 1 (2026), and the line x = a that halves the region between x = y² and x = 4 (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmai-conic",
      name: "Areas of circles and ellipses",
      intuition:
        "Both curves are symmetric about both axes, so find the area of the quarter in the first quadrant and multiply by 4. The quarter needs ∫√(a² − x²) dx, the special form from Integrals.",
      definition:
        "- Solve for y in the first quadrant: for the ellipse \\(\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1\\), \\(y = \\dfrac{b}{a}\\sqrt{a^2 - x^2}\\).\n" +
        "- Area \\(= 4\\int_0^a y\\,dx\\).\n" +
        "- \\(\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\left[\\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a}\\right]_0^a = \\dfrac{\\pi a^2}{4}\\).\n" +
        "- A shifted circle such as \\(x^2 + y^2 + 2gx + 2fy + c = 0\\): complete the squares to read the radius. The area depends only on the radius.",
      formula: {
        label: "Quarter area",
        latex: "\\text{Area} = 4\\int_0^a \\frac{b}{a}\\sqrt{a^2 - x^2}\\,dx, \\qquad \\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\frac{\\pi a^2}{4}",
      },
      authoredExample: {
        prompt: "Find the area enclosed by the ellipse \\(\\dfrac{x^2}{4} + y^2 = 1\\).",
        steps: [
          "a = 2, b = 1, so \\(y = \\dfrac{1}{2}\\sqrt{4 - x^2}\\) in the first quadrant.",
          "Area \\(= 4 \\cdot \\dfrac{1}{2}\\int_0^2 \\sqrt{4 - x^2}\\,dx = 2 \\cdot \\dfrac{\\pi \\cdot 4}{4}\\).",
        ],
        answer: "2π square units",
      },
      selfCheckExample: {
        prompt: "Find the area of the circle \\(x^2 + y^2 - 4y = 12\\).",
        steps: ["\\(x^2 + (y - 2)^2 = 16\\): radius 4."],
        answer: "16π square units",
      },
      practiceSet: [
        { prompt: "Find the area enclosed by x²/9 + y²/49 = 1.", answer: "21π square units" },
        { prompt: "Find the area of the part of x² + y² = 36 in the first quadrant.", answer: "9π square units" },
      ],
      pyqExampleId: "52185810-fc24-43af-a953-1392a2898c91",
      traps: [
        {
          title: "Doubling instead of multiplying by 4",
          body: "The integral from −a to a of the upper half is only half the area. Four times the first-quadrant integral is the whole.",
        },
        {
          title: "Forgetting b/a",
          body: "For an ellipse y = (b/a)√(a² − x²), not √(b² − x²). The factor b/a is what turns πa² into the ellipse's area.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmai-under",
      name: "Area under a curve, and the sign of a piece",
      intuition:
        "The integral of y dx is a signed area: parts below the x-axis count as negative. For an area, split where the curve crosses the axis and add the sizes of the pieces.",
      definition:
        "- Area between \\(y = f(x)\\), the x-axis and \\(x = a\\), \\(x = b\\): \\(\\int_a^b |f(x)|\\,dx\\).\n" +
        "- Find where \\(f(x) = 0\\) inside [a, b] and split the interval there.\n" +
        "- Area between a curve \\(x = g(y)\\) and the y-axis: \\(\\int_c^d |g(y)|\\,dy\\).\n" +
        "- A region symmetric about the x-axis (such as one bounded by \\(y^2 = kx\\)): find the upper half and double it.\n" +
        "- **Halving a region by a line x = a:** set the area from the start up to \\(x = a\\) equal to half the whole, then solve for a.",
      formula: {
        label: "Area, not signed area",
        latex: "\\text{Area} = \\int_a^b |f(x)|\\,dx",
      },
      authoredExample: {
        prompt: "Find the area between \\(y = \\cos x\\), the x-axis, \\(x = 0\\) and \\(x = \\pi\\).",
        steps: [
          "\\(\\cos x\\) changes sign at \\(x = \\tfrac{\\pi}{2}\\).",
          "\\(\\int_0^{\\pi/2}\\cos x\\,dx = 1\\), and \\(\\int_{\\pi/2}^{\\pi}\\cos x\\,dx = -1\\), whose size is 1.",
        ],
        answer: "2 square units",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(y = 2x - 2\\), the x-axis, \\(x = 0\\) and \\(x = 3\\).",
        steps: ["Split at x = 1: the piece on [0, 1] has size 1 and the piece on [1, 3] has size 4."],
        answer: "5 square units",
      },
      practiceSet: [
        { prompt: "Find the area under y = x² from x = 0 to x = 3.", answer: "9 square units" },
        { prompt: "Find the area between y = x³, the x-axis, x = −1 and x = 1.", answer: "½ square unit" },
      ],
      pyqExampleId: "674daab9-3db8-4aa9-bb09-152527f5f1f3",
      traps: [
        {
          title: "Adding signed pieces",
          body: "The integral of sin x from 0 to 2π is 0, but the area is not 0. Split at π and add the sizes.",
        },
        {
          title: "A line that crosses the axis",
          body: "A straight line can cross the x-axis inside the interval too. Find its root before integrating.",
        },
      ],
    },
  ],
};
