import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_SV_VOLUME_NOTE: SubtopicNote = {
  subtopicName: "Volume of a Combination of Solids",
  title: "Volume of Combined Solids: Add or Subtract",
  oneLineDefinition:
    "Unlike surface area, volume simply adds up when solids are joined and subtracts when one is cut out of another; nothing is hidden or lost at the joins.",
  whyItMatters:
    "10 questions. Two are MCQs: the volume of a cone on a hemisphere, and what is left when a cone is cut out of a cylinder of given volume. The written ones find the volume of a toy, a cone on a cylinder or a hemisphere, a glass vessel with a neck, the wood peeled off to make the largest sphere from a cube, and the water left in a cylinder after a solid is put in.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmsv-volume-add",
      name: "Adding volumes of joined solids",
      intuition:
        "A solid made of pieces holds as much as its pieces put together. Find each piece's volume with its own height and add.",
      definition:
        "- Cone \\(\\tfrac{1}{3}\\pi r^2 h\\) · cylinder \\(\\pi r^2 h\\) · hemisphere \\(\\tfrac{2}{3}\\pi r^3\\) · sphere \\(\\tfrac{4}{3}\\pi r^3\\).\n" +
        "- If a slant height is given, find h first: \\(h = \\sqrt{l^2 - r^2}\\).\n" +
        "- If a total height is given, take off the other piece's height (a hemisphere's height is its radius).\n" +
        "- Take the factor \\(\\pi r^2\\) out early: \\(\\pi r^2(\\tfrac{1}{3}h + \\tfrac{2}{3}r)\\) for a toy.",
      formula: {
        label: "Cone on a hemisphere",
        latex: "V = \\tfrac{1}{3}\\pi r^2 h + \\tfrac{2}{3}\\pi r^3",
      },
      authoredExample: {
        prompt: "A cone of radius 6 cm and height 8 cm stands on a hemisphere of the same radius. Find the volume in terms of \\(\\pi\\).",
        steps: [
          "Cone: \\(\\tfrac{1}{3}\\pi(36)(8) = 96\\pi\\).",
          "Hemisphere: \\(\\tfrac{2}{3}\\pi(216) = 144\\pi\\).",
        ],
        answer: "\\(240\\pi\\) cm³",
      },
      selfCheckExample: {
        prompt: "A cone of height 4 cm stands on a cylinder of height 10 cm; both have radius 3 cm. Volume in terms of \\(\\pi\\)?",
        steps: ["Cylinder \\(90\\pi\\) + cone \\(\\tfrac{1}{3}\\pi(9)(4) = 12\\pi\\)."],
        answer: "\\(102\\pi\\) cm³",
      },
      practiceSet: [
        { prompt: "Cone on a hemisphere, radius 6 cm, cone height equal to the radius. Volume?", answer: "\\(72\\pi + 144\\pi = 216\\pi\\) cm³" },
        { prompt: "A cylinder 5 cm long, radius 2 cm, with a hemisphere at each end. Volume?", answer: "\\(20\\pi + \\tfrac{32}{3}\\pi = \\tfrac{92}{3}\\pi\\) cm³" },
      ],
      pyqExampleId: "057ae263-2c96-46f6-bbd5-a8bcfe3e0d5c",
      traps: [
        {
          title: "Slant height in the volume",
          body: "Volume uses the vertical height h. A question that gives the slant height wants you to find h first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmsv-volume-subtract",
      name: "Taking one solid out of another",
      intuition:
        "Carve a sphere out of a cube, or push a solid into a full jar of water: what is left is the big volume minus the small one.",
      definition:
        "- **Largest sphere from a cube** of side a: diameter a, so \\(r = \\tfrac{a}{2}\\). Wood removed \\(= a^3 - \\tfrac{4}{3}\\pi r^3\\).\n" +
        "- **Cone cut from a cylinder** with the same base and height: the cone is \\(\\tfrac{1}{3}\\) of the cylinder, so \\(\\tfrac{2}{3}\\) is left.\n" +
        "- **Solid put into a full cylinder of water:** water left = cylinder − solid.\n" +
        "- \\(1\\ \\text{m}^3 = 10^6\\ \\text{cm}^3\\).",
      formula: {
        label: "What is left",
        latex: "V_{\\text{left}} = V_{\\text{outer}} - V_{\\text{removed}}",
      },
      authoredExample: {
        prompt: "The largest possible sphere is carved from a wooden cube of side 21 cm. Find the volume of wood removed. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Cube: \\(21^3 = 9261\\) cm³.",
          "Sphere: r = 10.5, \\(\\tfrac{4}{3} \\times \\tfrac{22}{7} \\times 1157.625 = 4851\\) cm³.",
          "\\(9261 - 4851\\).",
        ],
        answer: "4410 cm³",
      },
      practiceSet: [
        { prompt: "A cone of the same base and height is cut from a cylinder of volume 900 cm³. Volume left?", answer: "600 cm³" },
        { prompt: "How many cm³ are in 0.5 m³?", answer: "500000 cm³" },
      ],
      pyqExampleId: "86f12990-98dc-48fc-b41f-77cee76e8e11",
      traps: [
        {
          title: "Radius equal to the side",
          body: "The largest sphere in a cube touches opposite faces, so its DIAMETER is the side. Using r = a makes the sphere bigger than the cube.",
        },
      ],
    },
  ],
};
