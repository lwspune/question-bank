import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_GR_KEPLER_NOTE: SubtopicNote = {
  subtopicName: "Kepler's Laws",
  title: "Kepler's Laws",
  oneLineDefinition:
    "Period and orbit size, and the speed of a planet at different distances.",
  whyItMatters:
    "11 questions: 1 from KEAM Pharmacy and 10 from KEAM Engineering (5 from 2026). Two proportions answer nearly all of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepgr-period",
      name: "Law of periods",
      intuition:
        "Gravity gives the centripetal force, so a larger orbit means a slower planet and a longer path. Together these give the power \\(\\dfrac32\\).",
      definition:
        "- \\(T^2=\\dfrac{4\\pi^2}{GM}r^3\\), with \\(M\\) the mass of the body at the centre.\n" +
        "- \\(\\dfrac{T_1}{T_2}=\\left(\\dfrac{r_1}{r_2}\\right)^{3/2}\\) and \\(\\dfrac{r_1}{r_2}=\\left(\\dfrac{T_1}{T_2}\\right)^{2/3}\\).\n" +
        "- For an ellipse, use the semi-major axis in place of \\(r\\).\n" +
        "- The graph of \\(T^2\\) against \\(r^3\\) is a straight line through the origin.",
      visualizationSlug: "grav-kepler-orbit",
      formula: {
        label: "Law of periods",
        latex: "\\dfrac{T_1}{T_2}=\\left(\\dfrac{r_1}{r_2}\\right)^{3/2}",
      },
      authoredExample: {
        prompt: "Two satellites have orbit radii in the ratio \\(1:4\\). Find the ratio of their periods.",
        steps: [
          "\\(\\left(\\dfrac14\\right)^{3/2}=\\dfrac18\\).",
        ],
        answer: "\\(1:8\\)",
      },
      selfCheckExample: {
        prompt: "The period of one planet is 8 times that of another. Find the ratio of their distances from the sun.",
        steps: [
          "\\(8^{2/3}=2^2\\).",
        ],
        answer: "\\(4:1\\)",
      },
      practiceSet: [
        { prompt: "Radius made 9 times: period?", answer: "27 times" },
        { prompt: "Period made 64 times: radius?", answer: "16 times" },
        { prompt: "Slope of \\(T^2\\) against \\(r^3\\)?", answer: "\\(\\dfrac{4\\pi^2}{GM}\\)" },
        { prompt: "Does the period depend on the mass of the satellite?", answer: "no" },
      ],
      pyqExampleId: "c07a9534-9fdb-44c6-a968-376e557e73ce",
      traps: [
        {
          title: "Power upside down",
          body: "From radius to period use \\(\\dfrac32\\). From period to radius use \\(\\dfrac23\\). For 27 this gives 9, not 3.",
        },
        {
          title: "Height or distance",
          body: "\"From the centre\" can be used at once. \"From the surface\" needs \\(R\\) added before the ratio.",
        },
        {
          title: "Which mass",
          body: "The slope contains the mass of the central body. The mass of the planet that moves cancels.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepgr-areas",
      name: "Law of areas and changing speed",
      intuition:
        "The pull of the sun has no torque about the sun, so the angular momentum is constant. A planet is therefore fast when near and slow when far.",
      definition:
        "- At the nearest and farthest points: \\(v_1r_1=v_2r_2\\), so \\(v\\propto\\dfrac1r\\).\n" +
        "- Constant in the orbit: angular momentum and total energy.\n" +
        "- Not constant: speed, kinetic energy, potential energy, angular velocity.\n" +
        "- Areal velocity \\(=\\dfrac{L}{2m}\\).",
      formula: {
        label: "Near and far points",
        latex: "v_{near}\\,r_{near}=v_{far}\\,r_{far}",
      },
      authoredExample: {
        prompt: "A comet moves at 60 km/s at its nearest distance, 1 unit from the sun. Find its speed at the farthest distance, 5 units.",
        steps: [
          "\\(60\\times1=v\\times5\\).",
        ],
        answer: "12 km/s",
      },
      selfCheckExample: {
        prompt: "The speeds of a planet at the nearest and farthest points are in the ratio \\(5:4\\). Find the ratio of these distances.",
        steps: [
          "\\(r\\propto\\dfrac1v\\) at these two points.",
        ],
        answer: "\\(4:5\\)",
      },
      practiceSet: [
        { prompt: "Where is a planet fastest?", answer: "at its nearest point" },
        { prompt: "Torque of gravity about the sun?", answer: "zero" },
        { prompt: "Equal areas are swept in equal?", answer: "times" },
        { prompt: "Speed at a circular orbit: constant or not?", answer: "constant" },
      ],
      pyqExampleId: "53a5454d-6262-46ee-9b3a-4c46e867b2fb",
      traps: [
        {
          title: "Pair the fast speed with the short distance",
          body: "If \\(r_1\\) is the largest distance, the largest speed belongs to \\(r_2\\). Read which letter is which. One KEAM key was wrong on such a pair.",
        },
        {
          title: "Inverse, not square",
          body: "At the two end points the product \\(vr\\) is constant. No square and no root is needed.",
        },
      ],
    },
  ],
};
