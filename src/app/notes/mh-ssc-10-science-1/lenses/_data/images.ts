import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_LN_IMAGES_NOTE: SubtopicNote = {
  subtopicName: "Lenses and Image Formation",
  title: "Convex and Concave Lenses: Terms and Ray Diagrams",
  oneLineDefinition:
    "A convex lens is thicker at the centre and converges parallel rays to its focus; a concave lens is thinner at the centre and diverges them; ray diagrams give the position, size and nature of the image for each position of the object.",
  whyItMatters:
    "10 questions, seven of them from board papers. The board asked whether a concave lens is converging (2019), the image of an object between F1 and O (2019), a convex lens table to complete (2022), the lens in a simple microscope and the compound microscope diagram (2024), the use of a simple microscope (2025) and the image formed by a concave lens with its power (2026). The textbook adds the lens terms figure, the same-size image and convex against concave.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-ln-terms",
      name: "Convex and concave lenses and the terms used",
      intuition:
        "A lens bends light twice, once as the ray enters and once as it leaves. A lens bulging outwards brings parallel rays together; a lens curved inwards spreads them apart.",
      definition:
        "- A **lens** is a transparent medium bound by two surfaces. Both surfaces of most lenses are parts of a sphere.\n" +
        "- **Centre of curvature (C):** the centres of the spheres whose parts form the surfaces of the lens. A lens with both surfaces spherical has two, C1 and C2.\n" +
        "- **Radius of curvature (R):** the radii R1 and R2 of those spheres.\n" +
        "- **Principal axis:** the imaginary line passing through both centres of curvature.\n" +
        "- **Optical centre (O):** the point inside the lens, on the principal axis, through which light rays pass without changing their path.\n" +
        "- **Principal focus (F):** the point on the principal axis where rays parallel to the axis meet after refraction (convex lens), or from where they appear to come (concave lens). A lens has two, F1 and F2.\n" +
        "- **Focal length (f):** the distance between the optical centre and the principal focus.",
      table: {
        columns: ["Point", "Convex (double convex) lens", "Concave (double concave) lens"],
        rows: [
          { cells: ["Surfaces", "Both puffed up outwards", "Both curved inwards"] },
          {
            cells: ["Thickness", "Thicker at the centre than at the edges", "Thinner at the centre than at the edges"],
            pyqExampleId: "6934e698-c877-4d6f-943f-83db272f47b0",
          },
          { cells: ["Rays parallel to the principal axis", "Converge to a point on the axis", "Diverge, appearing to come from a point on the axis"] },
          {
            cells: ["Name", "Converging lens", "Diverging (divergent) lens"],
            noteAmber: "Board 2019: 'A concave lens is a converging lens' is false.",
            pyqExampleId: "79095358-3add-4160-be87-aee7e7bea5ae",
          },
          { cells: ["Sign of focal length", "Positive", "Negative"] },
          { cells: ["Image formed", "Real or virtual, by position of the object", "Always virtual, erect and smaller"] },
        ],
      },
      selfCheckExample: {
        prompt: "A lens is thinner at its centre than at its edges. Name the lens and say what it does to rays parallel to its principal axis.",
        steps: [
          "Thinner at the centre means both surfaces curve inwards.",
          "Such a lens spreads the parallel rays apart after refraction.",
        ],
        answer: "Concave lens; it diverges the rays, which seem to come from its focus",
      },
      practiceSet: [
        { prompt: "Define the optical centre of a lens.", answer: "The point inside the lens on the principal axis through which rays pass without changing their path" },
        { prompt: "How many times is a ray refracted while passing through a lens?", answer: "Twice: once on entering and once on leaving the lens" },
        { prompt: "What is the line through both centres of curvature of a lens called?", answer: "The principal axis" },
      ],
      pyqExampleId: "79095358-3add-4160-be87-aee7e7bea5ae",
      traps: [
        {
          title: "Mixing up converging and diverging",
          body: "Convex converges, concave diverges. A quick check: the convex lens is the fat one in the middle, and it gathers light.",
        },
        {
          title: "A terms figure without labels",
          body: "The figure carries marks only with C1, C2, R1, R2, the principal axis, O, F1, F2 and f all marked on it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ln-convex",
      name: "Images formed by a convex lens",
      intuition:
        "Start with the object far away and walk it towards the lens. The real image on the other side grows and moves away, until the object crosses the focus and the image jumps to the object's own side as a big, upright, virtual one.",
      definition:
        "Three rules for ray diagrams of a convex lens:\n" +
        "- **Rule 1:** a ray parallel to the principal axis passes through the principal focus after refraction.\n" +
        "- **Rule 2:** a ray passing through the principal focus becomes parallel to the principal axis after refraction.\n" +
        "- **Rule 3:** a ray through the optical centre passes without changing its direction.\n" +
        "- Where two refracted rays meet is the image of that point. A point on the principal axis has its image on the axis.\n" +
        "- Only the position **between F1 and O** gives a **virtual and erect** image, on the same side as the object. This is how a simple microscope works.",
      table: {
        columns: ["Position of the object", "Position of the image", "Size of the image", "Nature of the image"],
        rows: [
          { cells: ["At infinity", "At focus F2", "Point image", "Real and inverted"] },
          { cells: ["Beyond 2F1", "Between F2 and 2F2", "Smaller", "Real and inverted"] },
          {
            cells: ["At 2F1", "At 2F2", "Same size", "Real and inverted"],
            pyqExampleId: "b8b8095b-fb63-4884-b817-178f3a5687e5",
          },
          { cells: ["Between F1 and 2F1", "Beyond 2F2", "Larger", "Real and inverted"] },
          { cells: ["At focus F1", "At infinity", "Very large", "Real and inverted"] },
          {
            cells: ["Between F1 and O", "Same side of the lens as the object", "Very large", "Virtual and erect"],
            noteAmber: "Board 2019 gave this ray diagram to complete. A simple microscope uses a convex lens this way (board 2024, 2025).",
            pyqExampleId: "349d3fc7-e9a9-4509-a91d-8a265c30a66f",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A convex lens forms a real, inverted image of the same size as the object. Where are the object and the image?",
        steps: [
          "Same size and real happens only in one row of the table.",
          "That row has the object at 2F1 and the image at 2F2.",
        ],
        answer: "Object at 2F1, image at 2F2 on the other side",
      },
      practiceSet: [
        { prompt: "Where is the image of an object at infinity formed by a convex lens?", answer: "At the focus F2, as a point image, real and inverted" },
        { prompt: "Which position of the object gives a virtual and erect image with a convex lens?", answer: "Between the focus F1 and the optical centre O" },
        { prompt: "What happens to a ray passing through the optical centre of a lens?", answer: "It passes without changing its direction" },
        { prompt: "Which lens is used in a simple microscope?", answer: "A convex lens of small focal length" },
      ],
      pyqExampleId: "ccab9a86-3eb3-4f74-832e-bcc5acc22111",
      traps: [
        {
          title: "Calling every convex lens image real",
          body: "With the object between F1 and O the image is virtual and erect, on the object's side. Every other position gives a real, inverted image.",
        },
        {
          title: "Swapping F1 and F2 in the table",
          body: "The object side carries F1 and 2F1; the image side carries F2 and 2F2. 'Beyond 2F1' for an image loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ln-concave",
      name: "Images formed by a concave lens",
      intuition:
        "A concave lens only spreads light out, so the rays never really meet. Traced backwards they seem to meet on the object's side, giving a small upright image there.",
      definition:
        "Rules for ray diagrams of a concave lens:\n" +
        "- A ray parallel to the principal axis diverges after refraction; **extended backwards** it passes through the focus F1 on the object's side.\n" +
        "- A ray passing through the focus becomes parallel to the principal axis after refraction.\n" +
        "- A ray through the optical centre goes straight on.\n" +
        "- The image is where the backward extension of the refracted ray meets the ray through O.\n" +
        "- **The image formed by a concave lens is always virtual, erect and smaller than the object.**",
      table: {
        columns: ["Position of the object", "Position of the image", "Size of the image", "Nature of the image"],
        rows: [
          { cells: ["At infinity", "On the focus F1", "Point image", "Virtual and erect"] },
          {
            cells: ["Anywhere between O and infinity", "Between O and the focus F1", "Small", "Virtual and erect"],
            noteAmber: "Board 2026 asked for this diagram, the nature of the image and the power of a concave lens.",
            pyqExampleId: "8d536b8e-b4e6-4d91-b876-b66e3419cb18",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Can a concave lens form an image on a screen? Give a reason.",
        steps: [
          "A screen catches only a real image, where rays actually meet.",
          "Rays leaving a concave lens spread apart and only seem to meet when traced back.",
        ],
        answer: "No; its image is always virtual",
      },
      practiceSet: [
        { prompt: "Where is the image formed when an object at infinity is placed before a concave lens?", answer: "On the focus F1, a point image, virtual and erect" },
        { prompt: "State the nature of every image formed by a concave lens.", answer: "Virtual, erect and smaller than the object" },
        { prompt: "On which side of a concave lens is the image formed?", answer: "On the same side as the object, between O and F1" },
      ],
      pyqExampleId: "8d536b8e-b4e6-4d91-b876-b66e3419cb18",
      traps: [
        {
          title: "Drawing the refracted ray through F2",
          body: "For a concave lens the refracted ray is extended backwards (dotted) to F1 on the object's side. Show the extension dotted in the diagram.",
        },
        {
          title: "An image larger than the object",
          body: "A concave lens never magnifies. Its image is always smaller, wherever the object is.",
        },
      ],
    },
  ],
};
