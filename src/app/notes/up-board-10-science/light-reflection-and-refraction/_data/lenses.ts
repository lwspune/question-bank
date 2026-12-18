import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LR_LENSES_NOTE: SubtopicNote = {
  subtopicName: "Spherical Lenses and Image Formation",
  title: "Spherical Lenses: Convex and Concave Images",
  oneLineDefinition:
    "A convex lens bends light inwards and forms real images, or a magnified virtual one when the object is inside its focus; a concave lens spreads light out and always forms a virtual, erect, diminished image.",
  whyItMatters:
    "13 questions. Eight are MCQs on where to put the object for a magnified or virtual image, which lens reads small print, and what a negative focal length means. The written ones are ray diagrams for both lenses and the uses of a convex lens.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utslr-lens-terms",
      name: "Lens terms and the rules for drawing rays",
      intuition:
        "A convex lens is thick in the middle and squeezes parallel rays together to a point. A concave lens is thin in the middle and fans them out, so they only seem to come from a point. Lenses send light through; mirrors send it back.",
      definition:
        "- **Convex (converging) lens:** thicker at the middle than at the edges. **Concave (diverging) lens:** thinner at the middle.\n" +
        "- **Optical centre (O):** the centre of the lens; a ray through it goes straight on. A lens has **two foci**, \\(F_1\\) and \\(F_2\\), one on each side, and points \\(2F_1\\), \\(2F_2\\) at twice the focal length.\n" +
        "- Rule 1: a ray parallel to the axis passes through \\(F_2\\) after refraction (convex), or seems to come from \\(F_1\\) (concave).\n" +
        "- Rule 2: a ray through \\(F_1\\) (convex), or heading for \\(F_2\\) (concave), comes out parallel to the axis.\n" +
        "- Rule 3: a ray through the optical centre goes on **without deviation**.\n" +
        "- **Signs:** a convex lens has **f positive**, a concave lens **f negative**. A concave mirror also has f negative.\n" +
        "- **Uses of a convex lens:** magnifying glass, spectacles for long sight, cameras, microscopes and telescopes.",
      formula: {
        label: "Sign of the focal length",
        latex: "f > 0 \\text{ convex lens} \\qquad f < 0 \\text{ concave lens}",
      },
      authoredExample: {
        prompt: "A mirror has focal length +20 cm and a lens has focal length +20 cm. What kind is each?",
        steps: [
          "A positive focal length for a mirror means its focus is behind it: a convex mirror.",
          "A positive focal length for a lens means it converges light: a convex lens.",
          "So both are convex.",
        ],
        answer: "Convex mirror and convex lens",
      },
      practiceSet: [
        { prompt: "Which lens is thicker at the middle than at the edges?", answer: "Convex lens" },
        { prompt: "How does a ray through the optical centre of a lens travel?", answer: "Straight on, without deviation" },
        { prompt: "Parallel rays strike a surface and come back spreading out. Is the surface a lens or a mirror?", answer: "A mirror (a convex mirror), because the light comes back" },
      ],
      pyqExampleId: "8b7e9af8-08e9-425c-8c4e-6a62c50001ac",
      traps: [
        {
          title: "Light coming back from a lens",
          body: "A lens lets light through to the other side. If the rays return to the side they came from, the surface is a mirror.",
        },
        {
          title: "Convex lens like a convex mirror",
          body: "A convex lens converges light and has f positive; a convex mirror diverges light and also has f positive. Learn the sign separately for each.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslr-convex-lens-images",
      name: "Images formed by a convex lens",
      intuition:
        "A convex lens behaves like a concave mirror turned see-through. Bring the object in from far away and the real, inverted image grows as it moves out on the other side, until the object crosses the focus. Then the image flips into a large upright one on the object's own side: a magnifying glass.",
      definition:
        "- Object **beyond \\(F_1\\)**: image **real and inverted**, on the other side of the lens.\n" +
        "- Object **at \\(2F_1\\)**: image at \\(2F_2\\), same size.\n" +
        "- Object **between \\(F_1\\) and \\(2F_1\\)**: image beyond \\(2F_2\\), **real, inverted and magnified**.\n" +
        "- Object **between O and \\(F_1\\)**: image on the **same side** as the object, **virtual, erect and magnified**. This is how a **magnifying glass** works.\n" +
        "- For reading small print, a convex lens of **short focal length** gives more magnification.",
      table: {
        columns: ["Position of object", "Position of image", "Size of image", "Nature of image"],
        rows: [
          { cells: ["At infinity", "At F2", "Highly diminished, point-sized", "Real and inverted"] },
          { cells: ["Beyond 2F1", "Between F2 and 2F2", "Diminished", "Real and inverted"] },
          { cells: ["At 2F1", "At 2F2", "Same size", "Real and inverted"] },
          { cells: ["Between F1 and 2F1", "Beyond 2F2", "Enlarged", "Real and inverted"] },
          { cells: ["At F1", "At infinity", "Highly enlarged", "Real and inverted"] },
          { cells: ["Between O and F1", "Same side as the object", "Enlarged", "Virtual and erect"] },
        ],
      },
      practiceSet: [
        { prompt: "Where must an object be placed before a convex lens to get an image of the same size?", answer: "At 2F1" },
        { prompt: "Why is a convex lens of focal length 5 cm better than one of 25 cm as a reading glass?", answer: "The shorter focal length gives more magnification" },
        { prompt: "An object is at the focus of a convex lens. Where is the image?", answer: "At infinity" },
      ],
      pyqExampleId: "faac0e5a-df12-49e4-9cbf-a82ffef83ef8",
      traps: [
        {
          title: "Every convex-lens image is real",
          body: "Not when the object is between O and F1. That case gives a virtual, erect, magnified image on the object's side.",
        },
        {
          title: "Rays drawn without arrows",
          body: "In a ray diagram, put arrows on every ray, draw both from the top of the object, and label O, F1, F2, 2F1 and 2F2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utslr-concave-lens-images",
      name: "Images formed by a concave lens",
      intuition:
        "A concave lens can only spread light out, so the rays never meet on the far side. Wherever the object is, you see a small, upright image on the object's own side, tucked between the focus and the lens.",
      definition:
        "- Object **at infinity**: image at \\(F_1\\), virtual, erect and highly diminished.\n" +
        "- Object **anywhere between infinity and O**: image **between \\(F_1\\) and O**, on the same side as the object, **virtual, erect and diminished**.\n" +
        "- So a concave lens, like a convex mirror, always gives a virtual, erect, smaller image.\n" +
        "- **Ray diagram:** draw a ray from the top of the object parallel to the axis; after the lens it spreads out as if from \\(F_1\\) (draw that backward line dotted). Draw a second ray straight through O. The image top is where the dotted line meets the second ray.",
      formula: {
        label: "Concave lens, any object",
        latex: "\\text{Image: between } F_1 \\text{ and O, same side; virtual, erect, diminished}",
      },
      authoredExample: {
        prompt: "An object is moved from far away towards a concave lens. How does its image change?",
        steps: [
          "The image always stays between F1 and the optical centre, on the object's side.",
          "As the object comes nearer, the image moves from F1 towards O.",
          "It grows a little but stays smaller than the object, and always virtual and erect.",
        ],
        answer: "It moves from F1 towards O and grows, but stays virtual, erect and diminished",
      },
      practiceSet: [
        { prompt: "Can a concave lens form a real image of a real object?", answer: "No, its image is always virtual" },
        { prompt: "Between which two points does a concave lens form its image?", answer: "Between the focus F1 and the optical centre O" },
        { prompt: "Which lens is used to see an erect, virtual, smaller image?", answer: "A concave lens" },
      ],
      pyqExampleId: "bea6336c-f400-475b-aa60-9c4211a64d54",
      traps: [
        {
          title: "Solid lines for the backward rays",
          body: "The refracted rays only seem to come from F1. Draw their backward extensions dotted, and the image with a dotted outline, to show it is virtual.",
        },
      ],
    },
  ],
};
