import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_AD_RATES_NOTE: SubtopicNote = {
  subtopicName: "Rates of Change and the Mean Value Theorem",
  title: "Rates of Change and the Mean Value Theorem",
  oneLineDefinition:
    "Linking two rates through a formula, finding velocity, and locating a point with a given slope.",
  whyItMatters:
    "13 questions, 9 of them EASY. Differentiate with respect to time first, then put the values in.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemad-related",
      name: "Related rates",
      intuition:
        "Two quantities joined by a formula have rates joined by its derivative. The chain rule puts a rate beside each changing quantity.",
      definition:
        "- Write the formula, differentiate with respect to \\(t\\), then substitute.\n" +
        "- Circle: \\(\\dfrac{dA}{dt}=2\\pi r\\dfrac{dr}{dt}\\). Sphere: \\(\\dfrac{dV}{dt}=4\\pi r^2\\dfrac{dr}{dt}\\).\n" +
        "- Cylinder: \\(\\dfrac{dV}{dt}=\\pi\\left(2rh\\dfrac{dr}{dt}+r^2\\dfrac{dh}{dt}\\right)\\).\n" +
        "- Ladder: \\(x\\dfrac{dx}{dt}+y\\dfrac{dy}{dt}=0\\).\n" +
        "- A quantity that decreases has a negative rate.",
      formula: {
        label: "Chain rule in time",
        latex: "\\dfrac{dV}{dt}=\\dfrac{dV}{dr}\\cdot\\dfrac{dr}{dt}",
      },
      authoredExample: {
        prompt: "The volume of a sphere grows at \\(72\\pi\\ \\mathrm{cm^3/s}\\). How fast does its surface area grow when \\(r=6\\) cm?",
        steps: [
          "\\(4\\pi r^2\\dfrac{dr}{dt}=72\\pi\\), so \\(\\dfrac{dr}{dt}=\\dfrac12\\).",
          "\\(\\dfrac{dS}{dt}=8\\pi r\\dfrac{dr}{dt}=8\\pi\\cdot6\\cdot\\dfrac12\\).",
        ],
        answer: "\\(24\\pi\\ \\mathrm{cm^2/s}\\)",
      },
      selfCheckExample: {
        prompt: "A 10 m ladder leans on a wall. Its foot moves away at 0.3 m/s. How fast does the top slide when the foot is 6 m from the wall?",
        steps: [
          "\\(y=8\\): \\(6(0.3)+8\\dfrac{dy}{dt}=0\\).",
        ],
        answer: "0.225 m/s, downward",
      },
      practiceSet: [
        { prompt: "Square of side 5, side grows at 2. Rate of the area?", answer: "20" },
        { prompt: "Cube of edge 3, edge grows at 1. Rate of the volume?", answer: "27" },
        { prompt: "Circle: \\(\\dfrac{dr}{dt}=1\\), \\(r=7\\). Rate of the circumference?", answer: "\\(2\\pi\\)" },
        { prompt: "\\(y=x^2\\), \\(\\dfrac{dx}{dt}=3\\). \\(\\dfrac{dy}{dt}\\) at \\(x=4\\)?", answer: "24" },
      ],
      pyqExampleId: "97d25892-f8a1-4f7b-9cad-87539003840b",
      traps: [
        {
          title: "Substitute after differentiating",
          body: "If you put \\(r=20\\) in first, the formula becomes a constant and its rate is 0. Keep the letters until the derivative is written.",
        },
        {
          title: "Which length is it?",
          body: "Ice on a ball: the outer radius is the ball's radius plus the thickness, \\(15+5=20\\). A solid hemisphere has total surface \\(3\\pi r^2\\), with its flat face.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemad-velocity",
      name: "Velocity of a particle",
      intuition:
        "Velocity is the rate of change of distance. At rest means that the velocity is 0, not that the distance is 0.",
      definition:
        "- \\(v=\\dfrac{ds}{dt}\\) and acceleration \\(=\\dfrac{dv}{dt}\\).\n" +
        "- At rest: \\(v=0\\).\n" +
        "- For \\(s=e^t(\\dots)\\) use the product rule and collect the \\(\\cos\\) and \\(\\sin\\) terms.",
      formula: {
        label: "Velocity",
        latex: "v=\\dfrac{ds}{dt}",
      },
      authoredExample: {
        prompt: "\\(s=t^3-9t^2+24t\\). When is the particle at rest?",
        steps: [
          "\\(v=3t^2-18t+24=3(t-2)(t-4)\\).",
        ],
        answer: "\\(t=2\\) and \\(t=4\\)",
      },
      selfCheckExample: {
        prompt: "\\(s=e^t(\\cos2t+3\\sin2t)\\). Find \\(v\\).",
        steps: [
          "\\(e^t(\\cos2t+3\\sin2t)+e^t(-2\\sin2t+6\\cos2t)\\).",
        ],
        answer: "\\(e^t(7\\cos2t+\\sin2t)\\)",
      },
      practiceSet: [
        { prompt: "\\(s=5t^2+2t\\). \\(v\\) at \\(t=3\\)?", answer: "32" },
        { prompt: "\\(s=t^2-14t\\). At rest when?", answer: "\\(t=7\\)" },
        { prompt: "\\(v=4t-1\\). Acceleration?", answer: "4" },
        { prompt: "\\(s=\\sin3t\\). \\(v\\) at \\(t=0\\)?", answer: "3" },
      ],
      pyqExampleId: "236c7d79-2a03-4e62-b033-65abf84eb5e0",
      traps: [
        {
          title: "Half in front of a square",
          body: "\\(s=\\dfrac{t^2}{2}-6t+8\\) gives \\(v=t-6\\), not \\(2t-6\\). KEAM printed \\(t=3\\) for the wrong one.",
        },
        {
          title: "Signs with cosine",
          body: "\\(\\dfrac{d}{dt}\\cos3t=-3\\sin3t\\). The minus decides between \\(19\\cos3t-7\\sin3t\\) and the version with a plus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemad-mvt",
      name: "Rolle's theorem and the mean value theorem",
      intuition:
        "Somewhere between two points of a smooth curve, the tangent is parallel to the chord. The question gives the slope and asks for that point.",
      definition:
        "- Mean value theorem: \\(f'(c)=\\dfrac{f(b)-f(a)}{b-a}\\) for some \\(c\\) in \\((a,b)\\).\n" +
        "- If \\(f(a)=f(b)\\), then \\(f'(c)=0\\) (Rolle).\n" +
        "- Keep only the value of \\(c\\) inside the interval.\n" +
        "- Write \\(\\log\\dfrac{u}{v}\\) as \\(\\log u-\\log v\\) before you differentiate.",
      visualizationSlug: "jee-mean-value-theorem",
      formula: {
        label: "Mean value theorem",
        latex: "f'(c)=\\dfrac{f(b)-f(a)}{b-a}",
      },
      authoredExample: {
        prompt: "Find \\(c\\) of the mean value theorem for \\(f(x)=x+\\dfrac{16}{x}\\) on \\([2,8]\\).",
        steps: [
          "\\(f(2)=f(8)=10\\), so \\(f'(c)=0\\).",
          "\\(1-\\dfrac{16}{c^2}=0\\).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=x^3\\) on \\([0,6]\\). Find \\(c\\).",
        steps: [
          "Slope of the chord: \\(\\dfrac{216}{6}=36\\).",
          "\\(3c^2=36\\).",
        ],
        answer: "\\(2\\sqrt3\\)",
      },
      practiceSet: [
        { prompt: "\\(f(x)=x^2\\) on \\([1,7]\\). \\(c\\)?", answer: "4" },
        { prompt: "\\(x^2-6x\\) on \\([0,6]\\). \\(c\\)?", answer: "3" },
        { prompt: "Slope of the chord of \\(x^2\\) from 2 to 5?", answer: "7" },
        { prompt: "\\(\\log x\\) on \\([1,e]\\). \\(c\\)?", answer: "\\(e-1\\)" },
      ],
      pyqExampleId: "17c503d1-823e-4deb-bf41-5941ff799ee6",
      traps: [
        {
          title: "Stay inside the interval",
          body: "\\(c^2=30\\) gives \\(c=\\pm\\sqrt{30}\\), but only \\(\\sqrt{30}\\approx5.48\\) lies in \\((5,6)\\). Check the size, because the options are close roots.",
        },
        {
          title: "A quadratic has the middle",
          body: "For any quadratic, \\(c\\) is the midpoint of the interval. With ends 2 and 8 the answer is 5 at once.",
        },
      ],
    },
  ],
};
