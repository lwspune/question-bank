import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LR_SPHERICAL_LENSES_NOTE: SubtopicNote = {
  subtopicName: "Spherical Lenses and Image Formation",
  title: "Convex and Concave Lenses and Their Images",
  oneLineDefinition:
    "A convex lens is thicker in the middle and brings parallel rays together, while a concave lens is thicker at the edges, spreads them apart and always gives a small, erect, virtual image.",
  whyItMatters:
    "3 questions. In 2024 an MCQ asked the image a concave lens forms. In 2026 an MCQ asked which lens is called converging, and a written answer asked why a concave lens is called a diverging lens.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btslr-lens-shapes",
      name: "Converging and diverging lenses",
      intuition:
        "Hold a magnifying glass in strong sunlight over a sheet of paper. The light gathers into one tiny, bright, hot spot, and the paper can start to smoke. A lens that is fatter in the middle pulls light together like this; one that is fatter at the edges pushes it apart.",
      definition:
        "- A **lens** is a piece of transparent material (usually glass) bounded by two surfaces, at least one of them spherical.\n" +
        "- **Convex lens:** **thicker at the middle** than at the edges. Rays parallel to the principal axis come together at its focus after passing through, so it is a **converging lens**.\n" +
        "- **Concave lens:** **thicker at the edges** than at the middle. Parallel rays spread out after passing through and **appear to come from** its focus, so it is a **diverging lens**.\n" +
        "- **Optical centre (O):** the central point of the lens. A ray through O goes on **without changing direction**.\n" +
        "- A lens has **two centres of curvature** (C₁ and C₂) and **two principal foci** (F₁ and F₂), one on each side. The **focal length** is the distance from O to a focus.\n" +
        "- For a written \"why\" answer give three things: the shape, what it does to parallel rays, and the name that follows.",
      authoredExample: {
        prompt: "A lens held 18 cm above a sheet of paper in sunlight makes a sharp, tiny bright spot on the paper. Which kind of lens is it, and what is its approximate focal length?",
        steps: [
          "Rays from the far-away Sun arrive parallel to one another.",
          "The lens brings them together at one spot, so it is a converging lens: a convex lens.",
          "Parallel rays meet at the principal focus, so the spot is at the focus and the distance from the lens to the paper is the focal length.",
        ],
        answer: "A convex lens, with a focal length of about 18 cm",
      },
      selfCheckExample: {
        prompt: "You feel a lens with your fingers and find it thinner at the middle than at the edges. Name the lens and say what it does to a beam of parallel rays.",
        steps: [
          "Thinner in the middle and thicker at the edges is the shape of a concave lens.",
          "A concave lens spreads parallel rays apart.",
        ],
        answer: "A concave lens; it makes parallel rays diverge, as if from its focus",
      },
      practiceSet: [
        { prompt: "What is the optical centre of a lens?", answer: "The central point of the lens; a ray through it goes straight on" },
        { prompt: "Which lens is used as a magnifying glass?", answer: "A convex lens" },
        { prompt: "How many principal foci does a lens have?", answer: "Two, one on each side of the lens" },
      ],
      pyqExampleId: "2c64dd8e-225a-462d-9e0e-cbc8ddc5c2e0",
      traps: [
        {
          title: "A convex lens works like a convex mirror",
          body: "They do opposite jobs. A convex lens converges light, while a convex mirror diverges it. A concave lens diverges, while a concave mirror converges.",
        },
        {
          title: "Saying the rays pass through a concave lens's focus",
          body: "After a concave lens the rays only appear to come from its focus on the same side as the light came from. Write \"appear to come from\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslr-lens-image-table",
      name: "Where a lens forms its image",
      intuition:
        "A convex lens behaves like a concave mirror: real, inverted images until the object comes inside its focus. A concave lens behaves like a convex mirror: wherever the object is, the image is small and upright, on the same side as the object.",
      definition:
        "- **Convex lens:** for an object from infinity down to F₁ the image is on the **other side** of the lens, **real and inverted**. Only an object **between F₁ and O** gives a **virtual, erect, enlarged** image on the same side (the magnifying glass).\n" +
        "- **Concave lens:** for **every** position of a real object the image is **virtual, erect and diminished**, between F₁ and O, on the same side as the object.\n" +
        "- In a ray diagram: a ray parallel to the axis passes through (convex) or appears to come from (concave) the focus; a ray through O goes straight on.",
      table: {
        columns: ["Lens, object at", "Image at", "Size of image", "Nature"],
        rows: [
          { cells: ["Convex, infinity", "F₂", "Highly diminished, point-sized", "Real, inverted"] },
          { cells: ["Convex, beyond 2F₁", "Between F₂ and 2F₂", "Diminished", "Real, inverted"] },
          { cells: ["Convex, at 2F₁", "At 2F₂", "Same size", "Real, inverted"] },
          { cells: ["Convex, between F₁ and 2F₁", "Beyond 2F₂", "Enlarged", "Real, inverted"] },
          { cells: ["Convex, at F₁", "Infinity", "Highly enlarged", "Real, inverted"] },
          { cells: ["Convex, between F₁ and O", "Same side as the object", "Enlarged", "Virtual, erect"] },
          { cells: ["Concave, infinity", "F₁", "Highly diminished, point-sized", "Virtual, erect"] },
          {
            cells: ["Concave, any other position", "Between F₁ and O", "Diminished", "Virtual, erect"],
            noteAmber: "Board 2024 asked this image: diminished, erect and virtual, all three.",
          },
        ],
      },
      practiceSet: [
        { prompt: "An object is placed at 2F₁ of a convex lens. Where is the image, and what is its size?", answer: "At 2F₂ on the other side, the same size, real and inverted" },
        { prompt: "Can a concave lens form a real image of a real object?", answer: "No: its image is always virtual and erect" },
        { prompt: "Where must an object be placed before a convex lens to use it as a magnifying glass?", answer: "Between the focus F₁ and the optical centre O" },
      ],
      pyqExampleId: "5b552dff-12c5-4d3e-aaee-fc604e058b43",
      traps: [
        {
          title: "Picking one word when 'all of these' fits",
          body: "A concave lens's image is diminished, erect and virtual at the same time. When an MCQ lists these three and then \"all of these\", the last option is the answer.",
        },
        {
          title: "A real image from a concave lens",
          body: "A concave lens never gives a real image of a real object; the rays it sends out never meet. Only the convex lens gives real images.",
        },
      ],
    },
  ],
};
