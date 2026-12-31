import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_AD_RATES_NOTE: SubtopicNote = {
  subtopicName: "Rates, Slopes and Increasing Functions",
  title: "Rates, Slopes and Increasing Functions",
  oneLineDefinition:
    "The derivative as a slope, as a rate with time, and as a test for rising and falling.",
  whyItMatters:
    "7 questions, 3 of them EASY. The same derivative gives slope, rate and direction of change.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmad-slope",
      name: "Slopes of tangents and normals",
      intuition:
        "The derivative at a point is the slope of the tangent there. The normal is perpendicular to it.",
      definition:
        "- **Tangent slope**: \\(m=\\dfrac{dy}{dx}\\) at the point.\n" +
        "- **Normal slope**: \\(-\\dfrac1m\\).\n" +
        "- **Implicit curve**: differentiate both sides, keeping \\(y'\\) on every \\(y\\) term.\n" +
        "- A point given on the curve must **satisfy the equation** too. This gives a second condition.\n" +
        "- **Horizontal tangent**: \\(\\dfrac{dy}{dx}=0\\).",
      visualizationSlug: "diff-tangent-slope",
      formula: {
        label: "Tangent and normal slopes",
        latex: "m_t=\\left.\\dfrac{dy}{dx}\\right|_P,\\quad m_n=-\\dfrac{1}{m_t}",
      },
      authoredExample: {
        prompt: "The curve \\(y^2=ax^3+b\\) passes through \\((2,3)\\) with slope \\(4\\) there. Find \\(b\\).",
        steps: [
          "\\(2yy'=3ax^2\\), so \\(6\\times4=12a\\) and \\(a=2\\).",
          "The point gives \\(9=16+b\\).",
        ],
        answer: "\\(b=-7\\)",
      },
      selfCheckExample: {
        prompt: "Find the slope of the normal to \\(y=x^2+3x\\) at \\(x=1\\).",
        steps: [
          "\\(y'=2x+3=5\\).",
        ],
        answer: "\\(-\\dfrac15\\)",
      },
      practiceSet: [
        { prompt: "Tangent slope of \\(y=x^3\\) at \\(x=2\\)?", answer: "\\(12\\)" },
        { prompt: "Normal slope of \\(y=e^x\\) at \\(x=0\\)?", answer: "\\(-1\\)" },
        { prompt: "Point of \\(y=x^2-6x\\) with a horizontal tangent?", answer: "\\((3,-9)\\)" },
        { prompt: "Slope of \\(x^2+y^2=25\\) at \\((3,4)\\)?", answer: "\\(-\\dfrac34\\)" },
      ],
      pyqExampleId: "492c768a-9d47-4a08-8df6-3ad68b7c02a1",
      traps: [
        {
          title: "Tangent for normal",
          body: "Read which line is asked. The options usually include the tangent slope as well.",
        },
        {
          title: "Only one condition used",
          body: "With two unknown constants, use the slope and also put the point in the curve.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmad-monotonic",
      name: "Increasing and decreasing intervals",
      intuition:
        "A positive derivative means the graph climbs from left to right. A negative one means it falls.",
      definition:
        "- **Increasing**: \\(f'(x)>0\\). **Decreasing**: \\(f'(x)<0\\).\n" +
        "- **Modulus**: split at the point where the inside is zero, then differentiate each piece.\n" +
        "- **Break points**: also split where \\(f\\) is not defined.\n" +
        "- To show a numerator is positive, check its value at an end and the sign of its derivative.\n" +
        "- Say increasing on each interval separately.",
      visualizationSlug: "aod-sign-of-derivative",
      formula: {
        label: "Sign test",
        latex: "f'(x)>0\\ \\Rightarrow\\ f \\text{ increasing}",
      },
      authoredExample: {
        prompt: "Where does \\(f(x)=\\dfrac{x}{\\ln x}\\), \\(x>1\\), fall and where does it rise?",
        steps: [
          "\\(f'(x)=\\dfrac{\\ln x-1}{(\\ln x)^2}\\).",
          "It changes sign at \\(x=e\\).",
        ],
        answer: "Falls on \\((1,e)\\), rises on \\((e,\\infty)\\)",
      },
      selfCheckExample: {
        prompt: "Find where \\(f(x)=x+\\dfrac4x\\) is increasing.",
        steps: [
          "\\(f'(x)=1-\\dfrac{4}{x^2}>0\\) gives \\(x^2>4\\).",
        ],
        answer: "\\((-\\infty,-2)\\) and \\((2,\\infty)\\)",
      },
      practiceSet: [
        { prompt: "Where is \\(x^2-4x\\) increasing?", answer: "\\((2,\\infty)\\)" },
        { prompt: "Is \\(\\sin x-2x\\) increasing or decreasing?", answer: "Decreasing everywhere" },
        { prompt: "Where is \\(|x-5|\\) decreasing?", answer: "\\((-\\infty,5)\\)" },
        { prompt: "Where is \\(-x^3\\) increasing?", answer: "Nowhere" },
      ],
      pyqExampleId: "e1858e84-7cc1-426e-baca-c5286cec2d50",
      traps: [
        {
          title: "Forgetting the negative side",
          body: "A power of \\(x\\) in the denominator can change sign at \\(0\\). Test values on both sides.",
        },
        {
          title: "One formula for a modulus",
          body: "The derivative of \\(|g(x)|\\) flips sign where \\(g\\) is negative. Treat each piece on its own.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmad-rate",
      name: "Related rates",
      intuition:
        "Two quantities tied by a formula change together. Differentiate the formula with respect to time.",
      definition:
        "- **Sphere**: \\(V=\\dfrac43\\pi r^3\\), \\(S=4\\pi r^2\\).\n" +
        "- **Cylinder**: \\(V=\\pi r^2h\\).\n" +
        "- **Cone**: \\(V=\\dfrac13\\pi r^2h\\), curved area \\(\\pi rl\\).\n" +
        "- In a cone of water, similar triangles give \\(r\\) in terms of \\(h\\).\n" +
        "- Put the numbers in **after** differentiating.\n" +
        "- A leak gives a volume that falls by rate times time.",
      formula: {
        label: "Chain rule with time",
        latex: "\\dfrac{dV}{dt}=\\dfrac{dV}{dr}\\cdot\\dfrac{dr}{dt}",
      },
      authoredExample: {
        prompt: "Water enters a cone (vertex down, \\(r=\\dfrac h2\\)) at \\(3\\pi\\) cm³/s. How fast does the level rise at \\(h=6\\) cm?",
        steps: [
          "\\(V=\\dfrac{\\pi h^3}{12}\\).",
          "\\(\\dfrac{\\pi h^2}{4}\\dfrac{dh}{dt}=3\\pi\\).",
          "At \\(h=6\\): \\(9\\dfrac{dh}{dt}=3\\).",
        ],
        answer: "\\(\\dfrac13\\) cm/s",
      },
      selfCheckExample: {
        prompt: "A sphere gains \\(36\\pi\\) cm³/s. How fast does \\(r\\) grow when \\(r=3\\) cm?",
        steps: [
          "\\(4\\pi r^2\\dfrac{dr}{dt}=36\\pi\\).",
        ],
        answer: "\\(1\\) cm/s",
      },
      practiceSet: [
        { prompt: "Cube edge \\(4\\) grows at \\(3\\) per second. Volume rate?", answer: "\\(144\\)" },
        { prompt: "Square side \\(5\\) grows at \\(2\\). Area rate?", answer: "\\(20\\)" },
        { prompt: "Circle radius \\(5\\) grows at \\(2\\). Area rate?", answer: "\\(20\\pi\\)" },
        { prompt: "Ladder of length \\(5\\), foot \\(3\\) out, moving away at \\(2\\). Rate of the top?", answer: "\\(-\\dfrac32\\)" },
      ],
      pyqExampleId: "00ad4533-5ff7-47ac-ac1a-d153deae226c",
      traps: [
        {
          title: "Numbers before differentiating",
          body: "If you fix the radius first, the volume is a constant and its rate is zero.",
        },
        {
          title: "Start volume or current volume",
          body: "After a leak has run for some time, find the radius from the volume left, not from the starting volume.",
        },
        {
          title: "Sign of a falling rate",
          body: "A shrinking quantity has a negative derivative. The speed of decrease is asked as a positive number.",
        },
      ],
    },
  ],
};
