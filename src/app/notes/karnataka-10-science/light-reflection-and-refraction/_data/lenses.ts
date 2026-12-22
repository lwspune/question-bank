import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LR_LENSES_NOTE: SubtopicNote = {
  subtopicName: "Spherical Lenses and Image Formation",
  title: "Ray Diagrams and Images in Spherical Lenses",
  oneLineDefinition:
    "A convex lens converges light and forms real, inverted images except when the object is between its focus and optical centre; a concave lens diverges light and always forms a virtual, erect, diminished image.",
  whyItMatters:
    "3 questions, all ray diagrams for a convex lens with the position and nature of the image: the object beyond 2F₁ in 2023, and the object at 2F₁ in both 2024 and 2025.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktslr-lens-rays",
      name: "The three rays for a lens diagram",
      intuition:
        "You only need two rays from the top of the object. Where they cross after the lens is where the top of the image is. Pick the two that are easiest to draw: one parallel to the axis, one through the centre.",
      definition:
        "- **Convex lens:** thicker in the middle, converges light. **Concave lens:** thicker at the edges, diverges light.\n" +
        "- A lens has two principal foci, **F₁** on the object side and **F₂** on the other. The centre of the lens is the **optical centre O**. Mark 2F₁ and 2F₂ at twice the focal length.\n" +
        "- **Ray 1:** parallel to the principal axis. A convex lens bends it **through F₂**; a concave lens makes it appear to come **from F₁**.\n" +
        "- **Ray 2:** through **F₁** (convex) or aimed at F₂ (concave): it comes out **parallel** to the axis.\n" +
        "- **Ray 3:** through the **optical centre O**: it goes on **without deviation**.\n" +
        "- Put arrowheads on every ray, label O, F₁, F₂, 2F₁ and 2F₂, and draw the image where the rays meet.",
      table: {
        columns: ["Ray from the object", "After a convex lens", "After a concave lens"],
        rows: [
          { cells: ["Parallel to the principal axis", "Passes through F₂", "Appears to come from F₁"] },
          { cells: ["Through (or towards) a focus", "Comes out parallel to the axis", "Comes out parallel to the axis"] },
          { cells: ["Through the optical centre O", "Goes straight on", "Goes straight on"] },
        ],
      },
      practiceSet: [
        { prompt: "How does a ray through the optical centre of a lens come out?", answer: "Without any deviation" },
        { prompt: "Which lens is thicker at the middle than at the edges?", answer: "The convex lens" },
        { prompt: "After a convex lens, where does a ray parallel to the principal axis go?", answer: "Through the principal focus F₂ on the other side" },
      ],
      pyqExampleId: "ccc58956-344a-41ad-9f2e-c40582167ea8",
      traps: [
        {
          title: "Ray 1 sent through F₁",
          body: "A parallel ray passes through the focus on the FAR side, F₂, after a convex lens. Sending it through F₁ puts the image on the wrong side.",
        },
        {
          title: "No arrowheads or labels",
          body: "The marks for a ray diagram are for arrows on the rays, the labels O, F and 2F on both sides, and the image drawn upside down where the rays cross.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktslr-convex-lens-images",
      name: "Where a convex lens forms its image",
      intuition:
        "Bring an object from far away towards a convex lens. The image on the other side starts small at F₂, reaches the same size at 2F₂, then grows and runs off to infinity. Once the object is inside F₁, the image jumps to the object's side and turns upright, like a magnifying glass.",
      definition:
        "- Read the table along a row: object position, image position, size, nature.\n" +
        "- **Object at 2F₁:** image at 2F₂, **same size**, real and inverted. This is the case to know cold.\n" +
        "- **Object beyond 2F₁:** image between F₂ and 2F₂, diminished, real and inverted.\n" +
        "- **Object between F₁ and O:** image on the **same side** as the object, enlarged, virtual and erect.\n" +
        "- A **concave lens** always gives a virtual, erect, diminished image between F₁ and O, wherever the object stands (at infinity, a point-sized image at F₁).",
      table: {
        columns: ["Object at", "Image at", "Size", "Nature"],
        rows: [
          { cells: ["Infinity", "F₂", "Point-sized", "Real, inverted"] },
          { cells: ["Beyond 2F₁", "Between F₂ and 2F₂", "Diminished", "Real, inverted"] },
          { cells: ["2F₁", "2F₂", "Same size", "Real, inverted"] },
          { cells: ["Between F₁ and 2F₁", "Beyond 2F₂", "Enlarged", "Real, inverted"] },
          { cells: ["F₁", "Infinity", "Highly enlarged", "Real, inverted"] },
          { cells: ["Between F₁ and O", "Same side as the object", "Enlarged", "Virtual, erect"] },
        ],
      },
      practiceSet: [
        { prompt: "Where should an object be placed in front of a convex lens to use it as a magnifying glass?", answer: "Between F₁ and the optical centre O" },
        { prompt: "An object is placed between F₁ and 2F₁ of a convex lens. Describe the image.", answer: "Beyond 2F₂, enlarged, real and inverted" },
        { prompt: "What kind of image does a concave lens form of a distant tree?", answer: "Virtual, erect and diminished (point-sized at F₁ for a very distant object)" },
      ],
      pyqExampleId: "92a9d84c-1814-4601-9808-9b8998ee6836",
      traps: [
        {
          title: "Position written without the nature",
          body: "The question asks two things: where the image forms AND what it is like. Write both: for example 'at 2F₂, on the other side; real, inverted, same size'.",
        },
        {
          title: "Mirror results used for a lens",
          body: "A concave mirror and a convex lens both converge light, but a lens forms its real images on the OTHER side, and its marks are F and 2F, not F and C.",
        },
      ],
    },
  ],
};
