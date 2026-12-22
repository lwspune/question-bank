import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EY_PRISM_NOTE: SubtopicNote = {
  subtopicName: "Refraction through a Prism",
  title: "Refraction through a Prism",
  oneLineDefinition:
    "A ray passing through a triangular glass prism bends towards the normal as it enters and away from it as it leaves, so the emergent ray comes out at an angle, the angle of deviation, to the incident ray.",
  whyItMatters:
    "1 question: a 2024 MCQ gave a labelled diagram of a prism and asked which marked angle is the angle of deviation. Learn the names of the four rays and five angles on the book's prism figure so you can pick each one out.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsey-prism-angles",
      name: "The rays and angles of a prism",
      intuition:
        "In a glass slab the two faces are parallel, so the ray comes out going the same way it went in. A prism's faces are tilted towards each other, so the ray is bent twice in the same sense and comes out turned. How much it has turned is the angle of deviation.",
      definition:
        "- A triangular glass prism has two triangular bases and three rectangular lateral surfaces. The angle between its two lateral faces is the **angle of the prism**.\n" +
        "- At the first face light goes from air into glass and bends **towards** the normal; at the second face it goes from glass into air and bends **away from** the normal.\n" +
        "- **Angle of deviation:** the angle between the direction of the incident ray and the emergent ray. On a diagram, extend the incident ray forward and the emergent ray backward; the angle where these two dashed lines meet is the deviation.\n" +
        "- The angle of incidence and the angle of emergence are measured from the normals, not from the faces.",
      table: {
        columns: ["Symbol in the book", "Name", "Where it is"],
        rows: [
          { cells: ["PE, EF, FS", "Incident, refracted and emergent rays", "Before, inside and after the prism"] },
          { cells: ["A", "Angle of the prism", "Between the two refracting faces"] },
          { cells: ["i", "Angle of incidence", "Between the incident ray and the normal at the first face"] },
          { cells: ["r", "Angle of refraction", "Between the refracted ray and the normal, inside the glass"] },
          { cells: ["e", "Angle of emergence", "Between the emergent ray and the normal at the second face"] },
        ],
      },
      practiceSet: [
        { prompt: "How many rectangular lateral surfaces does a triangular prism have?", answer: "Three" },
        { prompt: "At the second face of a prism, does the ray bend towards or away from the normal?", answer: "Away from the normal (glass to air)" },
        { prompt: "What is the angle of the prism?", answer: "The angle between its two lateral (refracting) faces" },
      ],
      pyqExampleId: "ce168374-eed5-4130-a356-5d162f62d739",
      traps: [
        {
          title: "Taking the angle of emergence for the deviation",
          body: "The angle of emergence is measured from the normal at the second face. The deviation is between the incident direction and the emergent ray, found by extending both.",
        },
        {
          title: "Thinking a prism behaves like a slab",
          body: "A slab gives an emergent ray parallel to the incident ray. A prism's faces are not parallel, so the ray comes out deviated.",
        },
      ],
    },
  ],
};
