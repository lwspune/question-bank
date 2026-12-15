import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_MR_CUTTING_NOTE: SubtopicNote = {
  subtopicName: "Cutting, Merging and Revolving Solids",
  title: "Cutting, Merging and Revolving Solids",
  oneLineDefinition:
    "Cross-sections of solids, how many small cubes a plane cuts, painted cubes, solids merged or intersected, and solids made by revolving a flat shape.",
  whyItMatters:
    "This page has 16 questions, from 2015 to 2025, 8 of them HARD. Each one turns on picturing a new shape from an old one: a slice, an overlap or a spin.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvmr-cuts-sections",
      name: "Cuts, cross-sections and painted cubes",
      intuition:
        "A flat cut through a solid leaves a flat face whose number of sides equals the number of faces the plane crosses. For a cube built of small cubes, a cut or a coat of paint is counted layer by layer.",
      definition:
        "- **Sides of a section:** a plane crossing k faces of a solid makes a k-sided section.\n" +
        "- **Cube sections:** a plane through a cube can give a triangle, a quadrilateral, a pentagon or a hexagon; it cannot give more than six sides.\n" +
        "- **Regular hexagon in a cube:** a plane through the midpoints of six edges, at right angles to a main diagonal.\n" +
        "- **Small cubes cut by a plane:** go layer by layer and count the small cubes the plane passes through inside each layer.\n" +
        "- **Painted cube of n by n by n, all faces painted:** 3 faces painted: 8; 2 faces: 12(n − 2); 1 face: 6(n − 2)²; none: (n − 2)³.\n" +
        "- **Partly painted cubes:** count only the faces actually painted, from the views given.\n" +
        "- **Triangles from points:** count all choices of 3 points, then subtract sets of 3 that lie on one line.",
      table: {
        columns: ["Small cubes with", "n by n by n cube, all faces painted"],
        rows: [
          { cells: ["3 painted faces", "8 (corners)"] },
          { cells: ["2 painted faces", "12(n − 2) (edges)"] },
          { cells: ["1 painted face", "6(n − 2)² (face centres)"] },
          { cells: ["No paint", "(n − 2)³ (inside)"] },
        ],
      },
      selfCheckExample: {
        prompt: "A 3 by 3 by 3 cube is painted on all faces and cut into 27 small cubes. How many small cubes have exactly one painted face?",
        steps: ["6(n − 2)² with n = 3.", "6 × 1 = 6."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "How many sides can a plane section of a cube have at most?", answer: "6" },
        { prompt: "A 5 by 5 by 5 painted cube: how many small cubes have no paint?", answer: "27" },
        { prompt: "How many triangles do 5 points make, no three on a line?", answer: "10" },
      ],
      pyqExampleId: "817c875c-4612-4c67-8457-d4412f7251fe",
      traps: [
        {
          title: "Touching is not cutting",
          body: "A plane passing only along a small cube's edge or corner does not cut it. Count cubes it passes through inside.",
        },
        {
          title: "Painted on all sides?",
          body: "The painted-cube formulas assume every face is painted. With some faces bare, count from the views.",
        },
        {
          title: "Points on a line",
          body: "Three points on one straight line make no triangle. Subtract them from the total.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvmr-merge-revolve",
      name: "Merging, intersecting and revolving",
      intuition:
        "Merging keeps everything in either solid; intersecting keeps only what is in both. Revolving a flat shape round an axis sweeps each point into a circle, so every part of the outline becomes a ring, a disc, a cone or a tube.",
      definition:
        "- **Union (merge):** all of both solids; inner faces vanish.\n" +
        "- **Intersection:** only the space inside both; its faces come from both solids.\n" +
        "- **Removing one solid from another:** what is left is the first solid with the second's shape hollowed out.\n" +
        "- **Revolving a shape:** a line parallel to the axis makes a cylinder wall; a line at an angle makes a cone; a line at right angles makes a flat ring; a point on the axis stays a point.\n" +
        "- **Away from the axis:** any part of the shape not touching the axis leaves a hole through the middle.\n" +
        "- **Cloning round an axis:** copies placed at equal angles (three at 120 degrees) form a symmetric group.\n" +
        "- **Which operations made a form:** list the changes you can see (cut, taper, bend, twist) and match the set.",
      table: {
        columns: ["Part of the flat shape", "After revolving"],
        rows: [
          { cells: ["Line parallel to the axis", "Cylinder wall"] },
          { cells: ["Slanted line", "Cone surface"] },
          { cells: ["Line at right angles to the axis", "Flat ring or disc"] },
          { cells: ["Semicircle with its ends on the axis", "Sphere"] },
        ],
      },
      selfCheckExample: {
        prompt: "A rectangle touches the axis along one of its long sides and is revolved 360 degrees. What solid is made?",
        steps: ["The far long side, parallel to the axis, makes a cylinder wall.", "The short sides make flat discs at the ends."],
        answer: "A solid cylinder",
      },
      practiceSet: [
        { prompt: "A right triangle with one leg on the axis is revolved. What solid?", answer: "A cone" },
        { prompt: "A rectangle a little away from the axis is revolved. What solid?", answer: "A tube (a cylinder with a hole)" },
        { prompt: "Two equal spheres overlap. What shape is their intersection?", answer: "A lens shape, two caps joined" },
      ],
      pyqExampleId: "ec26195f-a496-4034-bb88-e831cdd337d5",
      traps: [
        {
          title: "Gaps from the axis",
          body: "If any part of the shape stands away from the axis, the solid has a hole there. Check where the shape meets the axis.",
        },
        {
          title: "Sharp or rounded",
          body: "A corner in the flat shape becomes a sharp circular edge; a curve becomes a rounded one. Match edges exactly.",
        },
        {
          title: "Union or intersection",
          body: "Read whether the question keeps everything, only the common part, or removes one solid. They give very different shapes.",
        },
      ],
    },
  ],
};
