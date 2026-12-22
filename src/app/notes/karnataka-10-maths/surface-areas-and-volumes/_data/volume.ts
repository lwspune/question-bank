import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_SV_VOLUME_NOTE: SubtopicNote = {
  subtopicName: "Volume of a Combination of Solids",
  title: "Volume of Joined Solids: Water Left and Water Rising",
  oneLineDefinition:
    "The volume of a solid made of pieces is the sum of the pieces, and a solid put under water pushes aside exactly its own volume of water.",
  whyItMatters:
    "2 questions, both long answers on a cone standing on a hemisphere and a cylinder of water: the water left when the solid is lowered into a full cylinder (2025, Q36, 4 marks) and the rise in the water level when it is dropped into a part-filled one, with the water still needed to fill it (2026, the OR of Q38, 5 marks).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmsv-water-left",
      name: "Water left in a full cylinder after a solid goes in",
      intuition:
        "A full cylinder cannot hold any more. When a solid is pushed fully under, the water it pushes aside spills over. So the water left is the cylinder's volume minus the solid's volume.",
      definition:
        "- Volume of the solid \\(=\\) sum of its pieces: a cone \\(\\tfrac{1}{3}\\pi r^2 h\\) and a hemisphere \\(\\tfrac{2}{3}\\pi r^3\\) add, nothing is hidden.\n" +
        "- Water spilled \\(=\\) volume of the solid.\n" +
        "- Water left \\(=\\) volume of the cylinder \\(-\\) volume of the solid.\n" +
        "- In terms of \\(\\pi\\): keep \\(\\pi\\) outside and work only with the numbers in front of it.",
      formula: {
        label: "Water left in a full cylinder",
        latex: "V_{\\text{left}} = \\pi R^2 H - \\left(\\tfrac{1}{3}\\pi r^2 h + \\tfrac{2}{3}\\pi r^3\\right)",
        symbols: [
          { symbol: "\\(R\\), \\(H\\)", meaning: "radius and height of the cylinder" },
          { symbol: "\\(r\\)", meaning: "radius of the cone and the hemisphere" },
          { symbol: "\\(h\\)", meaning: "height of the cone" },
        ],
      },
      authoredExample: {
        prompt: "A cylinder of radius 3 cm and height 12 cm is full of water. A solid made of a cone of height 4 cm on a hemisphere, both of radius 3 cm, is lowered in until it rests on the bottom. Find the water left, in terms of \\(\\pi\\).",
        steps: [
          "Cylinder: \\(\\pi \\times 3^2 \\times 12 = 108\\pi\\) cm³.",
          "Cone: \\(\\tfrac{1}{3}\\pi \\times 9 \\times 4 = 12\\pi\\) cm³. Hemisphere: \\(\\tfrac{2}{3}\\pi \\times 27 = 18\\pi\\) cm³.",
          "Solid \\(= 12\\pi + 18\\pi = 30\\pi\\) cm³, and this much water spills.",
          "Water left \\(= 108\\pi - 30\\pi\\).",
        ],
        answer: "\\(78\\pi\\) cm³",
      },
      selfCheckExample: {
        prompt: "A cylindrical tin of radius 5 cm and height 14 cm is full of water. A solid sphere of radius 3 cm is dropped in. Find the water left in terms of \\(\\pi\\).",
        steps: [
          "Tin \\(\\pi \\times 25 \\times 14 = 350\\pi\\); sphere \\(\\tfrac{4}{3}\\pi \\times 27 = 36\\pi\\).",
        ],
        answer: "\\(314\\pi\\) cm³",
      },
      practiceSet: [
        { prompt: "A cylinder of radius 4 cm and height 12 cm is full of water. A cone of the same radius and height is put in. What part of the water is left, and how much is it in terms of \\(\\pi\\)?", answer: "Two-thirds: \\(192\\pi - 64\\pi = 128\\pi\\) cm³" },
        { prompt: "A solid hemisphere of radius 3 cm is lowered into a tank full of water. How much water spills out?", answer: "\\(\\tfrac{2}{3}\\pi \\times 27 = 18\\pi\\) cm³" },
      ],
      pyqExampleId: "50c80b15-f80e-4781-90c2-0b9d55292321",
      traps: [
        {
          title: "Giving the water spilled",
          body: "The question asks what stays in the cylinder. The solid's volume is what spills out; one more line, cylinder minus solid, gives the water left.",
        },
        {
          title: "Turning \\(\\pi\\) into a number",
          body: "When the question says \"in terms of \\(\\pi\\)\", keep \\(\\pi\\) in the answer. Putting \\(\\tfrac{22}{7}\\) in only adds work and can lose the exact form asked for.",
        },
        {
          title: "Slant height in the cone's volume",
          body: "\\(\\tfrac{1}{3}\\pi r^2 h\\) needs the vertical height. If only the slant height is given, find \\(h = \\sqrt{l^2 - r^2}\\) first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmsv-water-rise",
      name: "Rise in the water level",
      intuition:
        "Drop a solid into a part-filled cylinder and the water climbs. The extra water column is a short cylinder with the jar's radius, and its volume equals the solid's volume. So the rise is the solid's volume shared over the jar's base.",
      definition:
        "- Volume of the solid \\(=\\) volume of the water column it lifts: \\(V = \\pi R^2 \\times \\text{rise}\\).\n" +
        "- Rise \\(= \\dfrac{V}{\\pi R^2}\\), with \\(R\\) the radius of the CYLINDER, not of the solid.\n" +
        "- New level \\(=\\) old level \\(+\\) rise.\n" +
        "- Water still needed to fill \\(= \\pi R^2 \\times\\) (height of the cylinder \\(-\\) new level).\n" +
        "- If a cone's curved surface \\(\\pi rl\\) and slant height are given, \\(r = \\dfrac{\\text{curved surface}}{\\pi l}\\), then \\(h = \\sqrt{l^2 - r^2}\\).",
      formula: {
        label: "Rise in level in a cylinder of radius R",
        latex: "\\text{rise} = \\dfrac{V_{\\text{solid}}}{\\pi R^2}",
      },
      authoredExample: {
        prompt: "A cylindrical jar of radius 4 cm and height 14 cm has water 9 cm deep. A solid sphere of radius 3 cm is dropped in and sinks. Find the rise in the water level, and how much more water would fill the jar to the brim, in terms of \\(\\pi\\).",
        steps: [
          "Sphere: \\(\\tfrac{4}{3}\\pi \\times 27 = 36\\pi\\) cm³.",
          "Rise \\(= \\dfrac{36\\pi}{\\pi \\times 16} = 2.25\\) cm, so the water now stands at \\(9 + 2.25 = 11.25\\) cm.",
          "Gap to the brim \\(= 14 - 11.25 = 2.75\\) cm.",
          "Water still needed \\(= \\pi \\times 16 \\times 2.75 = 44\\pi\\) cm³.",
        ],
        answer: "Rise 2.25 cm; \\(44\\pi\\) cm³ more fills the jar",
      },
      selfCheckExample: {
        prompt: "How many solid marbles of radius 1 cm must be dropped into a cylinder of radius 3 cm, part-filled with water, to raise the water by 4 cm?",
        steps: [
          "Water to be raised \\(= \\pi \\times 9 \\times 4 = 36\\pi\\) cm³. One marble \\(= \\tfrac{4}{3}\\pi\\) cm³.",
          "\\(36\\pi \\div \\tfrac{4}{3}\\pi\\).",
        ],
        answer: "27 marbles",
      },
      practiceSet: [
        { prompt: "A metal cylinder of radius 1 cm and height 5 cm is dropped into a cylindrical glass of radius 2 cm holding water, and goes fully under. Find the rise in the water level.", answer: "\\(\\dfrac{\\pi \\times 1 \\times 5}{\\pi \\times 4} = 1.25\\) cm" },
        { prompt: "A cone has slant height 25 cm and curved surface area \\(175\\pi\\) cm². Find its radius and its vertical height.", answer: "\\(r = \\dfrac{175}{25} = 7\\) cm; \\(h = \\sqrt{625 - 49} = 24\\) cm" },
      ],
      pyqExampleId: "b51ccab0-0149-4875-b08e-9883b7bd7256",
      traps: [
        {
          title: "Dividing by the wrong circle",
          body: "The rise is found with the cylinder's base, \\(\\pi R^2\\). Dividing by the solid's own base circle gives a rise that is far too big.",
        },
        {
          title: "Stopping at the rise",
          body: "The rise is how far the water climbs, not where it now stands. Add it to the old level before you find the gap to the brim.",
        },
        {
          title: "Filling from the old level",
          body: "The water still needed fills only the gap above the NEW level. Using the old level counts the solid's space as water to be added.",
        },
      ],
    },
  ],
};
