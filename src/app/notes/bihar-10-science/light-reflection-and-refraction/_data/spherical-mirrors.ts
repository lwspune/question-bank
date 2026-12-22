import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LR_SPHERICAL_MIRRORS_NOTE: SubtopicNote = {
  subtopicName: "Spherical Mirrors and Image Formation",
  title: "Concave and Convex Mirrors: Images and Uses",
  oneLineDefinition:
    "A concave mirror converges light and its image depends on where the object stands, while a convex mirror diverges light and always gives a small, erect, virtual image.",
  whyItMatters:
    "7 questions, the biggest page in the chapter, six of them MCQs. In 2024 the paper asked the mirror an ENT doctor uses, the shaving mirror, where an object must stand for a virtual, enlarged image, and three uses of a concave mirror as a written answer. In 2025 it asked which kind of mirror a concave mirror is, the mirror in a car headlight and the mirror that always gives a smaller image.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btslr-concave-table",
      name: "Concave mirror: the six object positions",
      intuition:
        "Look into the inside of a shiny steel spoon. Held far away, your face looks small and upside down. Bring it very close and your face turns upright and big. That inner surface is a concave mirror, and the change you see depends only on how far you are from it.",
      definition:
        "- A **concave mirror** has its reflecting surface curved **inwards**, like the inside of a spoon. It brings parallel rays together at its focus, so it is a **converging** mirror.\n" +
        "- **Pole (P):** the centre of the mirror's surface. **Centre of curvature (C):** the centre of the sphere the mirror is cut from. **Principal focus (F):** where rays parallel to the principal axis meet after reflection.\n" +
        "- **Ray rules for the diagram:** a ray parallel to the axis reflects through F; a ray through F reflects parallel to the axis; a ray through C comes straight back.\n" +
        "- The image is **real and inverted** for every position from infinity down to F. Only an object **between P and F** gives a **virtual, erect, enlarged** image.",
      table: {
        columns: ["Object at", "Image at", "Size of image", "Nature"],
        rows: [
          { cells: ["Infinity", "F", "Highly diminished, point-sized", "Real, inverted"] },
          { cells: ["Beyond C", "Between F and C", "Diminished", "Real, inverted"] },
          { cells: ["C", "C", "Same size", "Real, inverted"] },
          { cells: ["Between C and F", "Beyond C", "Enlarged", "Real, inverted"] },
          { cells: ["F", "Infinity", "Highly enlarged", "Real, inverted"] },
          {
            cells: ["Between P and F", "Behind the mirror", "Enlarged", "Virtual, erect"],
            noteAmber: "Board 2024 asked where the object must be for this image.",
          },
        ],
      },
      practiceSet: [
        { prompt: "An object is kept at the centre of curvature of a concave mirror. Describe the image.", answer: "At C, the same size, real and inverted" },
        { prompt: "Where must an object be placed before a concave mirror to get its image at infinity?", answer: "At the principal focus F" },
        { prompt: "Is a concave mirror a converging or a diverging mirror?", answer: "Converging" },
      ],
      pyqExampleId: "b492ce9d-fed5-45e1-b507-9820131dfb3b",
      traps: [
        {
          title: "Thinking a concave image is always real",
          body: "From infinity down to F the image is real and inverted, but an object between P and F gives a virtual, erect and enlarged image behind the mirror.",
        },
        {
          title: "Mixing up 'between F and C' with 'beyond C'",
          body: "An object beyond C gives an image between F and C, and an object between C and F gives an image beyond C. The two swap places: read the table both ways.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslr-mirror-jobs",
      name: "Uses of concave and convex mirrors",
      intuition:
        "Each use follows from one property. Put a bulb at the focus of a concave mirror and the light leaves as a straight beam. Bring your face inside its focus and you look bigger. A convex mirror shows a wide area, small but upright.",
      definition:
        "- **Concave mirror uses:** torches, search-lights and vehicle **headlights**; **shaving** and make-up mirrors; mirrors used by **dentists** and **ENT doctors**; **solar furnaces**.\n" +
        "- **Convex mirror use:** the **rear-view** (wing) mirror of vehicles.\n" +
        "- For a written \"uses\" answer, give each use with its reason in one line. Three uses asked means three different uses, not three kinds of torch.",
      table: {
        columns: ["Mirror", "Use", "Why this mirror suits it"],
        rows: [
          {
            cells: ["Concave", "Car headlight, torch, search-light", "A bulb at the focus sends out a strong parallel beam"],
            noteAmber: "Board 2025 asked the mirror in a car headlight.",
          },
          {
            cells: ["Concave", "Shaving and make-up mirror", "The face, closer than F, gives an enlarged, erect image"],
            noteAmber: "Board 2024 asked the shaving mirror.",
          },
          {
            cells: ["Concave", "Dentist's and ENT doctor's mirror", "Gives an enlarged view and focuses light on the part examined"],
            noteAmber: "Board 2024 asked the ENT doctor's mirror.",
          },
          { cells: ["Concave", "Solar furnace", "A large mirror gathers sunlight to a hot spot"] },
          { cells: ["Convex", "Rear-view mirror of vehicles", "Always gives an erect image and shows a wide field of view"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is a concave mirror used by a dentist?", answer: "It gives an enlarged image of the teeth" },
        { prompt: "Which mirror is used in a solar furnace, and why?", answer: "A large concave mirror, because it gathers sunlight at its focus and makes heat" },
        { prompt: "Name the mirror used as the rear-view mirror of a scooter.", answer: "A convex mirror" },
      ],
      pyqExampleId: "97fcc346-63fc-4af8-bfba-7e510f77b8a4",
      traps: [
        {
          title: "The headlight mirror is not convex",
          body: "A convex mirror spreads light out. A headlight needs a strong parallel beam, which only a concave mirror with the bulb at its focus gives.",
        },
        {
          title: "A use with no reason",
          body: "\"Headlights\" alone may earn half the mark. Add the reason in a few words: a bulb at the focus gives a parallel beam.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btslr-convex-small",
      name: "Convex mirror: always small, erect and virtual",
      intuition:
        "Now look at the back of the spoon. However near or far you hold it, your face stays upright and small. The outward bulge spreads light out, so the reflected rays never meet in front of it.",
      definition:
        "- A **convex mirror** has its reflecting surface curved **outwards**. It spreads parallel rays apart, so it is a **diverging** mirror. The rays seem to come from its focus **behind** the mirror.\n" +
        "- Object at **infinity:** image **at F**, behind the mirror, highly diminished, virtual and erect.\n" +
        "- Object **anywhere else** in front: image **between P and F** behind the mirror, **diminished, virtual and erect**.\n" +
        "- So a convex mirror **always** gives an image **smaller** than the object. A plane mirror's image is the same size; a concave mirror's may be bigger or smaller.",
      authoredExample: {
        prompt: "A shopkeeper fixes a large mirror high in one corner of his shop to watch the whole shop from the counter. Which mirror should it be? Give two reasons.",
        steps: [
          "He must see a wide area, so the mirror should bulge outwards: a convex mirror has a wide field of view.",
          "He needs every customer upright, near or far: a convex mirror always gives an erect image.",
        ],
        answer: "A convex mirror: it shows a wide area and always gives an erect (though smaller) image",
      },
      selfCheckExample: {
        prompt: "An object is brought from far away slowly towards a convex mirror. Does its image ever become real, or bigger than the object?",
        steps: [
          "For every position of the object the image of a convex mirror is behind the mirror, between P and F.",
          "That image is always virtual, erect and diminished.",
          "It grows as the object comes closer, but it stays smaller than the object.",
        ],
        answer: "No: it stays virtual, erect and smaller than the object",
      },
      practiceSet: [
        { prompt: "Can a convex mirror form a real image of a real object?", answer: "No, its image is always virtual" },
        { prompt: "Is a convex mirror converging or diverging?", answer: "Diverging" },
        { prompt: "Where does a convex mirror form the image of an object at infinity?", answer: "At its focus F, behind the mirror" },
      ],
      pyqExampleId: "d2abae51-7fa8-4e34-8b3c-b5dd613af0c9",
      traps: [
        {
          title: "Plane mirror for 'always smaller'",
          body: "A plane mirror's image is always the same size, never smaller. The mirror whose image is always smaller is the convex mirror.",
        },
        {
          title: "Saying light passes through the focus of a convex mirror",
          body: "The reflected rays only seem to come from F behind the mirror. No light reaches that point, which is why the image is virtual.",
        },
      ],
    },
  ],
};
