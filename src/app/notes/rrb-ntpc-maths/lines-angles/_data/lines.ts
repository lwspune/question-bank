import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_LA_LINES_NOTE: SubtopicNote = {
  subtopicName: "Lines, Angles and Parallels",
  title: "Lines, Angles and Parallels",
  oneLineDefinition:
    "Angles on one straight line add to 180°, crossing lines make equal opposite angles, and two parallel lines cut by a transversal repeat the same two angle sizes at both crossings.",
  whyItMatters:
    "Twelve questions in the bank, eight EASY and four MODERATE, and six of them come with a figure. Most need one rule: equal angles, or two angles that make 180°. The harder ones write the angles in x and y, or hide a triangle between the parallel lines.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrblali-pairs",
      name: "Angle pairs on a straight line and at a point",
      intuition:
        "A straight line is a half turn, 180°. Any angles that together fill that half turn must add to 180°. A full turn round a point is 360°. When two lines cross, the angles facing each other are cut from the same half turns, so they come out equal.",
      definition:
        "- **Linear pair:** two angles side by side on a straight line add to 180°.\n" +
        "- **Supplementary** angles add to 180°; **complementary** angles add to 90°.\n" +
        "- **Vertically opposite** angles (facing each other where two lines cross) are equal.\n" +
        "- All the angles round one point add to 360°.\n" +
        "- **Speed move:** when two angles have a known sum S and a known difference d, the larger is \\(\\frac{S + d}{2}\\) and the smaller is \\(\\frac{S - d}{2}\\). No equation is needed.",
      formula: {
        label: "Pairs on a line and round a point",
        latex:
          "a + b = 180^\\circ \\text{ (linear pair)} \\qquad a + b = 90^\\circ \\text{ (complementary)} \\qquad \\text{Smaller} = \\frac{S - d}{2}",
      },
      authoredExample: {
        prompt: "Two supplementary angles are in the ratio 7 : 11. Find the larger angle.",
        steps: [
          "Supplementary means the two angles add to \\(180^\\circ\\).",
          "The ratio has \\(7 + 11 = 18\\) parts, so one part is \\(180^\\circ \\div 18 = 10^\\circ\\).",
          "The larger angle is \\(11 \\times 10^\\circ = 110^\\circ\\). Check: the smaller is \\(70^\\circ\\), and \\(70^\\circ + 110^\\circ = 180^\\circ\\).",
        ],
        answer: "\\(110^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "What is the supplement of an angle of \\(47^\\circ\\)?",
        steps: ["The two must add to \\(180^\\circ\\): \\(180^\\circ - 47^\\circ = 133^\\circ\\)."],
        answer: "\\(133^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "The larger of two supplementary angles is \\(50^\\circ\\) more than the smaller. Find the larger angle.",
          answer: "\\(\\frac{180 + 50}{2} = 115^\\circ\\)",
        },
        { prompt: "Find the complement of an angle of \\(37^\\circ\\).", answer: "\\(53^\\circ\\)" },
        {
          prompt: "Two straight lines cross, and one of the four angles is \\(68^\\circ\\). Find the other three angles.",
          answer: "\\(112^\\circ\\), \\(68^\\circ\\) and \\(112^\\circ\\)",
        },
        {
          prompt: "Three angles round a point are \\(130^\\circ\\), \\(105^\\circ\\) and \\(x\\). Find \\(x\\).",
          answer: "\\(360^\\circ - 235^\\circ = 125^\\circ\\)",
        },
      ],
      pyqExampleId: "e702f84f-345e-43ce-902f-db45fcdd7ea0",
      traps: [
        {
          title: "Mixing up complementary and supplementary",
          body:
            "Complementary angles make 90°, supplementary angles make 180°. A question that says supplementary and is solved with 90 lands on a wrong option that is often printed.",
        },
        {
          title: "Giving the larger angle when the smaller is asked",
          body:
            "With a sum of 180° and a difference of 32°, the two angles are 106° and 74°. Read which one the question wants before you mark: both are usually among the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrblali-parallel",
      name: "Two parallel lines and a transversal",
      intuition:
        "A transversal crosses two parallel lines at the same slant, so the four angles at the top crossing are an exact copy of the four at the bottom crossing. Each crossing has only two sizes: a small angle and the large angle that fills the line with it. So all eight angles are one of two sizes, and those two sizes add to 180°.",
      definition:
        "- **Corresponding angles** sit in the same corner at each crossing (for example, above the line and to the right of the transversal at both). They are equal.\n" +
        "- **Alternate interior angles** lie between the parallel lines, on opposite sides of the transversal (a Z shape). They are equal.\n" +
        "- **Co-interior angles** (interior angles on the same side) lie between the lines, on the same side of the transversal (a C or U shape). They add to 180°.\n" +
        "- **Speed move:** if the angle you want and the angle you know are both acute or both obtuse, they are equal; if one is acute and the other obtuse, they add to 180°.\n" +
        "- **When the speed move breaks:** only when the lines are parallel. If the question does not say parallel, none of these rules hold. If one angle is 90°, all eight are 90°.",
      formula: {
        label: "Angles at parallel lines",
        latex:
          "\\text{Corresponding: } a = b \\qquad \\text{Alternate interior: } a = b \\qquad \\text{Co-interior: } a + b = 180^\\circ",
      },
      authoredExample: {
        prompt:
          "Lines PQ and RS are parallel, with P and R on the left and Q and S on the right. A transversal meets PQ at E and then RS at F, lower down. If \\(\\angle PEF = 118^\\circ\\), find \\(\\angle EFS\\) and \\(\\angle EFR\\).",
        steps: [
          "\\(\\angle PEF\\) lies between the parallel lines, to the left of the transversal. \\(\\angle EFS\\) lies between the lines, to the right. They form a Z, so they are alternate interior angles: \\(\\angle EFS = 118^\\circ\\).",
          "\\(\\angle EFR\\) lies between the lines on the left, the same side as \\(\\angle PEF\\). They are co-interior, so \\(\\angle EFR = 180^\\circ - 118^\\circ = 62^\\circ\\).",
          "Speed check: \\(\\angle EFS\\) is obtuse like \\(\\angle PEF\\), so it is equal; \\(\\angle EFR\\) is acute, so the two add to \\(180^\\circ\\).",
        ],
        answer: "\\(\\angle EFS = 118^\\circ\\), \\(\\angle EFR = 62^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "A transversal cuts two parallel lines, and one of the eight angles formed is \\(143^\\circ\\). How many of the eight angles measure \\(37^\\circ\\)?",
        steps: [
          "Every angle is either \\(143^\\circ\\) or \\(180^\\circ - 143^\\circ = 37^\\circ\\).",
          "Each crossing has two of each size, so four angles are \\(37^\\circ\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        {
          prompt: "Two parallel lines are cut by a transversal. One co-interior angle is \\(98^\\circ\\). Find the other co-interior angle.",
          answer: "\\(82^\\circ\\)",
        },
        {
          prompt: "Two parallel lines are cut by a transversal, and one angle formed is \\(40^\\circ\\). What sizes do the eight angles take?",
          answer: "Four of \\(40^\\circ\\) and four of \\(140^\\circ\\)",
        },
        {
          prompt: "Two parallel lines are cut by a transversal. Two co-interior angles are in the ratio 2 : 3. Find the smaller one.",
          answer: "\\(\\frac{2}{5} \\times 180^\\circ = 72^\\circ\\)",
        },
        {
          prompt:
            "Two lines are cut by a transversal, and a pair of alternate interior angles measure \\(61^\\circ\\) and \\(63^\\circ\\). Are the two lines parallel?",
          answer: "No. Parallel lines make alternate interior angles equal.",
        },
      ],
      pyqExampleId: "c424287e-1980-44fe-8c3d-b8c533b380df",
      traps: [
        {
          title: "Adding alternate angles to 180°",
          body:
            "Alternate interior angles are equal, not supplementary. Only the co-interior pair, on the same side of the transversal, adds to 180°.",
        },
        {
          title: "Using the parallel rules without parallel lines",
          body:
            "Corresponding and alternate angles are equal only when the two lines are parallel. If the question does not say so, or gives two unequal alternate angles, the lines are not parallel.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrblali-algebra",
      name: "Angles written in x and y",
      intuition:
        "When the angles are written as expressions, the rules of the earlier concepts become equations. Each pair you can name gives one equation: an equal pair says the two expressions are equal, a pair that fills a line says they add to 180. Two unknowns need two such pairs.",
      definition:
        "1. Mark where each named angle sits: which crossing, above or below the line, left or right of the transversal.\n" +
        "2. For each pair, decide equal (corresponding, alternate, vertically opposite) or adding to 180° (linear pair, co-interior).\n" +
        "3. Write one equation per pair and solve. With x and y, use one equal pair and one 180° pair.\n" +
        "4. Put the values back into the angle the question asks for. The value of x is rarely the answer.\n" +
        "- **Speed move:** with the options in hand, check each angle option against the 180° pair first; a wrong option usually fails at once.",
      formula: {
        label: "Turning angle pairs into equations",
        latex:
          "\\text{Equal pair: } E_1 = E_2 \\qquad \\text{Pair on a line: } E_1 + E_2 = 180",
      },
      authoredExample: {
        prompt:
          "Lines AB and CD are parallel, with A and C on the left. A transversal PQ meets AB at M and CD at N, with P above M and Q below N. If \\(\\angle PMB = (3x + 12)^\\circ\\) and \\(\\angle MND = (5x - 28)^\\circ\\), find \\(\\angle BMN\\).",
        steps: [
          "\\(\\angle PMB\\) is above AB on the right of the transversal; \\(\\angle MND\\) is above CD on the right. Same corner, so they are corresponding and equal: \\(3x + 12 = 5x - 28\\), giving \\(x = 20\\).",
          "So \\(\\angle PMB = 72^\\circ\\).",
          "\\(\\angle BMN\\) sits beside \\(\\angle PMB\\) on the line AB, so the two form a linear pair: \\(\\angle BMN = 180^\\circ - 72^\\circ = 108^\\circ\\).",
        ],
        answer: "\\(108^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "Two co-interior angles between parallel lines measure \\((2x + 20)^\\circ\\) and \\((3x + 10)^\\circ\\). Find \\(x\\).",
        steps: ["Co-interior angles add to 180: \\(5x + 30 = 180\\), so \\(x = 30\\).", "Check: \\(80^\\circ + 100^\\circ = 180^\\circ\\)."],
        answer: "30",
      },
      practiceSet: [
        {
          prompt:
            "Alternate interior angles between two parallel lines are \\((7x - 12)^\\circ\\) and \\((4x + 27)^\\circ\\). Find the size of each angle.",
          answer: "\\(3x = 39\\), \\(x = 13\\), each angle \\(79^\\circ\\)",
        },
        {
          prompt: "Two angles form a linear pair: \\((2y + 6)^\\circ\\) and \\((4y - 6)^\\circ\\). Find \\(y\\).",
          answer: "\\(6y = 180\\), so \\(y = 30\\)",
        },
        {
          prompt:
            "Corresponding angles at two parallel lines are \\((x + 40)^\\circ\\) and \\((3x - 20)^\\circ\\). Find the angle.",
          answer: "\\(x = 30\\), angle \\(70^\\circ\\)",
        },
        {
          prompt: "Two co-interior angles between parallel lines differ by \\(24^\\circ\\). Find the larger one.",
          answer: "\\(\\frac{180 + 24}{2} = 102^\\circ\\)",
        },
      ],
      pyqExampleId: "ae5c6b54-b8a1-4953-8d05-246192be3e97",
      traps: [
        {
          title: "Stopping at x",
          body:
            "Solving for x is only the middle step. The question asks for an angle, and the value of x is often printed among the options to catch a student who stops early.",
        },
        {
          title: "Calling a pair equal when it fills a line",
          body:
            "Two angles side by side at the same crossing make 180°; the same corner at the two crossings makes equal angles. Mark the corner of each angle before you write the equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrblali-triangle",
      name: "Parallel lines with a triangle or a bend",
      intuition:
        "Harder figures put a triangle or a bent path between the parallel lines. Nothing new is needed: move the known angles across with the parallel rules until two angles of one triangle are known, then use the triangle's 180°. A bent path between two parallels is untangled by drawing a third parallel line through the bend.",
      definition:
        "- The three angles of a triangle add to 180°.\n" +
        "- An **exterior angle** of a triangle (one side extended) equals the sum of the two interior angles opposite it.\n" +
        "- An **angle bisector** splits an angle into two equal halves.\n" +
        "- **Bend between two parallels:** draw a line through the bend, parallel to both. It splits the angle at the bend into two parts, and each part is an alternate angle of the angle its own segment makes with its own line. So the bend angle is the sum of those two angles.\n" +
        "- **Order of work:** carry angles across the parallels first, then finish inside the triangle.",
      formula: {
        label: "Triangle and exterior angle",
        latex:
          "A + B + C = 180^\\circ \\qquad \\text{Exterior angle} = \\text{sum of the two opposite interior angles}",
      },
      authoredExample: {
        prompt:
          "Lines AB and CD are parallel, with A and C on the left and AB above CD. A point E lies between the lines, to the left of B and D. \\(\\angle ABE = 35^\\circ\\) and \\(\\angle CDE = 50^\\circ\\). Find \\(\\angle BED\\).",
        steps: [
          "Draw a line through E parallel to AB and CD. It splits \\(\\angle BED\\) into an upper part (towards B) and a lower part (towards D).",
          "BE cuts AB and the new line, so the upper part is the alternate angle of \\(\\angle ABE\\): \\(35^\\circ\\).",
          "DE cuts CD and the new line, so the lower part is the alternate angle of \\(\\angle CDE\\): \\(50^\\circ\\).",
          "\\(\\angle BED = 35^\\circ + 50^\\circ = 85^\\circ\\).",
        ],
        answer: "\\(85^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "In triangle PQR, \\(\\angle P = 48^\\circ\\) and \\(\\angle Q = 67^\\circ\\). Side QR is extended beyond R to S. Find \\(\\angle PRS\\).",
        steps: ["\\(\\angle PRS\\) is the exterior angle at R, so it equals \\(\\angle P + \\angle Q = 48^\\circ + 67^\\circ = 115^\\circ\\)."],
        answer: "\\(115^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Two angles of a triangle are \\(54^\\circ\\) and \\(71^\\circ\\). Find the third angle.", answer: "\\(55^\\circ\\)" },
        {
          prompt:
            "Lines AB and CD are parallel, with A and C on the left and AB above CD. A point E lies between them, to the left of B and D, with \\(\\angle ABE = 42^\\circ\\) and \\(\\angle CDE = 26^\\circ\\). Find \\(\\angle BED\\).",
          answer: "\\(42^\\circ + 26^\\circ = 68^\\circ\\)",
        },
        {
          prompt:
            "An exterior angle of a triangle is \\(125^\\circ\\), and one of the two interior angles opposite it is \\(60^\\circ\\). Find the other one.",
          answer: "\\(65^\\circ\\)",
        },
        {
          prompt:
            "A transversal meets two parallel lines at E and F. The angle at E between the first line and EF, inside the parallels, is \\(110^\\circ\\). Its bisector meets the second line at G. What is the acute angle between the bisector and the second line?",
          answer: "\\(55^\\circ\\) (the bisector makes \\(55^\\circ\\) with the first line, and the alternate angle at G is equal)",
        },
      ],
      pyqExampleId: "f313fd99-a3ed-4824-b929-34a8327e6f4c",
      traps: [
        {
          title: "Taking the bend angle as a difference",
          body:
            "When each marked angle lies between its own parallel line and the segment running to the bend, the angle at the bend is the sum of the two, not their difference. Draw the third parallel line through the bend and add the two alternate parts.",
        },
        {
          title: "Bisecting the wrong angle",
          body:
            "A bisector halves only the angle it is named for. Find that full angle first through the parallel rules, then halve it; halving a neighbouring angle gives a wrong option.",
        },
      ],
    },
  ],
};
