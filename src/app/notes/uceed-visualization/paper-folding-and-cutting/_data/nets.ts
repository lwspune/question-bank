import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_PF_NETS_NOTE: SubtopicNote = {
  subtopicName: "Nets and Developments",
  title: "Nets and Developments",
  oneLineDefinition:
    "Matching a flat net to the cube or solid it folds into, with the faces, markings and edges in the right places.",
  whyItMatters:
    "This page has 20 questions, from 2015 to 2024, 17 of them HARD. Wrong nets are built to fail in one spot only, so check faces, sizes and markings across every edge.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvpf-cube-nets",
      name: "Cube nets and marked faces",
      intuition:
        "A cube net folds so that faces two apart in a straight line become opposite. Fix one face as the base, fold its neighbours up around it, and see where every marking ends up.",
      definition:
        "- **Eleven nets:** a cube has 11 different nets of six squares; a 2 by 3 block or a row of five squares cannot fold into a cube.\n" +
        "- **Opposite faces:** in a straight row of squares, faces with one square between them are opposite. Opposite faces never touch in the folded cube.\n" +
        "- **Views of a cube:** each view shows three faces meeting at a corner, so they are neighbours. A face missing from both views is opposite one that appears.\n" +
        "- **Markings across edges:** a line, band or diagonal that crosses an edge must meet its continuation on the neighbouring face at the same point.\n" +
        "- **Two cubes from one sheet:** split the net into two sets of six and fold each separately.",
      table: {
        columns: ["Check", "How"],
        rows: [
          { cells: ["Opposite faces", "One square apart in a straight row"] },
          { cells: ["Neighbours", "Faces shown together in one view"] },
          { cells: ["Markings", "Continue across each shared edge"] },
          { cells: ["Orientation", "Track one corner of a marked face"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cross-shaped net has faces 1, 2, 3, 4 in a column, with 5 left of 2 and 6 right of 2. Which face is opposite 2?",
        steps: ["In the column 1, 2, 3, 4: faces 1 and 3 are opposite, and 2 and 4 are opposite."],
        answer: "Face 4",
      },
      practiceSet: [
        { prompt: "Can a row of five squares with one square attached fold into a cube?", answer: "No, a row of five overlaps" },
        { prompt: "Two faces appear side by side in one view of a cube. Can they be opposite?", answer: "No" },
        { prompt: "How many different nets does a cube have?", answer: "11" },
      ],
      pyqExampleId: "90ac922f-6684-4195-bb33-146ed9f979be",
      traps: [
        {
          title: "Right faces, wrong turn",
          body: "A net can put every face in the right place and still turn one marking by 90 degrees. Check the orientation of marked faces.",
        },
        {
          title: "Broken bands",
          body: "A band that should run across an edge but meets its neighbour at a different point shows the net is wrong.",
        },
        {
          title: "Opposites never touch",
          body: "If two faces you know are opposite share an edge in a net, that net is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvpf-solid-nets",
      name: "Nets of prisms and other solids",
      intuition:
        "List the faces of the solid first, with their shapes and sizes. A correct net has exactly those faces, each joined to the faces it touches on the solid, along edges of equal length.",
      definition:
        "- **Count faces:** a prism with an n-sided end has n rectangles plus 2 ends; a pyramid has n triangles plus a base.\n" +
        "- **Edge lengths:** two faces can be joined in a net only along edges of the same length.\n" +
        "- **Mirror pieces:** the two ends of a prism, and the two side profiles of an object, appear as mirror images in the net.\n" +
        "- **Unit squares:** for a solid built from cubes, count the exposed unit squares; the net must have the same number.\n" +
        "- **Curved surfaces:** a cylinder unrolls to a rectangle; a cone to a sector of a circle. A spiral cut on a cone opens it into a spiral strip.\n" +
        "- **Cut boxes:** cutting a hollow box with a plane exposes the plane's outline; each piece's net includes that new face.",
      table: {
        columns: ["Solid", "Net"],
        rows: [
          { cells: ["Triangular prism", "3 rectangles + 2 triangles"] },
          { cells: ["Square pyramid", "4 triangles + 1 square"] },
          { cells: ["Cylinder", "Rectangle + 2 circles"] },
          { cells: ["Cone", "Sector + 1 circle"] },
        ],
      },
      selfCheckExample: {
        prompt: "A hexagonal prism is unfolded. How many faces does its net have, and of what shapes?",
        steps: ["Six side faces, one for each edge of the hexagon.", "Two hexagonal ends."],
        answer: "8 faces: 6 rectangles and 2 hexagons",
      },
      practiceSet: [
        { prompt: "What shape does a cylinder's curved surface unroll into?", answer: "A rectangle" },
        { prompt: "Can a 4 cm edge be joined to a 5 cm edge in a net?", answer: "No" },
        { prompt: "How many triangles are in the net of a pentagonal pyramid?", answer: "5" },
      ],
      pyqExampleId: "fb74ea75-0bef-4e87-bd60-cd5e604242a8",
      traps: [
        {
          title: "Right faces, wrong edges",
          body: "A net with the correct set of faces still fails if one face is attached to an edge it does not touch on the solid.",
        },
        {
          title: "Sizes matter",
          body: "Look at the lengths: a rectangle that is too long or too short for its neighbour cannot fold up.",
        },
        {
          title: "Mirror, not copy",
          body: "The two ends of an irregular prism are mirror images in the net, not identical copies.",
        },
      ],
    },
  ],
};
