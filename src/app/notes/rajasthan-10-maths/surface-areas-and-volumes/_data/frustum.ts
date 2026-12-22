import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_SV_FRUSTUM_NOTE: SubtopicNote = {
  subtopicName: "Frustum of a Cone",
  title: "Frustum of a Cone: The Bucket Shape",
  oneLineDefinition:
    "A frustum is the part of a cone left when its top is cut off by a plane parallel to the base, so it has two circular ends of different radii.",
  whyItMatters:
    "1 question: a written question in 2023 gave the slant height and the circumferences of the two ends and asked for the curved surface. The present NCERT book no longer has the frustum, and no paper since 2023 has asked it, so learn the formulas but give this page less time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmsv-frustum-csa",
      name: "Curved surface, slant height and volume of a frustum",
      intuition:
        "Think of a bucket or a lampshade. It is a cone with its small top sliced away. The curved surface works like a cone's, but with the two radii added: \\(\\pi(r_1 + r_2)l\\).",
      definition:
        "- \\(r_1\\) and \\(r_2\\) are the radii of the two ends, \\(h\\) the height, \\(l\\) the slant height.\n" +
        "- **Slant height:** \\(l = \\sqrt{h^2 + (r_1 - r_2)^2}\\).\n" +
        "- **Curved surface:** \\(\\pi(r_1 + r_2)l\\).\n" +
        "- **Total surface:** \\(\\pi(r_1 + r_2)l + \\pi r_1^2 + \\pi r_2^2\\).\n" +
        "- **Volume:** \\(\\tfrac{1}{3}\\pi h(r_1^2 + r_2^2 + r_1 r_2)\\).\n" +
        "- If the circumferences \\(C_1\\) and \\(C_2\\) of the ends are given, \\(\\pi(r_1 + r_2) = \\tfrac{1}{2}(C_1 + C_2)\\), so the curved surface is \\(\\tfrac{1}{2}(C_1 + C_2)\\,l\\) with no need to find the radii.",
      formula: {
        label: "Curved surface of a frustum",
        latex: "S = \\pi(r_1 + r_2)l",
        symbols: [
          { symbol: "\\(r_1, r_2\\)", meaning: "radii of the two circular ends" },
          { symbol: "\\(l\\)", meaning: "slant height of the frustum" },
        ],
      },
      authoredExample: {
        prompt: "A frustum of a cone has end radii 10 cm and 4 cm and height 8 cm. Find its slant height and its curved surface area in terms of \\(\\pi\\).",
        steps: [
          "Given \\(r_1 = 10\\) cm, \\(r_2 = 4\\) cm, \\(h = 8\\) cm.",
          "\\(l = \\sqrt{8^2 + (10 - 4)^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10\\) cm.",
          "Curved surface \\(= \\pi(10 + 4) \\times 10\\).",
        ],
        answer: "\\(l = 10\\) cm, curved surface \\(140\\pi\\) cm²",
      },
      selfCheckExample: {
        prompt: "A bucket is a frustum with end radii 7 cm and 3.5 cm and slant height 5 cm. Find its curved surface area. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: ["\\(\\pi(r_1 + r_2)l = \\tfrac{22}{7} \\times 10.5 \\times 5\\)."],
        answer: "165 cm²",
      },
      practiceSet: [
        { prompt: "A frustum has end radii 6 cm and 3 cm and height 4 cm. Find its slant height.", answer: "\\(\\sqrt{16 + 9} = 5\\) cm" },
        { prompt: "A frustum has end radii 2 cm and 1 cm and height 3 cm. Find its volume in terms of \\(\\pi\\).", answer: "\\(\\tfrac{1}{3}\\pi \\times 3 \\times (4 + 1 + 2) = 7\\pi\\) cm³" },
      ],
      pyqExampleId: "8d33d543-85a6-4818-b426-0db90d4a8717",
      traps: [
        {
          title: "Subtracting the radii in the surface",
          body: "The difference \\(r_1 - r_2\\) belongs in the slant height. The curved surface uses the sum, \\(\\pi(r_1 + r_2)l\\).",
        },
        {
          title: "Height in place of slant height",
          body: "The curved surface needs the slant height \\(l\\). If the height is given, find \\(l\\) first with \\(\\sqrt{h^2 + (r_1 - r_2)^2}\\).",
        },
        {
          title: "Circumference taken as radius",
          body: "A perimeter of a circular end is \\(2\\pi r\\), not \\(r\\). Use half the sum of the two perimeters times \\(l\\), or find each radius first.",
        },
      ],
    },
  ],
};
