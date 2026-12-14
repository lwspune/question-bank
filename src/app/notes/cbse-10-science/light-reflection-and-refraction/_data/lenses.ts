import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LR_LENSES_NOTE: SubtopicNote = {
  subtopicName: "Spherical Lenses and Image Formation",
  title: "Spherical Lenses: Rays and Images",
  oneLineDefinition:
    "A convex lens is thicker in the middle and converges light, forming real or virtual images depending on where the object is; a concave lens is thinner in the middle, diverges light, and always forms a virtual, erect, diminished image.",
  whyItMatters:
    "24 questions, twenty-one of them from the board papers. Every year from 2023 to 2026 the board asked where an object must stand in front of a convex lens to get a given image, often through a table of u and v values to analyse. Ray diagrams for both lenses, and the half-covered lens, come up as well.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslr-lens-terms",
      name: "Lens terms and the rules for drawing rays",
      intuition:
        "A convex lens is like two prisms placed base to base, so every ray is bent towards the thick middle and the rays come together. A concave lens is two prisms tip to tip, so it spreads the rays apart.",
      definition:
        "- **Convex lens:** bulges outward, thicker at the middle; a **converging** lens. **Concave lens:** curved inward, thicker at the edges; a **diverging** lens.\n" +
        "- **Optical centre (O):** the central point of the lens; a ray through it goes straight on without deviation. **Principal axis:** the line through the two centres of curvature.\n" +
        "- **Principal focus (F):** rays parallel to the axis **meet** at F after refraction through a convex lens, or **appear to diverge from** F for a concave lens. A lens has **two foci**, F₁ and F₂, one on each side. **Focal length f:** the distance OF.\n" +
        "- **Ray rules:** (1) a ray parallel to the axis passes through F₂ (convex) or appears to come from F₁ (concave); (2) a ray through F₁ of a convex lens, or heading towards F₂ of a concave lens, emerges parallel to the axis; (3) a ray through O goes straight on.\n" +
        "- Sunlight focused by a convex lens to a point at its **principal focus** can burn paper; the bright spot is the **real image of the sun**.\n" +
        "- Covering **half** of a convex lens still gives the **full image**, because every part of the lens forms the whole image; the image is only **less bright**.",
      formula: {
        label: "Three rays through a convex lens",
        latex: "\\text{parallel} \\rightarrow F_2, \\quad \\text{through } F_1 \\rightarrow \\text{parallel}, \\quad \\text{through } O \\rightarrow \\text{undeviated}",
      },
      authoredExample: {
        prompt: "The upper half of a convex lens is covered with black paper. Will it still form a complete image of an object? What changes?",
        steps: [
          "Rays from every point of the object still pass through the uncovered lower half.",
          "Those rays still meet to form every point of the image.",
          "Only half as much light reaches the image.",
        ],
        answer: "Yes, a complete image is formed, but it is less bright",
      },
      selfCheckExample: {
        prompt: "After refraction through a convex lens a ray emerges parallel to the principal axis. Through which point did the incident ray pass?",
        steps: [
          "A ray through the principal focus on the object side emerges parallel to the axis.",
        ],
        answer: "The principal focus F₁ on the object side",
      },
      practiceSet: [
        { prompt: "Which lens diverges a parallel beam of light?", answer: "A concave lens" },
        { prompt: "Define the principal focus of a concave lens.", answer: "The point on the axis from which rays parallel to the axis appear to diverge after refraction" },
        { prompt: "What does the bright spot on paper burnt by a convex lens in sunlight represent?", answer: "The real image of the sun, at the principal focus" },
        { prompt: "How does a ray passing through the optical centre behave?", answer: "It goes straight on without deviation" },
      ],
      pyqExampleId: "81f836f6-c21c-441b-b79b-94c797a85e53",
      traps: [
        {
          title: "Half a lens gives half an image",
          body: "Covering half the lens makes the image dimmer, not smaller or incomplete (board 2024).",
        },
        {
          title: "Drawing the concave lens's F on the wrong side",
          body: "For a concave lens, a parallel ray bends away and appears to come from F₁, on the same side as the incoming light; draw that extension dotted.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslr-lens-images",
      name: "Images formed by convex and concave lenses",
      intuition:
        "A convex lens behaves like a concave mirror turned inside out: real images form on the far side, and the same six positions give the same story. A concave lens is like a convex mirror: small and upright every time.",
      definition:
        "- A **convex** lens forms a **real, inverted** image, on the **other side** of the lens, whenever the object is **beyond F₁**.\n" +
        "- Object **at 2F₁** gives a real, inverted image **of the same size at 2F₂**: with f = 15 cm, u = −30 cm and v = +30 cm.\n" +
        "- Only with the object **between F₁ and O** is the image **virtual, erect and enlarged**, on the same side as the object: this is how a **magnifying glass** works. A short focal length gives more magnification, so a convex lens of f = 5 cm suits reading small print.\n" +
        "- A **concave** lens always forms a **virtual, erect, diminished** image between F₁ and O, on the same side as the object; at infinity the image is at F₁.\n" +
        "- In a table of u and v for a convex lens, the row with |u| = |v| sits at 2F, so f is half that distance; a row with u between f and 2f must have v beyond 2f.",
      table: {
        columns: ["Object (convex lens)", "Image at", "Size", "Nature"],
        rows: [
          { cells: ["At infinity", "At F₂", "Highly diminished, point-sized", "Real, inverted"] },
          { cells: ["Beyond 2F₁", "Between F₂ and 2F₂", "Diminished", "Real, inverted"] },
          {
            cells: ["At 2F₁", "At 2F₂", "Same size", "Real, inverted"],
            noteAmber: "Board 2024: same size on a screen means the object at twice the focal length.",
            pyqExampleId: "cdf9be98-94d6-441e-8102-3884c4a69751",
          },
          { cells: ["Between F₁ and 2F₁", "Beyond 2F₂", "Enlarged", "Real, inverted"] },
          { cells: ["At F₁", "At infinity", "Infinitely large", "Real, inverted"] },
          {
            cells: ["Between F₁ and O", "Same side as the object", "Enlarged", "Virtual, erect"],
            noteAmber: "Board 2026: rays from the sun meet 25 cm behind the lens, so a virtual image needs the object nearer than 25 cm.",
            pyqExampleId: "82d1e82c-65a3-4033-92c4-8d861eb31857",
          },
        ],
      },
      practiceSet: [
        { prompt: "A convex lens has f = 10 cm. Give the object distance for a real, magnified image.", answer: "Between 10 cm and 20 cm" },
        { prompt: "Where should an object be placed in front of a convex lens to get a real image of its own size?", answer: "At 2F₁, twice the focal length" },
        { prompt: "What image does a concave lens form of an object between O and F?", answer: "Virtual, erect, diminished, between F₁ and O on the object's side" },
        { prompt: "A convex lens of f = 15 cm forms a real image the same size as the object. Give u and v.", answer: "u = −30 cm, v = +30 cm" },
      ],
      pyqExampleId: "e4b94d08-2115-4adf-8426-866c6c804339",
      traps: [
        {
          title: "Putting the same-size image at F",
          body: "An object at F gives an image at infinity. Same size needs the object at 2F, with u = −2f and v = +2f (board 2026).",
        },
        {
          title: "Expecting a virtual image beyond F",
          body: "A convex lens gives a virtual image only with the object between O and F₁; everywhere else the image is real.",
        },
      ],
    },
  ],
};
