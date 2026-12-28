import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_CS_ELLIPSE_NOTE: SubtopicNote = {
  subtopicName: "Ellipse: Axes, Foci and Eccentricity",
  title: "Ellipse: Axes, Foci and Eccentricity",
  oneLineDefinition:
    "Finding the axes, foci, eccentricity and latus rectum of an ellipse from its equation or from each other.",
  whyItMatters:
    "14 questions, 12 of them EASY. The two relations between a, b and c answer nearly all of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemcs-read",
      name: "Reading the equation of an ellipse",
      intuition:
        "First make the right side 1. The larger number underneath is \\(a^2\\), and it can be under \\(x^2\\) or under \\(y^2\\). The major axis and the foci lie along that letter's axis.",
      definition:
        "- \\(c^2=a^2-b^2\\), \\(e=\\dfrac ca\\) and latus rectum \\(=\\dfrac{2b^2}{a}\\), with \\(a\\) the larger one.\n" +
        "- Larger number under \\(x^2\\): foci \\((\\pm c,0)\\). Larger number under \\(y^2\\): foci \\((0,\\pm c)\\).\n" +
        "- For a shifted ellipse, complete the square for \\(x\\) and for \\(y\\). The centre is where both squares are zero.",
      visualizationSlug: "conics-ellipse-diagram",
      formula: {
        label: "Latus rectum of an ellipse",
        latex: "\\ell=\\dfrac{2b^2}{a},\\quad a>b",
      },
      authoredExample: {
        prompt: "Find the foci and the latus rectum of \\(16x^2+7y^2=112\\).",
        steps: [
          "Divide by 112: \\(\\dfrac{x^2}{7}+\\dfrac{y^2}{16}=1\\).",
          "\\(a^2=16\\) is under \\(y^2\\), so the major axis is vertical. \\(c^2=16-7=9\\).",
          "\\(\\dfrac{2b^2}{a}=\\dfrac{14}{4}\\).",
        ],
        answer: "Foci \\((0,\\pm3)\\), latus rectum \\(\\dfrac72\\)",
      },
      selfCheckExample: {
        prompt: "Find the centre and semi-axes of \\(9x^2+25y^2-18x+100y-116=0\\).",
        steps: [
          "\\(9(x-1)^2+25(y+2)^2=116+9+100=225\\).",
          "Divide by 225.",
        ],
        answer: "Centre \\((1,-2)\\), semi-axes 5 and 3",
      },
      practiceSet: [
        { prompt: "Foci of \\(\\dfrac{x^2}{25}+\\dfrac{y^2}{9}=1\\)?", answer: "\\((\\pm4,0)\\)" },
        { prompt: "Latus rectum of \\(\\dfrac{x^2}{25}+\\dfrac{y^2}{9}=1\\)?", answer: "\\(\\dfrac{18}{5}\\)" },
        { prompt: "Eccentricity of \\(\\dfrac{x^2}{12}+\\dfrac{y^2}{16}=1\\)?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(px^2+9y^2=36\\) with \\(p>9\\). Which axis is the major one?", answer: "The \\(y\\)-axis" },
      ],
      pyqExampleId: "554a3c9c-fb4a-4ddc-8972-79046391a9d0",
      traps: [
        {
          title: "Check which number is larger",
          body: "In \\(\\dfrac{x^2}{9}+\\dfrac{y^2}{16}=1\\), \\(a=4\\) even though 9 comes first. The latus rectum is \\(\\dfrac{2\\cdot9}{4}\\).",
        },
        {
          title: "A bigger coefficient means a smaller axis",
          body: "In \\(16x^2+7y^2=112\\) the 16 is with \\(x^2\\), so after dividing \\(x^2\\) has the smaller number. The major axis is along \\(y\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcs-abc",
      name: "Linking a, b and c",
      intuition:
        "Half the major axis, half the minor axis and the distance from the centre to a focus form a right triangle with \\(a\\) as the hypotenuse. Two of the three give the third.",
      definition:
        "- \\(a^2=b^2+c^2\\) and \\(c=ae\\).\n" +
        "- \\(b^2=a^2(1-e^2)\\).\n" +
        "- Major axis \\(=2a\\), minor axis \\(=2b\\), distance between the foci \\(=2ae\\).",
      formula: {
        label: "Ellipse relation",
        latex: "b^2=a^2(1-e^2)",
      },
      authoredExample: {
        prompt: "An ellipse has foci \\((0,\\pm4)\\) and eccentricity \\(\\dfrac23\\). Find the length of its minor axis.",
        steps: [
          "\\(ae=4\\), so \\(a=6\\).",
          "\\(b^2=36-16=20\\).",
          "Minor axis \\(=2\\sqrt{20}\\).",
        ],
        answer: "\\(4\\sqrt5\\)",
      },
      selfCheckExample: {
        prompt: "The major axis is 26 and the foci are 24 apart. Find the minor axis.",
        steps: [
          "\\(a=13\\) and \\(c=12\\), so \\(b=5\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "\\(a=13\\), \\(c=5\\). \\(b\\)?", answer: "12" },
        { prompt: "Foci \\((\\pm1,0)\\), vertices \\((\\pm4,0)\\). \\(e\\)?", answer: "\\(\\dfrac14\\)" },
        { prompt: "\\(c=6\\), \\(b=8\\). Major axis?", answer: "20" },
        { prompt: "\\(a=10\\), \\(e=\\dfrac35\\). \\(b\\)?", answer: "8" },
      ],
      pyqExampleId: "a1307026-358c-4e5c-9517-ded7a52618fd",
      traps: [
        {
          title: "Full axis or half axis",
          body: "The minor axis is \\(2b\\). Stopping at \\(b\\) gives half the answer, and KEAM has printed that half as an option.",
        },
        {
          title: "Add for a, subtract for b",
          body: "In an ellipse \\(a\\) is the largest, so \\(a^2=b^2+c^2\\). The hyperbola uses a different relation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcs-ratio",
      name: "Eccentricity from a ratio of lengths",
      intuition:
        "Eccentricity depends only on the shape, so a ratio of lengths is enough to find it. Turn the sentence into \\(\\dfrac{b^2}{a^2}\\), and then use \\(e^2=1-\\dfrac{b^2}{a^2}\\).",
      definition:
        "- \\(e^2=1-\\dfrac{b^2}{a^2}\\).\n" +
        "- Major axis \\(=n\\times\\) minor axis gives \\(e=\\sqrt{1-\\dfrac{1}{n^2}}\\).\n" +
        "- Latus rectum \\(=\\dfrac{2b^2}{a}=2a(1-e^2)\\), which links it directly to \\(a\\) and \\(e\\).",
      formula: {
        label: "Latus rectum from a and e",
        latex: "\\dfrac{2b^2}{a}=2a(1-e^2)",
      },
      authoredExample: {
        prompt: "An ellipse has eccentricity \\(\\dfrac35\\) and latus rectum \\(\\dfrac{64}{5}\\). Find the major axis.",
        steps: [
          "\\(2a\\left(1-\\dfrac{9}{25}\\right)=\\dfrac{32a}{25}\\).",
          "\\(\\dfrac{32a}{25}=\\dfrac{64}{5}\\) gives \\(a=10\\).",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt: "The latus rectum is half of the major axis. Find \\(e\\).",
        steps: [
          "\\(\\dfrac{2b^2}{a}=a\\), so \\(\\dfrac{b^2}{a^2}=\\dfrac12\\).",
        ],
        answer: "\\(\\dfrac{1}{\\sqrt2}\\)",
      },
      practiceSet: [
        { prompt: "Major axis is 4 times the minor axis. \\(e\\)?", answer: "\\(\\dfrac{\\sqrt{15}}{4}\\)" },
        { prompt: "\\(\\dfrac{b^2}{a^2}=\\dfrac59\\). \\(e\\)?", answer: "\\(\\dfrac23\\)" },
        { prompt: "Foci 6 apart, \\(e=\\dfrac13\\). \\(a\\)?", answer: "9" },
        { prompt: "\\(a=6\\), \\(b^2=12\\). Latus rectum?", answer: "4" },
      ],
      pyqExampleId: "f1ea9d45-f0eb-4833-8d8f-efcc1a27d7de",
      traps: [
        {
          title: "Square the ratio",
          body: "If the major axis is 3 times the minor axis, \\(\\dfrac{b^2}{a^2}=\\dfrac19\\), not \\(\\dfrac13\\). The unsquared ratio leads to \\(\\sqrt{\\dfrac23}\\), which KEAM printed.",
        },
        {
          title: "Take the root at the end",
          body: "\\(1-\\dfrac{b^2}{a^2}\\) is \\(e^2\\). An ellipse always has \\(e<1\\), so an answer above 1 shows an error.",
        },
      ],
    },
  ],
};
