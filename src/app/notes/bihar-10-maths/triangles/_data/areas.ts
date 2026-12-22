import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_TR_AREAS_NOTE: SubtopicNote = {
  subtopicName: "Areas of Similar Triangles",
  title: "Areas of Similar Triangles: Square the Ratio",
  oneLineDefinition:
    "The ratio of the areas of two similar triangles is the square of the ratio of any pair of their corresponding sides, altitudes or medians.",
  whyItMatters:
    "9 questions: two from 2024, four from 2025 and three from 2026. Most are MCQs that turn a side or altitude ratio into an area ratio, or back again. Written answers found a side from two areas in 2025 and 2026, and the 2026 paper asked for the proof of the theorem.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmtr-area-proof",
      name: "The theorem and its proof",
      intuition:
        "Area is half of base times height. When a triangle is scaled by k, its base grows by k and its height grows by k, so its area grows by k times k.",
      definition:
        "- **Theorem:** the ratio of the areas of two similar triangles is equal to the square of the ratio of their corresponding sides.\n" +
        "- **Given:** \\(\\triangle ABC \\sim \\triangle PQR\\). **To prove:** \\(\\dfrac{ar(ABC)}{ar(PQR)} = \\left(\\dfrac{AB}{PQ}\\right)^2 = \\left(\\dfrac{BC}{QR}\\right)^2 = \\left(\\dfrac{CA}{RP}\\right)^2\\).\n" +
        "- **Construction:** draw the altitudes \\(AM \\perp BC\\) and \\(PN \\perp QR\\).\n" +
        "- \\(\\dfrac{ar(ABC)}{ar(PQR)} = \\dfrac{\\frac{1}{2} \\times BC \\times AM}{\\frac{1}{2} \\times QR \\times PN} = \\dfrac{BC}{QR} \\times \\dfrac{AM}{PN}\\) ... (1)\n" +
        "- \\(\\triangle ABM \\sim \\triangle PQN\\) (AA: \\(\\angle B = \\angle Q\\) and \\(\\angle M = \\angle N = 90^\\circ\\)), so \\(\\dfrac{AM}{PN} = \\dfrac{AB}{PQ} = \\dfrac{BC}{QR}\\).\n" +
        "- Put this in (1): \\(\\dfrac{ar(ABC)}{ar(PQR)} = \\left(\\dfrac{BC}{QR}\\right)^2\\). The other two forms follow, because all three side ratios are equal.\n" +
        "- **Syllabus:** the present NCERT book leaves this theorem out, but the Bihar papers of 2024, 2025 and 2026 all asked it.",
      formula: {
        label: "Areas of similar triangles",
        latex: "\\frac{ar(ABC)}{ar(PQR)} = \\left(\\frac{AB}{PQ}\\right)^2 = \\left(\\frac{BC}{QR}\\right)^2 = \\left(\\frac{CA}{RP}\\right)^2",
      },
      authoredExample: {
        prompt: "Two similar triangles ABC and PQR have \\(BC = 6\\) cm with altitude \\(AM = 4\\) cm, and \\(QR = 9\\) cm with altitude \\(PN = 6\\) cm. Find the ratio of their areas from base and height, and check it against the theorem.",
        steps: [
          "\\(ar(ABC) = \\dfrac{1}{2} \\times 6 \\times 4 = 12\\) sq cm and \\(ar(PQR) = \\dfrac{1}{2} \\times 9 \\times 6 = 27\\) sq cm.",
          "Ratio of areas \\(= \\dfrac{12}{27} = \\dfrac{4}{9}\\).",
          "By the theorem, \\(\\left(\\dfrac{BC}{QR}\\right)^2 = \\left(\\dfrac{6}{9}\\right)^2 = \\dfrac{4}{9}\\). The two agree.",
        ],
        answer: "\\(4 : 9\\) both ways",
      },
      selfCheckExample: {
        prompt: "To prove the area theorem for \\(\\triangle ABC \\sim \\triangle PQR\\), the altitudes AM and PN are drawn. Which two triangles are shown similar to get \\(\\dfrac{AM}{PN} = \\dfrac{AB}{PQ}\\), and by which test?",
        steps: [
          "AM and PN are altitudes, so \\(\\angle M = \\angle N = 90^\\circ\\).",
          "\\(\\angle B = \\angle Q\\), because \\(\\triangle ABC \\sim \\triangle PQR\\).",
        ],
        answer: "\\(\\triangle ABM\\) and \\(\\triangle PQN\\), by AA",
      },
      practiceSet: [
        { prompt: "Two similar triangles have equal areas. What can you say about them?", answer: "Their sides are in the ratio 1 : 1, so they are congruent" },
        { prompt: "A triangle has area 20 sq cm. Each side of a similar triangle is twice as long. Find its area.", answer: "80 sq cm" },
      ],
      pyqExampleId: "954074df-c74e-4b73-925f-5620c860228d",
      traps: [
        {
          title: "A proof with no construction",
          body: "Name the altitudes AM and PN before you use them. A proof that jumps straight to the area formula without the construction loses steps.",
        },
        {
          title: "Squaring at the start",
          body: "Write the area ratio as BC/QR times AM/PN first, then replace AM/PN with a side ratio. Writing the square at once skips the step the proof is about.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmtr-side-to-area",
      name: "From a length ratio to an area ratio",
      intuition:
        "Find the ratio of any pair of matching lengths: sides, altitudes or medians. Square it, and you have the ratio of the areas.",
      definition:
        "- If corresponding sides are in the ratio \\(m : n\\), the areas are in the ratio \\(m^2 : n^2\\).\n" +
        "- The same rule works with corresponding **altitudes** or **medians**, because they are in the same ratio as the sides.\n" +
        "- Any two equilateral triangles are similar, so their areas are in the ratio of the squares of their sides.\n" +
        "- To find an unknown area, write \\(\\dfrac{ar_1}{ar_2} = \\dfrac{m^2}{n^2}\\), put in the known area and cross-multiply.",
      formula: {
        label: "Length ratio to area ratio",
        latex: "\\frac{l_1}{l_2} = \\frac{m}{n} \\;\\Rightarrow\\; \\frac{ar_1}{ar_2} = \\frac{m^2}{n^2}",
        symbols: [
          { symbol: "\\(l_1, l_2\\)", meaning: "a pair of corresponding sides, altitudes or medians" },
          { symbol: "\\(ar_1, ar_2\\)", meaning: "the areas of the two similar triangles" },
        ],
      },
      authoredExample: {
        prompt: "\\(\\triangle LMN \\sim \\triangle XYZ\\) with \\(MN = 5\\) cm and \\(YZ = 8\\) cm. The area of \\(\\triangle LMN\\) is 75 sq cm. Find the area of \\(\\triangle XYZ\\).",
        steps: [
          "\\(\\dfrac{ar(LMN)}{ar(XYZ)} = \\left(\\dfrac{MN}{YZ}\\right)^2 = \\dfrac{25}{64}\\).",
          "\\(\\dfrac{75}{ar(XYZ)} = \\dfrac{25}{64}\\), so \\(ar(XYZ) = \\dfrac{75 \\times 64}{25} = 192\\).",
        ],
        answer: "192 sq cm",
      },
      selfCheckExample: {
        prompt: "Two similar triangles have corresponding altitudes 6 cm and 11 cm. Find the ratio of their areas.",
        steps: [
          "The altitudes are in the ratio \\(6 : 11\\).",
          "Square it: \\(6^2 : 11^2\\).",
        ],
        answer: "\\(36 : 121\\)",
      },
      practiceSet: [
        { prompt: "Two equilateral triangles have sides 5 cm and 15 cm. Find the ratio of their areas.", answer: "\\(1 : 9\\)" },
        { prompt: "Corresponding medians of two similar triangles are 5 cm and 6 cm. Find the ratio of their areas.", answer: "\\(25 : 36\\)" },
      ],
      pyqExampleId: "568f3616-5d34-4a54-8da8-c616ca00512a",
      traps: [
        {
          title: "Forgetting to square",
          body: "Sides in the ratio 5 : 6 give areas in the ratio 25 : 36. The plain ratio 5 : 6 is the usual wrong option.",
        },
        {
          title: "Squared the wrong way round",
          body: "Keep the triangles in the same order. If ABC comes first in the side ratio, it comes first in the area ratio; a flipped answer is also put among the options.",
        },
        {
          title: "Stopping at the altitude ratio",
          body: "A ratio of altitudes is squared exactly like a ratio of sides. The altitude ratio itself is not the area ratio.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmtr-area-to-side",
      name: "From an area ratio back to a side",
      intuition:
        "Run the rule backwards. Take the square root of the area ratio to get the side ratio, then scale the side you know.",
      definition:
        "- If the areas are in the ratio \\(A_1 : A_2\\), the corresponding sides are in the ratio \\(\\sqrt{A_1} : \\sqrt{A_2}\\).\n" +
        "- Then the unknown side is \\(\\dfrac{\\sqrt{A_1}}{\\sqrt{A_2}}\\) times the known side, with the triangles kept in the same order.\n" +
        "- Simplify the area ratio first when it helps: \\(50 : 72 = 25 : 36\\), so the sides are \\(5 : 6\\).",
      formula: {
        label: "Area ratio to side ratio",
        latex: "\\frac{BC}{QR} = \\sqrt{\\frac{ar(ABC)}{ar(PQR)}}",
      },
      authoredExample: {
        prompt: "\\(\\triangle ABC \\sim \\triangle DEF\\) and their areas are 36 sq cm and 81 sq cm. If \\(EF = 10.8\\) cm, find BC.",
        steps: [
          "\\(\\dfrac{BC}{EF} = \\sqrt{\\dfrac{36}{81}} = \\dfrac{6}{9} = \\dfrac{2}{3}\\).",
          "\\(BC = \\dfrac{2}{3} \\times 10.8 = 7.2\\) cm.",
        ],
        answer: "\\(BC = 7.2\\) cm",
      },
      selfCheckExample: {
        prompt: "The areas of two similar triangles are in the ratio 49 : 25. Find the ratio of their corresponding sides.",
        steps: [
          "Take the square root of each term: \\(\\sqrt{49} = 7\\) and \\(\\sqrt{25} = 5\\).",
        ],
        answer: "\\(7 : 5\\)",
      },
      practiceSet: [
        { prompt: "Two similar triangles have areas 18 sq cm and 50 sq cm. Find the ratio of their corresponding sides.", answer: "\\(3 : 5\\), since \\(18 : 50 = 9 : 25\\)" },
        { prompt: "Fill in the blank: if two similar triangles have equal areas, the ratio of their corresponding sides is ________.", answer: "1 : 1" },
      ],
      pyqExampleId: "43dcffbc-18de-4223-9e20-99f02dc6c109",
      traps: [
        {
          title: "Squaring instead of rooting",
          body: "Going from areas to sides you take square roots. Areas in the ratio 1 : 4 give sides 1 : 2, not 1 : 16.",
        },
        {
          title: "Scaling the wrong way",
          body: "If the triangle you want has the smaller area, its side must come out smaller than the known side. A bigger answer means the ratio was used upside down.",
        },
        {
          title: "An awkward decimal can be right",
          body: "In 2025, areas 9 and 64 sq cm with a matching side of 5.1 cm gave a side of 1.9125 cm. Do not change the numbers to get a round answer; round only to two decimal places at the end if you wish.",
        },
      ],
    },
  ],
};
