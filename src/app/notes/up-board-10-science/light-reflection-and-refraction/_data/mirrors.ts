import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LR_MIRRORS_NOTE: SubtopicNote = {
  subtopicName: "Spherical Mirrors and Image Formation",
  title: "Spherical Mirrors: Concave and Convex Images",
  oneLineDefinition:
    "A concave mirror forms a real or a virtual image depending on where the object stands, while a convex mirror always forms a virtual, erect and diminished image behind it.",
  whyItMatters:
    "20 questions, the biggest page in the chapter. Twelve are one-mark MCQs on where the object must stand, which mirror enlarges or shrinks a face, and R = 2f. The written ones are mostly ray diagrams, plus the rear-view mirror and real versus virtual images.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utslr-mirror-terms",
      name: "Mirror terms and the rules for drawing rays",
      intuition:
        "A spherical mirror is a slice cut from a hollow ball. Its centre of curvature is the centre of that ball, and the focus sits halfway between the centre and the mirror. Two easy rays are enough to find any image.",
      definition:
        "- **Concave mirror:** reflecting surface curved inwards (the inside of the ball). **Convex mirror:** reflecting surface bulging outwards.\n" +
        "- **Pole (P):** the centre of the mirror's surface. **Centre of curvature (C):** the centre of the sphere the mirror is part of. **Radius of curvature (R):** the distance PC.\n" +
        "- **Principal axis:** the straight line through P and C. **Principal focus (F):** the point on the axis where rays parallel to the axis meet after reflection (concave) or seem to come from (convex). **Focal length (f):** the distance PF.\n" +
        "- Rule 1: a ray parallel to the axis reflects through F (or seems to come from F for a convex mirror).\n" +
        "- Rule 2: a ray through F reflects parallel to the axis.\n" +
        "- Rule 3: a ray through C strikes the mirror along the normal and comes back along the same path.\n" +
        "- Rule 4: a ray striking the pole reflects at an equal angle on the other side of the axis.\n" +
        "- A **real image** is where reflected rays actually meet; it can be caught on a screen and is inverted. A **virtual image** is where rays only seem to meet; it cannot be caught on a screen and is erect.",
      formula: {
        label: "Radius and focal length",
        latex: "R = 2f",
      },
      authoredExample: {
        prompt: "The radius of curvature of a convex mirror is 32 cm. Find its focal length.",
        steps: [
          "For any spherical mirror, \\(R = 2f\\), so \\(f = \\frac{R}{2}\\).",
          "\\(f = \\frac{32}{2} = 16\\) cm.",
          "For a convex mirror the focus lies behind the mirror, so with signs \\(f = +16\\) cm.",
        ],
        answer: "16 cm",
      },
      practiceSet: [
        { prompt: "The focal length of a concave mirror is 12 cm. What is its radius of curvature?", answer: "24 cm" },
        { prompt: "A ray passes through the focus of a concave mirror. How does it travel after reflection?", answer: "Parallel to the principal axis" },
        { prompt: "Which kind of image can be obtained on a screen, real or virtual?", answer: "Real" },
      ],
      pyqExampleId: "1ca656b4-6910-4421-8a79-36621a17bd7c",
      traps: [
        {
          title: "Halving instead of doubling",
          body: "R is twice f, so going from f to R you multiply by 2. Going from R to f you divide. Check which one the question gives.",
        },
        {
          title: "Real and virtual swapped",
          body: "Real means the rays truly meet: on a screen, inverted. Virtual means they only seem to meet: no screen, erect.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslr-concave-images",
      name: "Images formed by a concave mirror",
      intuition:
        "Walk an object in from far away towards a concave mirror. The real, inverted image starts tiny at F and grows as it moves out. It is the same size at C, becomes huge, runs off to infinity at F, and then flips into a large erect image behind the mirror.",
      definition:
        "- The image depends only on where the object stands relative to **F** and **C**.\n" +
        "- Object **beyond F**: image real and inverted, in front of the mirror.\n" +
        "- Object **at C**: image at C, real, inverted and the **same size**.\n" +
        "- Object **between P and F**: image **behind** the mirror, **virtual, erect and enlarged**. This is the only virtual case.\n" +
        "- **Uses:** torches and vehicle headlights (bulb at F gives a strong parallel beam), shaving and make-up mirrors (face within F looks bigger), dentists' mirrors (a large image of the teeth), and solar furnaces (sunlight gathered at F).",
      table: {
        columns: ["Position of object", "Position of image", "Size of image", "Nature of image"],
        rows: [
          { cells: ["At infinity", "At F", "Highly diminished, point-sized", "Real and inverted"] },
          { cells: ["Beyond C", "Between F and C", "Diminished", "Real and inverted"] },
          { cells: ["At C", "At C", "Same size", "Real and inverted"] },
          { cells: ["Between C and F", "Beyond C", "Enlarged", "Real and inverted"] },
          { cells: ["At F", "At infinity", "Highly enlarged", "Real and inverted"] },
          { cells: ["Between P and F", "Behind the mirror", "Enlarged", "Virtual and erect"] },
        ],
      },
      practiceSet: [
        { prompt: "Where should an object be placed in front of a concave mirror to get a real image smaller than the object, between F and C?", answer: "Beyond C" },
        { prompt: "Why is the bulb of a torch placed at the focus of its concave reflector?", answer: "The reflected rays then go out as a strong parallel beam" },
        { prompt: "An object is at the focus of a concave mirror. Where is the image?", answer: "At infinity, highly enlarged, real and inverted" },
      ],
      pyqExampleId: "498829b3-ceb2-4863-b22d-5ff18334a136",
      traps: [
        {
          title: "Every concave image is real",
          body: "Not when the object is between P and F. That one case gives a virtual, erect, enlarged image, which is why a concave mirror works as a shaving mirror.",
        },
        {
          title: "Two rays from the same point",
          body: "In a ray diagram, draw both rays from the top of the object and mark where the reflected rays meet. Label P, F, C, the object and the image, or marks are lost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utslr-convex-uses",
      name: "Convex mirrors and the rear-view mirror",
      intuition:
        "A convex mirror spreads light out, so its reflected rays never meet in front of it. Whatever you put before it, you get a small, upright picture squeezed in behind, between the pole and the focus. Small and upright is exactly what a driver wants: a wide view of the road behind.",
      definition:
        "- Object **at infinity**: image at F behind the mirror, virtual, erect and highly diminished.\n" +
        "- Object **anywhere between P and infinity**: image **between P and F** behind the mirror, **virtual, erect and diminished**.\n" +
        "- So a convex mirror's image is **always** virtual, erect and smaller than the object.\n" +
        "- A **plane mirror** also always gives an erect, virtual image, but of the same size. So an image that is always erect comes from a plane or a convex mirror.\n" +
        "- **Rear-view mirror in vehicles:** a convex mirror, because it always gives an erect image and has a much **wider field of view** than a plane mirror.\n" +
        "- Convex mirrors are also used at sharp turns on hill roads and in shops to watch a wide area.",
      formula: {
        label: "Convex mirror, any object",
        latex: "\\text{Image: behind the mirror, between P and F; virtual, erect, diminished}",
      },
      authoredExample: {
        prompt: "A shopkeeper wants to watch the whole shop from the counter. Which mirror should he fix in a corner, and what will the images look like?",
        steps: [
          "He needs to see a wide area in one small mirror.",
          "A convex mirror gives a much wider field of view than a plane mirror.",
          "Its images are always virtual, erect and diminished, so the whole shop fits in.",
        ],
        answer: "A convex mirror; small, upright images of the whole shop",
      },
      practiceSet: [
        { prompt: "Can a convex mirror ever form a real image of a real object?", answer: "No, its image is always virtual" },
        { prompt: "Your face looks smaller in a mirror. Which mirror is it?", answer: "A convex mirror" },
        { prompt: "Give one use of a convex mirror other than the rear-view mirror.", answer: "At sharp turns of hill roads, or in shops to watch a wide area" },
      ],
      pyqExampleId: "dac375c1-9838-4504-b6f5-5851de007b94",
      traps: [
        {
          title: "Giving only one reason",
          body: "A two-mark rear-view answer needs both points: the image is always erect (and diminished), and the field of view is wide.",
        },
        {
          title: "Plane mirror for always erect",
          body: "A plane mirror's image is always erect too. If the options pair plane with convex, the pair is the answer, not convex alone.",
        },
      ],
    },
  ],
};
