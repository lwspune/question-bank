import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_SV_FRUSTUM_NOTE: SubtopicNote = {
  subtopicName: "Frustum of a Cone",
  title: "Frustum of a Cone: The Bucket and Its Three Formulas",
  oneLineDefinition:
    "Cut a cone across, level with its base, and keep the bottom part: that is a frustum, a bucket or tumbler shape with one big round end and one small round end.",
  whyItMatters:
    "1 question, a 5-mark long answer in 2025: the curved surface of a frustum given its slant height and the perimeters of its two ends. The present NCERT Class 10 book no longer teaches the frustum, but the Bihar paper still sets it, so learn its three formulas.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmsv-frustum-curved",
      name: "Slant height, curved surface and volume of a frustum",
      intuition:
        "Think of a bucket. Its top circle is wide and its bottom circle is narrow. The curved side is a sloping band: its area is the average of the two end circles' lengths times the slant height, \\(\\tfrac{2\\pi r_1 + 2\\pi r_2}{2} \\times l\\). That is why both radii appear added together.",
      definition:
        "- Let the end radii be \\(r_1\\) and \\(r_2\\) (\\(r_1 > r_2\\)), the height \\(h\\) and the slant height \\(l\\).\n" +
        "- **Slant height:** \\(l = \\sqrt{h^2 + (r_1 - r_2)^2}\\).\n" +
        "- **Curved surface:** \\(\\pi(r_1 + r_2)l\\).\n" +
        "- **Total surface:** \\(\\pi(r_1 + r_2)l + \\pi r_1^2 + \\pi r_2^2\\).\n" +
        "- **Volume:** \\(\\tfrac{1}{3}\\pi h(r_1^2 + r_2^2 + r_1 r_2)\\).\n" +
        "- **Perimeters given:** \\(\\pi(r_1 + r_2)\\) is half the sum of the two perimeters, so you need not find each radius.\n" +
        "- The frustum was in the older NCERT Class 10 book and is dropped from the present one; Bihar asked it in 2025.",
      formula: {
        label: "Curved surface and slant height of a frustum",
        latex: "S = \\pi(r_1 + r_2)l, \\quad l = \\sqrt{h^2 + (r_1 - r_2)^2}",
        symbols: [
          { symbol: "\\(r_1, r_2\\)", meaning: "radii of the two circular ends" },
          { symbol: "\\(h\\)", meaning: "vertical height of the frustum" },
          { symbol: "\\(l\\)", meaning: "slant height of the frustum" },
        ],
      },
      authoredExample: {
        prompt: "A tub shaped like a frustum is 24 cm deep. Its top has radius 10 cm and its bottom radius 3 cm. Work out its slant height, the area of its sloping side and the space inside it, leaving \\(\\pi\\) in the answers.",
        steps: [
          "\\(l = \\sqrt{24^2 + (10 - 3)^2} = \\sqrt{576 + 49} = \\sqrt{625} = 25\\) cm.",
          "Curved surface \\(= \\pi(10 + 3) \\times 25 = 325\\pi\\) cm².",
          "Volume \\(= \\tfrac{1}{3}\\pi \\times 24 \\times (100 + 9 + 30) = 8\\pi \\times 139 = 1112\\pi\\) cm³.",
        ],
        answer: "\\(l = 25\\) cm, curved surface \\(325\\pi\\) cm², volume \\(1112\\pi\\) cm³",
      },
      selfCheckExample: {
        prompt: "A frustum has end radii 7 cm and 5 cm and height 21 cm. Find its volume. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "\\(\\tfrac{1}{3} \\times \\tfrac{22}{7} \\times 21 \\times (49 + 25 + 35)\\).",
          "\\(= 22 \\times 109\\).",
        ],
        answer: "2398 cm³",
      },
      practiceSet: [
        { prompt: "The end radii of a frustum are 10 cm and 2 cm and its height is 15 cm. Find its slant height.", answer: "\\(\\sqrt{15^2 + 8^2} = \\sqrt{289} = 17\\) cm" },
        { prompt: "A closed solid frustum has radii 8 cm and 3 cm at its two ends, and its sloping side is 5 cm long. Give its whole surface in terms of \\(\\pi\\).", answer: "\\(\\pi \\times 11 \\times 5 + 64\\pi + 9\\pi = 128\\pi\\) cm²" },
      ],
      pyqExampleId: "97ac8279-7986-4c19-9d0c-ae16341fa419",
      traps: [
        {
          title: "Sum of radii in the slant height",
          body: "The slant height uses the difference of the radii, \\(r_1 - r_2\\), not their sum. Picture the right triangle on the side of the bucket: its base is how much wider the top is than the bottom.",
        },
        {
          title: "Leaving out \\(r_1 r_2\\)",
          body: "The volume has three terms inside the bracket: \\(r_1^2 + r_2^2 + r_1 r_2\\). Writing only the two squares gives too small a volume.",
        },
        {
          title: "Open bucket: only the bottom circle",
          body: "An open bucket has a bottom but no top, so its metal is \\(\\pi(r_1 + r_2)l + \\pi r_2^2\\). Count a flat circle only where the solid is closed.",
        },
      ],
    },
  ],
};
