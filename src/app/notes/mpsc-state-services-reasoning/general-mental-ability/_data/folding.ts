import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_MN_FOLDING_NOTE: SubtopicNote = {
  subtopicName: "Folding, Cubes and Figure Counting",
  title: "Folding, Cubes and Figure Counting",
  oneLineDefinition:
    "Reflect every mark in the fold line, keep the order of faces round each corner of a folded net, count cubes layer by layer, and add angles to 180° along lines and in triangles.",
  whyItMatters:
    "Ten questions in the bank: six fold a transparent sheet or a card, and four count cubes and tiles, turn block objects or find an angle in a figure.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsmnfo-fold",
      name: "Folding sheets and nets",
      intuition:
        "Folding a clear sheet reflects one half onto the other, so marks flip but keep their distance from the fold. Folding a net into a solid keeps the order of faces round each corner.",
      definition:
        "1. **Transparent sheet:** the folded part is reflected in the fold line and lies over the rest; marks on both parts show.\n" +
        "2. A reflected mark stays the same distance from the fold, on the other side; arrows and letters come out flipped.\n" +
        "3. **Net into a solid:** faces that share an edge in the net meet along it. In a pyramid of four triangles, every two faces touch.\n" +
        "4. **Corner views:** round each corner the faces keep a fixed clockwise order. A view with that order reversed is a mirror image and cannot occur.\n" +
        "- **Cube nets:** in a straight row of four squares, the first is opposite the third and the second opposite the fourth.",
      authoredExample: {
        prompt: "A transparent square sheet has a dot near its top-right corner. It is folded along the vertical middle line, right half onto the left. Where does the dot appear?",
        steps: [
          "The right half is reflected onto the left half.",
          "The dot keeps its height and its distance from the fold.",
        ],
        answer: "Near the top-left corner",
      },
      selfCheckExample: {
        prompt: "A clear sheet has the letter 'b' on its right half and is folded right onto left. How does the letter look?",
        steps: ["Reflection in a vertical line flips 'b' left to right."],
        answer: "Like 'd'",
      },
      practiceSet: [
        { prompt: "A cube net is a row of four squares, with one square above and one below the second square. Which face is opposite the first square of the row?", answer: "The third square", method: "In a row of four, alternate squares are opposite." },
      ],
      pyqExampleId: "aa98b518-c38e-4106-a4f9-b5057b7608b2",
      traps: [
        {
          title: "Forgetting the flip",
          body: "A fold reflects, it does not slide. A mark that was on the right edge lands on the left edge of the folded sheet, facing the other way.",
        },
        {
          title: "Reading a view the wrong way round",
          body: "Two views can show the same three faces in mirrored order. Read each one clockwise from the same face before you compare.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsmnfo-solid",
      name: "Cubes, tiles, block turns and angles",
      intuition:
        "Count solids layer by layer, measure tiles in the smallest tile, and find angles from 180° on a line and in a triangle.",
      definition:
        "1. **Counting cubes:** count each layer from the top down, including hidden cubes that must hold up the ones above.\n" +
        "2. **Painted cube of side n** cut into unit cubes: 8 have three painted faces, 12(n − 2) two, 6(n − 2)² one, and (n − 2)³ none.\n" +
        "3. **Tiled areas:** write every tile in units of the smallest one, then add.\n" +
        "4. **Angles:** angles on a straight line add to 180°, the angles of a triangle add to 180°, and vertically opposite angles are equal.\n" +
        "- **Turning a block:** follow one face that stands out through each turn.",
      authoredExample: {
        prompt: "A cube of side 4 is painted and cut into unit cubes. How many have exactly two faces painted?",
        steps: [
          "Two painted faces lie along the edges, away from the corners: n − 2 = 2 on each edge.",
          "12 edges × 2.",
        ],
        answer: "24",
      },
      selfCheckExample: {
        prompt: "A painted cube of side 5 is cut into unit cubes. How many have no painted face?",
        steps: ["(5 − 2)³."],
        answer: "27",
      },
      practiceSet: [
        { prompt: "Three angles together make a straight line. Two are 50° and 60°. Find the third.", answer: "70°", method: "180° − 110°." },
        { prompt: "A floor has 6 small tiles and 3 large tiles; a large tile has twice a small tile's area. Compare the large-tile area with the small-tile area.", answer: "1 : 1", method: "3 × 2 = 6 small units against 6." },
      ],
      pyqExampleId: "bc7981a3-120b-4d10-b1c0-f03bf5a9486d",
      traps: [
        {
          title: "Missing hidden cubes",
          body: "A cube seen on the top layer needs cubes beneath it. Count those too, layer by layer.",
        },
        {
          title: "360° used on a line",
          body: "Angles on one side of a straight line add to 180°. Use 360° only for all the angles round a point.",
        },
      ],
    },
  ],
};
