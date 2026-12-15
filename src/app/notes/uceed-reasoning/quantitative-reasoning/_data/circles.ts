import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_AL_QR_CIRCLES_NOTE: SubtopicNote = {
  subtopicName: "Circles and Curved Areas",
  title: "Circles and Curved Areas",
  oneLineDefinition:
    "Areas of regions bounded by arcs, circles drawn inside or around squares, triangles and rectangles, and chords, rings and running tracks.",
  whyItMatters:
    "This page has 16 questions, from 2016 to 2025, 12 of them MODERATE and 4 HARD. They come back to a few relations between a circle and the shape around or inside it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucaqr-circle-area",
      name: "Areas with arcs and circles",
      intuition:
        "A shaded region with curved edges is usually a square or triangle with circle parts added or removed. Cut the figure into quarters or symmetric parts, find one, and multiply.",
      definition:
        "- **Circle:** area πr², circumference 2πr. A quarter circle has area πr²/4.\n" +
        "- **Petal (lens) between two quarter circles in a square of side a:** area (π/2 minus 1) a².\n" +
        "- **Region between three touching circles of radius r:** the equilateral triangle joining their centres (side 2r) minus three sixths of a circle.\n" +
        "- **Moving curved parts:** a bulge added on one side and an equal bite on the other cancel; slide the parts to make a simple shape.\n" +
        "- **Square around a circle around a square:** each step halves the area.\n" +
        "- **Rings in a chain:** each link adds its length minus the overlap with the next.",
      table: {
        columns: ["Region", "Area"],
        rows: [
          { cells: ["Circle, radius r", "πr²"] },
          { cells: ["Quarter circle", "πr²/4"] },
          { cells: ["Square minus inscribed circle, side 2r", "(4 minus π) r²"] },
          { cells: ["Lens in a square of side a", "(π/2 minus 1) a²"] },
        ],
      },
      selfCheckExample: {
        prompt: "A circle sits inside a square of side 10, touching all four sides. What area is left in the corners?",
        steps: ["Square area 100; circle radius 5, area 25π, about 78.5.", "100 minus 78.5."],
        answer: "About 21.5",
      },
      practiceSet: [
        { prompt: "A square is drawn inside a circle, and the circle inside a bigger square. Ratio of the small square's area to the big one's?", answer: "1 : 2" },
        { prompt: "Circumference of a circle of radius 7 (π = 22/7)?", answer: "44" },
        { prompt: "Area of a quarter circle of radius 4 (in terms of π)?", answer: "4π" },
      ],
      pyqExampleId: "ef5bb2f4-6e23-482e-b7dd-c92e76319a65",
      traps: [
        {
          title: "Radius or diameter",
          body: "Figures often give a diameter or a side. Halve it before using πr².",
        },
        {
          title: "Slide before you integrate",
          body: "Many curved regions rearrange into a square or triangle. Look for equal bulges and bites before calculating arcs.",
        },
        {
          title: "Count the symmetric parts",
          body: "After finding one part, multiply by the number of identical parts. Check the count on the figure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucaqr-inscribed",
      name: "Shapes inside and around circles",
      intuition:
        "When a shape sits inside a circle, its farthest points touch the circle; when a circle sits inside a shape, it touches every side. That single contact fact links their sizes.",
      definition:
        "- **Rectangle in a circle:** its diagonal is the circle's diameter.\n" +
        "- **Square in a circle of radius r:** side r√2. **Circle in a square:** radius half the side.\n" +
        "- **Equilateral triangle:** circumradius is twice the inradius. A circle inscribed in one triangle and around a smaller one links them by a factor of 2.\n" +
        "- **Shortest chord through a point P inside a circle:** perpendicular to the radius through P; half its length is √(r² minus d²).\n" +
        "- **Running tracks:** on a bend, an outer lane is longer by 2π times the lane width for a full circle, so starts are staggered.\n" +
        "- **Spheres:** the centres of touching spheres are a diameter apart.",
      table: {
        columns: ["Figure", "Key length"],
        rows: [
          { cells: ["Rectangle in circle", "Diagonal = diameter"] },
          { cells: ["Square in circle, radius r", "Side r√2"] },
          { cells: ["Circle in square, side a", "Radius a/2"] },
          { cells: ["Equilateral triangle", "Circumradius = 2 times inradius"] },
        ],
      },
      selfCheckExample: {
        prompt: "A rectangle 6 by 8 sits inside a circle with all four corners on it. What is the circle's radius?",
        steps: ["The diagonal is the diameter: √(36 + 64) = 10.", "Radius is half of that."],
        answer: "5",
      },
      practiceSet: [
        { prompt: "A point is 3 cm from the centre of a circle of radius 5. Length of the shortest chord through it?", answer: "8 cm" },
        { prompt: "Side of a square inside a circle of radius 10?", answer: "10√2, about 14.1" },
        { prompt: "An equilateral triangle's inradius is 4. Its circumradius?", answer: "8" },
      ],
      pyqExampleId: "5df367da-8623-4fa5-8de2-a2562f5905c3",
      traps: [
        {
          title: "Which circle",
          body: "Inscribed (inside, touching sides) and circumscribed (outside, through corners) give different radii. Read which one is drawn.",
        },
        {
          title: "Shortest, not longest",
          body: "The longest chord through a point is the diameter; the shortest is perpendicular to the radius there.",
        },
        {
          title: "Lane width counts",
          body: "Outer lanes on a curved track are longer. A fair start moves the outer runners forward.",
        },
      ],
    },
  ],
};
