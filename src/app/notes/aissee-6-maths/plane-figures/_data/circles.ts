import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_PF_CIRCLES_NOTE: SubtopicNote = {
  subtopicName: "Circles",
  title: "Circles",
  oneLineDefinition:
    "A circle has a centre, radii, chords, diameters, arcs and sectors; the diameter is twice the radius and the longest chord, and the angles at the centre add up to 360°.",
  whyItMatters:
    "Eight of the 22 questions are on this page, all EASY. Three match the parts of a circle to their names, three ask which statements about chords, secants, the centre and the radius are true, and two use the radius and diameter or the angles of equal sectors.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6pfci-parts",
      name: "Parts of a circle",
      intuition:
        "Think of a round pizza. The middle point is the centre, a cut from the middle to the edge is a radius, a cut straight across through the middle is a diameter, and one slice is a sector.",
      definition:
        "- **Centre**: the fixed point inside, the same distance from every point of the circle.\n" +
        "- **Radius**: a line segment from the centre to the circle. **Diameter**: a line segment through the centre with both ends on the circle.\n" +
        "- **Chord**: a line segment joining any two points of the circle. A diameter is a chord that passes through the centre.\n" +
        "- **Arc**: a curved piece of the circle itself, such as the part from A to C passing through P.\n" +
        "- **Sector**: the region between **two radii** and the arc joining their ends. **Segment**: the region between a **chord** and its arc.\n" +
        "- A diameter cuts a circle into two equal halves, each a **semicircle**.",
      table: {
        columns: ["Part", "What it is"],
        rows: [
          { cells: ["Centre", "The middle point, the same distance from every point of the circle"] },
          { cells: ["Radius", "Centre to a point on the circle; half of the diameter"] },
          { cells: ["Diameter", "A chord through the centre; the longest chord"] },
          { cells: ["Chord", "A straight line segment joining two points on the circle"] },
          { cells: ["Arc", "A curved part of the circle"] },
          { cells: ["Sector", "The region between two radii and their arc"] },
          { cells: ["Segment", "The region between a chord and its arc"] },
          { cells: ["Semicircle", "Half of a circle, cut off by a diameter"] },
          { cells: ["Circumference", "The length all the way round the circle"] },
        ],
        caption: "Straight pieces: radius, diameter, chord. Curved piece: arc. Regions: sector, segment, semicircle.",
      },
      selfCheckExample: {
        prompt: "What is the region between two radii of a circle and the arc joining their ends called?",
        steps: ["Two radii and an arc make a slice shape."],
        answer: "A sector",
      },
      practiceSet: [
        { prompt: "What is a straight line segment joining any two points on a circle called?", answer: "A chord" },
        { prompt: "What is a curved piece of a circle between two of its points called?", answer: "An arc" },
        { prompt: "What is half of a circle called?", answer: "A semicircle" },
        { prompt: "What is the length all the way round a circle called?", answer: "Its circumference" },
      ],
      pyqExampleId: "e0b0af36-43a2-4b27-a961-c8ef6a080f5e",
      traps: [
        {
          title: "Mixing up a chord and an arc",
          body: "A chord is the straight segment between two points on the circle; the arc is the curved part of the circle between the same two points.",
        },
        {
          title: "Mixing up a sector and a segment",
          body: "A sector is bounded by two radii and an arc. A segment is bounded by a chord and an arc.",
        },
        {
          title: "Calling any line from the centre a diameter",
          body: "A segment from the centre to the circle is a radius. Only a segment that goes right across through the centre is a diameter.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6pfci-facts",
      name: "True and false facts about circles",
      intuition:
        "Statement questions test whether you know which way a fact goes. Every diameter is a chord, but most chords are not diameters. Get the direction right and the option falls out.",
      definition:
        "- Every diameter is a chord, but a chord is a diameter **only** if it passes through the centre.\n" +
        "- The **diameter is the longest chord** of a circle.\n" +
        "- **All radii** of a circle are equal, and **all diameters** are equal and meet at the **centre**.\n" +
        "- The centre lies in the **interior** (inside) of the circle.\n" +
        "- **Diameter = 2 × radius**, so the radius is half the diameter.\n" +
        "- A **secant** is a **line** that cuts the circle at two points. A segment with both ends on the circle is a chord, not a secant.",
      table: {
        columns: ["Statement", "True or false"],
        rows: [
          { cells: ["Every diameter is a chord.", "True"] },
          { cells: ["Every chord is a diameter.", "False"] },
          { cells: ["The diameter is the longest chord.", "True"] },
          { cells: ["All diameters of a circle meet at the centre.", "True"] },
          { cells: ["The centre lies in the interior of the circle.", "True"] },
          { cells: ["The radius is twice the diameter.", "False: the diameter is twice the radius"] },
          { cells: ["A secant is a line cutting the circle at two points.", "True"] },
          { cells: ["A segment with both ends on the circle is a secant.", "False: it is a chord"] },
        ],
      },
      selfCheckExample: {
        prompt: "True or false: a chord must pass through the centre of the circle.",
        steps: ["Only the chords through the centre are diameters; other chords miss the centre."],
        answer: "False",
      },
      practiceSet: [
        { prompt: "True or false: all radii of the same circle have the same length.", answer: "True" },
        { prompt: "At which point do all the diameters of a circle meet?", answer: "At the centre" },
        { prompt: "True or false: a line segment with both end points on a circle is called a secant.", answer: "False: it is a chord" },
        { prompt: "Which is the longest chord of a circle?", answer: "The diameter" },
      ],
      pyqExampleId: "d689d0af-66db-404c-863e-20e3badb2311",
      traps: [
        {
          title: "Turning a fact round",
          body: "\"Every diameter is a chord\" is true, but \"every chord is a diameter\" is false. Check which way the statement goes.",
        },
        {
          title: "Calling a chord a secant",
          body: "A secant is a whole line that cuts the circle at two points and goes on beyond it. A segment that stops at the circle is a chord.",
        },
        {
          title: "Doubling the wrong one",
          body: "The diameter is twice the radius. A statement saying the radius is twice the diameter is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6pfci-measure",
      name: "Radius, diameter and equal sectors",
      intuition:
        "A diameter is two radii laid end to end through the centre, so it is twice as long. And the angles around the centre make one full turn, 360°, so equal sectors share that 360° equally.",
      definition:
        "- **Diameter = 2 × radius**; **radius = diameter ÷ 2**.\n" +
        "- In a figure, a segment through the centre with both ends on the circle is a diameter; a segment from the centre to the circle is a radius.\n" +
        "- The angles at the centre add up to **360°**.\n" +
        "- **n diameters** cut a circle into **2n equal sectors** when they are evenly spread: 3 diameters make 6 sectors.\n" +
        "- **Angle of each equal sector = 360° ÷ number of sectors.**",
      formula: {
        label: "Diameter and sector angle",
        latex: "d = 2r \\qquad \\text{sector angle} = \\frac{360^\\circ}{\\text{number of equal sectors}}",
        symbols: [
          { symbol: "d", meaning: "the diameter" },
          { symbol: "r", meaning: "the radius" },
        ],
      },
      authoredExample: {
        prompt: "Four diameters divide a circle into equal sectors. How many sectors are there, and what is the angle of each?",
        steps: [
          "Each diameter crosses the whole circle, so it gives 2 radii. 4 diameters give \\(2 \\times 4 = 8\\) radii, and 8 radii make 8 sectors.",
          "Each angle \\(= 360^\\circ \\div 8 = 45^\\circ\\).",
        ],
        answer: "8 sectors of \\(45^\\circ\\) each",
      },
      selfCheckExample: {
        prompt: "The radius of a circle is 6.5 cm. Find its diameter.",
        steps: ["Diameter = 2 × radius = 2 × 6.5 cm."],
        answer: "13 cm",
      },
      practiceSet: [
        { prompt: "The diameter of a wheel is 70 cm. Find its radius.", answer: "35 cm" },
        { prompt: "Two diameters at right angles divide a circle into equal sectors. How many sectors are there and what is the angle of each?", answer: "4 sectors of 90°" },
        { prompt: "A circle is cut into 5 equal sectors. Find the angle at the centre of each sector.", answer: "72°" },
        { prompt: "A chord through the centre of a circle is 18 cm long. Find the radius.", answer: "9 cm" },
      ],
      pyqExampleId: "96bdce62-bf28-491e-b96f-5f7a6c5ad868",
      traps: [
        {
          title: "Counting sectors as diameters",
          body: "Each diameter crosses the whole circle, so 3 diameters make 6 sectors, not 3. Each angle is then 360° ÷ 6 = 60°.",
        },
        {
          title: "Using 180° for the full turn",
          body: "The angles round the centre make 360°. 180° is the angle on one side of a diameter.",
        },
        {
          title: "Doubling when you should halve",
          body: "From a diameter of 8 cm the radius is 4 cm. Halve the diameter to get the radius; double the radius to get the diameter.",
        },
      ],
    },
  ],
};
