import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_TR_PYTHAGORAS_NOTE: SubtopicNote = {
  subtopicName: "Pythagoras Theorem",
  title: "Pythagoras Theorem and Its Converse",
  oneLineDefinition:
    "In a right triangle the square of the hypotenuse equals the sum of the squares of the other two sides, and a triangle whose sides fit this rule has a right angle.",
  whyItMatters:
    "13 questions: four from 2024, two from 2025 and seven from 2026. MCQs asked for a missing side, the height or area of an equilateral triangle, the side of a rhombus and which set is not a Pythagorean triplet. Written answers proved the theorem (2026), proved results on equilateral and isosceles right triangles (2024 and 2025), and found lengths in right, isosceles and equilateral triangles (2024 and 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmtr-pyth-proof",
      name: "Statement and proof by similar triangles",
      intuition:
        "Drop a perpendicular from the right angle to the hypotenuse. It cuts the triangle into two smaller triangles, and each is similar to the whole one. Two ratios from these similarities, added together, give the theorem.",
      definition:
        "- **Statement:** in a right triangle, the square of the hypotenuse is equal to the sum of the squares of the other two sides.\n" +
        "- **Given:** \\(\\triangle PQR\\) with \\(\\angle Q = 90^\\circ\\). **To prove:** \\(PR^2 = PQ^2 + QR^2\\).\n" +
        "- **Construction:** draw \\(QS \\perp PR\\), meeting PR at S.\n" +
        "- \\(\\triangle PSQ \\sim \\triangle PQR\\) (AA: \\(\\angle P\\) common, \\(\\angle PSQ = \\angle PQR = 90^\\circ\\)), so \\(\\dfrac{PS}{PQ} = \\dfrac{PQ}{PR}\\), that is \\(PQ^2 = PS \\times PR\\).\n" +
        "- \\(\\triangle QSR \\sim \\triangle PQR\\) (AA: \\(\\angle R\\) common, \\(\\angle QSR = \\angle PQR = 90^\\circ\\)), so \\(\\dfrac{SR}{QR} = \\dfrac{QR}{PR}\\), that is \\(QR^2 = SR \\times PR\\).\n" +
        "- Add the two: \\(PQ^2 + QR^2 = PR \\times (PS + SR) = PR \\times PR = PR^2\\).\n" +
        "- **Syllabus:** the present NCERT Class 10 book drops this theorem, but the Bihar papers asked about it in 2024, 2025 and 2026, and asked for the full proof in 2026.",
      formula: {
        label: "Pythagoras theorem",
        latex: "\\angle Q = 90^\\circ \\;\\Rightarrow\\; PR^2 = PQ^2 + QR^2",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), \\(\\angle Q = 90^\\circ\\) and S is the point on PR with \\(QS \\perp PR\\). If \\(PS = 4\\) cm and \\(SR = 5\\) cm, find PQ.",
        steps: [
          "\\(PR = PS + SR = 4 + 5 = 9\\) cm.",
          "From \\(\\triangle PSQ \\sim \\triangle PQR\\), \\(PQ^2 = PS \\times PR = 4 \\times 9 = 36\\).",
          "\\(PQ = 6\\) cm.",
          "Check: \\(QR^2 = SR \\times PR = 45\\), and \\(36 + 45 = 81 = PR^2\\).",
        ],
        answer: "\\(PQ = 6\\) cm",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle XYZ\\), \\(\\angle Y = 90^\\circ\\). Name the hypotenuse and write Pythagoras theorem for this triangle.",
        steps: [
          "The hypotenuse is the side opposite the right angle Y.",
          "Its square is the sum of the squares of the other two sides.",
        ],
        answer: "XZ is the hypotenuse, and \\(XZ^2 = XY^2 + YZ^2\\)",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), \\(\\angle B = 90^\\circ\\) and \\(BD \\perp AC\\). If \\(AD = 2\\) cm and \\(AC = 8\\) cm, find AB.", answer: "\\(AB^2 = AD \\times AC = 16\\), so \\(AB = 4\\) cm" },
        { prompt: "Which side of a right triangle is always the longest?", answer: "The hypotenuse, the side opposite the right angle" },
      ],
      pyqExampleId: "a4cb1012-94a1-471e-a50a-53777a7c5ae1",
      traps: [
        {
          title: "The hypotenuse on the wrong side",
          body: "The hypotenuse is opposite the right angle, and its square stands alone. With \\(\\angle Q = 90^\\circ\\), write \\(PR^2 = PQ^2 + QR^2\\), never \\(PQ^2 = PR^2 + QR^2\\).",
        },
        {
          title: "Ratios with no reasons",
          body: "State why each small triangle is similar to the whole one (a common angle and a right angle, AA) before you write its ratio. The ratios alone lose those steps.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmtr-pyth-sides",
      name: "Finding a missing side",
      intuition:
        "Spot the right angle first. The side opposite it is the hypotenuse. Add squares to find the hypotenuse; subtract squares to find one of the shorter sides.",
      definition:
        "- **Hypotenuse unknown:** \\(c = \\sqrt{a^2 + b^2}\\).\n" +
        "- **Shorter side unknown:** \\(a = \\sqrt{c^2 - b^2}\\).\n" +
        "- **Hidden right angles:** the perpendicular from the top vertex of an isosceles triangle bisects the base; the diagonals of a rhombus bisect each other at right angles.\n" +
        "- **Isosceles right triangle** with equal sides a: the hypotenuse squared is \\(a^2 + a^2 = 2a^2\\).\n" +
        "- **Word problems:** if two sides are unknown, write two equations from the data (perimeter, difference) and solve them; then check the answer with Pythagoras.",
      formula: {
        label: "Pythagoras theorem for a side",
        latex: "c^2 = a^2 + b^2",
        symbols: [
          { symbol: "\\(c\\)", meaning: "the hypotenuse, opposite the right angle" },
          { symbol: "\\(a, b\\)", meaning: "the other two sides" },
        ],
      },
      authoredExample: {
        prompt: "An isosceles triangle has equal sides of 41 cm and a base of 18 cm. Find the length of the perpendicular from the top vertex to the base.",
        steps: [
          "The perpendicular bisects the base, so each half is 9 cm.",
          "Height \\(= \\sqrt{41^2 - 9^2} = \\sqrt{1681 - 81} = \\sqrt{1600}\\).",
          "Height \\(= 40\\) cm.",
        ],
        answer: "40 cm",
      },
      selfCheckExample: {
        prompt: "A ladder 2.5 m long leans against a wall with its foot 0.7 m from the wall. How high up the wall does it reach?",
        steps: [
          "The wall meets the ground at a right angle, so the ladder is the hypotenuse.",
          "Height \\(= \\sqrt{2.5^2 - 0.7^2} = \\sqrt{6.25 - 0.49} = \\sqrt{5.76}\\).",
        ],
        answer: "2.4 m",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle LMN\\), \\(\\angle M = 90^\\circ\\), \\(LN = 61\\) cm and \\(LM = 11\\) cm. Find MN.", answer: "60 cm" },
        { prompt: "A right triangle has perimeter 70 cm and hypotenuse 29 cm, and its other two sides differ by 1 cm. Find them.", answer: "21 cm and 20 cm: they add up to 41 and differ by 1, and \\(441 + 400 = 841\\)" },
        { prompt: "The equal sides of an isosceles right triangle are 6 cm each. Find the hypotenuse.", answer: "\\(6\\sqrt{2}\\) cm" },
      ],
      pyqExampleId: "9eec356d-8473-41ec-a0da-ffe562804e2d",
      traps: [
        {
          title: "Adding when you should subtract",
          body: "If the hypotenuse is known, the missing side is the root of a difference of squares. Adding gives a side longer than the hypotenuse, which is impossible.",
        },
        {
          title: "Using the full diagonals",
          body: "The diagonals of a rhombus bisect each other, so the right triangle inside has legs of half of each diagonal. Using the whole diagonals doubles the answer.",
        },
        {
          title: "Root of a sum is not a sum of roots",
          body: "\\(\\sqrt{a^2 + b^2}\\) is not \\(a + b\\). Legs of 9 cm and 12 cm give a hypotenuse of 15 cm, not 21 cm.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmtr-pyth-converse",
      name: "The converse: is there a right angle?",
      intuition:
        "Turn the theorem around. Square the longest side, then add the squares of the other two. If the answers match, the angle opposite the longest side is a right angle.",
      definition:
        "- **Converse:** in a triangle, if the square of one side is equal to the sum of the squares of the other two sides, then the angle opposite the first side is a right angle.\n" +
        "- Always test the **longest** side as the possible hypotenuse.\n" +
        "- The right angle is at the vertex **opposite** the longest side: if AC is the longest, the right angle is at B.\n" +
        "- **Pythagorean triplet:** three natural numbers a, b, c with \\(a^2 + b^2 = c^2\\), such as 3, 4, 5 and 5, 12, 13. A whole-number multiple of a triplet is a triplet too, such as 6, 8, 10.",
      formula: {
        label: "Converse of Pythagoras theorem",
        latex: "AB^2 + BC^2 = AC^2 \\;\\Rightarrow\\; \\angle B = 90^\\circ",
      },
      authoredExample: {
        prompt: "The sides of \\(\\triangle PQR\\) are \\(PQ = 20\\) cm, \\(QR = 21\\) cm and \\(PR = 29\\) cm. Is it a right triangle? If so, where is the right angle?",
        steps: [
          "PR is the longest side.",
          "\\(PQ^2 + QR^2 = 400 + 441 = 841\\) and \\(PR^2 = 29^2 = 841\\).",
          "They are equal, so the angle opposite PR is a right angle.",
        ],
        answer: "Yes, \\(\\angle Q = 90^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle XYZ\\), \\(XY = 3\\sqrt{2}\\) cm, \\(YZ = 3\\sqrt{2}\\) cm and \\(XZ = 6\\) cm. Find \\(\\angle Y\\).",
        steps: [
          "\\(XY^2 + YZ^2 = 18 + 18 = 36\\) and \\(XZ^2 = 36\\).",
          "The angle opposite XZ is \\(\\angle Y\\).",
        ],
        answer: "\\(\\angle Y = 90^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Is a triangle with sides 6 cm, 7 cm and 9 cm right angled?", answer: "No: \\(36 + 49 = 85\\), but \\(9^2 = 81\\)" },
        { prompt: "Write the next whole-number multiple of the triplet 5, 12, 13.", answer: "10, 24, 26" },
      ],
      pyqExampleId: "3ce32af1-04a0-4712-8d12-2bf6d0dd2abc",
      traps: [
        {
          title: "Testing the wrong side",
          body: "Only the longest side can be the hypotenuse. Checking whether two squares add up to the square of a shorter side always fails and can make you reject a right triangle.",
        },
        {
          title: "Right angle at the wrong vertex",
          body: "The right angle is opposite the hypotenuse. If AC is the longest side, the right angle is \\(\\angle B\\), not \\(\\angle A\\) or \\(\\angle C\\).",
        },
        {
          title: "Close is not equal",
          body: "A triplet must fit exactly. If the sum of the two smaller squares misses the largest square by any amount, the three numbers are not a triplet.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmtr-equilateral-height",
      name: "Height and area of an equilateral triangle",
      intuition:
        "The altitude of an equilateral triangle splits it into two equal right triangles. Each has the full side as hypotenuse and half the side as base, so Pythagoras gives the height in one line.",
      definition:
        "- In equilateral \\(\\triangle ABC\\) of side a, draw \\(AD \\perp BC\\). Then \\(\\triangle ABD \\cong \\triangle ACD\\) (RHS), so \\(BD = DC = \\dfrac{a}{2}\\).\n" +
        "- \\(AD^2 = a^2 - \\left(\\dfrac{a}{2}\\right)^2 = \\dfrac{3a^2}{4}\\), so the **height** is \\(\\dfrac{\\sqrt{3}}{2}a\\).\n" +
        "- **Area** \\(= \\dfrac{1}{2} \\times a \\times \\dfrac{\\sqrt{3}}{2}a = \\dfrac{\\sqrt{3}}{4}a^2\\).\n" +
        "- **Height known, side wanted:** \\(a = \\dfrac{2h}{\\sqrt{3}}\\).\n" +
        "- If the side is written as \\(2a\\), the height is \\(\\dfrac{\\sqrt{3}}{2} \\times 2a = \\sqrt{3}\\,a\\).",
      formula: {
        label: "Equilateral triangle of side a",
        latex: "h = \\frac{\\sqrt{3}}{2}a, \\qquad \\text{Area} = \\frac{\\sqrt{3}}{4}a^2",
      },
      authoredExample: {
        prompt: "Find the height and the area of an equilateral triangle of side 10 cm.",
        steps: [
          "Height \\(= \\dfrac{\\sqrt{3}}{2} \\times 10 = 5\\sqrt{3}\\) cm.",
          "Area \\(= \\dfrac{\\sqrt{3}}{4} \\times 10^2 = 25\\sqrt{3}\\) sq cm.",
        ],
        answer: "Height \\(5\\sqrt{3}\\) cm, area \\(25\\sqrt{3}\\) sq cm",
      },
      selfCheckExample: {
        prompt: "An equilateral triangle has height \\(4\\sqrt{3}\\) cm. Find its side.",
        steps: [
          "\\(\\dfrac{\\sqrt{3}}{2}a = 4\\sqrt{3}\\).",
          "\\(a = 4 \\times 2\\).",
        ],
        answer: "8 cm",
      },
      practiceSet: [
        { prompt: "Find the area of an equilateral triangle of side 6 cm.", answer: "\\(9\\sqrt{3}\\) sq cm" },
        { prompt: "The side of an equilateral triangle is \\(4a\\) cm. Find its height.", answer: "\\(2\\sqrt{3}\\,a\\) cm" },
      ],
      pyqExampleId: "dd962e3e-5ceb-4b94-8de4-1e6730847750",
      traps: [
        {
          title: "The whole side as the base",
          body: "The right triangle inside has base \\(\\dfrac{a}{2}\\), not a. Using a gives \\(a^2 - a^2 = 0\\), a sure sign the wrong base was used.",
        },
        {
          title: "Height and area mixed up",
          body: "\\(\\dfrac{\\sqrt{3}}{2}a\\) is the height and \\(\\dfrac{\\sqrt{3}}{4}a^2\\) is the area. Check the unit: cm for a height, sq cm for an area.",
        },
        {
          title: "Halving the base without a reason",
          body: "In a proof, say why D is the mid-point of BC (the triangles ABD and ACD are congruent by RHS) before you write \\(BD = \\dfrac{a}{2}\\).",
        },
      ],
    },
  ],
};
