import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LR_MIRRORS_NOTE: SubtopicNote = {
  subtopicName: "Spherical Mirrors and Image Formation",
  title: "Spherical Mirrors, their Images and Uses",
  oneLineDefinition:
    "A spherical mirror is part of a hollow sphere; its focal length is half its radius of curvature, a concave mirror's image depends on where the object stands, and a convex mirror always gives an erect, smaller image.",
  whyItMatters:
    "5 questions. Three are one-mark parts: the MCQ on the relation between R and f (2025), the mirror used as a rear-view mirror (2025) and the definition of centre of curvature (2026). The written ones ask for the ray diagram of a concave mirror with the object at F together with a focal length from R (2023) and two uses of a concave mirror (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtslr-mirror-terms",
      name: "Pole, centre of curvature and focus",
      intuition:
        "Look into the bowl of a shiny steel spoon and then at its back. The bowl caves in like a concave mirror, the back bulges like a convex one. Both are slices of a sphere, and every term for them is named after that sphere.",
      definition:
        "- **Spherical mirror:** a mirror whose reflecting surface is part of a hollow sphere. **Concave** if the inner surface reflects (it caves in); **convex** if the outer surface reflects (it bulges out).\n" +
        "- **Pole (P):** the centre of the reflecting surface.\n" +
        "- **Centre of curvature (C):** the centre of the sphere of which the reflecting surface is a part. It lies in front of a concave mirror and behind a convex mirror.\n" +
        "- **Radius of curvature (R):** the radius of that sphere, the distance PC.\n" +
        "- **Principal axis:** the straight line through P and C.\n" +
        "- **Principal focus (F):** rays parallel to the axis meet at F after reflection (concave), or seem to come from F behind the mirror (convex). **Focal length f** is the distance PF.\n" +
        "- For mirrors of small aperture, R is **twice** f.",
      formula: {
        label: "Radius of curvature and focal length",
        latex: "R = 2f \\qquad f = \\frac{R}{2}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "radius of curvature, the distance from P to C" },
          { symbol: "\\(f\\)", meaning: "focal length, the distance from P to F" },
        ],
      },
      authoredExample: {
        prompt: "The radius of curvature of a concave mirror is 36 cm. Find its focal length.",
        steps: [
          "Given: \\(R = 36\\) cm.",
          "Formula: \\(f = \\dfrac{R}{2}\\).",
          "Substitution: \\(f = \\dfrac{36}{2} = 18\\) cm.",
        ],
        answer: "18 cm",
      },
      selfCheckExample: {
        prompt: "A convex mirror has a focal length of 11 cm. What is its radius of curvature?",
        steps: [
          "\\(R = 2f = 2 \\times 11 = 22\\) cm.",
        ],
        answer: "22 cm",
      },
      practiceSet: [
        { prompt: "The radius of curvature of a mirror is 50 cm. What is its focal length?", answer: "25 cm" },
        { prompt: "Define the pole of a spherical mirror.", answer: "The centre of the reflecting surface of the mirror" },
        { prompt: "Where is the centre of curvature of a convex mirror?", answer: "Behind the mirror" },
      ],
      pyqExampleId: "f1b8f15f-ee84-4fef-891f-784a40932741",
      traps: [
        {
          title: "f = 2R",
          body: "The radius is the BIGGER one: R = 2f, so f = R/2. Halve R to get f, never double it.",
        },
        {
          title: "Centre of curvature and pole mixed up",
          body: "The pole is ON the mirror, at the centre of its surface. The centre of curvature is the centre of the whole SPHERE, away from the mirror.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtslr-concave-cases",
      name: "Images by a concave mirror and the ray diagram",
      intuition:
        "Walk towards a big concave mirror from far away. At first your image is tiny and upside down, it grows as you come closer, vanishes when you reach the focus, and then appears upright and large behind the mirror.",
      definition:
        "- **Pick any two rays for the diagram.** One coming in parallel to the principal axis leaves through **F**. One aimed through **F** leaves parallel to the principal axis. One aimed through **C** returns along its own path. One hitting the pole **P** leaves at the same angle on the far side of the axis.\n" +
        "- The image is where the reflected rays meet, or seem to meet when produced backwards.\n" +
        "- **Object at F:** the reflected rays come out parallel, so they meet at infinity. The image is at infinity, real, inverted and highly enlarged.\n" +
        "- **Object between P and F:** the rays spread out, and the image forms behind the mirror: virtual, erect and enlarged.\n" +
        "- A diagram answer needs arrows on every ray and the labels P, F, C and the object and image.",
      table: {
        columns: ["Object at", "Image at", "Size", "Nature"],
        rows: [
          { cells: ["Infinity", "F", "Highly diminished, point-sized", "Real, inverted"] },
          { cells: ["Beyond C", "Between F and C", "Diminished", "Real, inverted"] },
          { cells: ["C", "C", "Same size", "Real, inverted"] },
          { cells: ["Between C and F", "Beyond C", "Enlarged", "Real, inverted"] },
          { cells: ["F", "Infinity", "Highly enlarged", "Real, inverted"] },
          { cells: ["Between P and F", "Behind the mirror", "Enlarged", "Virtual, erect"] },
        ],
      },
      practiceSet: [
        { prompt: "Where should an object be placed before a concave mirror to get a real image of the same size?", answer: "At the centre of curvature C" },
        { prompt: "For which position of the object does a concave mirror give a virtual image?", answer: "Between the pole P and the focus F" },
        { prompt: "How does a ray passing through C reflect from a concave mirror?", answer: "It goes back along the same path, because it falls along the normal" },
      ],
      pyqExampleId: "3e23449c-7d26-4a6a-92d2-b84be23248bb",
      traps: [
        {
          title: "An image at F for an object at F",
          body: "When the OBJECT is at F the image is at INFINITY. It is the object at infinity whose image forms at F. Do not swap them.",
        },
        {
          title: "Rays with no arrows",
          body: "A ray diagram without arrowheads does not show which way light travels and loses marks. Put an arrow on each incident and each reflected ray.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtslr-mirror-uses",
      name: "Uses of concave and convex mirrors",
      intuition:
        "A concave mirror gathers light or magnifies a close object, so it suits a torch or a dentist. A convex mirror shows a wide scene in a small upright picture, so it suits the side of a bus.",
      definition:
        "- **Concave mirror:** in **torches, search-lights and vehicle headlights**, to send out a powerful parallel beam.\n" +
        "- As a **shaving mirror**, to see a larger image of the face; by **dentists**, to see large images of the teeth.\n" +
        "- **Large concave mirrors** concentrate sunlight to make heat in **solar furnaces**.\n" +
        "- **Convex mirror:** as the **rear-view (wing) mirror** of vehicles, because it always gives an **erect** image, though diminished, and has a **wider field of view** since it curves outwards.",
      table: {
        columns: ["Mirror", "Use", "Why"],
        rows: [
          { cells: ["Concave", "Headlights, torches, search-lights", "A bulb at the focus gives a parallel beam"] },
          { cells: ["Concave", "Shaving mirror, dentist's mirror", "A close object gives an erect, enlarged image"] },
          { cells: ["Concave", "Solar furnace", "It brings sunlight together at one place"] },
          { cells: ["Convex", "Rear-view mirror of a vehicle", "Erect image and a wide field of view"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does a dentist use a concave mirror?", answer: "Held close to the teeth, it gives a large, erect image of them" },
        { prompt: "Name the mirror used in a solar furnace.", answer: "A large concave mirror" },
        { prompt: "Give one reason a convex mirror is preferred as a rear-view mirror.", answer: "It always gives an erect image and shows a wider area" },
      ],
      pyqExampleId: "d7c2e5ea-6559-4be8-8d29-248ad25ec4f0",
      traps: [
        {
          title: "Concave mirror as the rear-view mirror",
          body: "Rear-view mirrors are CONVEX. A concave mirror would turn far traffic upside down.",
        },
        {
          title: "A use with no reason",
          body: "\"Write two uses\" is best answered with the use AND why it suits: headlight, to get a parallel beam; shaving, to see an enlarged face.",
        },
      ],
    },
  ],
};
