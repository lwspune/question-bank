import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LR_MIRRORS_NOTE: SubtopicNote = {
  subtopicName: "Spherical Mirrors and Image Formation",
  title: "Spherical Mirrors: Parts, Ray Diagrams and Images",
  oneLineDefinition:
    "A spherical mirror is part of a hollow sphere; a concave mirror's image may be real or virtual, decided by the object's position, whereas plane and convex mirrors always give an erect image.",
  whyItMatters:
    "6 questions, the biggest page in the chapter. Three are one-mark parts: the focal length of a plane mirror (2023), a mirror that always gives an erect image (2025) and R = 2f as true or false (2026). The written ones define the centre of curvature and focal length (2024), give uses of a concave mirror (2023) and, in the 4-mark Q23 of 2025, draw the ray diagrams for an object at F and at C.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtslr-mirror-parts",
      name: "Parts of a spherical mirror and R = 2f",
      intuition:
        "Cut a small piece from a hollow steel ball. Polish the inside and you have a concave mirror; polish the outside and you have a convex one. Every word in this chapter, centre, radius, focus, is measured from that imaginary ball.",
      definition:
        "- **Concave mirror:** the reflecting surface curves **inwards**, towards the centre of the sphere. **Convex mirror:** the reflecting surface curves **outwards**.\n" +
        "- **Pole (P):** the centre of the reflecting surface of the mirror.\n" +
        "- **Centre of curvature (C):** the centre of the hollow sphere of which the mirror is a part. It is in front of a concave mirror and behind a convex mirror.\n" +
        "- **Radius of curvature (R):** the radius of that sphere, the distance PC.\n" +
        "- **Principal axis:** the straight line through the pole and the centre of curvature.\n" +
        "- **Principal focus (F):** the point on the principal axis at which rays arriving parallel to the axis come together after reflection (concave), or from which they seem to spread out (convex).\n" +
        "- **Focal length (f):** the distance between the pole and the principal focus, PF.\n" +
        "- For small mirrors, **the focal length is half the radius of curvature**. A plane mirror is like a sphere of infinite radius, so its focal length is **infinite**.",
      formula: {
        label: "Radius of curvature and focal length",
        latex: "R = 2f \\qquad f = \\frac{R}{2}",
      },
      authoredExample: {
        prompt: "A concave mirror is cut from a sphere of radius 50 cm. Find its focal length and write it with its sign.",
        steps: [
          "The radius of the sphere is the radius of curvature, so \\(R = 50\\) cm.",
          "\\(f = \\frac{R}{2} = \\frac{50}{2} = 25\\) cm.",
          "The focus of a concave mirror is in front of it, so with the sign convention \\(f = -25\\) cm.",
        ],
        answer: "25 cm, written as f = -25 cm",
      },
      selfCheckExample: {
        prompt: "The focal length of a concave mirror is 7.5 cm. Find its radius of curvature.",
        steps: [
          "\\(R = 2f\\).",
          "\\(R = 2 \\times 7.5 = 15\\) cm.",
        ],
        answer: "15 cm",
      },
      practiceSet: [
        { prompt: "Define the pole of a spherical mirror.", answer: "The centre of the reflecting surface of the mirror" },
        { prompt: "Why is the focal length of a plane mirror said to be infinite?", answer: "A plane mirror is like part of a sphere of infinite radius, and f = R/2" },
        { prompt: "Define the principal focus of a concave mirror.", answer: "The point on the principal axis where rays that arrive parallel to the axis come together after reflection" },
      ],
      pyqExampleId: "7ed7daf3-a7e3-4ed7-953a-29b7418ed46a",
      traps: [
        {
          title: "Doubling when you should halve",
          body: "R is twice f. Going from R to f you divide by 2; going from f to R you multiply by 2. Read which one the question gives before you start.",
        },
        {
          title: "A definition without its point of reference",
          body: "Focal length is the distance from the **pole** to the principal focus, and the centre of curvature is the centre of the **sphere the mirror is part of**. A definition that leaves out the reference point loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtslr-concave-cases",
      name: "Concave mirror: where the image forms",
      intuition:
        "Start with the object far away and walk it towards a concave mirror. The image begins as a tiny real dot at F, grows to the same size at C, becomes huge, escapes to infinity when the object reaches F, and finally jumps behind the mirror as a big upright image.",
      definition:
        "- To draw a ray diagram, take **two rays from the top of the object**:\n" +
        "- A ray **parallel to the principal axis** reflects **through F**.\n" +
        "- A ray **through F** reflects **parallel to the principal axis**.\n" +
        "- A ray **through C** falls along the normal and reflects **back along the same path**.\n" +
        "- Where the two reflected rays meet is the top of the image. If they come out **parallel**, the image is **at infinity**.\n" +
        "- **Uses of a concave mirror:** torches, search-lights and vehicle headlights (a strong parallel beam), shaving mirrors (the face looks bigger), dentists' mirrors (to see teeth larger) and solar furnaces (to focus sunlight into a hot spot).",
      table: {
        columns: ["Position of object", "Position of image", "Size of image", "Nature of image"],
        rows: [
          { cells: ["At infinity", "At F", "Highly diminished, point-sized", "Real and inverted"] },
          { cells: ["Beyond C", "Between F and C", "Diminished", "Real and inverted"] },
          {
            cells: ["At C", "At C", "Same size", "Real and inverted"],
            noteAmber: "Board 2025 asked this ray diagram in its 4-mark Q23.",
          },
          { cells: ["Between C and F", "Beyond C", "Enlarged", "Real and inverted"] },
          {
            cells: ["At F", "At infinity", "Highly enlarged", "Real and inverted"],
            noteAmber: "Board 2025 asked this one too: the reflected rays come out parallel.",
          },
          { cells: ["Between P and F", "Behind the mirror", "Enlarged", "Virtual and erect"] },
        ],
      },
      practiceSet: [
        { prompt: "Where must an object stand before a concave mirror to get a virtual, erect and enlarged image?", answer: "Between the pole P and the focus F" },
        { prompt: "Why is the bulb of a car headlight kept at the focus of its concave mirror?", answer: "The light is then reflected out as a powerful parallel beam" },
        { prompt: "An object stands beyond C of a concave mirror. Describe its image.", answer: "Between F and C, diminished, real and inverted" },
      ],
      pyqExampleId: "dfb5418d-a40f-4d9b-8b75-f07111a09187",
      traps: [
        {
          title: "Every concave image is real",
          body: "An object closer than F (between P and F) gives the one exception: a virtual, erect and enlarged image behind the mirror, and that is the case a shaving mirror uses.",
        },
        {
          title: "A ray diagram without arrows and labels",
          body: "The diagram itself carries the marks. Put arrows on every ray, draw both rays from the top of the object, and label P, F, C, the object and the image.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtslr-erect-mirrors",
      name: "Plane and convex mirrors: always erect",
      intuition:
        "A convex mirror spreads light out, so the reflected rays never meet in front of it. Wherever the object stands, you see a small upright picture behind the mirror. A plane mirror is upright too, only at full size.",
      definition:
        "- Wherever the object is, a **convex mirror** puts its image behind itself, somewhere **between P and F**, and that image is **virtual, erect and smaller** than the object. For an object at infinity the image is at F, highly diminished.\n" +
        "- A **plane mirror** always forms a **virtual, erect** image of the **same size**.\n" +
        "- So if your image stays erect however far you stand, the mirror is **plane or convex**. A concave mirror turns your image upside down once you stand beyond its focus.\n" +
        "- **Rear-view (wing) mirror** in vehicles is convex, for two reasons: it **always gives an erect** (though diminished) image, and it has a **wider field of view** because it curves outwards.",
      authoredExample: {
        prompt: "A driver wants a mirror that shows the traffic behind him. Which mirror should be fitted, and why? Give two reasons.",
        steps: [
          "He needs an upright image, whatever the distance of the cars behind.",
          "A convex mirror always gives an erect, diminished image.",
          "Because it curves outwards, it also shows a much wider area than a plane mirror.",
        ],
        answer: "A convex mirror: the image is always erect, and the field of view is wide",
      },
      selfCheckExample: {
        prompt: "You walk slowly backwards from a mirror. Your image first looks large and upright, then turns upside down. Which mirror is it?",
        steps: [
          "A plane or convex mirror never turns the image upside down.",
          "A concave mirror gives an erect, enlarged image only while you are between P and F.",
          "Beyond F its image becomes real and inverted.",
        ],
        answer: "A concave mirror",
      },
      practiceSet: [
        { prompt: "Can a convex mirror form a real image of a real object?", answer: "No, its image is always virtual" },
        { prompt: "Your face looks smaller and upright in a mirror. Which mirror is it?", answer: "A convex mirror" },
        { prompt: "Between which two points does a convex mirror form its image?", answer: "Between the pole P and the focus F, behind the mirror" },
      ],
      pyqExampleId: "5f069ae0-1df3-4f3b-b8d0-2d21b34340e4",
      traps: [
        {
          title: "Convex alone for always erect",
          body: "A plane mirror's image is also always erect. When a blank or a question asks for a mirror whose image stays erect at any distance, write \"plane or convex\".",
        },
        {
          title: "Only one reason for the rear-view mirror",
          body: "Two marks need two reasons: an image that is upright at every distance, and a field of view wider than a plane mirror's.",
        },
      ],
    },
  ],
};
