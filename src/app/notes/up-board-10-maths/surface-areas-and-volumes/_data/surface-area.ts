import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_SV_SURFACE_NOTE: SubtopicNote = {
  subtopicName: "Surface Area of a Combination of Solids",
  title: "Surface Area of Combined Solids: Count Only What Shows",
  oneLineDefinition:
    "The surface area of a combined solid is the sum of the surfaces you can still see and touch; faces that are glued together or covered are left out.",
  whyItMatters:
    "24 questions. The MCQs join two cubes, or put a hemisphere on a cylinder or a cone. Most written ones are six-mark problems that come back year after year: a hemisphere on a cubical block, a toy, a medicine capsule, a tent, and a cylinder with a conical cavity hollowed out of it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmsv-joined-cubes",
      name: "Cubes joined end to end",
      intuition:
        "Each cube has 6 faces. Glue two together and the two faces that touch disappear inside, so 12 faces become 10.",
      definition:
        "- Two cubes of side a joined: a cuboid \\(2a \\times a \\times a\\) with surface \\(10a^2\\) (not \\(12a^2\\)).\n" +
        "- Three in a row: \\(3a \\times a \\times a\\), surface \\(14a^2\\). Each extra cube adds \\(4a^2\\).\n" +
        "- Check with the cuboid formula \\(2(lb + bh + hl)\\).",
      formula: {
        label: "Two cubes joined",
        latex: "S = 10a^2",
      },
      authoredExample: {
        prompt: "Three cubes of side 3 cm are joined in a row. Find the surface area of the cuboid formed.",
        steps: [
          "Cuboid \\(9 \\times 3 \\times 3\\).",
          "\\(2(27 + 9 + 27) = 126\\). Check: \\(14 \\times 9 = 126\\).",
        ],
        answer: "126 cm²",
      },
      selfCheckExample: {
        prompt: "Two cubes of side 6 cm are joined end to end. Surface area?",
        steps: ["\\(10 \\times 36\\)."],
        answer: "360 cm²",
      },
      practiceSet: [
        { prompt: "Three cubes of side 2 cm in a row. Surface area?", answer: "56 cm²" },
        { prompt: "By how much does joining two cubes of side 5 cm reduce the total surface?", answer: "\\(2 \\times 25 = 50\\) cm²" },
      ],
      pyqExampleId: "2eb98893-49b3-497a-bcf3-f4509cc0e9cc",
      traps: [
        {
          title: "Adding the two cubes",
          body: "2 × 6a² = 12a² counts the two hidden faces. The answer is 10a², and it is always one of the options next to 12a².",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmsv-cube-hemisphere",
      name: "Hemisphere on a cubical block",
      intuition:
        "The hemisphere sits on the top face and hides a circle of it, but its own curved surface is twice that circle. So the net effect is to add one circle, πr².",
      definition:
        "- The greatest hemisphere has diameter equal to the side of the cube, so \\(r = \\tfrac{a}{2}\\).\n" +
        "- Surface = \\(6a^2 - \\pi r^2 + 2\\pi r^2 = 6a^2 + \\pi r^2\\).",
      formula: {
        label: "Cube with a hemisphere on top",
        latex: "S = 6a^2 + \\pi r^2",
      },
      authoredExample: {
        prompt: "A hemisphere of the greatest possible size is placed on a cube of side 10 cm. Find the surface area of the solid. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Greatest diameter = 10 cm, so r = 5 cm.",
          "\\(6 \\times 100 + \\tfrac{22}{7} \\times 25 = 600 + 78.57\\).",
        ],
        answer: "about 678.57 cm²",
      },
      selfCheckExample: {
        prompt: "A hemisphere of diameter 2.8 cm is fixed on a face of a cube of side 4 cm. Surface area of the solid?",
        steps: ["\\(6 \\times 16 + \\tfrac{22}{7} \\times 1.96 = 96 + 6.16\\)."],
        answer: "102.16 cm²",
      },
      practiceSet: [
        { prompt: "Cube of side 21 cm with the greatest hemisphere on it. Greatest diameter and surface area?", answer: "21 cm; 2646 + 346.5 = 2992.5 cm²" },
      ],
      pyqExampleId: "8cc5e9aa-8259-4413-83a3-2c7d1f1175f4",
      traps: [
        {
          title: "Adding 2πr² and stopping",
          body: "The covered circle must come off the cube's top face. 6a² + 2πr² counts it twice; the right answer is 6a² + πr².",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmsv-curved-pieces",
      name: "Toys, capsules and tents",
      intuition:
        "List the pieces from top to bottom and write each one's visible surface: a curved surface for every piece, and a flat base only where it is open to the air.",
      definition:
        "- Cone: curved \\(\\pi r l\\), with \\(l = \\sqrt{r^2 + h^2}\\).\n" +
        "- Cylinder: curved \\(2\\pi r h\\); a flat base \\(\\pi r^2\\) only if it shows.\n" +
        "- Hemisphere: curved \\(2\\pi r^2\\). Sphere: \\(4\\pi r^2\\).\n" +
        "- **Toy** (cone on hemisphere): \\(\\pi r l + 2\\pi r^2\\).\n" +
        "- **Capsule** (cylinder with a hemisphere at each end): \\(2\\pi r h + 4\\pi r^2\\), where h = whole length − 2r.\n" +
        "- **Tent** (cone on cylinder): \\(2\\pi r h + \\pi r l\\); no canvas on the floor.\n" +
        "- If a total height is given, subtract to get each piece's own height first.",
      formula: {
        label: "Add the visible curved surfaces",
        latex: "S = \\sum \\text{curved surfaces} + \\text{exposed flat faces}",
      },
      authoredExample: {
        prompt: "A toy is a cone of radius 7 cm and slant height 25 cm on a hemisphere of the same radius. Find its total surface area.",
        steps: [
          "Cone: \\(\\tfrac{22}{7} \\times 7 \\times 25 = 550\\).",
          "Hemisphere: \\(2 \\times \\tfrac{22}{7} \\times 49 = 308\\).",
          "The joined circle is inside, so add only these two.",
        ],
        answer: "858 cm²",
      },
      selfCheckExample: {
        prompt: "A solid cylinder of radius 7 cm and height 10 cm has a hemisphere of the same radius on top. Find its total surface area.",
        steps: [
          "Base \\(154\\) + curved cylinder \\(2 \\times \\tfrac{22}{7} \\times 7 \\times 10 = 440\\) + hemisphere \\(308\\).",
        ],
        answer: "902 cm²",
      },
      practiceSet: [
        { prompt: "The surface area of a sphere is 616 cm². Its radius?", answer: "7 cm" },
        { prompt: "A tent: cylinder of radius 7 m and height 3 m, with a conical top of slant height 10 m. Canvas needed?", answer: "132 + 220 = 352 m²" },
        { prompt: "A capsule 20 mm long and 6 mm across. Surface area in terms of \\(\\pi\\)?", answer: "Cylinder part 14 mm: \\(84\\pi + 36\\pi = 120\\pi\\) mm²" },
      ],
      pyqExampleId: "45804f15-1e2d-4534-9dda-37492e3453aa",
      traps: [
        {
          title: "Using the whole length for the cylinder",
          body: "In a capsule or toy, the given total length includes the hemispheres or the cone. Take the radius off each end before using h.",
        },
        {
          title: "Height for slant height",
          body: "The cone's curved surface needs l. When only the height is given, find l = √(r² + h²) first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmsv-cavity",
      name: "A cone hollowed out of a cylinder",
      intuition:
        "Cutting a conical hole out of the top takes away the top circle but opens up the inside of the cone. The outside wall and the bottom stay.",
      definition:
        "- Remaining surface = curved cylinder \\(2\\pi r h\\) + bottom \\(\\pi r^2\\) + inside of the cone \\(\\pi r l\\).\n" +
        "- The top circle is gone; do not add it.\n" +
        "- \\(l = \\sqrt{r^2 + h^2}\\); the cone has the cylinder's height and radius.",
      formula: {
        label: "Cylinder with a conical cavity",
        latex: "S = 2\\pi r h + \\pi r^2 + \\pi r l",
      },
      authoredExample: {
        prompt: "From a solid cylinder of radius 6 cm and height 8 cm a cone of the same base and height is hollowed out. Find the total surface area left, in terms of \\(\\pi\\).",
        steps: [
          "\\(l = \\sqrt{36 + 64} = 10\\).",
          "\\(2\\pi(6)(8) + \\pi(36) + \\pi(6)(10) = 96\\pi + 36\\pi + 60\\pi\\).",
        ],
        answer: "\\(192\\pi\\) cm²",
      },
      practiceSet: [
        { prompt: "Same question with radius 5 cm and height 12 cm.", answer: "\\(120\\pi + 25\\pi + 65\\pi = 210\\pi\\) cm²" },
      ],
      pyqExampleId: "901d56b7-eb34-4c32-8ded-8a4a129a8119",
      traps: [
        {
          title: "Keeping the top circle",
          body: "The cavity opens through the top face, so that circle is no longer surface. Only the bottom circle stays.",
        },
      ],
    },
  ],
};
