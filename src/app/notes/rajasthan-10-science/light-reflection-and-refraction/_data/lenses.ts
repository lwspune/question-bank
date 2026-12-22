import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LR_LENSES_NOTE: SubtopicNote = {
  subtopicName: "Spherical Lenses and Image Formation",
  title: "Spherical Lenses: Convex and Concave",
  oneLineDefinition:
    "A convex lens is thicker in the middle and brings rays together; a concave lens is thicker at the edges and spreads them out; the optical centre, principal axis and two foci name its parts, and a concave lens always gives a virtual, erect, smaller image.",
  whyItMatters:
    "1 question, a 2023 written answer in two parts: define the magnification of a lens and name the mirror used as a rear-view mirror in vehicles. Learn the parts of a lens and how its images differ from a mirror's.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtslr-lens-kinds",
      name: "Convex and concave lenses and their parts",
      intuition:
        "Hold a reading glass in sunlight and it gathers the light into a bright spot: it is convex. A lens that makes print look smaller spreads light out: it is concave.",
      definition:
        "- A **lens** is a transparent material bound by two surfaces, at least one of them spherical.\n" +
        "- **Convex (double convex) lens:** both surfaces bulge outwards; it is **thicker at the middle**. It **converges** light, so it is a **converging lens**.\n" +
        "- **Concave (double concave) lens:** both surfaces curve inwards; it is **thicker at the edges**. It **diverges** light, so it is a **diverging lens**.\n" +
        "- **Optical centre (O):** the central point of the lens. A ray through it goes on **without bending**.\n" +
        "- **Principal axis:** the line through the two centres of curvature. A lens has **two foci**, F₁ and F₂, one on each side.\n" +
        "- **Magnification of a lens:** the ratio of the height of the image to the height of the object, m = h′/h = v/u.\n" +
        "- A **concave lens** always gives a **virtual, erect and diminished** image, wherever the object is.",
      table: {
        columns: ["Point", "Convex lens", "Concave lens"],
        rows: [
          { cells: ["Shape", "Thicker at the middle", "Thicker at the edges"] },
          { cells: ["Action on light", "Converges", "Diverges"] },
          { cells: ["Sign of f", "Positive", "Negative"] },
          { cells: ["Image", "Real or virtual, by object position", "Always virtual, erect, diminished"] },
        ],
      },
      practiceSet: [
        { prompt: "What happens to a ray passing through the optical centre of a lens?", answer: "It goes through without any bending" },
        { prompt: "Which lens is called a diverging lens?", answer: "A concave lens" },
        { prompt: "What kind of image does a concave lens always form?", answer: "Virtual, erect and diminished" },
      ],
      pyqExampleId: "5d285c70-da30-443f-9322-b0cd3ea045cf",
      traps: [
        {
          title: "A mirror answer for a lens question",
          body: "This paper mixes mirrors and lenses inside one question. Read each part: the rear-view MIRROR is convex, while the magnification asked is that of a LENS, m = v/u.",
        },
        {
          title: "One focus for a lens",
          body: "Light can pass through a lens from either side, so a lens has TWO principal foci, F₁ and F₂, one on each side.",
        },
      ],
    },
  ],
};
