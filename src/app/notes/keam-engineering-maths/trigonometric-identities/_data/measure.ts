import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TI_MEASURE_NOTE: SubtopicNote = {
  subtopicName: "Arc Length, Period and Maximum Values",
  title: "Arc Length, Period and Maximum Values",
  oneLineDefinition:
    "Radian measure and arcs, how often a trigonometric function repeats, and the largest and smallest values it takes.",
  whyItMatters:
    "10 questions, 9 of them EASY. Each has one formula, so these are marks to collect at speed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemti-arc",
      name: "Radians and arc length",
      intuition:
        "An angle in radians is the arc divided by the radius. So for the same arc, a smaller circle has a larger angle: \\(r\\theta\\) stays fixed.",
      definition:
        "- \\(180^\\circ=\\pi\\) radians, so multiply degrees by \\(\\dfrac{\\pi}{180}\\).\n" +
        "- Arc \\(s=r\\theta\\), with \\(\\theta\\) in radians.\n" +
        "- Equal arcs in two circles: \\(r_1\\theta_1=r_2\\theta_2\\). Here degrees may be used on both sides.\n" +
        "- Area of a sector: \\(\\dfrac12r^2\\theta\\).",
      visualizationSlug: "imat-radian-arc",
      formula: {
        label: "Arc length",
        latex: "s=r\\theta",
      },
      authoredExample: {
        prompt: "An arc subtends \\(100^\\circ\\) at the centre of a circle of radius 12. What angle does an arc of the same length subtend in a circle of radius 15?",
        steps: [
          "\\(12\\times100^\\circ=15\\times\\theta\\).",
        ],
        answer: "\\(80^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Find the arc of a circle of radius 6 cm that subtends \\(150^\\circ\\).",
        steps: [
          "\\(150^\\circ=\\dfrac{5\\pi}{6}\\).",
          "\\(6\\times\\dfrac{5\\pi}{6}\\).",
        ],
        answer: "\\(5\\pi\\) cm",
      },
      practiceSet: [
        { prompt: "\\(72^\\circ\\) in radians?", answer: "\\(\\dfrac{2\\pi}{5}\\)" },
        { prompt: "\\(\\dfrac{7\\pi}{6}\\) in degrees?", answer: "\\(210^\\circ\\)" },
        { prompt: "Arc 10, radius 4. Angle in radians?", answer: "2.5" },
        { prompt: "Area of a sector of radius 6 and angle \\(60^\\circ\\)?", answer: "\\(6\\pi\\)" },
      ],
      pyqExampleId: "6b211dad-9230-4948-8a23-6930a3d16f38",
      traps: [
        {
          title: "Larger circle, smaller angle",
          body: "For equal arcs the angle goes down as the radius goes up. An answer below \\(80^\\circ\\) for the smaller circle must be wrong.",
        },
        {
          title: "Radians only in the arc formula",
          body: "\\(s=r\\theta\\) with \\(\\theta=45\\) gives an absurd length. Convert to \\(\\dfrac{\\pi}{4}\\) first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-period",
      name: "Period of a function",
      intuition:
        "Multiplying \\(x\\) by \\(k\\) makes the wave repeat \\(k\\) times as fast, so the period is divided by \\(k\\). A sum repeats only when all its parts have repeated together.",
      definition:
        "- \\(\\sin kx\\), \\(\\cos kx\\): period \\(\\dfrac{2\\pi}{|k|}\\). \\(\\tan kx\\), \\(\\cot kx\\): period \\(\\dfrac{\\pi}{|k|}\\).\n" +
        "- \\(\\sin^2kx\\) and \\(\\sin kx\\cos kx\\) have period \\(\\dfrac{\\pi}{|k|}\\), because they are functions of \\(2kx\\).\n" +
        "- Sum of two terms: the LCM of their periods.",
      formula: {
        label: "Period of sin kx",
        latex: "T=\\dfrac{2\\pi}{|k|}",
      },
      authoredExample: {
        prompt: "Find the period of \\(\\sin6x+\\cos4x\\).",
        steps: [
          "The periods are \\(\\dfrac{2\\pi}{6}=\\dfrac{\\pi}{3}\\) and \\(\\dfrac{2\\pi}{4}=\\dfrac{\\pi}{2}\\).",
          "The smallest common multiple of \\(\\dfrac{\\pi}{3}\\) and \\(\\dfrac{\\pi}{2}\\) is \\(\\pi\\).",
        ],
        answer: "\\(\\pi\\)",
      },
      selfCheckExample: {
        prompt: "Find the period of \\(3\\sin5x\\cos5x\\).",
        steps: [
          "It equals \\(\\dfrac32\\sin10x\\).",
        ],
        answer: "\\(\\dfrac{\\pi}{5}\\)",
      },
      practiceSet: [
        { prompt: "Period of \\(\\tan3x\\)?", answer: "\\(\\dfrac{\\pi}{3}\\)" },
        { prompt: "Period of \\(\\cos\\dfrac{\\pi x}{5}\\)?", answer: "10" },
        { prompt: "Period of \\(\\sin^2x\\)?", answer: "\\(\\pi\\)" },
        { prompt: "Period of \\(\\sin\\dfrac{2x}{5}\\)?", answer: "\\(5\\pi\\)" },
      ],
      pyqExampleId: "b9c19c7b-7a4a-4aa9-9ca8-6b9b333c06a5",
      traps: [
        {
          title: "Simplify a product first",
          body: "\\(2\\sin4x\\cos4x\\) is \\(\\sin8x\\). Using \\(k=4\\) gives \\(\\dfrac{\\pi}{2}\\), twice the true period, and KEAM printed it.",
        },
        {
          title: "\\(\\pi\\) inside removes \\(\\pi\\) outside",
          body: "\\(\\sin\\dfrac{\\pi x}{4}\\) has period 8, a plain number. The version \\(8\\pi\\) was also printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemti-extreme",
      name: "Largest and smallest values",
      intuition:
        "\\(a\\sin x+b\\cos x\\) is one wave of height \\(\\sqrt{a^2+b^2}\\). Find the interval it runs over, shift it by the constant, and then look at what a square or a minus sign does to the ends.",
      definition:
        "- \\(a\\sin x+b\\cos x\\) lies between \\(-\\sqrt{a^2+b^2}\\) and \\(\\sqrt{a^2+b^2}\\).\n" +
        "- \\(\\sin x+\\cos x=\\sqrt2\\sin\\left(x+\\dfrac{\\pi}{4}\\right)\\).\n" +
        "- The largest square comes from the end that is further from 0.\n" +
        "- \\(t+\\dfrac1t\\ge2\\) for \\(t>0\\), so \\(\\tan^2x+\\cot^2x\\ge2\\).",
      visualizationSlug: "trig-amplitude-phase",
      formula: {
        label: "Range of a sin x + b cos x",
        latex: "-\\sqrt{a^2+b^2}\\le a\\sin x+b\\cos x\\le\\sqrt{a^2+b^2}",
      },
      authoredExample: {
        prompt: "Find the maximum value of \\((3\\cos x-4\\sin x+1)^2+2\\).",
        steps: [
          "\\(3\\cos x-4\\sin x\\) runs over \\([-5,5]\\).",
          "Add 1: \\([-4,6]\\). The end further from 0 is 6.",
          "\\(6^2+2\\).",
        ],
        answer: "38",
      },
      selfCheckExample: {
        prompt: "Find the maximum and minimum of \\(5-2\\cos3x\\).",
        steps: [
          "\\(\\cos3x\\) runs over \\([-1,1]\\).",
        ],
        answer: "7 and 3",
      },
      practiceSet: [
        { prompt: "Maximum of \\(12\\sin x+5\\cos x\\)?", answer: "13" },
        { prompt: "Minimum of \\(\\tan^2x+\\cot^2x\\)?", answer: "2" },
        { prompt: "\\(\\sqrt3\\sin x+\\cos x\\) as a single sine?", answer: "\\(2\\sin\\left(x+\\dfrac{\\pi}{6}\\right)\\)" },
        { prompt: "Maximum of \\(\\sin x\\cos x\\)?", answer: "\\(\\dfrac12\\)" },
      ],
      pyqExampleId: "d5c6eef3-e862-44ea-98f6-e08525503e50",
      traps: [
        {
          title: "A minus sign swaps the ends",
          body: "\\(2-7\\sin(\\ldots)\\) is largest when the sine is \\(-1\\), so the maximum is 9. Putting in \\(+1\\) gives \\(-5\\), the minimum.",
        },
        {
          title: "Do not add the coefficients",
          body: "\\(8\\sin x+15\\cos x\\) reaches 17, not 23. The sine and cosine are never both 1 together.",
        },
      ],
    },
  ],
};
