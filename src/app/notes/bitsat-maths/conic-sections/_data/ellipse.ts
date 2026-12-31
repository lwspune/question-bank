import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_CS_ELLIPSE_NOTE: SubtopicNote = {
  subtopicName: "Ellipse and Hyperbola",
  title: "Ellipse and Hyperbola",
  oneLineDefinition:
    "Eccentricity, foci, conjugate hyperbolas and the tangents at the ends of a chord.",
  whyItMatters:
    "5 questions, 3 of them EASY. Put the equation in the form with 1 on the right before reading anything.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmcs-eccentric",
      name: "Eccentricity and foci",
      intuition:
        "Eccentricity measures how far the foci are from the centre compared with the semi-axis along which they lie.",
      definition:
        "- **Ellipse**, \\(a>b\\): \\(e=\\sqrt{1-\\dfrac{b^2}{a^2}}\\), foci at distance \\(ae\\) along the longer axis.\n" +
        "- **Hyperbola** \\(\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1\\): \\(e=\\sqrt{1+\\dfrac{b^2}{a^2}}\\), foci \\((\\pm ae,0)\\).\n" +
        "- **Conjugate hyperbolas**: \\(\\dfrac{1}{e^2}+\\dfrac{1}{e'^2}=1\\).\n" +
        "- **Rectangular hyperbola**: \\(e=\\sqrt2\\).\n" +
        "- Always divide to make the right side \\(1\\).",
      visualizationSlug: "conics-ellipse-diagram",
      formula: {
        label: "Conjugate pair",
        latex: "\\dfrac{1}{e^2}+\\dfrac{1}{e'^2}=1",
      },
      authoredExample: {
        prompt: "Find the eccentricity of \\(4x^2+9y^2=36\\).",
        steps: [
          "\\(\\dfrac{x^2}{9}+\\dfrac{y^2}{4}=1\\).",
          "\\(e=\\sqrt{1-\\dfrac49}\\).",
        ],
        answer: "\\(\\dfrac{\\sqrt5}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the foci of \\(9x^2-4y^2=36\\).",
        steps: [
          "\\(\\dfrac{x^2}{4}-\\dfrac{y^2}{9}=1\\).",
          "\\(ae=\\sqrt{4+9}\\).",
        ],
        answer: "\\((\\pm\\sqrt{13},0)\\)",
      },
      practiceSet: [
        { prompt: "\\(e=2\\) for a hyperbola. Conjugate eccentricity?", answer: "\\(\\dfrac{2}{\\sqrt3}\\)" },
        { prompt: "Eccentricity of \\(25x^2+9y^2=225\\)?", answer: "\\(\\dfrac45\\)" },
        { prompt: "Foci of \\(25x^2+9y^2=225\\)?", answer: "\\((0,\\pm4)\\)" },
        { prompt: "Foci of \\(\\dfrac{x^2}{9}-\\dfrac{y^2}{16}=1\\)?", answer: "\\((\\pm5,0)\\)" },
      ],
      pyqExampleId: "75c22200-8fcf-4fb9-bef3-3e2cf455be0b",
      traps: [
        {
          title: "Plus or minus",
          body: "An ellipse uses \\(1-\\dfrac{b^2}{a^2}\\) and a hyperbola uses \\(1+\\dfrac{b^2}{a^2}\\). Mixing them gives a value on the wrong side of \\(1\\).",
        },
        {
          title: "Coefficients are not squares of axes",
          body: "Divide first. In \\(4x^2-9y^2=1\\) the value of \\(a^2\\) is \\(\\dfrac14\\), not \\(4\\).",
        },
        {
          title: "Root of the ratio",
          body: "Take the square root at the end. Options often give \\(e^2\\) or \\(\\dfrac{b^2}{a^2}\\) in place of \\(e\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmcs-chords",
      name: "Tangents and chords of ellipse and hyperbola",
      intuition:
        "The tangents at the two ends of a chord meet at one point. The chord is then the chord of contact of that point.",
      definition:
        "- **Chord of contact** for the ellipse: \\(\\dfrac{xh}{a^2}+\\dfrac{yk}{b^2}=1\\).\n" +
        "- To find the meeting point, write the chord with right side \\(1\\) and compare.\n" +
        "- **Tangency** for the hyperbola: \\(c^2=a^2m^2-b^2\\).\n" +
        "- **Tangency** for the ellipse: \\(c^2=a^2m^2+b^2\\).\n" +
        "- A chord of a circle with mid-point \\((h,k)\\) has slope \\(-\\dfrac{h}{k}\\).",
      formula: {
        label: "Chord of contact of the ellipse",
        latex: "\\dfrac{xh}{a^2}+\\dfrac{yk}{b^2}=1",
      },
      authoredExample: {
        prompt: "Tangents are drawn to \\(\\dfrac{x^2}{8}+\\dfrac{y^2}{4}=1\\) at its points on \\(x+2y=4\\). Where do they meet?",
        steps: [
          "Write the line as \\(\\dfrac{x}{4}+\\dfrac{y}{2}=1\\).",
          "So \\(\\dfrac{h}{8}=\\dfrac14\\) and \\(\\dfrac{k}{4}=\\dfrac12\\).",
        ],
        answer: "\\((2,2)\\)",
      },
      selfCheckExample: {
        prompt: "For which \\(c\\) does \\(y=2x+c\\) touch \\(\\dfrac{x^2}{4}-\\dfrac{y^2}{7}=1\\)?",
        steps: [
          "\\(c^2=4\\times4-7\\).",
        ],
        answer: "\\(c=\\pm3\\)",
      },
      practiceSet: [
        { prompt: "\\(c^2\\) for \\(y=x+c\\) to touch \\(\\dfrac{x^2}{9}+\\dfrac{y^2}{4}=1\\)?", answer: "\\(13\\)" },
        { prompt: "Tangent to \\(\\dfrac{x^2}{8}+\\dfrac{y^2}{2}=1\\) at \\((2,1)\\)?", answer: "\\(x+2y=4\\)" },
        { prompt: "\\(c^2\\) for \\(y=2x+c\\) to touch \\(\\dfrac{x^2}{5}-\\dfrac{y^2}{4}=1\\)?", answer: "\\(16\\)" },
        { prompt: "Slope of a chord with mid-point \\((2,3)\\) of a circle centred at the origin?", answer: "\\(-\\dfrac23\\)" },
      ],
      pyqExampleId: "1e99b87f-1c27-4c58-9f34-04bbb76c0e78",
      traps: [
        {
          title: "Right side must be 1",
          body: "A line \\(lx+my+n=0\\) has to be divided by \\(-n\\) before comparing. Losing the minus sign flips both coordinates.",
        },
        {
          title: "Sign in the tangency rule",
          body: "The hyperbola has \\(a^2m^2-b^2\\) and the ellipse has \\(a^2m^2+b^2\\).",
        },
      ],
    },
  ],
};
