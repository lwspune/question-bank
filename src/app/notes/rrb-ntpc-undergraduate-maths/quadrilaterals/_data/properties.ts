import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_QU_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Quadrilaterals",
  title: "Properties of Quadrilaterals",
  oneLineDefinition:
    "The four angles of any quadrilateral add to 360°, a parallelogram's neighbouring angles add to 180°, and each special shape has its own rules for its diagonals.",
  whyItMatters:
    "Seven questions in the bank, six of them EASY. One shares 360° among four angles tied to each other, four use the parallelogram's angle and side rules, and two ask what the diagonals do or which measurements fix a shape. Each is a one-line idea, so these are the quickest marks in the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruqupr-anglesum",
      name: "Angle sum of a quadrilateral",
      intuition:
        "Draw one diagonal and any quadrilateral falls into two triangles. Each triangle holds 180°, so the four corners together hold 360°. Every angle question in this chapter starts from that total.",
      definition:
        "- **Full method:** write every angle in terms of one unknown, add the four, and set the sum equal to \\(360^\\circ\\).\n" +
        "- **A chain of relations** (one angle is twice another, which is a quarter of a third): pick the angle the chain ends at as the unknown, so each step is one multiplication or division.\n" +
        "- **Angles in a ratio:** add the parts, divide \\(360^\\circ\\) by that sum to get one part, then multiply.\n" +
        "- **Three angles known:** the fourth is \\(360^\\circ\\) minus their sum.\n" +
        "- **Check:** add your four answers. If they do not make 360, a step went wrong.",
      formula: {
        label: "Angle sum and angles in a ratio",
        latex:
          "\\angle A + \\angle B + \\angle C + \\angle D = 360^\\circ \\qquad \\text{one angle} = \\frac{\\text{its parts}}{\\text{total parts}} \\times 360^\\circ",
      },
      authoredExample: {
        prompt: "The angles of a quadrilateral are in the ratio 3 : 4 : 5 : 6. Find the largest angle.",
        steps: [
          "Total parts \\(= 3 + 4 + 5 + 6 = 18\\).",
          "One part \\(= \\frac{360^\\circ}{18} = 20^\\circ\\).",
          "Largest angle \\(= 6 \\times 20^\\circ = 120^\\circ\\).",
          "Check: \\(60 + 80 + 100 + 120 = 360\\).",
        ],
        answer: "\\(120^\\circ\\)",
      },
      selfCheckExample: {
        prompt:
          "In quadrilateral ABCD, \\(\\angle A = 3\\angle B\\), \\(\\angle C = \\angle B + 45^\\circ\\) and \\(\\angle D = 2\\angle B\\). Find \\(\\angle B\\).",
        steps: [
          "Every angle is written in terms of B, so let \\(\\angle B = x\\).",
          "\\(3x + x + (x + 45^\\circ) + 2x = 7x + 45^\\circ = 360^\\circ\\).",
          "\\(7x = 315^\\circ\\), so \\(x = 45^\\circ\\).",
          "Check: \\(135 + 45 + 90 + 90 = 360\\).",
        ],
        answer: "\\(45^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Three angles of a quadrilateral are \\(75^\\circ\\), \\(110^\\circ\\) and \\(95^\\circ\\). Find the fourth angle.", answer: "\\(80^\\circ\\)" },
        { prompt: "The angles of a quadrilateral are in the ratio 2 : 3 : 3 : 4. Find the smallest angle.", answer: "\\(60^\\circ\\)" },
        {
          prompt: "The angles of a quadrilateral are \\(x\\), \\(2x\\), \\(x + 20^\\circ\\) and \\(2x - 20^\\circ\\). Find \\(x\\).",
          answer: "\\(60^\\circ\\)",
        },
        {
          prompt:
            "In quadrilateral PQRS, \\(\\angle Q = 2\\angle P\\), \\(\\angle R = 3\\angle P\\) and \\(\\angle S = 4\\angle P\\). Find \\(\\angle S\\).",
          answer: "\\(144^\\circ\\)",
        },
        {
          prompt: "Two angles of a quadrilateral are equal and the other two are \\(100^\\circ\\) and \\(120^\\circ\\). Find each of the equal angles.",
          answer: "\\(70^\\circ\\)",
        },
      ],
      pyqExampleId: "40439f9b-45a2-4428-b36d-2110ba1829d6",
      traps: [
        {
          title: "Using a triangle's 180°",
          body:
            "The angles of a quadrilateral add to \\(360^\\circ\\). Setting the sum to \\(180^\\circ\\) halves every answer, and that half is often printed as a wrong option.",
        },
        {
          title: "Dividing by the number of angles, not the number of parts",
          body:
            "For angles in the ratio 1 : 2 : 3 : 4 there are 10 parts, so one part is \\(36^\\circ\\). Dividing 360 by 4 gives \\(90^\\circ\\), which is not a part of anything.",
        },
        {
          title: "Answering with the unknown instead of the angle asked",
          body:
            "If you solve for \\(\\angle B = x\\) but the question asks for \\(\\angle A = 3x\\), the value of \\(x\\) is a wrong option. Read the last line again before you mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruqupr-parallelogram",
      name: "Parallelogram: angles, sides and a diagonal",
      intuition:
        "Opposite sides of a parallelogram are parallel, so any side crosses a pair of parallel lines and the two angles beside it are co-interior: they add to 180°. Opposite corners match. So one angle gives you all four, and a diagonal cuts the shape into two equal triangles.",
      definition:
        "- **Sides:** opposite sides are equal and parallel. Perimeter \\(= 2 \\times\\) (sum of two adjacent sides).\n" +
        "- **Angles:** opposite angles are equal; adjacent (consecutive) angles add to \\(180^\\circ\\). The four angles are \\(x, 180^\\circ - x, x, 180^\\circ - x\\).\n" +
        "- **Diagonals:** they bisect each other. In a general parallelogram they are not equal and do not meet at right angles.\n" +
        "- **Area from a diagonal:** a diagonal splits the parallelogram into two equal triangles, so the area is twice the area of one. If the two sides and the diagonal fit Pythagoras, that triangle is right-angled and the parallelogram is a rectangle, with area side \\(\\times\\) side. Otherwise use Heron's formula on the triangle.\n" +
        "- **Fast route (ratio):** adjacent angles in the ratio \\(m : n\\) are \\(\\frac{m}{m + n} \\times 180^\\circ\\) and \\(\\frac{n}{m + n} \\times 180^\\circ\\).\n" +
        "- **Fast route (difference):** if adjacent angles differ by \\(d\\), the smaller is \\(\\frac{180^\\circ - d}{2}\\) and the larger is \\(\\frac{180^\\circ + d}{2}\\).",
      formula: {
        label: "Parallelogram angles and area",
        latex:
          "\\angle A + \\angle B = 180^\\circ \\qquad \\text{smaller} = \\frac{180^\\circ - d}{2} \\qquad \\text{area} = 2 \\times \\text{area of one triangle}",
        symbols: [
          { symbol: "\\(d\\)", meaning: "the difference between two adjacent angles" },
        ],
      },
      authoredExample: {
        prompt: "One angle of a parallelogram is \\(24^\\circ\\) more than twice its adjacent angle. Find all four angles.",
        steps: [
          "Let the smaller angle be \\(x\\). Its neighbour is \\(2x + 24^\\circ\\).",
          "Adjacent angles add to \\(180^\\circ\\): \\(x + 2x + 24^\\circ = 180^\\circ\\), so \\(3x = 156^\\circ\\) and \\(x = 52^\\circ\\).",
          "The neighbour is \\(2 \\times 52^\\circ + 24^\\circ = 128^\\circ\\).",
          "Opposite angles are equal, so the angles are \\(52^\\circ, 128^\\circ, 52^\\circ, 128^\\circ\\). Check: they add to 360.",
        ],
        answer: "\\(52^\\circ, 128^\\circ, 52^\\circ, 128^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "A parallelogram has sides 13 cm and 14 cm, and one of its diagonals is 15 cm. Find its area.",
        steps: [
          "The diagonal makes a triangle with sides 13, 14 and 15. \\(13^2 + 14^2 = 365 \\ne 225\\), so it is not right-angled: use Heron's formula.",
          "\\(s = \\frac{13 + 14 + 15}{2} = 21\\). Area \\(= \\sqrt{21 \\times 8 \\times 7 \\times 6} = \\sqrt{7056} = 84\\ \\text{cm}^2\\).",
          "The parallelogram is two such triangles: \\(2 \\times 84 = 168\\ \\text{cm}^2\\).",
        ],
        answer: "\\(168\\ \\text{cm}^2\\)",
      },
      practiceSet: [
        { prompt: "The adjacent angles of a parallelogram are in the ratio 7 : 11. Find the larger angle.", answer: "\\(110^\\circ\\)" },
        { prompt: "Two adjacent angles of a parallelogram differ by \\(64^\\circ\\). Find the larger angle.", answer: "\\(122^\\circ\\)" },
        {
          prompt: "One angle of a parallelogram is \\(115^\\circ\\). Find the angle opposite it and the angle next to it.",
          answer: "\\(115^\\circ\\) opposite and \\(65^\\circ\\) next to it",
        },
        {
          prompt: "A parallelogram has sides 8 cm and 15 cm, and one diagonal is 17 cm. Find its area.",
          answer: "\\(120\\ \\text{cm}^2\\)",
          method: "\\(8^2 + 15^2 = 289 = 17^2\\), so it is an 8 by 15 rectangle.",
        },
        { prompt: "The perimeter of a parallelogram is 54 cm and one side is 15 cm. Find the side next to it.", answer: "12 cm" },
      ],
      pyqExampleId: "01dabf01-d214-4f89-8be4-d04256c673ed",
      traps: [
        {
          title: "Making opposite angles add to 180°",
          body:
            "Opposite angles of a parallelogram are equal. It is the neighbouring angles that add to \\(180^\\circ\\). A parallelogram with a \\(65^\\circ\\) angle has angles \\(65^\\circ, 115^\\circ, 65^\\circ, 115^\\circ\\).",
        },
        {
          title: "Taking the difference off the half",
          body:
            "If adjacent angles differ by \\(30^\\circ\\), the smaller is \\(\\frac{180^\\circ - 30^\\circ}{2} = 75^\\circ\\). Working out \\(90^\\circ - 30^\\circ = 60^\\circ\\) subtracts the whole difference from one angle instead of sharing it.",
        },
        {
          title: "Marking the larger angle when the smaller is asked",
          body:
            "With adjacent angles in the ratio 4 : 5, the angles are \\(80^\\circ\\) and \\(100^\\circ\\). Both are printed as options, so check which one the question wants.",
        },
        {
          title: "Stopping at one triangle",
          body:
            "A diagonal cuts a parallelogram into two equal triangles. The area of one triangle is half the answer, and it is usually printed as an option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruqupr-special",
      name: "Special quadrilaterals: diagonals and what fixes the shape",
      intuition:
        "The special quadrilaterals differ mainly in their diagonals. Learn the table below once and most fact questions take seconds. A separate idea: a quadrilateral is pinned down only when five independent measurements are known, because four sides alone let it bend like a hinged frame.",
      definition:
        "- **Square:** each diagonal halves a \\(90^\\circ\\) corner, so it makes \\(45^\\circ\\) with each side. A line along the diagonal, extended past a corner, still makes \\(45^\\circ\\) with the line of the side.\n" +
        "- **A diagonal halves the corner angles** only in a rhombus or a square. In any other parallelogram it does not.\n" +
        "- **Five measurements fix a general quadrilateral.** The usual sets are: four sides and one diagonal; three sides and two diagonals; two adjacent sides and three angles; three sides and the two angles between them.\n" +
        "- **Special shapes need fewer:** a rhombus is fixed by its two diagonals (they bisect each other at right angles), a square by one side or one diagonal, a rectangle by two adjacent sides.\n" +
        "- **Speed:** in a true-or-false list, count the measurements in each statement. Fewer than five for a general quadrilateral means it is false.",
      table: {
        columns: ["Shape", "Diagonals equal", "Diagonals bisect each other", "Diagonals at right angles", "Diagonal halves the corner"],
        rows: [
          { cells: ["Parallelogram", "No", "Yes", "No", "No"] },
          { cells: ["Rectangle", "Yes", "Yes", "No", "No"] },
          { cells: ["Rhombus", "No", "Yes", "Yes", "Yes"] },
          { cells: ["Square", "Yes", "Yes", "Yes", "Yes, at 45° to each side"] },
          { cells: ["Kite", "No", "Only the main diagonal halves the other", "Yes", "Only the main diagonal"] },
          { cells: ["Isosceles trapezium", "Yes", "No", "No", "No"] },
        ],
        caption: "The main diagonal of a kite is the one joining the corners where the equal sides meet.",
      },
      selfCheckExample: {
        prompt:
          "The diagonals of a quadrilateral are equal, bisect each other and meet at right angles. Name the quadrilateral and the angle each diagonal makes with a side.",
        steps: [
          "Diagonals that bisect each other make it a parallelogram; equal diagonals make that parallelogram a rectangle.",
          "Diagonals at right angles as well make the rectangle a square.",
          "A square's diagonal halves its \\(90^\\circ\\) corner, so it makes \\(45^\\circ\\) with each side.",
        ],
        answer: "A square, and \\(45^\\circ\\)",
      },
      practiceSet: [
        { prompt: "What angle does a diagonal of a square make with each of its sides?", answer: "\\(45^\\circ\\)" },
        { prompt: "In which parallelogram are the diagonals equal but not at right angles?", answer: "A rectangle that is not a square" },
        { prompt: "How many independent measurements fix a general quadrilateral uniquely?", answer: "Five" },
        { prompt: "Do the diagonals of every parallelogram meet at right angles?", answer: "No. Only in a rhombus or a square." },
        { prompt: "The four sides of a quadrilateral are known. What one more length fixes it uniquely?", answer: "One diagonal" },
      ],
      pyqExampleId: "4b2e46fb-f119-4891-a03e-24155e662021",
      traps: [
        {
          title: "Giving a rhombus equal diagonals",
          body:
            "A rhombus has equal sides, not equal diagonals. Its diagonals are equal only when it is a square.",
        },
        {
          title: "Treating four measurements as enough",
          body:
            "Three sides and one angle, or two sides and two angles, leave a general quadrilateral free to change shape. It needs five measurements; only special shapes such as a rhombus or a square need fewer.",
        },
        {
          title: "Letting any diagonal halve the corner",
          body:
            "In a rectangle that is not a square, a diagonal splits the \\(90^\\circ\\) corner into two unequal angles. A diagonal halves the corner only in a rhombus or a square.",
        },
      ],
    },
  ],
};
