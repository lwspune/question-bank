import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_GE_BASIC_NOTE: SubtopicNote = {
  subtopicName: "Basic Geometrical Ideas",
  title: "Basic Geometrical Ideas",
  oneLineDefinition:
    "Angles that make a right angle are complementary (sum 90°), angles that make a straight angle are supplementary (sum 180°), and a transversal across parallel lines makes equal corresponding and alternate angles and same-side interior angles that add to 180°.",
  whyItMatters:
    "9 questions: one each from August 2023, January 2024 and July 2024, three from December 2024 and three from the 2026 papers. Each gives two angles, as expressions in x or by their difference, and asks for the value of another expression: a complementary or supplementary pair, a linear pair on a line, rays drawn on one side of a line, or two angles a transversal makes with parallel lines.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mgeba-angle-pairs",
      name: "Complementary, supplementary and linear pairs",
      intuition:
        "Two angles that fill a corner of a page make 90°. Two angles that fill a straight line make 180°. Every question here is one of these two sums.",
      definition:
        "- Two angles are **complementary** when they add up to \\(90^\\circ\\), and **supplementary** when they add up to \\(180^\\circ\\).\n" +
        "- Two adjacent angles on a straight line form a **linear pair**: they are supplementary.\n" +
        "- All the angles at one point on one side of a straight line add up to \\(180^\\circ\\). If one of them is a right angle, the others add up to \\(90^\\circ\\).\n" +
        "- When the **sum** \\(S\\) and the **difference** \\(D\\) of two angles are known, the larger angle is \\(\\frac{S+D}{2}\\) and the smaller is \\(\\frac{S-D}{2}\\).\n" +
        "- With expressions in \\(x\\): add them, set the total to \\(90^\\circ\\) or \\(180^\\circ\\), solve for \\(x\\), then work out the expression the question asks for.",
      formula: {
        label: "Angle pairs",
        latex: "\\text{complementary: } a + b = 90^{\\circ} \\qquad \\text{supplementary: } a + b = 180^{\\circ}",
        symbols: [
          { symbol: "a, b", meaning: "the two angles of the pair" },
        ],
      },
      authoredExample: {
        prompt:
          "The angles \\((4x+20^\\circ)\\) and \\((2x+40^\\circ)\\) are supplementary. Find the two angles and the value of \\((3x-5^\\circ)\\).",
        steps: [
          "Supplementary angles add up to \\(180^\\circ\\): \\((4x+20)+(2x+40)=180\\).",
          "So \\(6x+60=180\\), \\(6x=120\\) and \\(x=20\\).",
          "The angles are \\(4(20)+20=100^\\circ\\) and \\(2(20)+40=80^\\circ\\). Check: \\(100+80=180\\).",
          "The question asks for \\(3x-5=60-5=55^\\circ\\).",
        ],
        answer: "The angles are 100° and 80°, and \\(3x-5^\\circ=55^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Two complementary angles differ by \\(30^\\circ\\). Find the smaller angle.",
        steps: [
          "Sum \\(S=90^\\circ\\) and difference \\(D=30^\\circ\\).",
          "Smaller angle \\(=\\frac{90-30}{2}=30^\\circ\\); the larger is \\(60^\\circ\\).",
        ],
        answer: "\\(30^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Find the complement of \\(37^\\circ\\).", answer: "\\(53^\\circ\\)" },
        { prompt: "Find the supplement of \\(112^\\circ\\).", answer: "\\(68^\\circ\\)" },
        {
          prompt: "P is a point on line AB and PQ is a ray with \\(\\angle QPA = 4x\\) and \\(\\angle QPB = 5x\\). Find \\(x\\).",
          answer: "\\(x=20^\\circ\\)",
          method: "A linear pair: \\(4x+5x=180\\).",
        },
        {
          prompt: "Two supplementary angles differ by \\(50^\\circ\\). Find the larger angle.",
          answer: "\\(115^\\circ\\)",
          method: "\\(\\frac{180+50}{2}=115\\).",
        },
      ],
      pyqExampleId: "0a7a1ff0-27a8-4abe-b725-e50e0e0b783c",
      tricks: [
        {
          title: "Sum and difference given: halve",
          body: "If two complementary angles differ by \\(40^\\circ\\), the smaller is \\(\\frac{90-40}{2}=25^\\circ\\) at once, with no equation to set up.",
        },
      ],
      traps: [
        {
          title: "Complementary is 90°, supplementary is 180°",
          body: "Using the wrong total gives a value that sits among the options. Remember the order: C comes before S in the alphabet, and 90 comes before 180.",
        },
        {
          title: "Answer the expression, not x",
          body: "The papers never ask for \\(x\\) alone. They ask for \\((2y+15^\\circ)\\) or \\((8x-10^\\circ)\\), and the value of \\(x\\) or of the other angle is usually one of the wrong options. Read the last line again before you choose.",
        },
        {
          title: "A right angle inside a straight angle",
          body: "When rays OC and OD on one side of line AB have \\(OC \\perp OD\\), the three angles AOC, COD and DOB still add up to \\(180^\\circ\\), and COD is \\(90^\\circ\\). So the other two add up to \\(90^\\circ\\), not \\(180^\\circ\\) (December 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mgeba-transversal",
      name: "Angles made by a transversal on parallel lines",
      intuition:
        "A transversal crosses two parallel lines at the same tilt, so the angles it makes at the first line are copied at the second line.",
      definition:
        "- A **transversal** is a line that cuts two or more lines at different points.\n" +
        "- When the two lines are **parallel**: **corresponding angles** are equal, **alternate interior angles** are equal, and the **interior angles on the same side** of the transversal add up to \\(180^\\circ\\).\n" +
        "- **Vertically opposite angles** (made where two lines cross) are always equal.\n" +
        "- The converse also holds: if a pair of corresponding (or alternate) angles is equal, the two lines are parallel.\n" +
        "- Each of these angles lies between \\(0^\\circ\\) and \\(180^\\circ\\). Put \\(x\\) back into both expressions to check.",
      formula: {
        label: "Parallel lines cut by a transversal",
        latex: "\\text{corresponding: } a = b \\qquad \\text{alternate: } a = b \\qquad \\text{same-side interior: } a + b = 180^{\\circ}",
        symbols: [
          { symbol: "a, b", meaning: "the two angles of the named pair" },
        ],
      },
      authoredExample: {
        prompt:
          "Two parallel lines are cut by a transversal. Two alternate interior angles are \\((6x-25^\\circ)\\) and \\((4x+15^\\circ)\\). Find each angle and the interior angle on the same side as one of them.",
        steps: [
          "Alternate interior angles are equal: \\(6x-25=4x+15\\).",
          "So \\(2x=40\\) and \\(x=20\\).",
          "Each angle is \\(6(20)-25=95^\\circ\\), and \\(4(20)+15=95^\\circ\\) agrees. It lies between 0° and 180°, so it is possible.",
          "The same-side interior angle is \\(180-95=85^\\circ\\).",
        ],
        answer: "Each alternate angle is 95°; the same-side interior angle is 85°",
      },
      selfCheckExample: {
        prompt:
          "Two parallel lines are cut by a transversal. The interior angles on the same side are \\((3x+10^\\circ)\\) and \\((2x+20^\\circ)\\). Find \\(x\\) and the two angles.",
        steps: [
          "Same-side interior angles add up to \\(180^\\circ\\): \\(5x+30=180\\).",
          "So \\(x=30\\), and the angles are \\(100^\\circ\\) and \\(80^\\circ\\).",
        ],
        answer: "\\(x=30\\); the angles are 100° and 80°",
      },
      practiceSet: [
        { prompt: "A transversal cuts two parallel lines. One of a pair of corresponding angles is \\(72^\\circ\\). Find the other.", answer: "\\(72^\\circ\\)" },
        { prompt: "A transversal cuts two parallel lines. One interior angle on one side of it is \\(65^\\circ\\). Find the other interior angle on that side.", answer: "\\(115^\\circ\\)" },
        {
          prompt: "Two corresponding angles on parallel lines are \\((2x+10^\\circ)\\) and \\((3x-20^\\circ)\\). Find \\(x\\).",
          answer: "\\(x=30\\)",
          method: "Equal angles: \\(2x+10=3x-20\\); each angle is \\(70^\\circ\\).",
        },
        { prompt: "Two alternate interior angles on parallel lines are \\(58^\\circ\\) and \\((x+18^\\circ)\\). Find \\(x\\).", answer: "\\(x=40\\)" },
      ],
      pyqExampleId: "f1ae5fe8-8623-4d90-8f4a-a33eaed91388",
      traps: [
        {
          title: "Equal, or adding to 180°?",
          body: "Corresponding and alternate angles are equal; interior angles on the same side add up to \\(180^\\circ\\). Using the wrong rule still gives a neat value of \\(x\\), and that value is set as a distractor. Name the pair first, then write the equation.",
        },
        {
          title: "Put x back in",
          body: "After solving, work out each angle. An angle of \\(0^\\circ\\) or less, or of \\(180^\\circ\\) or more, cannot occur, so check which rule you used. If the rule is right, the printed numbers are at fault, and the question still wants the value of the expression it asks for.",
        },
      ],
    },
  ],
};
