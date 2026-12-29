import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_TD_PLANES_NOTE: SubtopicNote = {
  subtopicName: "Planes",
  title: "Planes",
  oneLineDefinition:
    "The normal of a plane, equations from given conditions, distances, and where a line meets a plane.",
  whyItMatters:
    "9 questions, all of them from 2022 to 2024. Read this page last.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmtd-plane",
      name: "Equation of a plane",
      intuition:
        "A plane is fixed by one point on it and one direction at right angles to it. That direction is the normal. In \\(ax+by+cz=d\\) the normal is simply \\((a,b,c)\\).",
      definition:
        "- \\(a(x-x_1)+b(y-y_1)+c(z-z_1)=0\\): normal \\((a,b,c)\\) through \\((x_1,y_1,z_1)\\).\n" +
        "- Foot \\(F\\) of the perpendicular from \\(P\\): the normal is \\(\\overrightarrow{FP}\\).\n" +
        "- Foot from the origin to \\(ax+by+cz=d\\): \\(t(a,b,c)\\) with \\(t=\\dfrac{d}{a^2+b^2+c^2}\\).\n" +
        "- Plane containing a line: it contains a point of the line, and its normal is perpendicular to the line.\n" +
        "- \\(x=0\\) is the yz-plane.",
      visualizationSlug: "plane-with-normal",
      formula: {
        label: "Plane through a point",
        latex: "a(x-x_1)+b(y-y_1)+c(z-z_1)=0",
      },
      authoredExample: {
        prompt: "\\((1,2,0)\\) is the foot of the perpendicular from \\((4,4,1)\\) to a plane. Find the plane.",
        steps: [
          "Normal: \\((3,2,1)\\).",
          "\\(3x+2y+z=3+4+0\\).",
        ],
        answer: "\\(3x+2y+z=7\\)",
      },
      selfCheckExample: {
        prompt: "Find the plane with intercepts 2, 3 and 6.",
        steps: [
          "\\(\\dfrac x2+\\dfrac y3+\\dfrac z6=1\\). Multiply by 6.",
        ],
        answer: "\\(3x+2y+z=6\\)",
      },
      practiceSet: [
        { prompt: "Normal of \\(x-2y+5=0\\)?", answer: "\\((1,-2,0)\\)" },
        { prompt: "Foot from the origin to \\(x+2y+2z=9\\)?", answer: "\\((1,2,2)\\)" },
        { prompt: "Plane through \\((1,1,1)\\) parallel to the xy-plane?", answer: "\\(z=1\\)" },
        { prompt: "What is \\(yz=0\\) in space?", answer: "Two planes, \\(y=0\\) and \\(z=0\\)" },
      ],
      pyqExampleId: "265c3632-2b88-4387-93cc-96085b9fe7aa",
      traps: [
        {
          title: "Put the points in",
          body: "For a plane through three points, test the options. Only \\(7x-9y-z-5=0\\) is satisfied by all three points of the 2023 question.",
        },
        {
          title: "In space, not on paper",
          body: "\\(xy=0\\) is a pair of lines on a sheet. In space \\(x=0\\) and \\(y=0\\) are planes, and they meet at a right angle.",
        },
        {
          title: "Two tests for a line in a plane",
          body: "The point of the line must satisfy the equation, and the direction must give 0 with the normal. For \\(x-y+z=1\\) and direction \\((1,5,4)\\): \\(1-5+4=0\\).",
        },
        {
          title: "Sign of the constant",
          body: "\\(2x-y+2z=4-3-2=-1\\) becomes \\(2x-y+2z+1=0\\). An option with \\(=0\\) and no constant was printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmtd-distance",
      name: "Distances, intersections and angles",
      intuition:
        "The shortest way from a point to a plane runs along the normal. Putting the point into the equation and dividing by the length of the normal gives that distance.",
      definition:
        "- Distance of \\((x_1,y_1,z_1)\\) from \\(ax+by+cz=d\\): \\(\\dfrac{|ax_1+by_1+cz_1-d|}{\\sqrt{a^2+b^2+c^2}}\\).\n" +
        "- Parallel planes with the same left side: \\(\\dfrac{|d_1-d_2|}{\\sqrt{a^2+b^2+c^2}}\\).\n" +
        "- A line meets a plane: put the general point into the plane and find \\(t\\).\n" +
        "- Angle \\(\\phi\\) between a line and a plane: \\(\\sin\\phi=\\dfrac{|\\vec b\\cdot\\vec n|}{|\\vec b||\\vec n|}\\).",
      visualizationSlug: "line-plane-intersection",
      formula: {
        label: "Distance of a point from a plane",
        latex: "\\dfrac{|ax_1+by_1+cz_1-d|}{\\sqrt{a^2+b^2+c^2}}",
      },
      authoredExample: {
        prompt: "Find the distance of \\((3,1,2)\\) from \\(2x-y+2z=3\\).",
        steps: [
          "\\(|6-1+4-3|=6\\).",
          "The length of the normal is 3.",
        ],
        answer: "2 units",
      },
      selfCheckExample: {
        prompt: "Where does \\(\\dfrac x1=\\dfrac{y-1}2=\\dfrac{z+1}1\\) meet \\(x+y+z=8\\)?",
        steps: [
          "\\(t+(2t+1)+(t-1)=8\\), so \\(t=2\\).",
        ],
        answer: "\\((2,5,1)\\)",
      },
      practiceSet: [
        { prompt: "Distance of the origin from \\(x+2y+2z=12\\)?", answer: "4" },
        { prompt: "Distance between \\(x+2y+2z=3\\) and \\(x+2y+2z=9\\)?", answer: "2" },
        { prompt: "Angle between the direction \\((1,1,0)\\) and the plane \\(x=0\\)?", answer: "\\(45^\\circ\\)" },
        { prompt: "A line is perpendicular to a plane. Its direction is parallel to?", answer: "The normal" },
      ],
      pyqExampleId: "6c124e58-e14b-47d0-a459-2865c55034c7",
      traps: [
        {
          title: "Modulus",
          body: "The number on top is \\(-8\\), but a distance is positive. \\(-\\dfrac{8}{\\sqrt{21}}\\) was printed.",
        },
        {
          title: "Make the left sides equal",
          body: "\\(4x+6y+8z=12\\) is \\(2x+3y+4z=6\\). Only then subtract: \\(6-4=2\\), not \\(12-4\\).",
        },
        {
          title: "A line written backwards",
          body: "\\(\\dfrac{4-z}{-5}=\\dfrac{z-4}{5}\\) and \\(\\dfrac{-z+2}{2}=\\dfrac{z-2}{-2}\\). Bring \\(z\\) to the front before you read the direction.",
        },
        {
          title: "Sine, not cosine",
          body: "\\(\\vec b\\cdot\\vec n\\) gives the angle with the normal. The angle with the plane is \\(90^\\circ\\) minus that, so the same fraction is its sine.",
        },
      ],
    },
  ],
};
