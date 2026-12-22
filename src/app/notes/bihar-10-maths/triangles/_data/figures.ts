import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_TR_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Similar Figures",
  title: "Similar Figures and Similar Polygons",
  oneLineDefinition:
    "Figures with the same shape are similar even when their sizes differ, and two polygons with the same number of sides are similar when their angles match and their sides are in one ratio.",
  whyItMatters:
    "2 questions, both MCQs from the 2026 paper: which type of triangle is always similar, and how the sides of two similar polygons are related.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmtr-always-alike",
      name: "Figures that are always similar",
      intuition:
        "Zoom a picture on a phone screen. It grows, but its shape does not change. Some figures have a shape fixed by their type alone, like a circle. Any two of them are similar, whatever their size.",
      definition:
        "- **Similar figures:** the same shape, but not necessarily the same size.\n" +
        "- **Congruent figures:** the same shape and the same size. Every congruent pair is similar, but a similar pair need not be congruent.\n" +
        "- **Always similar:** any two circles, any two squares, any two equilateral triangles. Only their size can change.\n" +
        "- Every angle of an equilateral triangle is \\(60^\\circ\\), so two of them always have matching angles.\n" +
        "- **Not always similar:** two scalene triangles, two isosceles triangles, two rectangles, two rhombuses. Their angles or side ratios can change from one to the next.",
      authoredExample: {
        prompt: "Two isosceles triangles have top angles of \\(40^\\circ\\) and \\(100^\\circ\\). Are they similar?",
        steps: [
          "Each base angle of the first is \\((180^\\circ - 40^\\circ) \\div 2 = 70^\\circ\\).",
          "Each base angle of the second is \\((180^\\circ - 100^\\circ) \\div 2 = 40^\\circ\\).",
          "The angles \\(40^\\circ, 70^\\circ, 70^\\circ\\) do not match \\(100^\\circ, 40^\\circ, 40^\\circ\\).",
        ],
        answer: "No. Two isosceles triangles need not be similar.",
      },
      selfCheckExample: {
        prompt: "Fill in the blank: Any two squares are ________, but they need not be congruent.",
        steps: [
          "Every square has four right angles.",
          "All four sides of a square are equal, so two squares have every pair of sides in the same ratio.",
        ],
        answer: "similar",
      },
      practiceSet: [
        { prompt: "True or false: any two rectangles are similar.", answer: "False: a 2 cm by 3 cm rectangle and a 2 cm by 8 cm rectangle have equal angles, but their sides are not in one ratio" },
        { prompt: "Two circles have radii 4 cm and 10 cm. Are they similar, congruent, or both?", answer: "Similar only" },
        { prompt: "True or false: every pair of congruent triangles is a pair of similar triangles.", answer: "True: same shape and same size, with side ratio 1" },
      ],
      pyqExampleId: "00d3c818-3abc-4495-a642-d8c6c8648e4b",
      traps: [
        {
          title: "Isosceles sounds safe but is not",
          body: "Isosceles triangles share a property (two equal sides), not a shape. Their top angle can be anything, so when a question asks which triangles are always similar, pick equilateral.",
        },
        {
          title: "Picking 'None of these' too fast",
          body: "'None of these' is wrong whenever equilateral triangles, squares or circles are among the options, because each of these is always similar to another of its kind.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmtr-polygon-rule",
      name: "Two conditions for similar polygons",
      intuition:
        "For a polygon, the angles fix the corners and the side ratio fixes the stretch. You need both. A square and a long rectangle share all their angles and still look different.",
      definition:
        "- Two polygons with the **same number of sides** are similar when (i) their corresponding **angles are equal** and (ii) their corresponding **sides are in the same ratio**, that is, directly proportional.\n" +
        "- One condition alone is not enough for a polygon: a square and a rhombus that is not a square have all sides in one ratio, but their angles differ.\n" +
        "- The common ratio of the corresponding sides is called the **scale factor** (or the Representative Fraction). Maps and building plans are drawn to a scale factor.",
      formula: {
        label: "Two similar quadrilaterals",
        latex: "\\angle A = \\angle W,\\ \\angle B = \\angle X,\\ \\angle C = \\angle Y,\\ \\angle D = \\angle Z \\quad \\text{and} \\quad \\frac{AB}{WX} = \\frac{BC}{XY} = \\frac{CD}{YZ} = \\frac{DA}{ZW}",
      },
      authoredExample: {
        prompt: "Quadrilateral ABCD has \\(AB = 3\\) cm, \\(BC = 4\\) cm, \\(CD = 5\\) cm and \\(DA = 6\\) cm. Quadrilateral WXYZ is similar to it, with \\(WX = 4.5\\) cm matching AB. Find the other sides of WXYZ.",
        steps: [
          "Scale factor \\(= \\dfrac{WX}{AB} = \\dfrac{4.5}{3} = 1.5\\).",
          "\\(XY = 1.5 \\times 4 = 6\\) cm and \\(YZ = 1.5 \\times 5 = 7.5\\) cm.",
          "\\(ZW = 1.5 \\times 6 = 9\\) cm.",
        ],
        answer: "\\(XY = 6\\) cm, \\(YZ = 7.5\\) cm, \\(ZW = 9\\) cm",
      },
      selfCheckExample: {
        prompt: "A square has side 5 cm. A rhombus has side 5 cm and one angle of \\(70^\\circ\\). Are they similar?",
        steps: [
          "The sides are in one ratio, 5 : 5.",
          "The square's angles are all \\(90^\\circ\\), but the rhombus has angles of \\(70^\\circ\\) and \\(110^\\circ\\).",
        ],
        answer: "No: the angles do not match",
      },
      practiceSet: [
        { prompt: "Fill in the blank: The common ratio of the corresponding sides of two similar polygons is called the ________.", answer: "scale factor" },
        { prompt: "Two similar pentagons have scale factor 2. A side of the smaller one is 3.5 cm. Find the matching side of the larger one.", answer: "7 cm" },
      ],
      pyqExampleId: "bfd59cb5-3691-4b8d-9505-ab684cf13e40",
      traps: [
        {
          title: "Equal is not the same as proportional",
          body: "Similar polygons need not have equal sides; equal sides would make them congruent. Their sides are in one ratio, so the right word is 'directly proportional', not 'equal'.",
        },
        {
          title: "Inversely proportional is backwards",
          body: "If one side of the larger polygon is twice its match, every side is twice its match. The sides grow together, which is direct proportion. Inverse proportion would make one shrink as the other grows.",
        },
        {
          title: "Checking only the angles of a polygon",
          body: "For triangles, equal angles are enough. For a polygon with four or more sides you must also check that the sides are in one ratio.",
        },
      ],
    },
  ],
};
