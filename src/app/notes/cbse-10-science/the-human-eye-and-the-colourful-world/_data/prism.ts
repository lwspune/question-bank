import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EY_PRISM_NOTE: SubtopicNote = {
  subtopicName: "Refraction through a Prism",
  title: "Refraction through a Glass Prism",
  oneLineDefinition:
    "A ray passing through a triangular glass prism bends towards the base twice, at the face it enters and at the face it leaves, and comes out turned through an angle called the angle of deviation.",
  whyItMatters:
    "6 questions, all from the board papers of 2023, 2025 and 2026: draw a ray through a prism and mark the angles of incidence, refraction, emergence and deviation, or pick the angle of incidence and the angle of deviation off a labelled figure.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsey-prism",
      name: "The path of a ray and the angle of deviation",
      intuition:
        "In a glass slab the two faces are parallel, so the second bend undoes the first. In a prism the two faces meet at an angle, so the two bends add up and the ray leaves pointing in a new direction.",
      definition:
        "- A triangular glass **prism** has two triangular bases and three rectangular faces. The angle between the two faces the light passes through is the **angle of the prism** (A).\n" +
        "- At the first face (air to glass) the ray bends **towards the normal**; at the second face (glass to air) it bends **away from the normal**. Both bends turn it **towards the base** of the prism.\n" +
        "- The **peculiar shape** of the prism makes the emergent ray bend at an angle to the direction of the incident ray. This angle is the **angle of deviation** (D).\n" +
        "- In a diagram, mark: the **angle of incidence** \\(\\angle i\\) (incident ray and normal at the first face), **angle of refraction** \\(\\angle r\\) (refracted ray and that normal), **angle of emergence** \\(\\angle e\\) (emergent ray and normal at the second face), and \\(\\angle D\\) between the **incident ray produced forward** and the **emergent ray produced backward**.\n" +
        "- If the path of the light is **reversed**, the ray retraces the same path, so the **angle of deviation stays the same**.",
      formula: {
        label: "Angles marked at a prism",
        latex: "\\angle i,\\ \\angle r \\ \\text{(first face)}, \\quad \\angle e \\ \\text{(second face)}, \\quad \\angle D \\ \\text{(incident ray produced to emergent ray)}",
      },
      authoredExample: {
        prompt: "In a diagram of refraction through a prism, which two lines do you extend to show the angle of deviation, and which way?",
        steps: [
          "Extend the incident ray forward, beyond the first face.",
          "Extend the emergent ray backward, into the prism.",
          "The angle between these two extensions where they meet is the angle of deviation.",
        ],
        answer: "The incident ray produced forward and the emergent ray produced backward; the angle between them is D",
      },
      selfCheckExample: {
        prompt: "The path of a ray through a prism is reversed. How does the angle of deviation change?",
        steps: [
          "Light retraces its path when reversed.",
          "So the same two bends happen in reverse order.",
        ],
        answer: "It does not change",
      },
      practiceSet: [
        { prompt: "Define the angle of deviation.", answer: "The angle between the direction of the incident ray and the emergent ray" },
        { prompt: "At the first face of a prism, does the ray bend towards or away from the normal?", answer: "Towards the normal" },
        { prompt: "Towards which part of the prism does a ray bend overall?", answer: "Towards its base" },
        { prompt: "Name the angle between the emergent ray and the normal at the second face.", answer: "The angle of emergence" },
      ],
      pyqExampleId: "f4f2e13c-a6a9-4200-91aa-e449fe19709f",
      traps: [
        {
          title: "Measuring the angle of incidence from the face",
          body: "Angles of incidence and emergence are taken from the normal. In the labelled figures of 2025, pick the angle between the incident ray and the normal, and the angle between the two produced rays for deviation.",
        },
        {
          title: "Calling the bend at the second face towards the normal",
          body: "Leaving glass for air the ray bends away from the normal, yet it still turns towards the base.",
        },
      ],
    },
  ],
};
