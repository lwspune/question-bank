import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_LC_OPTICS_NOTE: SubtopicNote = {
  subtopicName: "Mirrors, Lenses and Refraction",
  title: "Mirrors, Lenses and Refraction",
  oneLineDefinition:
    "How many images two mirrors make, what curved mirrors and still water show, and how lenses and water bend light.",
  whyItMatters:
    "This page has 6 questions, from 2015 to 2026, 2 of them HARD. Each tests one property of a mirror, a lens or water, so learn the properties exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucklc-mirrors",
      name: "Plane, curved and water mirrors",
      intuition:
        "A mirror shows the scene as seen from behind the mirror. Two mirrors reflect each other's images, so the images multiply; a curved mirror squeezes or stretches the scene.",
      definition:
        "- **Two plane mirrors at angle θ:** the number of images is 360/θ minus 1 when 360/θ is even (for an object anywhere between them).\n" +
        "- **Convex mirror:** curves outward; makes a smaller, upright image and a wider view. A mirror cylinder acts as convex around its width and flat along its height, so reflections are squeezed sideways only.\n" +
        "- **Concave mirror:** curves inward; can magnify close objects.\n" +
        "- **Still water:** shows the scene as seen from a point as far below the surface as your eye is above it, so you see the undersides of things, not just the picture flipped.",
      table: {
        columns: ["Mirror", "Image"],
        rows: [
          { cells: ["Two mirrors at 60 degrees", "5 images"] },
          { cells: ["Two mirrors at 45 degrees", "7 images"] },
          { cells: ["Convex", "Smaller, upright, wide view"] },
          { cells: ["Mirror cylinder", "Squeezed across, unchanged along the axis"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two mirrors meet at 72 degrees. How many images of a coin placed between them?",
        steps: ["360 / 72 = 5, which is odd.", "For odd values with the object on the bisector the count is 360/θ minus 1."],
        answer: "4 images",
      },
      practiceSet: [
        { prompt: "How many images do two mirrors at 60 degrees make?", answer: "5" },
        { prompt: "Does a convex mirror make things look bigger or smaller?", answer: "Smaller, with a wider view" },
        { prompt: "In a reflection in a pond, do you see the top or the underside of a bridge?", answer: "The underside" },
      ],
      pyqExampleId: "3eabf4a9-7008-4d7e-87c1-9638db3c8558",
      traps: [
        {
          title: "Count images, not mirrors",
          body: "The object itself is not an image. Subtract it, which is where the minus 1 comes from.",
        },
        {
          title: "Water is not a flip",
          body: "A reflection in water is not the picture turned upside down; it shows the view from below, so hidden undersides appear.",
        },
        {
          title: "Curved one way only",
          body: "A cylinder mirror distorts across its curve but not along its straight length.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucklc-refraction-lenses",
      name: "Refraction and lenses",
      intuition:
        "Light bends when it passes between air, water and glass. That is why a pencil looks bent in water and why a curved glass of water acts like a lens.",
      definition:
        "- **Refraction:** light bends at the boundary between materials. Things under water look shallower than they are, and a straight rod looks broken at the surface.\n" +
        "- **A round glass of water:** acts as a lens across its curve, magnifying and shifting what is behind or inside it.\n" +
        "- **A bowl of water:** acts as a lens where its sides curve; lines seen through a near-upright part stay straight, lines seen through a curved part bend.\n" +
        "- **Convex lens uses:** magnifying glass, camera, projector, spectacles for long sight, microscope, telescope.\n" +
        "- **Concave lens uses:** spectacles for short sight, peepholes.",
      table: {
        columns: ["Lens", "Effect", "Uses"],
        rows: [
          { cells: ["Convex (converging)", "Brings rays together, magnifies", "Magnifier, camera, projector"] },
          { cells: ["Concave (diverging)", "Spreads rays, shrinks", "Short-sight glasses, peephole"] },
        ],
      },
      selfCheckExample: {
        prompt: "A coin lies at the bottom of a bucket of water. Does it look deeper or shallower than it really is?",
        steps: ["Light from the coin bends away from the normal as it leaves the water.", "Traced back, the rays seem to come from a higher point."],
        answer: "Shallower",
      },
      practiceSet: [
        { prompt: "Which lens is in a magnifying glass?", answer: "Convex" },
        { prompt: "Which lens corrects short sight?", answer: "Concave" },
        { prompt: "Why does a straight rod look broken at a water surface?", answer: "Light bends as it leaves the water" },
      ],
      pyqExampleId: "cdc0f05b-3d4d-4534-9485-d1698381ff7b",
      traps: [
        {
          title: "Above water is unchanged",
          body: "Only the part of an object under water is affected. The part in air looks as it did before.",
        },
        {
          title: "Shape decides the lens",
          body: "Water takes the shape of its container, so a curved container makes a lens and a flat-sided one does not magnify.",
        },
        {
          title: "Diverging cannot project",
          body: "Only a converging lens forms a real image on a screen; a concave lens cannot.",
        },
      ],
    },
  ],
};
