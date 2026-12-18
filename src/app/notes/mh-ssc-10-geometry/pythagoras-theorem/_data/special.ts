import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_PY_SPECIAL_NOTE: SubtopicNote = {
  subtopicName: "Property of 30-60-90 and 45-45-90 Triangles",
  title: "The 30°-60°-90° and 45°-45°-90° Triangles",
  oneLineDefinition:
    "In a 30°-60°-90° triangle the side opposite 30° is half the hypotenuse and the side opposite 60° is root 3 by 2 times it; in a 45°-45°-90° triangle each perpendicular side is 1 by root 2 times the hypotenuse.",
  whyItMatters:
    "14 questions, seven of them from board papers. The 30°-60°-90° property gave a one or two mark item in 2016, 2023, 2024 and 2026; the 45°-45°-90° property came in 2022 and as a 2026 activity, and 2017 asked for its proof.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssg-py-thirty-sixty",
      name: "The 30-60-90 property",
      intuition:
        "Fold an equilateral triangle in half along its height and you get a 30°-60°-90° triangle. The short side is half of the old side, which is now the hypotenuse.",
      definition:
        "- **Property:** if the acute angles of a right angled triangle are 30° and 60°, then the side opposite the 30° angle is half of the hypotenuse, and the side opposite the 60° angle is \\(\\dfrac{\\sqrt{3}}{2}\\) times the hypotenuse.\n" +
        "- The book's example: in \\(\\triangle LMN\\), \\(\\angle L = 30^\\circ\\), \\(\\angle N = 60^\\circ\\), \\(\\angle M = 90^\\circ\\) and \\(LN = 6\\) cm give \\(MN = 3\\) cm and \\(LM = 3\\sqrt{3}\\) cm.\n" +
        "- **Steps:** find the third angle by the angle sum, mark the hypotenuse (opposite 90°), then name the side opposite each acute angle.\n" +
        "- **Equilateral triangle of side \\(a\\):** its height splits it into two 30°-60°-90° triangles, so the height is \\(\\dfrac{\\sqrt{3}}{2}a\\) and the foot of the height is the midpoint of the base.\n" +
        "- If the side opposite 60° is known, divide by \\(\\dfrac{\\sqrt{3}}{2}\\) to get the hypotenuse.",
      formula: {
        label: "30-60-90 triangle",
        latex: "\\text{opposite } 30^\\circ = \\frac{1}{2} \\times \\text{hypotenuse}, \\qquad \\text{opposite } 60^\\circ = \\frac{\\sqrt{3}}{2} \\times \\text{hypotenuse}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), \\(\\angle Q = 90^\\circ\\), \\(\\angle P = 60^\\circ\\) and \\(PR = 20\\). Find PQ and QR.",
        steps: [
          "\\(\\angle R = 180^\\circ - 90^\\circ - 60^\\circ = 30^\\circ\\) .......... sum of the angles of a triangle",
          "PR is the hypotenuse. PQ is opposite \\(\\angle R = 30^\\circ\\), and QR is opposite \\(\\angle P = 60^\\circ\\).",
          "\\(PQ = \\dfrac{1}{2} \\times PR = \\dfrac{1}{2} \\times 20 = 10\\) .......... 30°-60°-90° theorem",
          "\\(QR = \\dfrac{\\sqrt{3}}{2} \\times PR = \\dfrac{\\sqrt{3}}{2} \\times 20 = 10\\sqrt{3}\\)",
        ],
        answer: "PQ = 10 and QR = 10√3",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle XYZ\\), \\(\\angle Y = 90^\\circ\\), \\(\\angle Z = 30^\\circ\\) and \\(XY = 5\\). Find XZ and YZ.",
        steps: [
          "XY is opposite \\(\\angle Z = 30^\\circ\\), so \\(XY = \\dfrac{1}{2} \\times XZ\\) and \\(XZ = 10\\).",
          "\\(\\angle X = 60^\\circ\\) and YZ is opposite it, so \\(YZ = \\dfrac{\\sqrt{3}}{2} \\times 10 = 5\\sqrt{3}\\).",
        ],
        answer: "XZ = 10 and YZ = 5√3",
      },
      practiceSet: [
        { prompt: "Find the height of an equilateral triangle of side 8 cm.", answer: "\\(\\dfrac{\\sqrt{3}}{2} \\times 8 = 4\\sqrt{3}\\) cm" },
        { prompt: "In a 30°-60°-90° triangle the side opposite the 60° angle is \\(9\\sqrt{3}\\). Find the hypotenuse.", answer: "\\(9\\sqrt{3} \\div \\dfrac{\\sqrt{3}}{2} = 18\\)" },
        { prompt: "In \\(\\triangle ABC\\), \\(\\angle B = 90^\\circ\\), \\(\\angle A = 30^\\circ\\) and \\(AC = 16\\). Find BC.", answer: "BC is opposite \\(30^\\circ\\): \\(BC = 8\\)" },
      ],
      pyqExampleId: "9c399e8d-e9ca-4039-8e05-cc0c54e9b7df",
      traps: [
        {
          title: "Halving the side next to the 30° angle",
          body: "Half the hypotenuse is the side OPPOSITE the 30° angle, never the side touching it. In \\(\\triangle XYZ\\) with \\(\\angle Z = 30^\\circ\\), the half side is XY, which does not touch Z.",
        },
        {
          title: "Swapping 1/2 and root 3 by 2",
          body: "The shorter side goes with the smaller angle: \\(\\dfrac{1}{2}\\) for the side opposite 30°, \\(\\dfrac{\\sqrt{3}}{2}\\) for the side opposite 60°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssg-py-forty-five",
      name: "The 45-45-90 property",
      intuition:
        "Cut a square along its diagonal and you get two 45°-45°-90° triangles. The two short sides are equal, and the diagonal is root 2 times a side.",
      definition:
        "- **Property:** if the acute angles of a right angled triangle are 45° and 45°, then each of the perpendicular sides is \\(\\dfrac{1}{\\sqrt{2}}\\) times the hypotenuse.\n" +
        "- The book's example: in \\(\\triangle XYZ\\) with hypotenuse \\(ZY = 3\\sqrt{2}\\) cm, \\(XY = XZ = \\dfrac{1}{\\sqrt{2}} \\times 3\\sqrt{2} = 3\\) cm.\n" +
        "- Such a triangle is an **isosceles right angled triangle**: the two equal sides make the right angle. If a side is \\(x\\), the hypotenuse is \\(x\\sqrt{2}\\).\n" +
        "- **Proof outline** (board 2017): in \\(\\triangle ABC\\), \\(\\angle A = \\angle C = 45^\\circ\\), \\(\\angle B = 90^\\circ\\).\n" +
        "- \\(AB = BC\\) ... sides opposite congruent angles.\n" +
        "- \\(AC^2 = AB^2 + BC^2 = 2AB^2\\) ... Pythagoras theorem.\n" +
        "- \\(AB^2 = \\dfrac{1}{2}AC^2\\), so \\(AB = BC = \\dfrac{1}{\\sqrt{2}}AC\\).\n" +
        "- The present book recalls this property from Class 9 without proving it, so the proof above is all you need.",
      formula: {
        label: "45-45-90 triangle",
        latex: "\\text{each perpendicular side} = \\frac{1}{\\sqrt{2}} \\times \\text{hypotenuse}",
      },
      authoredExample: {
        prompt: "\\(\\triangle LMN\\) is an isosceles right angled triangle with the right angle at M and hypotenuse \\(LN = 7\\sqrt{2}\\). Find LM and MN.",
        steps: [
          "LM = MN, so the two acute angles are equal and each is half of the remaining angle sum.",
          "\\(LM = MN = \\dfrac{1}{\\sqrt{2}} \\times LN\\) .......... property of an isosceles right angled triangle",
          "\\(= \\dfrac{1}{\\sqrt{2}} \\times 7\\sqrt{2} = 7\\)",
        ],
        answer: "LM = MN = 7",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\), \\(PQ = QR = 4\\) and \\(\\angle Q\\) is a right angle. Find PR.",
        steps: [
          "The equal sides make the right angle, so this is an isosceles right angled triangle.",
          "\\(PR = \\sqrt{2} \\times PQ = 4\\sqrt{2}\\).",
        ],
        answer: "PR = 4√2",
      },
      practiceSet: [
        { prompt: "In an isosceles right angled triangle the hypotenuse is \\(\\sqrt{18}\\). Find each of the other sides.", answer: "\\(\\sqrt{18} = 3\\sqrt{2}\\), so each side is \\(\\dfrac{1}{\\sqrt{2}} \\times 3\\sqrt{2} = 3\\)" },
        { prompt: "The hypotenuse of a 45°-45°-90° triangle is 10. Find each perpendicular side.", answer: "\\(\\dfrac{10}{\\sqrt{2}} = 5\\sqrt{2}\\)" },
      ],
      pyqExampleId: "8df63664-e816-4adc-a71d-82b5b84dac3d",
      traps: [
        {
          title: "Multiplying when you should divide",
          body: "From the hypotenuse to a side, multiply by \\(\\dfrac{1}{\\sqrt{2}}\\); from a side to the hypotenuse, multiply by \\(\\sqrt{2}\\). The hypotenuse is always the longest side, so check your answer is longer or shorter as it should be.",
        },
        {
          title: "Leaving the root unsimplified",
          body: "Write \\(\\sqrt{18}\\) as \\(3\\sqrt{2}\\) before multiplying by \\(\\dfrac{1}{\\sqrt{2}}\\), as the book does in its activity, so the roots cancel and the side is a whole number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssg-py-half-hypotenuse-angle",
      name: "A side half the hypotenuse means a 30 degree angle",
      intuition:
        "Run the 30°-60°-90° property backwards. In a right angled triangle, a side that is exactly half the hypotenuse must face a 30° angle.",
      definition:
        "- **Converse of the 30°-60°-90° theorem:** in a right angled triangle, if one side is half of the hypotenuse, then the angle opposite to that side is 30°.\n" +
        "- It works only in a **right angled** triangle. If only the three sides are given, first show the right angle by the converse of Pythagoras theorem: the angle opposite the longest side is 90°.\n" +
        "- Then compare the shortest side with the hypotenuse, and name the angle opposite it.\n" +
        "- The third angle is \\(180^\\circ - 90^\\circ - 30^\\circ = 60^\\circ\\).",
      formula: {
        label: "Converse of the 30-60-90 theorem",
        latex: "\\text{side} = \\frac{1}{2} \\times \\text{hypotenuse} \\;\\Rightarrow\\; \\text{angle opposite it} = 30^\\circ",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), \\(PQ = 5\\), \\(QR = 5\\sqrt{3}\\) and \\(PR = 10\\). Find \\(\\angle R\\).",
        steps: [
          "\\(PQ^2 + QR^2 = 25 + 75 = 100 = PR^2\\), so \\(\\angle Q = 90^\\circ\\) .......... converse of Pythagoras theorem",
          "\\(PQ = 5 = \\dfrac{1}{2} \\times 10 = \\dfrac{1}{2} \\times PR\\)",
          "PQ is opposite \\(\\angle R\\), so \\(\\angle R = 30^\\circ\\) .......... converse of 30°-60°-90° theorem",
        ],
        answer: "∠R = 30°",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle XYZ\\), \\(\\angle Y = 90^\\circ\\), \\(XZ = 14\\) and \\(XY = 7\\). Find \\(\\angle Z\\) and \\(\\angle X\\).",
        steps: [
          "\\(XY = \\dfrac{1}{2} \\times XZ\\), and XY is opposite \\(\\angle Z\\), so \\(\\angle Z = 30^\\circ\\).",
          "\\(\\angle X = 180^\\circ - 90^\\circ - 30^\\circ = 60^\\circ\\).",
        ],
        answer: "∠Z = 30° and ∠X = 60°",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), \\(AB = 4\\), \\(BC = 4\\sqrt{3}\\) and \\(AC = 8\\). Find \\(\\angle C\\).", answer: "\\(16 + 48 = 64\\), so \\(\\angle B = 90^\\circ\\); AB is half of AC and opposite \\(\\angle C\\), so \\(\\angle C = 30^\\circ\\)" },
      ],
      pyqExampleId: "72fdd3b4-6d45-42f1-a9f2-c719430b0038",
      traps: [
        {
          title: "Using the converse before proving the right angle",
          body: "The half-hypotenuse rule needs a right angle. When only three sides are given, test the squares first; without that step the 30° answer has no reason.",
        },
      ],
    },
  ],
};
