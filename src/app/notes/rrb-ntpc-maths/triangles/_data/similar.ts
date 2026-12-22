import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TR_SIMILAR_NOTE: SubtopicNote = {
  subtopicName: "Congruent and Similar Triangles",
  title: "Congruent and Similar Triangles",
  oneLineDefinition:
    "Congruent triangles match exactly, side for side, in the order their corners are named; similar triangles keep the same shape, so every length scales by one factor and every area by its square.",
  whyItMatters:
    "Four questions in the bank, all EASY. One reads a side across a congruence; three link the areas of two similar triangles to their sides or altitudes, twice from areas back to lengths and once from sides to areas. Each turns on one square or one square root.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtrsi-congruent",
      name: "Reading matching parts from a congruence",
      intuition:
        "Two congruent triangles are the same triangle placed in two spots, so each side of one has a twin of the same length in the other. The only work is finding which side is the twin. The order of the letters in the statement tells you: first corner with first corner, second with second, third with third.",
      definition:
        "- **Congruent** triangles have the same shape and the same size: all three sides and all three angles are equal in pairs.\n" +
        "- In \\(\\triangle ABC \\cong \\triangle PQR\\), A matches P, B matches Q and C matches R. So \\(AB = PQ\\), \\(BC = QR\\), \\(CA = RP\\), and \\(\\angle A = \\angle P\\) and so on.\n" +
        "- When the question gives a pair of equal angles or sides instead, use them to fix the matching corners first, then read the rest.\n" +
        "- The tests that prove two triangles congruent: **SSS**, **SAS** (the angle between the two sides), **ASA**, **AAS** and **RHS** (right angle, hypotenuse, one side).\n" +
        "- **AAA does not prove congruence:** equal angles give the same shape, not the same size.\n" +
        "- **Speed move:** a side's twin is named by the same two positions. AB uses positions 1 and 2, so its twin is the side made of the 1st and 2nd letters of the other name.",
      formula: {
        label: "Matching parts in a congruence",
        latex:
          "\\triangle ABC \\cong \\triangle PQR \\Rightarrow AB = PQ,\\ BC = QR,\\ CA = RP,\\ \\angle A = \\angle P,\\ \\angle B = \\angle Q,\\ \\angle C = \\angle R",
      },
      authoredExample: {
        prompt:
          "\\(\\triangle PQR \\cong \\triangle LMN\\), with PQ = 7 cm, QR = 9 cm and LN = 11 cm. Find MN, PR and the perimeter of \\(\\triangle LMN\\).",
        steps: [
          "Match the corners in order: P with L, Q with M, R with N.",
          "MN uses positions 2 and 3, so it equals QR = 9 cm.",
          "PR uses positions 1 and 3, so it equals LN = 11 cm.",
          "Perimeter of \\(\\triangle LMN\\) = LM + MN + LN = 7 + 9 + 11 = 27 cm, the same as that of \\(\\triangle PQR\\).",
        ],
        answer: "MN = 9 cm, PR = 11 cm, perimeter 27 cm",
      },
      selfCheckExample: {
        prompt: "\\(\\triangle ABC \\cong \\triangle XYZ\\) and \\(\\angle B = 65^\\circ\\). Which angle of \\(\\triangle XYZ\\) is \\(65^\\circ\\)?",
        steps: ["B is the second letter, so it matches Y, the second letter of XYZ."],
        answer: "\\(\\angle Y\\)",
      },
      practiceSet: [
        { prompt: "\\(\\triangle DEF \\cong \\triangle RST\\) and EF = 8 cm. Which side of \\(\\triangle RST\\) is 8 cm?", answer: "ST" },
        {
          prompt: "\\(\\triangle ABC \\cong \\triangle KLM\\), \\(\\angle A = 50^\\circ\\) and \\(\\angle B = 60^\\circ\\). Find \\(\\angle M\\).",
          answer: "\\(\\angle M = \\angle C = 70^\\circ\\)",
        },
        {
          prompt: "Two triangles have their three angles equal in pairs. Must they be congruent?",
          answer: "No. Equal angles (AAA) give the same shape only; the sizes can differ.",
        },
        {
          prompt: "\\(\\triangle GHI \\cong \\triangle UVW\\) and the perimeter of \\(\\triangle GHI\\) is 30 cm. Find the perimeter of \\(\\triangle UVW\\).",
          answer: "30 cm",
        },
      ],
      pyqExampleId: "2cb21b6b-908e-45dc-b34e-0034894b4225",
      traps: [
        {
          title: "Matching sides by how the figure looks",
          body:
            "Twins are fixed by the order of the letters in the congruence statement, not by which side looks like which. In △STU ≅ △XYZ, side TU matches YZ even if the second triangle is drawn turned over.",
        },
        {
          title: "Treating equal angles as proof of congruence",
          body:
            "Two triangles with the same three angles can be of very different sizes. Equal angles prove the triangles similar; to prove them congruent you need SSS, SAS, ASA, AAS or RHS.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtrsi-areas",
      name: "From the scale factor to the ratio of areas",
      intuition:
        "Similar triangles are one triangle enlarged or shrunk. If every side is made k times as long, every other length grows by k too: the altitudes, the medians, the perimeter. Area is length times length, so it grows by k times k. Doubling the sides makes the area four times as large, not twice.",
      definition:
        "- **Similar** triangles have equal angles in pairs and corresponding sides in one ratio \\(k\\) (the scale factor). The order of the letters gives the matching, as in congruence.\n" +
        "- **Every length** in one triangle is \\(k\\) times the matching length in the other: sides, altitudes, medians, angle bisectors and perimeters.\n" +
        "- **Areas** are in the ratio \\(k^2\\): square the side ratio.\n" +
        "- **Speed move:** square each term of the side ratio straight away. Sides \\(3 : 4\\) give areas \\(9 : 16\\).\n" +
        "- **When it breaks:** the squaring is for areas only. A ratio of perimeters, altitudes or medians is the SAME as the side ratio, never its square.",
      formula: {
        label: "Lengths and areas of similar triangles",
        latex:
          "\\frac{\\text{Area}_1}{\\text{Area}_2} = \\left(\\frac{s_1}{s_2}\\right)^2 = \\left(\\frac{h_1}{h_2}\\right)^2 = \\left(\\frac{P_1}{P_2}\\right)^2",
        symbols: [
          { symbol: "\\(s_1, s_2\\)", meaning: "a pair of corresponding sides" },
          { symbol: "\\(h_1, h_2\\)", meaning: "corresponding altitudes (or medians)" },
          { symbol: "\\(P_1, P_2\\)", meaning: "the two perimeters" },
        ],
      },
      authoredExample: {
        prompt:
          "Two similar triangles have a pair of corresponding sides of 9 cm and 12 cm. Find the ratio of their perimeters and of their areas. If the smaller has area 54 \\(\\text{cm}^2\\), find the area of the larger.",
        steps: [
          "Scale factor: \\(9 : 12 = 3 : 4\\). The perimeters are in this same ratio, \\(3 : 4\\).",
          "Areas: square each term, \\(3^2 : 4^2 = 9 : 16\\).",
          "Larger area \\(= 54 \\times \\frac{16}{9} = 6 \\times 16 = 96\\ \\text{cm}^2\\).",
        ],
        answer: "Perimeters \\(3 : 4\\), areas \\(9 : 16\\), larger area 96 \\(\\text{cm}^2\\)",
      },
      selfCheckExample: {
        prompt: "The corresponding sides of two similar triangles are in the ratio 5 : 3. Find the ratio of their areas.",
        steps: ["Square both terms: \\(25 : 9\\)."],
        answer: "\\(25 : 9\\)",
      },
      practiceSet: [
        {
          prompt: "Two similar triangles have corresponding altitudes of 4 cm and 10 cm. Find the ratio of their areas.",
          answer: "\\(2 : 5\\) squared, \\(4 : 25\\)",
        },
        {
          prompt:
            "The corresponding sides of two similar triangles are in the ratio 3 : 7, and the smaller has area 27 \\(\\text{cm}^2\\). Find the area of the larger.",
          answer: "\\(27 \\times \\frac{49}{9} = 147\\ \\text{cm}^2\\)",
        },
        {
          prompt: "The perimeters of two similar triangles are 20 cm and 25 cm. Find the ratio of their areas.",
          answer: "\\(4 : 5\\) squared, \\(16 : 25\\)",
        },
        {
          prompt: "The corresponding medians of two similar triangles are in the ratio 2 : 7. Find the ratio of their perimeters.",
          answer: "\\(2 : 7\\), the same as the medians",
        },
      ],
      pyqExampleId: "d3431c32-81cb-4e19-94e3-b89a75c90a17",
      traps: [
        {
          title: "Leaving the side ratio unsquared",
          body:
            "If corresponding sides are in the ratio 11 : 6, the areas are 121 : 36, not 11 : 6. The unsquared ratio is nearly always one of the options.",
        },
        {
          title: "Squaring a ratio of lengths",
          body:
            "Perimeters, altitudes and medians scale exactly like the sides. Sides in the ratio 2 : 3 give perimeters 2 : 3; only the areas become 4 : 9.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtrsi-sides",
      name: "From the ratio of areas back to sides and altitudes",
      intuition:
        "This is the last idea run backwards. The areas are the squares of the lengths, so to get from areas to lengths you take a square root. The square roots are easy only when both areas are perfect squares, so first cancel any common factor until they are.",
      definition:
        "- **Ratio of any pair of matching lengths** (sides, altitudes, medians, perimeters) \\(= \\sqrt{\\text{ratio of areas}}\\).\n" +
        "- **Step 1:** write the areas as a fraction and cancel common factors. Large areas usually shrink to two perfect squares.\n" +
        "- **Step 2:** take the square root of the top and of the bottom.\n" +
        "- **Step 3:** if one length is given, multiply it by the root ratio, with the triangle you want on top.\n" +
        "- **Speed move:** check an option by squaring it. If a side of 15 matches a side of 18, the areas must be in the ratio \\(15^2 : 18^2 = 25 : 36\\).\n" +
        "- **When it breaks:** a fraction that will not cancel to two perfect squares still works, but the answer carries a root. Expect whole-number options only when the cancelled fraction is two squares.",
      formula: {
        label: "Lengths from the areas of similar triangles",
        latex: "\\frac{s_1}{s_2} = \\frac{h_1}{h_2} = \\sqrt{\\frac{\\text{Area}_1}{\\text{Area}_2}}",
      },
      authoredExample: {
        prompt:
          "Two similar triangles have areas 75 \\(\\text{cm}^2\\) and 108 \\(\\text{cm}^2\\). A side of the larger triangle is 18 cm. Find the corresponding side of the smaller one.",
        steps: [
          "Cancel the common factor 3: \\(\\frac{75}{108} = \\frac{25}{36}\\).",
          "Square roots: the sides are in the ratio \\(5 : 6\\).",
          "Smaller side \\(= 18 \\times \\frac{5}{6} = 15\\) cm.",
          "Check: \\(\\left(\\frac{15}{18}\\right)^2 = \\frac{25}{36}\\) and \\(108 \\times \\frac{25}{36} = 75\\).",
        ],
        answer: "15 cm",
      },
      selfCheckExample: {
        prompt:
          "Two similar triangles have areas 64 \\(\\text{cm}^2\\) and 121 \\(\\text{cm}^2\\). Find the ratio of their corresponding sides.",
        steps: ["\\(\\sqrt{64} : \\sqrt{121} = 8 : 11\\)."],
        answer: "\\(8 : 11\\)",
      },
      practiceSet: [
        {
          prompt:
            "Two similar triangles have areas 169 \\(\\text{cm}^2\\) and 225 \\(\\text{cm}^2\\). Find the ratio of their corresponding medians.",
          answer: "\\(13 : 15\\)",
        },
        {
          prompt:
            "Two similar triangles have areas 98 \\(\\text{cm}^2\\) and 162 \\(\\text{cm}^2\\). Find the ratio of their corresponding sides.",
          answer: "Cancel 2 to get \\(49 : 81\\), so \\(7 : 9\\)",
        },
        {
          prompt:
            "The areas of two similar triangles are in the ratio 4 : 9, and an altitude of the smaller is 10 cm. Find the corresponding altitude of the larger.",
          answer: "\\(10 \\times \\frac{3}{2} = 15\\) cm",
        },
        {
          prompt:
            "Two similar triangles have areas 48 \\(\\text{cm}^2\\) and 147 \\(\\text{cm}^2\\). The longest side of the smaller is 20 cm. Find the longest side of the larger.",
          answer: "\\(\\frac{48}{147} = \\frac{16}{49}\\), so \\(20 \\times \\frac{7}{4} = 35\\) cm",
        },
      ],
      pyqExampleId: "8d9d2f74-e154-4dc1-80e2-6c531df7dd4f",
      traps: [
        {
          title: "Using the area ratio as the side ratio",
          body:
            "Areas of 100 and 144 put the sides in the ratio 10 : 12, that is 5 : 6, not 100 : 144. Always take the square root before you scale a length.",
        },
        {
          title: "Scaling the wrong way round",
          body:
            "If the larger triangle's side is known and the smaller's is wanted, multiply by the small-over-large root, which is less than 1. An answer bigger than the given side means the fraction was turned upside down.",
        },
      ],
    },
  ],
};
