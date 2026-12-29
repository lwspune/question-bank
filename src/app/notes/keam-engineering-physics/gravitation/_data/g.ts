import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_GR_G_NOTE: SubtopicNote = {
  subtopicName: "Force of Gravity and Changes in g",
  title: "Force of Gravity and Changes in g",
  oneLineDefinition:
    "The inverse-square law, and the value of g above and below the surface.",
  whyItMatters:
    "11 questions: 2 from KEAM Pharmacy and 9 from KEAM Engineering (3 of them MODERATE). Use the exact formula unless the height is very small.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepgr-force",
      name: "The gravitational force",
      intuition:
        "Every two masses attract along the line joining their centres. Doubling the distance between the centres gives a quarter of the force.",
      definition:
        "- \\(F=\\dfrac{Gm_1m_2}{d^2}\\), with \\(d\\) between the centres.\n" +
        "- It is central, conservative, always attractive and the weakest of the four basic forces.\n" +
        "- It needs no contact and no medium.\n" +
        "- Two equal spheres of radius \\(r\\) that touch have \\(d=2r\\).",
      formula: {
        label: "Law of gravitation",
        latex: "F=\\dfrac{Gm_1m_2}{d^2}",
      },
      authoredExample: {
        prompt: "Two spheres attract with 36 N when their centres are 1 m apart. Find the force at 3 m.",
        steps: [
          "The distance is 3 times, so the force is \\(\\dfrac19\\).",
        ],
        answer: "4 N",
      },
      selfCheckExample: {
        prompt: "Each of two masses is doubled and the distance is doubled. How does the force change?",
        steps: [
          "\\(\\dfrac{2\\times2}{2^2}=1\\).",
        ],
        answer: "It does not change.",
      },
      practiceSet: [
        { prompt: "Distance halved: force?", answer: "4 times" },
        { prompt: "Work by gravity depends on the path?", answer: "no" },
        { prompt: "Force of the moon on the earth compared with earth on moon?", answer: "equal in size" },
        { prompt: "Weakest basic force?", answer: "gravitational" },
      ],
      pyqExampleId: "a2bad2a6-d5a5-4251-9629-5ac57033bd6b",
      traps: [
        {
          title: "Gap between surfaces",
          body: "Distances are between centres. Two touching spheres are \\(2r\\) apart, not zero.",
        },
        {
          title: "Conservative and central",
          body: "Options say noncentral or nonconservative. Gravity is neither of these.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepgr-height",
      name: "g above the surface",
      intuition:
        "Outside the earth, gravity follows the inverse square of the distance from the centre. Take the square root first, then subtract \\(R\\).",
      definition:
        "- \\(g_h=g\\left(\\dfrac{R}{R+h}\\right)^2\\).\n" +
        "- If \\(g_h=\\dfrac gn\\), then \\(h=(\\sqrt n-1)R\\).\n" +
        "- Two heights: \\(\\dfrac{g_1}{g_2}=\\left(\\dfrac{R+h_2}{R+h_1}\\right)^2\\).\n" +
        "- For \\(h\\ll R\\) only: \\(g_h\\approx g\\left(1-\\dfrac{2h}{R}\\right)\\).",
      visualizationSlug: "cet-g-height-depth",
      formula: {
        label: "Height for g divided by n",
        latex: "h=(\\sqrt n-1)R",
      },
      authoredExample: {
        prompt: "At what height does the weight of a body become \\(\\dfrac{1}{16}\\) of its value on the surface?",
        steps: [
          "\\(1+\\dfrac hR=4\\).",
        ],
        answer: "\\(3R\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(g\\) at a height \\(\\dfrac R2\\) in terms of its surface value.",
        steps: [
          "\\(\\left(\\dfrac{R}{1.5R}\\right)^2=\\left(\\dfrac23\\right)^2\\).",
        ],
        answer: "\\(\\dfrac{4g}{9}\\)",
      },
      practiceSet: [
        { prompt: "\\(g\\) at height \\(R\\)?", answer: "\\(\\dfrac g4\\)" },
        { prompt: "Height where \\(g\\) is \\(\\dfrac{g}{25}\\)?", answer: "\\(4R\\)" },
        { prompt: "Weight ratio at heights \\(R\\) and \\(3R\\)?", answer: "\\(4:1\\)" },
        { prompt: "g falls by 2 % near the surface: h?", answer: "\\(\\dfrac{R}{100}\\)" },
      ],
      pyqExampleId: "b92f1400-8d0c-46d8-8870-5c17d983785e",
      traps: [
        {
          title: "Forgetting to subtract R",
          body: "\\(\\sqrt n\\,R\\) is the distance from the centre. The height is one \\(R\\) less, and \\(3R\\) beside \\(2R\\) is such a pair.",
        },
        {
          title: "Lost weight or weight left",
          body: "A loss of \\(20\\%\\) leaves \\(\\dfrac45\\). Work with the part that is left.",
        },
        {
          title: "Approximate formula too far up",
          body: "For a fall to one half, \\(1-\\dfrac{2h}{R}\\) gives \\(\\dfrac R4\\), but the true height is \\(0.41R\\). Use the short formula only near the surface.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepgr-depth",
      name: "g below the surface",
      intuition:
        "Inside the earth only the inner sphere pulls. Its mass falls faster than the distance helps, so \\(g\\) falls in a straight line to zero.",
      definition:
        "- \\(g_d=g\\left(1-\\dfrac dR\\right)\\), exact for a uniform earth.\n" +
        "- At the centre \\(g=0\\), but the mass of a body is unchanged.\n" +
        "- \\(g\\) is greatest at the surface.\n" +
        "- In a mine the air pressure is higher, because more air is above.",
      formula: {
        label: "Depth",
        latex: "g_d=g\\left(1-\\dfrac dR\\right)",
      },
      authoredExample: {
        prompt: "Find the ratio of \\(g\\) at depths \\(\\dfrac R4\\) and \\(\\dfrac{R}{3}\\).",
        steps: [
          "\\(\\dfrac34:\\dfrac23\\).",
        ],
        answer: "\\(9:8\\)",
      },
      selfCheckExample: {
        prompt: "At what depth is \\(g\\) equal to \\(\\dfrac g5\\)?",
        steps: [
          "\\(1-\\dfrac dR=\\dfrac15\\).",
        ],
        answer: "\\(\\dfrac{4R}{5}\\)",
      },
      practiceSet: [
        { prompt: "\\(g\\) at depth \\(\\dfrac{R}{10}\\)?", answer: "0.9 g" },
        { prompt: "Weight at the centre?", answer: "zero" },
        { prompt: "Mass at the centre?", answer: "unchanged" },
        { prompt: "Air pressure in a deep mine?", answer: "higher than at the surface" },
      ],
      pyqExampleId: "efc1caa5-e815-4ac7-aef8-993fc755b1dc",
      traps: [
        {
          title: "Ratio of depths",
          body: "The ratio of \\(g\\) is not the ratio of the depths. Subtract each from \\(R\\) first.",
        },
        {
          title: "Up and down both reduce g",
          body: "Going down does not increase \\(g\\), although you are nearer to the centre. Less mass is pulling you there.",
        },
      ],
    },
  ],
};
