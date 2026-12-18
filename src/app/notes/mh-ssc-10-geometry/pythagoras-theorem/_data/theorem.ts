import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_PY_THEOREM_NOTE: SubtopicNote = {
  subtopicName: "Pythagoras Theorem and its Converse",
  title: "Pythagoras Theorem, its Proof and its Converse",
  oneLineDefinition:
    "In a right angled triangle the square of the hypotenuse equals the sum of the squares of the other two sides; and if the square of one side of a triangle equals the sum of the squares of the other two, the triangle is right angled.",
  whyItMatters:
    "45 questions, twenty of them from board papers, set in every board year the bank holds, 2016 to 2026. The board asked the proof of the theorem in 2018 and 2025, a converse test in 2022 and 2023, the diagonal or side of a square in 2020, 2024, 2025 and 2026, the 35 cm by 12 cm rectangle in 2023 and 2026, the height of an equilateral triangle in 2017 and 2018, and longer problems on an equilateral triangle (2016, 2024) and a circular garden (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssg-py-converse",
      name: "The proof of the theorem and its converse",
      intuition:
        "The theorem goes from a right angle to the squares; the converse goes from the squares back to a right angle. Use the theorem to find a side, and the converse to decide whether a triangle is right angled.",
      definition:
        "- **Pythagoras theorem:** in a right angled triangle, the square of the hypotenuse is equal to the sum of the squares of the remaining two sides.\n" +
        "- **Proof outline.** Given: in \\(\\triangle ABC\\), \\(\\angle ABC = 90^\\circ\\). To prove: \\(AC^2 = AB^2 + BC^2\\). Construction: draw seg \\(BD \\perp\\) side AC, A-D-C.\n" +
        "- \\(\\triangle ABC \\sim \\triangle ADB \\sim \\triangle BDC\\) ... similarity of right angled triangles.\n" +
        "- \\(\\dfrac{AB}{AD} = \\dfrac{AC}{AB}\\), so \\(AB^2 = AD \\times AC\\) ... (I); \\(\\dfrac{BC}{DC} = \\dfrac{AC}{BC}\\), so \\(BC^2 = DC \\times AC\\) ... (II).\n" +
        "- Adding (I) and (II): \\(AB^2 + BC^2 = AC(AD + DC) = AC \\times AC = AC^2\\) ... (A-D-C).\n" +
        "- **Converse:** in a triangle, if the square of one side is equal to the sum of the squares of the remaining two sides, then the triangle is a right angled triangle.\n" +
        "- **Proof outline of the converse:** given \\(AC^2 = AB^2 + BC^2\\), draw \\(\\triangle PQR\\) with \\(PQ = AB\\), \\(QR = BC\\), \\(\\angle PQR = 90^\\circ\\). Then \\(PR^2 = PQ^2 + QR^2 = AB^2 + BC^2 = AC^2\\), so \\(PR = AC\\), \\(\\triangle ABC \\cong \\triangle PQR\\) (SSS test) and \\(\\angle ABC = \\angle PQR = 90^\\circ\\).\n" +
        "- **Testing a triangle:** square the LONGEST side and compare it with the sum of the other two squares. The right angle is opposite the longest side.\n" +
        "- The book also writes the sides as small letters: in \\(\\triangle LMN\\), \\(l\\) is the side opposite L, so \\(l = MN\\).",
      formula: {
        label: "Theorem and converse",
        latex: "\\angle ABC = 90^\\circ \\;\\Rightarrow\\; AC^2 = AB^2 + BC^2, \\qquad AC^2 = AB^2 + BC^2 \\;\\Rightarrow\\; \\angle ABC = 90^\\circ",
      },
      authoredExample: {
        prompt: "In \\(\\triangle XYZ\\), \\(XY = 12\\) cm, \\(YZ = 16\\) cm and \\(XZ = 20\\) cm. State whether \\(\\triangle XYZ\\) is right angled. If yes, which angle is \\(90^\\circ\\)?",
        steps: [
          "The longest side is XZ.",
          "\\(XY^2 + YZ^2 = 144 + 256 = 400\\)",
          "\\(XZ^2 = 20^2 = 400\\)",
          "\\(XZ^2 = XY^2 + YZ^2\\), so \\(\\triangle XYZ\\) is right angled .......... converse of Pythagoras theorem",
          "The right angle is opposite XZ, that is \\(\\angle XYZ\\).",
        ],
        answer: "Yes, ∠XYZ = 90°",
      },
      selfCheckExample: {
        prompt: "Do sides 5 cm, 7 cm and 9 cm form a right angled triangle?",
        steps: [
          "The longest side is 9 cm, and \\(9^2 = 81\\).",
          "\\(5^2 + 7^2 = 25 + 49 = 74\\), and \\(74 \\neq 81\\).",
        ],
        answer: "No, they do not",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle XYZ\\), \\(XY = \\sqrt{7}\\), \\(YZ = \\sqrt{3}\\) and \\(XZ = 2\\). Is it right angled? If yes, name the right angle.", answer: "\\(3 + 4 = 7\\), so yes; the right angle is opposite XY, that is \\(\\angle XZY\\)" },
        { prompt: "In \\(\\triangle LMN\\), \\(l = 8\\), \\(m = 17\\) and \\(n = 15\\). Which angle is a right angle?", answer: "\\(8^2 + 15^2 = 289 = 17^2\\), so \\(\\angle M = 90^\\circ\\)" },
      ],
      pyqExampleId: "c5a19647-a4aa-46c6-8d4f-ac9fc7a0ecdc",
      traps: [
        {
          title: "Testing with a side that is not the longest",
          body: "Only the longest side can be the hypotenuse. In \\(\\triangle XYZ\\) with sides 12, 16 and 20, compare \\(20^2\\) with \\(12^2 + 16^2\\); any other pairing proves nothing.",
        },
        {
          title: "Naming the wrong right angle",
          body: "The right angle is opposite the longest side. If XZ is longest, the right angle is at Y, the vertex not on XZ.",
        },
        {
          title: "A proof without its construction",
          body: "The proof of the theorem starts with 'draw seg BD perpendicular to AC, A-D-C'. Without it the similar triangles have nothing to stand on, and the construction step carries a mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssg-py-find-side",
      name: "Finding a side of a right angled triangle",
      intuition:
        "Two sides of a right angled triangle fix the third. Add the squares to get the hypotenuse; subtract to get a side that makes the right angle.",
      definition:
        "- **Hypotenuse:** \\(\\text{hypotenuse}^2 = a^2 + b^2\\), where \\(a\\) and \\(b\\) make the right angle.\n" +
        "- **A side making the right angle:** \\(a^2 = \\text{hypotenuse}^2 - b^2\\).\n" +
        "- Write why the angle is \\(90^\\circ\\): each angle of a rectangle is \\(90^\\circ\\); East and North are perpendicular; a wall stands perpendicular to the street; an angle inscribed in a semicircle is a right angle.\n" +
        "- A ladder, a string or a path between two walkers is the **hypotenuse**.\n" +
        "- When two lengths are linked (one is 7 m more than the other), call the smaller \\(x\\), form a quadratic equation from Pythagoras theorem, and reject the negative root: a length is positive.",
      formula: {
        label: "Hypotenuse and a side",
        latex: "\\text{hypotenuse} = \\sqrt{a^2 + b^2}, \\qquad a = \\sqrt{\\text{hypotenuse}^2 - b^2}",
      },
      authoredExample: {
        prompt: "A ladder 13 m long reaches a window 12 m above the ground. How far is the foot of the ladder from the wall?",
        steps: [
          "The wall is perpendicular to the ground, so the ladder is the hypotenuse of a right angled triangle.",
          "\\(13^2 = 12^2 + d^2\\) .......... Pythagoras theorem",
          "\\(d^2 = 169 - 144 = 25\\)",
          "\\(d = 5\\) .......... length is positive",
        ],
        answer: "5 m",
      },
      selfCheckExample: {
        prompt: "From one point, Ravi walks 24 km North and Sunil walks 10 km East. How far apart are they?",
        steps: [
          "North and East are perpendicular, so the distance between them is the hypotenuse.",
          "\\(d^2 = 24^2 + 10^2 = 576 + 100 = 676\\), so \\(d = 26\\).",
        ],
        answer: "26 km",
      },
      practiceSet: [
        { prompt: "The sides making the right angle of a triangle are 16 cm and 30 cm. Find the hypotenuse.", answer: "\\(\\sqrt{256 + 900} = \\sqrt{1156} = 34\\) cm" },
        { prompt: "The hypotenuse of a right angled triangle is 26 cm and one side is 10 cm. Find the third side.", answer: "\\(\\sqrt{676 - 100} = \\sqrt{576} = 24\\) cm" },
        { prompt: "The hypotenuse of a right angled triangle is 17 cm, and one of the other sides is 7 cm longer than the third. Find both.", answer: "\\(x^2 + (x + 7)^2 = 289\\) gives \\(x^2 + 7x - 120 = 0\\), \\((x + 15)(x - 8) = 0\\): 8 cm and 15 cm" },
      ],
      pyqExampleId: "ba9014ff-8039-4ba2-8af7-1b7af41c75df",
      traps: [
        {
          title: "Adding when one of the sides is the hypotenuse",
          body: "With a 13 m ladder reaching 12 m up, the ground distance is \\(\\sqrt{169 - 144}\\), not \\(\\sqrt{169 + 144}\\). The hypotenuse squared is the total; take the other square away from it.",
        },
        {
          title: "Keeping the negative root",
          body: "A quadratic from a length problem gives two roots, such as 8 and \\(-15\\). Write 'a length cannot be negative' and keep only the positive root.",
        },
        {
          title: "No reason for the right angle",
          body: "Name why the angle is \\(90^\\circ\\) (angle of a rectangle, directions, angle in a semicircle) before writing Pythagoras theorem. The reason is part of the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssg-py-diagonals",
      name: "Diagonals of squares and rectangles",
      intuition:
        "A diagonal cuts a square or a rectangle into two right angled triangles. The diagonal is their hypotenuse.",
      definition:
        "- **Square of side \\(a\\):** \\(d^2 = a^2 + a^2 = 2a^2\\), so the diagonal is \\(d = \\sqrt{2}\\,a\\).\n" +
        "- **Side from the diagonal:** \\(a = \\dfrac{d}{\\sqrt{2}}\\). Perimeter \\(= 4a\\).\n" +
        "- **Rectangle of length \\(l\\) and breadth \\(b\\):** \\(d = \\sqrt{l^2 + b^2}\\), because each angle of a rectangle is \\(90^\\circ\\).\n" +
        "- If the **area** is given with one side, find the other side first: breadth \\(= \\dfrac{\\text{area}}{\\text{length}}\\).\n" +
        "- Write the answer with its unit.",
      formula: {
        label: "Diagonals",
        latex: "d_{\\text{square}} = \\sqrt{2}\\,a, \\qquad d_{\\text{rectangle}} = \\sqrt{l^2 + b^2}",
      },
      authoredExample: {
        prompt: "Find the diagonal of a rectangle of length 24 cm and breadth 7 cm.",
        steps: [
          "Each angle of a rectangle is \\(90^\\circ\\), so the diagonal is the hypotenuse.",
          "\\(d^2 = 24^2 + 7^2 = 576 + 49 = 625\\) .......... Pythagoras theorem",
          "\\(d = 25\\)",
        ],
        answer: "25 cm",
      },
      selfCheckExample: {
        prompt: "Find the diagonal of a square of side 7 cm.",
        steps: [
          "\\(d^2 = 7^2 + 7^2 = 98\\)",
          "\\(d = \\sqrt{98} = \\sqrt{49 \\times 2} = 7\\sqrt{2}\\)",
        ],
        answer: "7√2 cm",
      },
      practiceSet: [
        { prompt: "The diagonal of a square is \\(8\\sqrt{2}\\) cm. Find its side and perimeter.", answer: "Side \\(\\dfrac{8\\sqrt{2}}{\\sqrt{2}} = 8\\) cm, perimeter 32 cm" },
        { prompt: "The diagonal of a square is 6 cm. Find its side.", answer: "\\(\\dfrac{6}{\\sqrt{2}} = 3\\sqrt{2}\\) cm" },
        { prompt: "A rectangle has length 15 cm and area 120 sq cm. Find its diagonal.", answer: "Breadth \\(\\dfrac{120}{15} = 8\\) cm, diagonal \\(\\sqrt{225 + 64} = 17\\) cm" },
      ],
      pyqExampleId: "e7894816-abba-4f35-ba0a-089886f3385e",
      traps: [
        {
          title: "Doubling the side for the diagonal",
          body: "The diagonal of a square is \\(\\sqrt{2}\\) times the side, not 2 times. A square of side 7 cm has diagonal \\(7\\sqrt{2}\\) cm, about 9.9 cm, not 14 cm.",
        },
        {
          title: "Leaving a root in the denominator",
          body: "A square with diagonal 6 cm has side \\(\\dfrac{6}{\\sqrt{2}}\\); simplify it to \\(3\\sqrt{2}\\) cm as the book does.",
        },
        {
          title: "Using the area as a side",
          body: "When a rectangle's area is given, divide it by the length to get the breadth before using Pythagoras theorem.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssg-py-perpendicular-proofs",
      name: "Equilateral triangles and proofs with a perpendicular",
      intuition:
        "When a figure has no right angle where you need one, draw a perpendicular. It makes two right angled triangles, and Pythagoras theorem in each one links the lengths.",
      definition:
        "- **Equilateral triangle of side \\(a\\):** the perpendicular from a vertex meets the opposite side at its midpoint, and its length is \\(\\dfrac{\\sqrt{3}}{2}a\\) (30°-60°-90° theorem).\n" +
        "- **A point on the base:** if \\(BD = \\dfrac{1}{5}BC\\) and AM is the perpendicular, find DM from the midpoint first: \\(DM = BM - BD\\). Then \\(AD^2 = AM^2 + DM^2\\).\n" +
        "- **One perpendicular, two triangles** (the book's solved example): with seg \\(AD \\perp\\) seg BC, \\(AD^2 = AC^2 - CD^2\\) and \\(AD^2 = AB^2 - BD^2\\). Equate them: \\(AB^2 + CD^2 = AC^2 + BD^2\\).\n" +
        "- **Proof steps:** write each Pythagoras result with a label (I), (II), substitute one into the other, and end with the line asked to be proved.\n" +
        "- Keep the side as a letter (\\(a\\)) and simplify fractions at the end.",
      formula: {
        label: "Height of an equilateral triangle, and the perpendicular",
        latex: "h = \\frac{\\sqrt{3}}{2}\\,a, \\qquad AD^2 = AM^2 + DM^2",
      },
      authoredExample: {
        prompt: "\\(\\triangle ABC\\) is equilateral and D is on seg BC with \\(BD = \\dfrac{1}{4}BC\\). Show that \\(\\dfrac{AD^2}{AB^2} = \\dfrac{13}{16}\\).",
        steps: [
          "Let each side be \\(a\\). Draw seg \\(AM \\perp\\) seg BC; M is the midpoint of BC, so \\(BM = \\dfrac{a}{2}\\).",
          "\\(DM = BM - BD = \\dfrac{a}{2} - \\dfrac{a}{4} = \\dfrac{a}{4}\\)",
          "In \\(\\triangle AMB\\): \\(AM^2 = a^2 - \\dfrac{a^2}{4} = \\dfrac{3a^2}{4}\\) .......... Pythagoras theorem",
          "In \\(\\triangle AMD\\): \\(AD^2 = \\dfrac{3a^2}{4} + \\dfrac{a^2}{16} = \\dfrac{13a^2}{16}\\)",
          "\\(\\therefore \\dfrac{AD^2}{AB^2} = \\dfrac{13a^2}{16} \\div a^2 = \\dfrac{13}{16}\\)",
        ],
        answer: "AD²/AB² = 13/16",
      },
      selfCheckExample: {
        prompt: "\\(\\triangle PQR\\) is equilateral with side 10 cm. S is on seg QR with \\(QS = 2\\) cm. Find PS.",
        steps: [
          "Draw seg \\(PT \\perp\\) QR: \\(QT = 5\\) and \\(PT = 5\\sqrt{3}\\).",
          "\\(ST = QT - QS = 3\\).",
          "\\(PS^2 = PT^2 + ST^2 = 75 + 9 = 84\\), so \\(PS = 2\\sqrt{21}\\).",
        ],
        answer: "PS = 2√21 cm",
      },
      practiceSet: [
        { prompt: "The height of an equilateral triangle is \\(4\\sqrt{3}\\) cm. Find its side.", answer: "\\(\\dfrac{\\sqrt{3}}{2}a = 4\\sqrt{3}\\), so \\(a = 8\\) cm" },
        { prompt: "\\(\\triangle XYZ\\) is equilateral with side 12. W is on YZ with \\(YW = 4\\). Find XW.", answer: "Foot at 6 from Y, so the distance is 2 and the height \\(6\\sqrt{3}\\): \\(XW = \\sqrt{108 + 4} = 4\\sqrt{7}\\)" },
      ],
      pyqExampleId: "7a723960-86c4-4acd-a38a-b030f6106a7a",
      traps: [
        {
          title: "Measuring from the wrong end",
          body: "If \\(PC = \\dfrac{1}{3}BC\\), then BP is two thirds of BC. Find the distance of the point from the foot of the perpendicular (the midpoint), not from a vertex, before using Pythagoras theorem.",
        },
        {
          title: "Dropping a factor in the height",
          body: "The height of an equilateral triangle of side 6 is \\(\\dfrac{\\sqrt{3}}{2} \\times 6 = 3\\sqrt{3}\\), not \\(\\dfrac{3\\sqrt{3}}{2}\\). Multiply the whole side by \\(\\dfrac{\\sqrt{3}}{2}\\).",
        },
      ],
    },
  ],
};
