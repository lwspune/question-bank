import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_TR_CENTRES_NOTE: SubtopicNote = {
  subtopicName: "Centres of a Triangle",
  title: "Centres of a Triangle: the Circumcentre",
  oneLineDefinition:
    "A triangle has four named centres, and the circumcentre is the point equally far from all three vertices; in a right triangle it is the mid-point of the hypotenuse.",
  whyItMatters:
    "1 question: a 2026 MCQ asked for the name of the centre of a circle drawn with the mid-point of the hypotenuse of a right triangle as its centre.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btmtr-four-centres",
      name: "The four centres and where they lie",
      intuition:
        "Each centre is the point where three special lines of the triangle meet. Learn which lines meet at which centre, and the one fact that goes with it.",
      definition:
        "- **Circumcentre:** the centre of the circle that passes through all three vertices.\n" +
        "- In a right triangle, the mid-point of the hypotenuse is equally far from all three vertices. So it is the circumcentre, and the radius of that circle is half the hypotenuse.\n" +
        "- **Syllabus:** the present NCERT Class 10 book does not teach the centres of a triangle; Bihar asked this in 2026.",
      table: {
        columns: ["Centre", "Where the lines meet", "Fact to remember"],
        rows: [
          { cells: ["Centroid", "The three medians", "Divides each median in the ratio 2 : 1 from the vertex"] },
          {
            cells: ["Circumcentre", "The perpendicular bisectors of the sides", "Equally far from the three vertices; the mid-point of the hypotenuse in a right triangle"],
            noteAmber: "Board 2026 asked which centre is the mid-point of the hypotenuse of a right triangle.",
            pyqExampleId: "56e2e479-2f0b-4755-b32d-a6a30211be3c",
          },
          { cells: ["Incentre", "The bisectors of the three angles", "Equally far from the three sides; the centre of the circle touching all three sides"] },
          { cells: ["Orthocentre", "The three altitudes", "At the vertex of the right angle in a right triangle"] },
        ],
      },
      selfCheckExample: {
        prompt: "A right triangle has a hypotenuse of 13 cm. Find the radius of the circle that passes through its three vertices.",
        steps: [
          "The circumcentre of a right triangle is the mid-point of its hypotenuse.",
          "The radius is half the hypotenuse.",
        ],
        answer: "6.5 cm",
      },
      practiceSet: [
        { prompt: "Which centre of a triangle is equally far from its three sides?", answer: "The incentre" },
        { prompt: "In what ratio does the centroid divide a median, counted from the vertex?", answer: "2 : 1" },
      ],
      pyqExampleId: "56e2e479-2f0b-4755-b32d-a6a30211be3c",
      traps: [
        {
          title: "Centroid is not the answer",
          body: "The mid-point of the hypotenuse lies on a median, but what makes it special is that it is equally far from the three vertices. That makes it the circumcentre.",
        },
        {
          title: "Incentre or circumcentre?",
          body: "The incentre is equally far from the three sides, the circumcentre from the three vertices. 'Circum' means around: its circle goes around the triangle through the vertices.",
        },
      ],
    },
  ],
};
