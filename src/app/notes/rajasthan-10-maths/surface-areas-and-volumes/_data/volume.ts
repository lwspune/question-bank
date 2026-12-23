import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_SV_VOLUME_NOTE: SubtopicNote = {
  subtopicName: "Volume of a Combination of Solids",
  title: "Volume of Combined Solids: Add the Pieces, Subtract the Hollows",
  oneLineDefinition:
    "A solid made of pieces holds the sum of the pieces' volumes, and a block with hollows holds its full volume minus the volume of every hollow.",
  whyItMatters:
    "2 questions: the OR choice of the 2026 written Question 19, a wooden pen stand with four conical depressions (an NCERT exercise question), and a 2025 one-mark part that joined two small cubes and asked for the volume of the cuboid formed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmsv-add-pieces",
      name: "Adding the volumes of joined pieces",
      intuition:
        "Joining pieces hides some faces, but it hides no space. The room inside each piece is still room inside the new solid, so you add.",
      definition:
        "- Name each piece and write its volume with its own radius and height.\n" +
        "- A hemisphere's height is its radius: take it off a total height before you use the rest.\n" +
        "- A cone's volume uses its vertical height. Given only the slant height, work out \\(h = \\sqrt{l^2 - r^2}\\) first.\n" +
        "- For an answer in terms of \\(\\pi\\), add the numbers that multiply \\(\\pi\\).",
      formula: {
        label: "A cylinder with a hemisphere on top",
        latex: "V = \\pi r^2 h + \\tfrac{2}{3}\\pi r^3",
      },
      authoredExample: {
        prompt: "A solid is a cylinder of radius 2 cm and height 6 cm with a hemisphere of radius 2 cm on its top. Find its volume in terms of \\(\\pi\\).",
        steps: [
          "Cylinder: \\(\\pi r^2 h = \\pi \\times 4 \\times 6 = 24\\pi\\) cm³.",
          "Hemisphere: \\(\\tfrac{2}{3}\\pi r^3 = \\tfrac{2}{3}\\pi \\times 8 = \\tfrac{16}{3}\\pi\\) cm³.",
          "Total \\(= 24\\pi + \\tfrac{16}{3}\\pi = \\tfrac{72 + 16}{3}\\pi\\).",
        ],
        answer: "\\(\\tfrac{88}{3}\\pi\\) cm³",
      },
      selfCheckExample: {
        prompt: "A toy is a cone of radius 3 cm and height 4 cm standing on a hemisphere of radius 3 cm. Find its volume in terms of \\(\\pi\\).",
        steps: ["Cone \\(\\tfrac{1}{3}\\pi \\times 9 \\times 4 = 12\\pi\\); hemisphere \\(\\tfrac{2}{3}\\pi \\times 27 = 18\\pi\\)."],
        answer: "\\(30\\pi\\) cm³",
      },
      practiceSet: [
        { prompt: "A capsule is a cylinder of radius 1 cm and length 5 cm with a hemisphere of radius 1 cm on each end. Find its volume in terms of \\(\\pi\\).", answer: "\\(5\\pi + \\tfrac{4}{3}\\pi = \\tfrac{19}{3}\\pi\\) cm³" },
        { prompt: "A cone of radius 6 cm and height 10 cm stands on a cylinder of radius 6 cm and height 10 cm. Find the volume in terms of \\(\\pi\\).", answer: "\\(360\\pi + 120\\pi = 480\\pi\\) cm³" },
      ],
      traps: [
        {
          title: "The whole height given to one piece",
          body: "When the height of the whole toy is given, part of it belongs to the hemisphere, whose height is its radius. Take the radius off to get the cone's own height.",
        },
        {
          title: "Slant height in a volume",
          body: "A cone's volume uses the vertical height. Putting the slant height in its place gives too big an answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmsv-wood-left",
      name: "Volume left after hollows are taken out",
      intuition:
        "A hollow holds no wood. Find the volume of the full block, then take away every hollow cut into it.",
      definition:
        "- Volume left \\(=\\) volume of the full solid \\(-\\) volume of the hollows.\n" +
        "- Several equal hollows: find one, multiply by how many, then subtract.\n" +
        "- A conical depression of radius r and depth d is a cone: \\(\\tfrac{1}{3}\\pi r^2 d\\).\n" +
        "- A glass with a raised bottom: what it seems to hold (apparent capacity) is the full cylinder; what it really holds (actual capacity) leaves out the raised hemisphere.\n" +
        "- Keep fractions until the last line, then round once.",
      formula: {
        label: "What is left",
        latex: "V_{\\text{left}} = V_{\\text{full}} - n \\times V_{\\text{one hollow}}",
      },
      authoredExample: {
        prompt: "From a solid cylinder 10 cm tall with base radius 3 cm, a cone 4 cm tall on the same base is removed. What volume remains, in terms of \\(\\pi\\)?",
        steps: [
          "Cylinder: \\(\\pi \\times 9 \\times 10 = 90\\pi\\) cm³.",
          "Cone: \\(\\tfrac{1}{3}\\pi \\times 9 \\times 4 = 12\\pi\\) cm³.",
          "Left \\(= 90\\pi - 12\\pi\\).",
        ],
        answer: "\\(78\\pi\\) cm³",
      },
      selfCheckExample: {
        prompt: "A tumbler of inner radius 3 cm and height 8 cm has a hemisphere of radius 3 cm pushed up from its base. How much does it seem to hold, and how much does it really hold, in terms of \\(\\pi\\)?",
        steps: [
          "Apparent \\(= \\pi \\times 9 \\times 8 = 72\\pi\\) cm³.",
          "Raised part \\(= \\tfrac{2}{3}\\pi \\times 27 = 18\\pi\\) cm³.",
        ],
        answer: "Apparent \\(72\\pi\\) cm³, actual \\(54\\pi\\) cm³",
      },
      practiceSet: [
        { prompt: "The largest sphere is cut from a cube of side 6 cm. Find the volume left, in terms of \\(\\pi\\).", answer: "Sphere of radius 3: \\(36\\pi\\). Left \\(216 - 36\\pi\\) cm³" },
        { prompt: "A hemisphere of radius 6 cm is scooped out of the top of a cylinder of radius 6 cm and height 9 cm. Find the volume left, in terms of \\(\\pi\\).", answer: "\\(324\\pi - 144\\pi = 180\\pi\\) cm³" },
      ],
      pyqExampleId: "6f840a79-23f0-42c2-9bc6-41c7dda897bf",
      traps: [
        {
          title: "Taking away one hollow only",
          body: "When a block has several equal depressions, multiply one hollow's volume by their number before you subtract.",
        },
        {
          title: "Forgetting the third",
          body: "A conical depression is a cone, so its volume has \\(\\tfrac{1}{3}\\) in front. Using \\(\\pi r^2 d\\) takes away three times too much.",
        },
        {
          title: "Rounding too early",
          body: "Small hollows give small decimals. Round each one early and the total drifts; keep the exact value till the end.",
        },
      ],
    },
  ],
};
