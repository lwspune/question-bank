import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_SV_FRUSTUM_NOTE: SubtopicNote = {
  subtopicName: "Frustum of a Cone",
  title: "Frustum of a Cone: Volume, Slant Height and Curved Surface",
  oneLineDefinition:
    "Slice the top off a cone with a cut parallel to its base, and the lower part is a frustum: a solid with two circular ends of unequal size.",
  whyItMatters:
    "3 questions, from 2023 and 2024 only: the volume formula as a one-mark answer (2023) and as an MCQ (2024), and the 5-mark Q38 of 2024, an insect-control device made of a cylinder, a frustum and a hemisphere. The present NCERT book has dropped the frustum, and the 2025 and 2026 papers did not ask it, so learn the three formulas below and give it less time than the rest of the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmsv-frustum-volume",
      name: "Volume of a frustum",
      intuition:
        "A bucket or a glass that is wider at the top is a frustum. Its volume uses both radii: the squares of each and their product, all inside one bracket, with the cone's one-third in front.",
      definition:
        "- The two circular ends have radii \\(r_1\\) and \\(r_2\\); \\(h\\) is the vertical height between them.\n" +
        "- Volume \\(= \\tfrac{1}{3}\\pi h(r_1^2 + r_2^2 + r_1 r_2)\\). Every sign in the bracket is plus.\n" +
        "- Check 1: if \\(r_1 = r_2 = r\\) the bracket is \\(3r^2\\) and the formula gives \\(\\pi r^2 h\\), a cylinder.\n" +
        "- Check 2: if \\(r_2 = 0\\) it gives \\(\\tfrac{1}{3}\\pi r_1^2 h\\), a cone.",
      formula: {
        label: "Volume of a frustum of a cone",
        latex: "V = \\tfrac{1}{3}\\pi h\\left(r_1^2 + r_2^2 + r_1 r_2\\right)",
        symbols: [
          { symbol: "\\(r_1\\), \\(r_2\\)", meaning: "radii of the two circular ends" },
          { symbol: "\\(h\\)", meaning: "vertical height of the frustum" },
        ],
      },
      authoredExample: {
        prompt: "A frustum of a cone has end radii 7 cm and 4 cm and height 9 cm. Find its volume in terms of \\(\\pi\\).",
        steps: [
          "Given \\(r_1 = 7\\) cm, \\(r_2 = 4\\) cm, \\(h = 9\\) cm.",
          "Bracket: \\(r_1^2 + r_2^2 + r_1 r_2 = 49 + 16 + 28 = 93\\).",
          "\\(V = \\tfrac{1}{3}\\pi \\times 9 \\times 93 = 3 \\times 93\\pi\\).",
        ],
        answer: "\\(279\\pi\\) cm³",
      },
      selfCheckExample: {
        prompt: "Find the volume of a frustum with end radii 5 cm and 2 cm and height 6 cm, in terms of \\(\\pi\\).",
        steps: [
          "Bracket \\(25 + 4 + 10 = 39\\).",
          "\\(\\tfrac{1}{3}\\pi \\times 6 \\times 39\\).",
        ],
        answer: "\\(78\\pi\\) cm³",
      },
      practiceSet: [
        { prompt: "In the frustum formula put \\(r_1 = r_2 = r\\). What volume do you get, and which solid is it?", answer: "\\(\\tfrac{1}{3}\\pi h(3r^2) = \\pi r^2 h\\), the volume of a cylinder" },
        { prompt: "A glass is a frustum with radii 4 cm and 3 cm and height 6 cm. Find how much it holds, in terms of \\(\\pi\\).", answer: "\\(\\tfrac{1}{3}\\pi \\times 6 \\times (16 + 9 + 12) = 74\\pi\\) cm³" },
      ],
      pyqExampleId: "70457f6c-c13b-44ba-a57d-37650770dabb",
      traps: [
        {
          title: "Radii without their squares",
          body: "\\(r_1 + r_2 + r_1 r_2\\) mixes lengths with an area, so it cannot be right. Only \\(r_1^2 + r_2^2 + r_1 r_2\\) has every term in square units.",
        },
        {
          title: "A minus sign in the bracket",
          body: "MCQ options change one plus to a minus. In the volume of a frustum all three terms are added.",
        },
        {
          title: "Slant height in the volume",
          body: "The \\(h\\) in the volume is the vertical height between the two ends. The slant height belongs only to the curved surface.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmsv-frustum-surface",
      name: "Slant height and curved surface of a frustum",
      intuition:
        "Cut a frustum down the middle and its side is a slanting line. Drop a line straight down from its top end and you get a right triangle: the height \\(h\\) is one side, the DIFFERENCE of the radii is the other, and the slant height is the long side.",
      definition:
        "- Slant height \\(l = \\sqrt{h^2 + (r_1 - r_2)^2}\\).\n" +
        "- Curved surface \\(= \\pi(r_1 + r_2)l\\).\n" +
        "- Total surface \\(= \\pi(r_1 + r_2)l + \\pi r_1^2 + \\pi r_2^2\\). An open bucket has only its bottom circle; a lampshade has neither.\n" +
        "- In a device of several parts, a hemisphere's height is its radius. Take off the other heights to find the frustum's.",
      formula: {
        label: "Curved surface of a frustum",
        latex: "S = \\pi(r_1 + r_2)l, \\quad l = \\sqrt{h^2 + (r_1 - r_2)^2}",
      },
      authoredExample: {
        prompt: "A frustum has end radii 8 cm and 5 cm and height 4 cm. Find \\(l\\) first, then the curved and the total surface, keeping \\(\\pi\\) in the answer.",
        steps: [
          "\\(l = \\sqrt{4^2 + (8 - 5)^2} = \\sqrt{16 + 9} = 5\\) cm.",
          "Curved surface \\(= \\pi(8 + 5) \\times 5 = 65\\pi\\) cm².",
          "Two ends \\(= \\pi \\times 64 + \\pi \\times 25 = 89\\pi\\) cm².",
          "Total surface \\(= 65\\pi + 89\\pi = 154\\pi\\) cm².",
        ],
        answer: "\\(l = 5\\) cm, curved surface \\(65\\pi\\) cm², total surface \\(154\\pi\\) cm²",
      },
      selfCheckExample: {
        prompt: "An open metal bucket is a frustum with top radius 10 cm, bottom radius 4 cm and height 8 cm. Find the metal sheet used, in terms of \\(\\pi\\).",
        steps: [
          "\\(l = \\sqrt{64 + 36} = 10\\) cm; curved surface \\(\\pi \\times 14 \\times 10 = 140\\pi\\).",
          "Add the bottom only: \\(\\pi \\times 16 = 16\\pi\\).",
        ],
        answer: "\\(156\\pi\\) cm²",
      },
      practiceSet: [
        { prompt: "A frustum has radii 11 cm and 6 cm and height 12 cm. Find its curved surface area in terms of \\(\\pi\\).", answer: "\\(l = \\sqrt{144 + 25} = 13\\) cm; \\(\\pi \\times 17 \\times 13 = 221\\pi\\) cm²" },
        { prompt: "A lampshade, open at both ends, is a frustum with radii 9 cm and 3 cm and height 8 cm. How much cloth covers it, in terms of \\(\\pi\\)?", answer: "\\(l = \\sqrt{64 + 36} = 10\\) cm; \\(\\pi \\times 12 \\times 10 = 120\\pi\\) cm²" },
      ],
      pyqExampleId: "afd9cbf5-5335-4e5c-9edd-1670dbb36c5c",
      traps: [
        {
          title: "The sum of the radii in the slant height",
          body: "Inside the root it is the DIFFERENCE \\(r_1 - r_2\\). The sum \\(r_1 + r_2\\) belongs to the curved surface, outside the root.",
        },
        {
          title: "Closing an open shape",
          body: "A bucket has no lid and a lampshade has no ends. Add a circle only for an end the object really has.",
        },
        {
          title: "The frustum's height from a total",
          body: "When a device of a cylinder, a frustum and a hemisphere has one total height, subtract the cylinder's height and the hemisphere's radius to get the frustum's height.",
        },
      ],
    },
  ],
};
