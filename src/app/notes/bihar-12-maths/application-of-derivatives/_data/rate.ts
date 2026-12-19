import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_AD_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of Change of Quantities",
  title: "Rate of Change of Quantities",
  oneLineDefinition:
    "The rate of change of one quantity with respect to another is its derivative, worked out at the given value.",
  whyItMatters:
    "1 question, a 2024 MCQ: the rate of change of the area of a circle with respect to its radius at r = 6 cm, answer 12π cm²/cm. It needs only the area formula and one derivative.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmad-rate",
      name: "Rate of change as a derivative",
      intuition:
        "How fast does y change when x changes? Differentiate y with respect to x, then put in the value of x you are asked about. With respect to time, use the chain rule.",
      definition:
        "- The rate of change of y with respect to x is \\(\\dfrac{dy}{dx}\\), evaluated at the given point.\n" +
        "- Circle: \\(A = \\pi r^2\\), \\(\\dfrac{dA}{dr} = 2\\pi r\\); circumference \\(C = 2\\pi r\\).\n" +
        "- Sphere: \\(V = \\dfrac{4}{3}\\pi r^3\\), \\(\\dfrac{dV}{dr} = 4\\pi r^2\\). Cube: \\(V = a^3\\), \\(\\dfrac{dV}{da} = 3a^2\\).\n" +
        "- With respect to time: \\(\\dfrac{dA}{dt} = \\dfrac{dA}{dr} \\cdot \\dfrac{dr}{dt}\\).\n" +
        "- The unit is the unit of y per unit of x.",
      formula: {
        label: "Rate of change",
        latex: "\\left.\\frac{dy}{dx}\\right|_{x = x_0}",
      },
      authoredExample: {
        prompt: "Find the rate of change of the volume of a sphere with respect to its radius when \\(r = 3\\) cm.",
        steps: [
          "\\(V = \\dfrac{4}{3}\\pi r^3\\), so \\(\\dfrac{dV}{dr} = 4\\pi r^2\\).",
          "At \\(r = 3\\): \\(4\\pi \\times 9\\).",
        ],
        answer: "\\(36\\pi\\) cm³/cm",
      },
      selfCheckExample: {
        prompt: "Find the rate of change of the volume of a cube with respect to its edge when the edge is 4 cm.",
        steps: ["\\(3a^2\\) at \\(a = 4\\)."],
        answer: "48 cm³/cm",
      },
      practiceSet: [
        { prompt: "The radius of a circle grows at 2 cm/s. How fast is its area growing when \\(r = 5\\) cm?", answer: "\\(20\\pi\\) cm²/s" },
        { prompt: "Find the rate of change of the circumference of a circle with respect to its radius.", answer: "\\(2\\pi\\)" },
      ],
      pyqExampleId: "c3071ee3-8c7e-4760-897a-65e01ea3bab8",
      traps: [
        {
          title: "Putting r in before differentiating",
          body: "At \\(r = 6\\) the area is \\(36\\pi\\), but the rate is \\(\\dfrac{dA}{dr} = 2\\pi r = 12\\pi\\). Differentiate first, then substitute.",
        },
        {
          title: "Using the circumference formula for area",
          body: "\\(\\dfrac{dA}{dr} = 2\\pi r\\) happens to equal the circumference, but the area itself is \\(\\pi r^2\\). Keep the two formulas apart.",
        },
        {
          title: "Forgetting dr/dt",
          body: "A rate with respect to time needs the chain rule: \\(\\dfrac{dA}{dt} = 2\\pi r \\cdot \\dfrac{dr}{dt}\\), not \\(2\\pi r\\) alone.",
        },
      ],
    },
  ],
};
