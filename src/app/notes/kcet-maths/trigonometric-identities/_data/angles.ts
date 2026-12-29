import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_TI_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Angles, Arcs and Values",
  title: "Angles, Arcs and Values",
  oneLineDefinition:
    "Changing between radians, degrees, minutes and seconds, using arc length, and reading signs and values in each quadrant.",
  whyItMatters:
    "4 questions, all of them EASY. They need the definition and one careful line of arithmetic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmti-measure",
      name: "Radians, degrees and arc length",
      intuition:
        "One radian is the angle whose arc is as long as the radius. So the arc is the radius taken \\(\\theta\\) times. A half turn is \\(\\pi\\) radians or \\(180^\\circ\\), and every conversion comes from that.",
      definition:
        "- \\(\\pi\\) radians \\(=180^\\circ\\). Radian to degree: replace \\(\\pi\\) by \\(180^\\circ\\).\n" +
        "- \\(1^\\circ=60'\\) and \\(1'=60''\\). Multiply the decimal part by 60 each time.\n" +
        "- \\(l=r\\theta\\), with \\(\\theta\\) in radians.\n" +
        "- Same arc in two circles: \\(r_1\\theta_1=r_2\\theta_2\\). The smaller angle has the larger radius.\n" +
        "- In a ratio of two angles the unit cancels, so degrees can stay.",
      visualizationSlug: "imat-radian-arc",
      formula: {
        label: "Arc length",
        latex: "l=r\\theta,\\qquad\\dfrac{r_1}{r_2}=\\dfrac{\\theta_2}{\\theta_1}\\ \\text{ for equal arcs}",
      },
      authoredExample: {
        prompt: "Write \\(\\dfrac{\\pi}{16}\\) in degrees, minutes and seconds.",
        steps: [
          "\\(\\dfrac{180^\\circ}{16}=11.25^\\circ\\).",
          "\\(0.25\\times60=15\\) minutes, and nothing is left over.",
        ],
        answer: "\\(11^\\circ15'\\)",
      },
      selfCheckExample: {
        prompt: "Arcs of equal length subtend \\(45^\\circ\\) and \\(60^\\circ\\) at the centres of two circles. Find \\(r_1:r_2\\).",
        steps: [
          "\\(\\dfrac{r_1}{r_2}=\\dfrac{60}{45}\\).",
        ],
        answer: "\\(4:3\\)",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac{5\\pi}{6}\\) in degrees?", answer: "\\(150^\\circ\\)" },
        { prompt: "\\(36^\\circ\\) in radians?", answer: "\\(\\dfrac\\pi5\\)" },
        { prompt: "\\(r=6\\) cm, \\(\\theta=\\dfrac\\pi3\\). Arc length?", answer: "\\(2\\pi\\) cm" },
        { prompt: "\\(0.4^\\circ\\) in minutes?", answer: "\\(24'\\)" },
      ],
      pyqExampleId: "6ac21936-919d-46b4-b096-e51b9924378d",
      traps: [
        {
          title: "The ratio turns over",
          body: "Equal arcs: \\(\\dfrac{r_1}{r_2}=\\dfrac{\\theta_2}{\\theta_1}\\). For \\(30^\\circ\\) and \\(78^\\circ\\) it is \\(\\dfrac{13}{5}\\). The upside-down value \\(\\dfrac{5}{13}\\) was printed.",
        },
        {
          title: "Sixty, not a hundred",
          body: "\\(0.625^\\circ\\) is \\(37.5'\\), and \\(0.5'\\) is \\(30''\\). Reading the decimal digits as minutes gives a wrong angle.",
        },
        {
          title: "Radians in the arc formula",
          body: "Before you use \\(l=r\\theta\\) for a length, change degrees into radians. Only a ratio of two angles can stay in degrees.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmti-quadrants",
      name: "Signs and values in the quadrants",
      intuition:
        "On the unit circle, \\(\\cos\\) is the horizontal position and \\(\\sin\\) is the height. Moving round the circle tells you the sign and also whether a value is rising or falling. \\(\\tan\\) is their ratio, so it breaks where \\(\\cos\\) is 0.",
      definition:
        "- \\(\\sin n\\pi=0\\) and \\(\\cos n\\pi=(-1)^n\\) for every integer \\(n\\).\n" +
        "- \\(\\sin(-x)=-\\sin x\\), \\(\\cos(-x)=\\cos x\\), \\(\\tan(-x)=-\\tan x\\).\n" +
        "- Period of \\(\\sin\\) and \\(\\cos\\): \\(2\\pi\\). Period of \\(\\tan\\): \\(\\pi\\).\n" +
        "- \\(\\tan x\\) increases in every quadrant.\n" +
        "- Positive: all in I, \\(\\sin\\) in II, \\(\\tan\\) in III, \\(\\cos\\) in IV.",
      visualizationSlug: "trig-astc-quadrants",
      formula: {
        label: "Values at multiples of π",
        latex: "\\sin n\\pi=0,\\qquad\\cos n\\pi=(-1)^n",
      },
      authoredExample: {
        prompt: "Find \\(\\cos7\\pi+\\cos10\\pi+\\sin3\\pi\\).",
        steps: [
          "\\(\\cos7\\pi=-1\\) because 7 is odd.",
          "\\(\\cos10\\pi=1\\) because 10 is even.",
          "\\(\\sin3\\pi=0\\).",
        ],
        answer: "0",
      },
      selfCheckExample: {
        prompt: "How does \\(\\tan x\\) change as \\(x\\) goes through the IV quadrant?",
        steps: [
          "Just after \\(\\dfrac{3\\pi}{2}\\) it is very large and negative.",
          "At \\(2\\pi\\) it is 0.",
        ],
        answer: "It increases from \\(-\\infty\\) to 0",
      },
      practiceSet: [
        { prompt: "\\(\\cos(-\\pi)\\)?", answer: "\\(-1\\)" },
        { prompt: "\\(\\tan225^\\circ\\)?", answer: "1" },
        { prompt: "\\(\\sin(-90^\\circ)\\)?", answer: "\\(-1\\)" },
        { prompt: "Sign of \\(\\cos200^\\circ\\)?", answer: "Negative" },
      ],
      pyqExampleId: "6480b5fb-e2b9-4ad4-8961-026f5f9dcea1",
      traps: [
        {
          title: "Even and odd multiples",
          body: "\\(\\sin\\) is 0 at all multiples of \\(\\pi\\), so \\(\\sin4\\pi=\\sin6\\pi\\) is true. \\(\\cos\\) is 1 at even multiples and \\(-1\\) at odd ones, so it can differ.",
        },
        {
          title: "Full turns only",
          body: "\\(-315^\\circ+360^\\circ=45^\\circ\\). Add or subtract \\(360^\\circ\\) first, and only then read the value.",
        },
        {
          title: "Negative and increasing",
          body: "In the II quadrant \\(\\tan x\\) is negative, but it still increases, from \\(-\\infty\\) to 0. Negative does not mean decreasing.",
        },
      ],
    },
  ],
};
