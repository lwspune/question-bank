import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EY_PRISM_NOTE: SubtopicNote = {
  subtopicName: "Refraction through a Prism",
  title: "Refraction of Light through a Glass Prism",
  oneLineDefinition:
    "A ray passing through a glass prism bends at both faces, towards the base, and the angle between the incident ray and the emergent ray is the angle of deviation.",
  whyItMatters:
    "2 questions, both from 2025: a ray diagram marking the angle of emergence and the angle of deviation, and an MCQ picking the angle of deviation out of a figure.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsey-prism",
      name: "The path of a ray through a prism",
      intuition:
        "A glass slab has parallel faces, so the second bend undoes the first and the ray comes out parallel. A prism's faces are tilted towards each other, so the two bends add up and the ray comes out turned towards the thick base.",
      definition:
        "- A **prism** has two triangular bases and three rectangular faces. The angle between the two refracting faces is the **angle of the prism (A)**.\n" +
        "- At the **first face** the ray goes from air into glass and bends **towards the normal**.\n" +
        "- At the **second face** it goes from glass into air and bends **away from the normal**.\n" +
        "- The emergent ray is bent **towards the base** of the prism.\n" +
        "- **Angle of incidence (i):** between the incident ray and the normal at the first face. **Angle of emergence (e):** between the emergent ray and the normal at the second face.\n" +
        "- **Angle of deviation (D):** between the incident ray produced forward and the emergent ray produced backward.",
      formula: {
        label: "Angles in a prism",
        latex: "\\text{Deviation } D = \\text{angle between incident ray (produced) and emergent ray (produced back)}",
      },
      authoredExample: {
        prompt: "In a prism diagram, which two lines do you extend to show the angle of deviation, and in which directions?",
        steps: [
          "Extend the incident ray forward, past the first face, as a dotted line.",
          "Extend the emergent ray backward into the prism, as a dotted line.",
          "The angle between the two dotted lines where they cross is the angle of deviation.",
        ],
        answer: "The incident ray forward and the emergent ray backward; the angle between them is D",
      },
      practiceSet: [
        { prompt: "Towards which part of the prism is the emergent ray bent?", answer: "Towards the base" },
        { prompt: "What is the angle between the two refracting faces of a prism called?", answer: "The angle of the prism" },
        { prompt: "At the second face, does the ray bend towards or away from the normal?", answer: "Away from the normal (glass into air)" },
      ],
      pyqExampleId: "64d0897b-b03a-4680-a5b6-c4e9ae489301",
      traps: [
        {
          title: "Measuring angles from the face",
          body: "The angle of incidence and the angle of emergence are measured from the normal at each face, not from the glass surface.",
        },
        {
          title: "Emergent parallel to incident",
          body: "That happens only in a rectangular slab. In a prism the emergent ray is deviated towards the base.",
        },
      ],
    },
  ],
};
