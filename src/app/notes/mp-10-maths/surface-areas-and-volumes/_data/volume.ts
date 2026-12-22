import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_SV_VOLUME_NOTE: SubtopicNote = {
  subtopicName: "Volume of a Combination of Solids",
  title: "Volume of Combined Solids: Add the Parts, Take Away the Hollows",
  oneLineDefinition:
    "The volume of a solid made of pieces is the sum of the pieces' volumes, and the volume left after a hollow is cut is the big volume minus the hollow.",
  whyItMatters:
    "3 questions, each the OR choice of a written question: a cone standing on a hemisphere (2023), a wooden pen stand with conical depressions (2024) and a juice glass with a raised hemispherical bottom (2025). All three are NCERT book questions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmsv-add-volumes",
      name: "Adding the volumes of joined pieces",
      intuition:
        "Unlike surface area, nothing is hidden when solids are joined: every bit of space inside each piece is still inside the whole. So the volumes simply add.",
      definition:
        "- Name the pieces and write each volume with its own height.\n" +
        "- A hemisphere's height is its radius, so a total height is shared out before you use it.\n" +
        "- Volume needs the vertical height. If only the slant height is given, use \\(h = \\sqrt{l^2 - r^2}\\).\n" +
        "- In terms of \\(\\pi\\), keep \\(\\pi\\) outside and add the numbers in front of it.",
      formula: {
        label: "Cone on a hemisphere of the same radius",
        latex: "V = \\tfrac{1}{3}\\pi r^2 h + \\tfrac{2}{3}\\pi r^3",
      },
      authoredExample: {
        prompt: "A cone of radius 3 cm and height 5 cm stands on a hemisphere of radius 3 cm. Find the volume of the solid in terms of \\(\\pi\\).",
        steps: [
          "Cone: \\(\\tfrac{1}{3}\\pi \\times 9 \\times 5 = 15\\pi\\) cm³.",
          "Hemisphere: \\(\\tfrac{2}{3}\\pi \\times 27 = 18\\pi\\) cm³.",
          "Total \\(= 15\\pi + 18\\pi\\).",
        ],
        answer: "\\(33\\pi\\) cm³",
      },
      selfCheckExample: {
        prompt: "A cone of height 3 cm sits on top of a cylinder of height 9 cm; both have radius 2 cm. Find the volume in terms of \\(\\pi\\).",
        steps: ["Cylinder \\(\\pi \\times 4 \\times 9 = 36\\pi\\); cone \\(\\tfrac{1}{3}\\pi \\times 4 \\times 3 = 4\\pi\\)."],
        answer: "\\(40\\pi\\) cm³",
      },
      practiceSet: [
        { prompt: "A solid is a cylinder of radius 3 cm and length 7 cm with a hemisphere of radius 3 cm on each end. Find its volume in terms of \\(\\pi\\).", answer: "Cylinder \\(63\\pi\\) + two hemispheres (one sphere) \\(36\\pi\\) = \\(99\\pi\\) cm³" },
        { prompt: "A toy is a cone on a hemisphere, both of radius 2 cm. The whole toy is 6 cm tall. Find its volume in terms of \\(\\pi\\).", answer: "Cone height \\(6 - 2 = 4\\) cm: \\(\\tfrac{16}{3}\\pi + \\tfrac{16}{3}\\pi = \\tfrac{32}{3}\\pi\\) cm³" },
      ],
      pyqExampleId: "5c3f0b11-412c-4ad0-97ab-be9604b0acc7",
      traps: [
        {
          title: "Whole height given to the cone",
          body: "If the full toy is a given height tall, the cone is shorter by the hemisphere's radius. Subtract before you use \\(\\tfrac{1}{3}\\pi r^2 h\\).",
        },
        {
          title: "Slant height in a volume",
          body: "\\(\\tfrac{1}{3}\\pi r^2 h\\) needs the vertical height. Putting \\(l\\) in its place gives a volume that is too big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmsv-take-away",
      name: "Volume left after a hollow is taken out",
      intuition:
        "A hole holds no wood and no juice. Find the volume of the full outer shape, then take away every hollow or raised part that eats into it.",
      definition:
        "- Volume left \\(=\\) volume of the outer solid \\(-\\) volume of each part removed.\n" +
        "- Count the hollows: several equal depressions are one volume times their number.\n" +
        "- A glass with a raised bottom: the **apparent** capacity is the full cylinder, the **actual** capacity is the cylinder less the raised part.\n" +
        "- A cone cut from a cylinder of the same base and height takes one-third, so two-thirds is left.",
      formula: {
        label: "What is left",
        latex: "V_{\\text{left}} = V_{\\text{outer}} - V_{\\text{removed}}",
      },
      authoredExample: {
        prompt: "A cylindrical tin of radius 7 cm and height 20 cm is full of water. A solid cone of radius 7 cm and height 9 cm is lowered in until it is fully under water. How much water is left in the tin? (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Tin: \\(\\pi r^2 h = \\tfrac{22}{7} \\times 49 \\times 20 = 3080\\) cm³.",
          "Cone: \\(\\tfrac{1}{3} \\times \\tfrac{22}{7} \\times 49 \\times 9 = 462\\) cm³.",
          "Water left \\(= 3080 - 462\\).",
        ],
        answer: "2618 cm³",
      },
      selfCheckExample: {
        prompt: "A glass has inner radius 3 cm and height 12 cm, but its bottom has a raised hemisphere of radius 3 cm. Find its apparent and actual capacity. (\\(\\pi = 3.14\\))",
        steps: [
          "Apparent \\(= 3.14 \\times 9 \\times 12 = 339.12\\) cm³.",
          "Raised part \\(= \\tfrac{2}{3} \\times 3.14 \\times 27 = 56.52\\) cm³.",
        ],
        answer: "Apparent 339.12 cm³, actual 282.6 cm³",
      },
      practiceSet: [
        { prompt: "The largest cone is cut from a wooden cube of side 6 cm. Find the volume of wood left. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "Cone \\(r = 3\\), \\(h = 6\\): \\(18\\pi\\). Left \\(216-18\\pi \\approx 159.43\\) cm³" },
        { prompt: "A cone of the same base and height is cut from a cylinder of volume 1260 cm³. What volume is left?", answer: "\\(\\tfrac{2}{3} \\times 1260 = 840\\) cm³" },
      ],
      pyqExampleId: "e19da600-678d-45cb-862b-60a6d8585acc",
      traps: [
        {
          title: "Taking away one hollow only",
          body: "When a block has several equal depressions, find one, multiply by how many there are, and only then subtract.",
        },
        {
          title: "Mixing up apparent and actual",
          body: "Apparent capacity is what the glass seems to hold (the full cylinder). Actual capacity is smaller, because the raised bottom takes up space. A question asking for both wants two answers.",
        },
        {
          title: "Square units on a volume",
          body: "A volume is in cm³ or m³. Writing cm² on a volume answer loses the mark for the unit.",
        },
      ],
    },
  ],
};
