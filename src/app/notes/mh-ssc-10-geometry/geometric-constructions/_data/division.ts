import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_GC_DIVISION_NOTE: SubtopicNote = {
  subtopicName: "Division of a Line Segment",
  title: "Bisecting and Dividing a Line Segment",
  oneLineDefinition:
    "The constructions the chapter recalls before it starts: the perpendicular bisector of a segment, and dividing a segment into equal parts or in a given ratio with a ray and parallel lines.",
  whyItMatters:
    "1 question, from the 2019 board paper: draw a segment of given length and bisect it. Dividing a segment into equal parts, recalled on the same book page, is the step every similar triangle construction in this chapter rests on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssggc-perpendicular-bisector",
      name: "The perpendicular bisector of a segment",
      intuition:
        "Two arcs of the same radius, one from each end, cross at points that are equally far from both ends. The line through those crossings cuts the segment in half at a right angle.",
      definition:
        "- **Steps of construction** for seg AB:\n" +
        "- Draw seg AB of the given length.\n" +
        "- Open the compass to **more than half** of AB. With centre A, draw arcs above and below AB.\n" +
        "- With the same opening and centre B, draw arcs cutting the first two arcs. Name the crossing points P and Q.\n" +
        "- Draw line PQ. It cuts seg AB at M. Line PQ is the perpendicular bisector of seg AB and M is its midpoint, so \\(AM = MB = \\dfrac{AB}{2}\\).",
      formula: {
        label: "Midpoint from the bisector",
        latex: "AM = MB = \\frac{AB}{2}, \\qquad PQ \\perp AB",
      },
      authoredExample: {
        prompt: "Draw seg PQ of length 6.4 cm and bisect it. How long is each half?",
        steps: [
          "Draw seg PQ = 6.4 cm.",
          "Open the compass to more than 3.2 cm, say 4 cm. With centre P, draw an arc above and an arc below PQ.",
          "With the same opening and centre Q, cut both arcs. Name the crossing points X and Y.",
          "Draw line XY. It meets seg PQ at M. Line XY is the perpendicular bisector of seg PQ.",
          "\\(PM = MQ = \\dfrac{6.4}{2} = 3.2\\) cm",
        ],
        answer: "Each half is 3.2 cm",
      },
      selfCheckExample: {
        prompt: "To bisect seg XY of length 8.6 cm, a student opens the compass to 4 cm. Will the arcs from X and from Y meet? What opening should be used?",
        steps: [
          "Half of XY is \\(\\dfrac{8.6}{2} = 4.3\\) cm.",
          "Arcs of radius 4 cm from X and from Y do not reach each other, because 4 is less than 4.3.",
          "Any opening more than 4.3 cm, such as 5 cm, works.",
        ],
        answer: "No; open the compass to more than 4.3 cm",
      },
      practiceSet: [
        { prompt: "The perpendicular bisector of seg AB meets it at M, and \\(AB = 7.8\\) cm. Find AM.", answer: "\\(AM = \\dfrac{7.8}{2} = 3.9\\) cm" },
        { prompt: "Name the two things the perpendicular bisector of seg AB does to seg AB.", answer: "It passes through the midpoint of seg AB and it is perpendicular to seg AB" },
        { prompt: "For seg CD of length 6 cm, can the compass be opened to 2.5 cm to draw its perpendicular bisector?", answer: "No: 2.5 cm is less than half of 6 cm (3 cm), so the arcs will not meet" },
      ],
      pyqExampleId: "45943149-81a4-40d2-96fa-eeca13a10d0f",
      traps: [
        {
          title: "A compass opening of half the segment or less",
          body: "The arcs from the two ends meet only when the opening is more than half the segment. Open the compass a little wider than half before drawing the first arc.",
        },
        {
          title: "Rubbing out the arcs",
          body: "The arcs are the proof that the construction was done with a compass. Keep every arc on the paper and name the midpoint the question asks for.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssggc-equal-parts",
      name: "Dividing a segment into equal parts or in a ratio",
      intuition:
        "Equal steps marked on a slanting ray are carried onto the segment by parallel lines, so the segment gets cut into equal steps too.",
      definition:
        "- To divide seg BC into **5 equal parts**, draw a ray from B on the side of line BC in which the third vertex A does **not** lie.\n" +
        "- On the ray take points \\(T_1, T_2, T_3, T_4, T_5\\) such that \\(BT_1 = T_1T_2 = T_2T_3 = T_3T_4 = T_4T_5\\).\n" +
        "- Join \\(T_5C\\) and draw lines parallel to \\(T_5C\\) through \\(T_1, T_2, T_3, T_4\\). They cut seg BC into 5 equal parts.\n" +
        "- To divide a segment **in the ratio** \\(m : n\\), mark \\(m + n\\) equal steps on the ray, join the last point to the other end, and draw the parallel through the \\(m\\)th point.\n" +
        "- **For more information (book):** when a calculated length cannot be measured with a scale, such as \\(\\dfrac{11.6}{3}\\) cm, draw 11.6 cm and divide it into 3 equal parts.",
      formula: {
        label: "Division in the ratio m : n",
        latex: "\\frac{AP}{PB} = \\frac{m}{n} \\;\\Rightarrow\\; AP = \\frac{m}{m + n} \\times AB",
      },
      authoredExample: {
        prompt: "Divide seg AB of length 7 cm in the ratio 2 : 3. How long is each part?",
        steps: [
          "Draw seg AB = 7 cm. Draw ray AX making an acute angle with seg AB.",
          "There are \\(2 + 3 = 5\\) parts, so mark \\(A_1, A_2, A_3, A_4, A_5\\) on ray AX at equal distances.",
          "Join \\(A_5B\\). Through \\(A_2\\) draw a line parallel to \\(A_5B\\), meeting seg AB at P.",
          "\\(AP = \\dfrac{2}{5} \\times 7 = 2.8\\) cm and \\(PB = 7 - 2.8 = 4.2\\) cm",
        ],
        answer: "AP = 2.8 cm and PB = 4.2 cm",
      },
      selfCheckExample: {
        prompt: "A side of a triangle has to be \\(\\dfrac{11.6}{3}\\) cm long. How can it be drawn exactly?",
        steps: [
          "\\(\\dfrac{11.6}{3} = 3.866\\ldots\\) cm cannot be set off with a scale.",
          "Draw a segment of 11.6 cm and divide it into 3 equal parts with a ray and parallel lines.",
          "One part is the required side.",
        ],
        answer: "Draw 11.6 cm, divide it into 3 equal parts, and take one part",
      },
      practiceSet: [
        { prompt: "To divide seg PQ in the ratio 3 : 4, how many equal steps are marked on the ray, and through which point is the parallel drawn?", answer: "7 steps; join the 7th point to Q and draw the parallel through the 3rd point" },
        { prompt: "Seg LM of length 6.3 cm is divided in the ratio 4 : 5. Find both parts.", answer: "\\(\\dfrac{4}{9} \\times 6.3 = 2.8\\) cm and \\(3.5\\) cm" },
        { prompt: "On which side of line BC is the ray drawn when BC, a side of \\(\\triangle ABC\\), is to be divided into equal parts?", answer: "On the side of line BC in which A does not lie" },
      ],
      traps: [
        {
          title: "Marking only m steps for a ratio m : n",
          body: "A ratio 2 : 3 needs 2 + 3 = 5 equal steps on the ray. The last point is joined to the far end and the parallel goes through the 2nd point.",
        },
        {
          title: "Drawing the ray across the triangle",
          body: "The book draws the ray on the side of BC away from vertex A, so the parallel lines do not cross the triangle and spoil the figure.",
        },
      ],
    },
  ],
};
