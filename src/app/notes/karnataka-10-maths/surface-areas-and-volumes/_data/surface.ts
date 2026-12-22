import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_SV_SURFACE_NOTE: SubtopicNote = {
  subtopicName: "Surface Area of a Combination of Solids",
  title: "Surface Area of Joined and Hollowed Solids: Count What Stays Outside",
  oneLineDefinition:
    "The surface of a combined solid is every face still open to the air: where two pieces touch, both faces vanish, and a hollow brings its own inner wall.",
  whyItMatters:
    "3 questions, each a long answer of 4 or 5 marks: a toy made of a cone on a hemisphere, with its volume as well (2023, Q38), a cylinder with a hemispherical depression at the top (2025, the OR of Q36), and a metal block with three cylindrical holes drilled into it, area and volume (2026, Q38).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmsv-toy-surface",
      name: "Pieces joined end to end: toys, rockets and capsules",
      intuition:
        "Walk round the solid piece by piece. Each piece gives its curved surface. The circle where two pieces meet is hidden inside, so it is never added.",
      definition:
        "- **Toy** (cone on a hemisphere): \\(\\pi rl + 2\\pi r^2 = \\pi r(l + 2r)\\).\n" +
        "- **Rocket or tent** (cone on a cylinder): \\(\\pi rl + 2\\pi rh\\), plus the bottom circle \\(\\pi r^2\\) only if the solid has a floor.\n" +
        "- **Capsule** (a hemisphere on each end of a cylinder): \\(2\\pi rh + 4\\pi r^2\\).\n" +
        "- A hemisphere is as tall as its radius. From a total height, take off \\(r\\) to get the cone's height.\n" +
        "- If the area of the base circle is given, \\(\\pi r^2 =\\) that area gives \\(r^2\\); take the square root for \\(r\\).",
      formula: {
        label: "Cone on a hemisphere of the same radius",
        latex: "S = \\pi rl + 2\\pi r^2, \\quad l = \\sqrt{r^2 + h^2}",
        symbols: [
          { symbol: "\\(r\\)", meaning: "common radius of the cone and the hemisphere" },
          { symbol: "\\(h\\)", meaning: "height of the cone alone" },
          { symbol: "\\(l\\)", meaning: "slant height of the cone" },
        ],
      },
      authoredExample: {
        prompt: "A solid is a cone of height 24 cm standing on a hemisphere. Both have diameter 14 cm. Find the total surface area of the solid. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Given \\(r = 7\\) cm, height of the cone \\(h = 24\\) cm.",
          "\\(l = \\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25\\) cm.",
          "Cone: \\(\\pi rl = \\tfrac{22}{7} \\times 7 \\times 25 = 550\\) cm².",
          "Hemisphere: \\(2\\pi r^2 = 2 \\times \\tfrac{22}{7} \\times 49 = 308\\) cm².",
          "The joining circle is inside, so the total surface \\(= 550 + 308 = 858\\) cm².",
        ],
        answer: "858 cm²",
      },
      selfCheckExample: {
        prompt: "A wooden rocket is a cone of radius 3 cm and height 4 cm on top of a cylinder of radius 3 cm and height 10 cm. Find the area to be painted, base included, in terms of \\(\\pi\\).",
        steps: [
          "\\(l = \\sqrt{9 + 16} = 5\\) cm, so the cone gives \\(\\pi \\times 3 \\times 5 = 15\\pi\\).",
          "Cylinder wall \\(2\\pi \\times 3 \\times 10 = 60\\pi\\); base \\(\\pi \\times 9 = 9\\pi\\).",
        ],
        answer: "\\(84\\pi\\) cm²",
      },
      practiceSet: [
        { prompt: "A capsule is a cylinder of radius 5 mm and length 8 mm with a hemisphere of radius 5 mm on each end. Find its surface area in terms of \\(\\pi\\).", answer: "\\(2\\pi rh + 4\\pi r^2 = 80\\pi + 100\\pi = 180\\pi\\) mm²" },
        { prompt: "A toy is a cone on a hemisphere, both of radius 6 cm, and the toy is 14 cm tall. Find the slant height of the cone.", answer: "Cone height \\(14 - 6 = 8\\) cm; \\(l = \\sqrt{36 + 64} = 10\\) cm" },
        { prompt: "A tent is a cylinder of radius 3 m and height 2 m with a conical top of slant height 5 m. Find the canvas needed in terms of \\(\\pi\\). There is no canvas on the floor.", answer: "\\(2\\pi \\times 3 \\times 2 + \\pi \\times 3 \\times 5 = 12\\pi + 15\\pi = 27\\pi\\) m²" },
      ],
      pyqExampleId: "09056584-236b-4327-825a-ae989b4288d8",
      traps: [
        {
          title: "The total height given to the cone",
          body: "The height of a toy runs from the tip of the cone to the bottom of the hemisphere. The cone alone is shorter by the radius. Subtract it before you find \\(l\\).",
        },
        {
          title: "Adding the circle where they join",
          body: "Where the cone sits on the hemisphere, both flat faces are hidden. Adding \\(\\pi r^2\\) there gives too big an answer.",
        },
        {
          title: "Base area taken as the radius",
          body: "When the question gives the area of the base, it is \\(\\pi r^2\\), not \\(r\\). Divide by \\(\\pi\\), then take the square root, and write \\(r = \\ldots\\) on its own line.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmsv-bowl-hollow",
      name: "A hemispherical hollow in the top of a solid",
      intuition:
        "Scoop a bowl out of the top of a cylinder. The flat top circle is gone, but a curved inside wall appears in its place. That inside wall is twice the circle it replaced, so the surface grows.",
      definition:
        "- Outer wall \\(2\\pi rh\\), bottom circle \\(\\pi r^2\\), inside of the bowl \\(2\\pi r^2\\).\n" +
        "- The top circle is not counted: the hollow has opened it.\n" +
        "- So the solid has \\(2\\pi rh + 3\\pi r^2\\), which is \\(\\pi r^2\\) more than the full cylinder.\n" +
        "- If the volume of the hollow is given, \\(\\tfrac{2}{3}\\pi r^3 =\\) that volume gives \\(r\\) first.\n" +
        "- The same rule works on a cube: take off the circle, add the bowl.",
      formula: {
        label: "Cylinder with a hemispherical depression at one end",
        latex: "S = 2\\pi rh + \\pi r^2 + 2\\pi r^2",
      },
      authoredExample: {
        prompt: "A bowl of radius 7 cm, in the shape of a hemisphere, is carved into the top of a solid cylinder of the same radius and height 20 cm. What is the total surface area now? (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Outer wall: \\(2\\pi rh = 2 \\times \\tfrac{22}{7} \\times 7 \\times 20 = 880\\) cm².",
          "Bottom circle: \\(\\pi r^2 = \\tfrac{22}{7} \\times 49 = 154\\) cm².",
          "Inside of the bowl: \\(2\\pi r^2 = 308\\) cm².",
          "Total \\(= 880 + 154 + 308 = 1342\\) cm².",
        ],
        answer: "1342 cm²",
      },
      selfCheckExample: {
        prompt: "A hemispherical hollow of diameter 10 cm is cut into one face of a wooden cube of edge 10 cm. Find the surface area of the block left, in terms of \\(\\pi\\).",
        steps: [
          "Cube: \\(6 \\times 100 = 600\\) cm². The circle cut away is \\(25\\pi\\); the bowl adds \\(2\\pi \\times 25 = 50\\pi\\).",
          "\\(600 - 25\\pi + 50\\pi\\).",
        ],
        answer: "\\(600 + 25\\pi\\) cm²",
      },
      practiceSet: [
        { prompt: "A cylinder of radius 4 cm and height 9 cm has a hemispherical hollow of radius 4 cm at one end. Is its total surface more or less than that of the full cylinder, and by how much?", answer: "More by \\(\\pi r^2 = 16\\pi\\) cm² (\\(120\\pi\\) against \\(104\\pi\\))" },
        { prompt: "A wooden cylinder 1.2 m tall with radius 20 cm has a hemispherical depression of the same radius at the top. Find its total surface area in cm², in terms of \\(\\pi\\).", answer: "\\(h = 120\\) cm: \\(4800\\pi + 400\\pi + 800\\pi = 6000\\pi\\) cm²" },
      ],
      pyqExampleId: "1e88c4a0-ed8e-4158-827f-22690181a582",
      traps: [
        {
          title: "The inside of the bowl as a flat circle",
          body: "The hollow is curved, so its surface is \\(2\\pi r^2\\). Writing \\(\\pi r^2\\) counts only the opening.",
        },
        {
          title: "Keeping the top circle",
          body: "The bowl opens through the top face, so there is no flat top any more. Count the bottom circle only.",
        },
        {
          title: "Metres and centimetres in one line",
          body: "When the height comes in metres and the radius in centimetres, change the height to centimetres (1 m is 100 cm) and only then multiply.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmsv-drilled-holes",
      name: "Cylindrical holes drilled into a block",
      intuition:
        "Drill a hole part of the way into a block. A circle goes from the top face, but the floor of the hole is a circle of the same size, so those two cancel. What is left over is the hole's wall: the surface grows by the wall, while the volume falls by the hole.",
      definition:
        "- **Volume left** \\(=\\) volume of the block \\(-\\) (number of holes) \\(\\times \\pi r^2 h\\).\n" +
        "- **Surface** of a hole that stops inside the block: top circle lost, floor circle gained, wall \\(2\\pi rh\\) gained. Net change \\(+2\\pi rh\\) for each hole.\n" +
        "- A hole that goes right through has no floor: the surface loses two circles and gains the wall.\n" +
        "- Halve the diameter first, and find one hole before you multiply by the number of holes.",
      formula: {
        label: "Block with n blind cylindrical holes",
        latex: "S = S_{\\text{block}} + n \\cdot 2\\pi rh, \\quad V = V_{\\text{block}} - n \\cdot \\pi r^2 h",
      },
      authoredExample: {
        prompt: "From a solid cuboid 20 cm by 12 cm by 9 cm, two cylindrical holes of diameter 7 cm and depth 5 cm are drilled. Find the total surface area and the volume of the block left. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Each hole: \\(r = 3.5\\) cm, \\(h = 5\\) cm.",
          "Block volume \\(= 20 \\times 12 \\times 9 = 2160\\) cm³. One hole \\(= \\tfrac{22}{7} \\times 3.5 \\times 3.5 \\times 5 = 192.5\\) cm³, two \\(= 385\\) cm³. Volume left \\(= 2160 - 385 = 1775\\) cm³.",
          "Block surface \\(= 2(240 + 108 + 180) = 1056\\) cm².",
          "Wall of one hole \\(= 2 \\times \\tfrac{22}{7} \\times 3.5 \\times 5 = 110\\) cm², two \\(= 220\\) cm². Surface \\(= 1056 + 220 = 1276\\) cm².",
        ],
        answer: "Surface 1276 cm², volume 1775 cm³",
      },
      selfCheckExample: {
        prompt: "One cylindrical hole of radius 3 cm and depth 4 cm is drilled into a face of a cube of edge 12 cm. Find the volume and the total surface area left, in terms of \\(\\pi\\).",
        steps: [
          "Hole volume \\(\\pi \\times 9 \\times 4 = 36\\pi\\); hole wall \\(2\\pi \\times 3 \\times 4 = 24\\pi\\).",
          "Cube: volume 1728 cm³, surface 864 cm².",
        ],
        answer: "Volume \\(1728 - 36\\pi\\) cm³, surface \\(864 + 24\\pi\\) cm²",
      },
      practiceSet: [
        { prompt: "A hole of radius 1 cm is bored right through a cuboid 8 cm by 8 cm by 14 cm, along its 14 cm length. By how much does the surface change, in terms of \\(\\pi\\)?", answer: "Wall \\(+28\\pi\\), two circles \\(-2\\pi\\): it grows by \\(26\\pi\\) cm²" },
        { prompt: "A wooden pen stand is a cuboid 16 cm by 9 cm by 4 cm with three conical depressions, each of radius 0.7 cm and depth 1.5 cm. Find the volume of wood left. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(576 - 3 \\times 0.77 = 573.69\\) cm³" },
      ],
      pyqExampleId: "3f5591c1-46ad-436d-bd39-c299b78717f8",
      traps: [
        {
          title: "Only subtracting the circle",
          body: "Taking \\(\\pi r^2\\) off the block's surface and stopping forgets the floor of the hole and its wall. For a hole that stops inside, the surface goes UP by \\(2\\pi rh\\).",
        },
        {
          title: "One hole counted",
          body: "When the question has several equal holes, find one hole's volume and wall, then multiply by how many holes there are.",
        },
        {
          title: "Squared and cubed units mixed",
          body: "The area answer is in cm² and the volume answer in cm³. A question that asks for both wants both units written.",
        },
      ],
    },
  ],
};
