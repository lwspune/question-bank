import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_PY_SIMILARITY_NOTE: SubtopicNote = {
  subtopicName: "Similarity and Right Angled Triangles",
  title: "Similarity in a Right Angled Triangle",
  oneLineDefinition:
    "When the altitude is drawn to the hypotenuse of a right angled triangle, the two triangles formed are similar to the original triangle and to each other.",
  whyItMatters:
    "3 questions, two of them from board papers, both long items: in 2019 a proof that joins this theorem with the angle bisector property, and in 2025 a rectangle with a semicircle on one side, where a diagonal and a piece of it had to be found.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssg-py-altitude-similar",
      name: "The altitude on the hypotenuse makes three similar triangles",
      intuition:
        "Drop a perpendicular from the right angle to the hypotenuse. Each small triangle shares one acute angle with the big triangle and has a right angle, so all three have the same shape.",
      definition:
        "- **Theorem:** in a right angled triangle, if the altitude is drawn to the hypotenuse, then the two triangles formed are similar to the original triangle and to each other.\n" +
        "- **Given:** in \\(\\triangle ABC\\), \\(\\angle ABC = 90^\\circ\\), seg \\(BD \\perp\\) seg AC, A-D-C.\n" +
        "- **To prove:** \\(\\triangle ADB \\sim \\triangle ABC\\), \\(\\triangle BDC \\sim \\triangle ABC\\), \\(\\triangle ADB \\sim \\triangle BDC\\).\n" +
        "- In \\(\\triangle ADB\\) and \\(\\triangle ABC\\): \\(\\angle DAB \\cong \\angle BAC\\) (common angle), \\(\\angle ADB \\cong \\angle ABC\\) (each 90°), so \\(\\triangle ADB \\sim \\triangle ABC\\) (AA test) ... (I).\n" +
        "- In \\(\\triangle BDC\\) and \\(\\triangle ABC\\): \\(\\angle BCD \\cong \\angle ACB\\) (common angle), \\(\\angle BDC \\cong \\angle ABC\\) (each 90°), so \\(\\triangle BDC \\sim \\triangle ABC\\) (AA test) ... (II).\n" +
        "- From (I) and (II), \\(\\triangle ADB \\sim \\triangle BDC\\) ... (III), and \\(\\triangle ADB \\sim \\triangle BDC \\sim \\triangle ABC\\) (transitivity).\n" +
        "- Write the vertices in matching order: right angle under right angle, common angle under common angle.",
      formula: {
        label: "Three similar triangles",
        latex: "\\triangle ADB \\sim \\triangle BDC \\sim \\triangle ABC",
      },
      authoredExample: {
        prompt: "In \\(\\triangle XYZ\\), \\(\\angle XYZ = 90^\\circ\\) and seg \\(YW \\perp\\) hypotenuse XZ, X-W-Z. Prove that \\(\\triangle XWY \\sim \\triangle XYZ\\) and write the ratios of their corresponding sides.",
        steps: [
          "In \\(\\triangle XWY\\) and \\(\\triangle XYZ\\):",
          "\\(\\angle YXW \\cong \\angle ZXY\\) .......... common angle",
          "\\(\\angle XWY \\cong \\angle XYZ\\) .......... each 90°",
          "\\(\\therefore \\triangle XWY \\sim \\triangle XYZ\\) .......... AA test",
          "\\(\\dfrac{XW}{XY} = \\dfrac{WY}{YZ} = \\dfrac{XY}{XZ}\\) .......... corresponding sides of similar triangles",
        ],
        answer: "△XWY ~ △XYZ, with XW/XY = WY/YZ = XY/XZ",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), \\(\\angle BAC = 90^\\circ\\) and seg \\(AD \\perp\\) seg BC. Which angle of \\(\\triangle ABD\\) is equal to \\(\\angle ACB\\)?",
        steps: [
          "\\(\\triangle DBA \\sim \\triangle ABC\\): \\(\\angle B\\) is common and \\(\\angle BDA = \\angle BAC = 90^\\circ\\).",
          "The third angles match: \\(\\angle BAD\\) goes with \\(\\angle BCA\\).",
        ],
        answer: "∠BAD = ∠ACB",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle LMN\\), \\(\\angle LMN = 90^\\circ\\) and seg \\(MP \\perp\\) hypotenuse LN. Complete: \\(\\triangle LPM \\sim \\triangle\\ \\_\\_\\_ \\sim \\triangle\\ \\_\\_\\_\\).", answer: "\\(\\triangle LPM \\sim \\triangle MPN \\sim \\triangle LMN\\)" },
        { prompt: "In \\(\\triangle PQR\\), \\(\\angle Q = 90^\\circ\\) and seg \\(QS \\perp\\) PR. Name the test that proves \\(\\triangle PSQ \\sim \\triangle PQR\\), and the two pairs of angles it uses.", answer: "AA test: \\(\\angle P\\) is common and \\(\\angle PSQ = \\angle PQR = 90^\\circ\\)" },
      ],
      pyqExampleId: "7e4baecc-b27c-4240-8260-20542da8d72d",
      traps: [
        {
          title: "Writing the vertices in the wrong order",
          body: "\\(\\triangle ADB \\sim \\triangle ABC\\) puts D (the right angle of the small triangle) under B (the right angle of the big one). Writing \\(\\triangle ADB \\sim \\triangle ACB\\) pairs the wrong sides and every ratio after it is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssg-py-side-product",
      name: "A side squared equals the hypotenuse times its own segment",
      intuition:
        "Each side that makes the right angle belongs to one small triangle and to the big one. Matching their sides gives the side squared as the whole hypotenuse times the piece next to that side.",
      definition:
        "- From \\(\\triangle ABC \\sim \\triangle ADB\\): \\(\\dfrac{AB}{AD} = \\dfrac{AC}{AB}\\), so \\(AB^2 = AD \\times AC\\) ... (I).\n" +
        "- From \\(\\triangle ABC \\sim \\triangle BDC\\): \\(\\dfrac{BC}{DC} = \\dfrac{AC}{BC}\\), so \\(BC^2 = DC \\times AC\\) ... (II).\n" +
        "- These are the two steps of the book's proof of Pythagoras theorem: adding them gives \\(AB^2 + BC^2 = AC(AD + DC) = AC^2\\).\n" +
        "- Each side pairs with the segment that **touches it**: AB with AD (both meet at A), BC with DC (both meet at C).\n" +
        "- In a longer problem, first find the right angle: a rectangle's angle, or an angle inscribed in a semicircle (board 2025).",
      formula: {
        label: "Side and its segment of the hypotenuse",
        latex: "AB^2 = AD \\times AC, \\qquad BC^2 = DC \\times AC",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), \\(\\angle ABC = 90^\\circ\\), seg \\(BD \\perp\\) seg AC, \\(AD = 4\\) and \\(DC = 5\\). Find AB and BC.",
        steps: [
          "\\(AC = AD + DC = 4 + 5 = 9\\) .......... A-D-C",
          "\\(AB^2 = AD \\times AC = 4 \\times 9 = 36\\), so \\(AB = 6\\)",
          "\\(BC^2 = DC \\times AC = 5 \\times 9 = 45\\), so \\(BC = \\sqrt{45} = 3\\sqrt{5}\\)",
        ],
        answer: "AB = 6 and BC = 3√5",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\), \\(\\angle PQR = 90^\\circ\\), seg \\(QS \\perp\\) seg PR, \\(PQ = 6\\) and \\(PR = 10\\). Find PS.",
        steps: [
          "\\(PQ^2 = PS \\times PR\\)",
          "\\(36 = PS \\times 10\\), so \\(PS = 3.6\\).",
        ],
        answer: "PS = 3.6",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle LMN\\), \\(\\angle LMN = 90^\\circ\\), seg \\(MP \\perp\\) LN, \\(LP = 2\\) and \\(LN = 8\\). Find LM.", answer: "\\(LM^2 = LP \\times LN = 16\\), so \\(LM = 4\\)" },
        { prompt: "In \\(\\triangle XYZ\\), \\(\\angle XYZ = 90^\\circ\\), seg \\(YW \\perp\\) XZ, \\(XY = 8\\) and \\(XZ = 16\\). Find XW and WZ.", answer: "\\(XW = \\dfrac{64}{16} = 4\\), \\(WZ = 16 - 4 = 12\\)" },
      ],
      pyqExampleId: "94bbf4f2-ac1d-4316-ba01-3206ce57a2e0",
      traps: [
        {
          title: "Pairing a side with the far segment",
          body: "\\(AB^2 = AD \\times AC\\), not \\(DC \\times AC\\). The segment in the product is the one that touches the side.",
        },
        {
          title: "Not saying why the angle is right",
          body: "In a figure with a semicircle, write 'angle inscribed in a semicircle is a right angle' before using the similar right triangles. Without it the perpendicular has no reason.",
        },
      ],
    },
  ],
};
