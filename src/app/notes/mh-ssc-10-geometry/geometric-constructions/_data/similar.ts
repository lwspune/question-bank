import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_GC_SIMILAR_NOTE: SubtopicNote = {
  subtopicName: "Construction of a Similar Triangle",
  title: "Constructing a Triangle Similar to a Given Triangle",
  oneLineDefinition:
    "Similar triangles have proportional corresponding sides and equal corresponding angles, so a similar triangle is built either from its calculated sides or, when a vertex is common, by dividing a side and drawing a parallel.",
  whyItMatters:
    "19 questions, nine of them from board papers. The board set this construction in 2016, 2018 and every year from 2022 to 2026, as a 3 or 4 mark question. ΔSHR ~ ΔSVU with SH : SV = 3 : 5 came in 2016, 2018 and 2023, and the textbook's ΔAMT ~ ΔAHE came back in 2026 with new letters.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssggc-read-ratio",
      name: "Reading the ratio: which triangle is bigger",
      intuition:
        "The ratio is a fraction of matching sides. If the top is bigger than the bottom, the triangle named on top is the bigger one.",
      definition:
        "- If \\(\\triangle ABC \\sim \\triangle PQR\\), then \\(\\dfrac{AB}{PQ} = \\dfrac{BC}{QR} = \\dfrac{AC}{PR}\\) and the corresponding angles are equal.\n" +
        "- Ratio **more than 1**: \\(\\triangle ABC\\) is bigger. Ratio **less than 1**: \\(\\triangle PQR\\) is bigger. Ratio **equal to 1**: both triangles are equal.\n" +
        "- Each new side = given side \\(\\times\\) the inverted ratio: from \\(\\dfrac{AB}{PQ} = \\dfrac{m}{n}\\), \\(PQ = \\dfrac{n}{m} \\times AB\\).\n" +
        "- Before constructing, draw a **rough figure** that shows the two triangles, the common vertex if any, and which points are collinear.",
      formula: {
        label: "Side of the new triangle",
        latex: "\\frac{AB}{PQ} = \\frac{m}{n} \\;\\Rightarrow\\; PQ = \\frac{n}{m} \\times AB",
      },
      authoredExample: {
        prompt: "\\(\\triangle ABC \\sim \\triangle PQR\\), \\(AB : PQ = 3 : 4\\) and \\(AB = 4.8\\) cm. Find PQ and say which triangle is bigger.",
        steps: [
          "\\(\\dfrac{AB}{PQ} = \\dfrac{3}{4}\\)",
          "\\(PQ = \\dfrac{4}{3} \\times 4.8 = 6.4\\) cm",
          "\\(\\dfrac{3}{4} < 1\\), so every side of \\(\\triangle PQR\\) is longer.",
        ],
        answer: "PQ = 6.4 cm; triangle PQR is bigger",
      },
      selfCheckExample: {
        prompt: "\\(\\triangle LMN \\sim \\triangle XYZ\\) with \\(LM : XY = 3 : 2\\) and \\(LM = 6\\) cm. Find XY and name the bigger triangle.",
        steps: [
          "\\(XY = \\dfrac{2}{3} \\times 6 = 4\\) cm",
          "\\(\\dfrac{3}{2} > 1\\), so \\(\\triangle LMN\\) is bigger.",
        ],
        answer: "XY = 4 cm; triangle LMN is bigger",
      },
      practiceSet: [
        { prompt: "\\(\\triangle DEF \\sim \\triangle RST\\) and \\(\\dfrac{DE}{RS} = \\dfrac{2}{3}\\). Which triangle is bigger?", answer: "\\(\\triangle RST\\), because \\(\\dfrac{2}{3} < 1\\)" },
        { prompt: "\\(\\triangle ABC \\sim \\triangle PQR\\), \\(BC : QR = 4 : 9\\) and \\(BC = 3.6\\) cm. Find QR.", answer: "\\(QR = \\dfrac{9}{4} \\times 3.6 = 8.1\\) cm" },
        { prompt: "\\(\\triangle ABC \\sim \\triangle PQR\\) and \\(\\dfrac{AB}{PQ} = 1\\). What can be said about the triangles?", answer: "Both triangles are equal (congruent)" },
      ],
      pyqExampleId: "deb28a87-2ba6-4d4c-91ea-79a378a54bd6",
      traps: [
        {
          title: "Using the ratio the wrong way up",
          body: "From \\(\\dfrac{AB}{PQ} = \\dfrac{m}{n}\\), the new side is \\(PQ = \\dfrac{n}{m} \\times AB\\). Multiplying by \\(\\dfrac{m}{n}\\) makes the small triangle big and the big one small.",
        },
        {
          title: "No rough figure",
          body: "The book draws a rough figure before every construction. On the paper it shows the matching vertices, the calculated sides and the points that lie on one line; leaving it out loses marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssggc-distinct-vertices",
      name: "No common vertex: find all the sides, draw both triangles",
      intuition:
        "When the two triangles share no vertex, nothing joins them. Work out every side of the new triangle and draw it on its own, like any triangle with known sides.",
      definition:
        "- Book Ex. (1): \\(\\triangle ABC \\sim \\triangle PQR\\), AB = 5.4 cm, BC = 4.2 cm, AC = 6.0 cm, AB : PQ = 3 : 2.\n" +
        "- Write the equal ratios: \\(\\dfrac{AB}{PQ} = \\dfrac{BC}{QR} = \\dfrac{AC}{PR} = \\dfrac{3}{2}\\) ... (I).\n" +
        "- Put in the known sides and solve: PQ = 3.6 cm, QR = 2.8 cm, PR = 4.0 cm.\n" +
        "- Construct \\(\\triangle ABC\\), then construct \\(\\triangle PQR\\) from its three sides.\n" +
        "- If two sides and the **included angle** are given, scale the two sides and keep the angle the same.",
      formula: {
        label: "All three new sides",
        latex: "\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR} = \\frac{m}{n}",
      },
      authoredExample: {
        prompt: "\\(\\triangle ABC \\sim \\triangle DEF\\). In \\(\\triangle ABC\\), AB = 4.8 cm, BC = 5.6 cm, AC = 6.4 cm and AB : DE = 8 : 5. Find the sides of \\(\\triangle DEF\\) and say how to construct both triangles.",
        steps: [
          "\\(\\dfrac{AB}{DE} = \\dfrac{BC}{EF} = \\dfrac{AC}{DF} = \\dfrac{8}{5}\\)",
          "\\(DE = \\dfrac{5}{8} \\times 4.8 = 3\\) cm",
          "\\(EF = \\dfrac{5}{8} \\times 5.6 = 3.5\\) cm",
          "\\(DF = \\dfrac{5}{8} \\times 6.4 = 4\\) cm",
          "Draw seg BC = 5.6 cm; with centres B and C and radii 4.8 cm and 6.4 cm draw arcs meeting at A. Then draw seg EF = 3.5 cm and find D with radii 3 cm and 4 cm.",
        ],
        answer: "DE = 3 cm, EF = 3.5 cm, DF = 4 cm; both triangles drawn separately",
      },
      selfCheckExample: {
        prompt: "\\(\\triangle KLM \\sim \\triangle STU\\). KL = 4.5 cm, \\(\\angle L = 60^\\circ\\), LM = 5.1 cm and KL : ST = 3 : 4. Find the measures needed for \\(\\triangle STU\\).",
        steps: [
          "\\(ST = \\dfrac{4}{3} \\times 4.5 = 6\\) cm",
          "\\(TU = \\dfrac{4}{3} \\times 5.1 = 6.8\\) cm",
          "\\(\\angle T = \\angle L = 60^\\circ\\): the angle is not scaled.",
        ],
        answer: "ST = 6 cm, ∠T = 60°, TU = 6.8 cm",
      },
      practiceSet: [
        { prompt: "\\(\\triangle ABC \\sim \\triangle PQR\\), AB = 6 cm, BC = 4.8 cm, CA = 5.4 cm and BC : QR = 6 : 5. Find the sides of \\(\\triangle PQR\\).", answer: "PQ = 5 cm, QR = 4 cm, PR = 4.5 cm" },
        { prompt: "\\(\\triangle XYZ \\sim \\triangle LMN\\), XY = 6.5 cm, YZ = 5.5 cm, XZ = 4.5 cm and XY : LM = 5 : 2. Find the sides of \\(\\triangle LMN\\).", answer: "LM = 2.6 cm, MN = 2.2 cm, LN = 1.8 cm" },
        { prompt: "A question says 'Construct \\(\\triangle ABC\\) and \\(\\triangle PQR\\)'. The triangles share no vertex. How many triangles must the answer show?", answer: "Two: both triangles, each with its own measures written on it" },
      ],
      pyqExampleId: "89ca1cdc-0aa1-40d2-adc3-7b9b892969d2",
      traps: [
        {
          title: "Drawing only the new triangle",
          body: "When the question says 'Construct \\(\\triangle ABC\\) and \\(\\triangle PQR\\)', both triangles must be on the paper. The given triangle is part of the answer.",
        },
        {
          title: "Scaling the angle",
          body: "Similar triangles have equal corresponding angles. With two sides and an included angle of \\(40^\\circ\\), the new triangle has the same \\(40^\\circ\\) and only its two sides change.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssggc-common-smaller",
      name: "Common vertex, smaller triangle",
      intuition:
        "Lay the new triangle on top of the old one at the shared corner. A line parallel to the opposite side, drawn at the right place, cuts off the smaller similar triangle.",
      definition:
        "- Book Ex. (2): \\(\\triangle ABC \\sim \\triangle A'BC'\\) with AB : A'B = 5 : 3. Points B, A, A' and B, C, C' are collinear, and \\(\\angle ABC = \\angle A'BC'\\).\n" +
        "- Taking the inverse, \\(\\dfrac{BC'}{BC} = \\dfrac{3}{5}\\), so BC' is 3 parts out of 5 equal parts of BC.\n" +
        "- **Steps of construction:** (1) Construct any \\(\\triangle ABC\\). (2) Divide seg BC in 5 equal parts. (3) Name the end point of the third part \\(C'\\), so \\(BC' = \\dfrac{3}{5}BC\\). (4) Through \\(C'\\) draw a line parallel to AC, meeting AB at \\(A'\\). (5) \\(\\triangle A'BC'\\) is the required triangle.\n" +
        "- The parallel gives the similar triangle by the **basic proportionality theorem**.",
      formula: {
        label: "Where C prime falls",
        latex: "\\frac{AB}{A'B} = \\frac{m}{n},\\; m > n \\;\\Rightarrow\\; BC' = \\frac{n}{m} \\times BC",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), BC = 6.3 cm. Construct \\(\\triangle A'BC' \\sim \\triangle ABC\\) with AB : A'B = 7 : 3.",
        steps: [
          "\\(\\dfrac{BC'}{BC} = \\dfrac{3}{7}\\), so \\(BC' = \\dfrac{3}{7} \\times 6.3 = 2.7\\) cm: the new triangle is smaller.",
          "Construct \\(\\triangle ABC\\). Draw ray BX on the side of BC in which A does not lie.",
          "Mark \\(T_1, T_2, \\ldots, T_7\\) on ray BX at equal distances. Join \\(T_7C\\).",
          "Through \\(T_3\\) draw a line parallel to \\(T_7C\\), meeting seg BC at \\(C'\\).",
          "Through \\(C'\\) draw a line parallel to CA, meeting seg BA at \\(A'\\). \\(\\triangle A'BC'\\) is the required triangle.",
        ],
        answer: "Triangle A′BC′ with BC′ = 2.7 cm",
      },
      selfCheckExample: {
        prompt: "\\(\\triangle XYZ \\sim \\triangle X'YZ'\\) with XY : X'Y = 3 : 2 and YZ = 6.6 cm. Into how many parts is YZ divided, where is \\(Z'\\), and how long is \\(YZ'\\)?",
        steps: [
          "\\(\\dfrac{YZ'}{YZ} = \\dfrac{2}{3}\\): divide YZ into 3 equal parts.",
          "\\(Z'\\) is the end point of the second part.",
          "\\(YZ' = \\dfrac{2}{3} \\times 6.6 = 4.4\\) cm",
        ],
        answer: "3 parts; Z′ at the end of the 2nd part; YZ′ = 4.4 cm",
      },
      practiceSet: [
        { prompt: "With common vertex B and AB : A'B = 6 : 5, into how many equal parts is BC divided, and at which part does \\(C'\\) fall?", answer: "6 parts; \\(C'\\) at the end of the 5th part" },
        { prompt: "\\(\\triangle PQR \\sim \\triangle P'QR'\\), QR = 7.2 cm and PQ : P'Q = 9 : 4. Find \\(QR'\\).", answer: "\\(QR' = \\dfrac{4}{9} \\times 7.2 = 3.2\\) cm" },
        { prompt: "In the common vertex construction at B, the line through \\(C'\\) is drawn parallel to which side of \\(\\triangle ABC\\), and which theorem makes the triangles similar?", answer: "Parallel to side AC; the basic proportionality theorem" },
      ],
      pyqExampleId: "0c8b31b3-2254-4c99-8e71-21a8a6716344",
      traps: [
        {
          title: "Drawing the parallel to the wrong side",
          body: "The side through the common vertex is divided. The parallel is drawn to the side that does not pass through the common vertex (AC when B is common).",
        },
        {
          title: "Drawing a new angle at the common vertex",
          body: "The common vertex keeps its angle. Whatever angle is given at B, the new triangle has the same angle at B, so no second angle is drawn there.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssggc-common-larger",
      name: "Common vertex, larger triangle",
      intuition:
        "The same idea as the smaller case, but the new point lies beyond the old side, so the sides from the common vertex are extended and the parallel is drawn outside the given triangle.",
      definition:
        "- Book Ex. (3): \\(\\triangle A'BC' \\sim \\triangle ABC\\) with AB : A'B = 5 : 7. The sides of \\(\\triangle ABC\\) are smaller, and \\(\\angle ABC \\cong \\angle A'BC'\\).\n" +
        "- \\(\\dfrac{BC}{BC'} = \\dfrac{5}{7}\\): divide seg BC into 5 equal parts and fix \\(C'\\) on ray BC so that BC' is 7 such parts.\n" +
        "- **Steps of construction:** (1) Construct any \\(\\triangle ABC\\). (2) Divide seg BC into 5 equal parts and fix \\(C'\\) on ray BC at 7 parts from B. (3) Through \\(C'\\) draw a line parallel to AC, meeting ray BA at \\(A'\\).\n" +
        "- **On the ray:** mark 7 equal steps on a ray from B, join the 5th point to C, and draw the parallel through the 7th point to meet ray BC (extended) at \\(C'\\).",
      formula: {
        label: "Where C prime falls",
        latex: "\\frac{AB}{A'B} = \\frac{m}{n},\\; m < n \\;\\Rightarrow\\; BC' = \\frac{n}{m} \\times BC",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), BC = 5.4 cm. Construct \\(\\triangle A'BC' \\sim \\triangle ABC\\) with AB : A'B = 3 : 5.",
        steps: [
          "\\(\\dfrac{BC'}{BC} = \\dfrac{5}{3}\\), so \\(BC' = \\dfrac{5}{3} \\times 5.4 = 9\\) cm: the new triangle is larger.",
          "Construct \\(\\triangle ABC\\). Extend seg BA and seg BC beyond A and C.",
          "Draw ray BX on the side of BC away from A. Mark \\(T_1, \\ldots, T_5\\) at equal distances.",
          "Join \\(T_3C\\). Through \\(T_5\\) draw a line parallel to \\(T_3C\\), meeting ray BC at \\(C'\\).",
          "Through \\(C'\\) draw a line parallel to CA, meeting ray BA at \\(A'\\). \\(\\triangle A'BC'\\) is the required triangle.",
        ],
        answer: "Triangle A′BC′ with BC′ = 9 cm",
      },
      selfCheckExample: {
        prompt: "\\(\\triangle PQR \\sim \\triangle P'QR'\\) with PQ : P'Q = 2 : 3 and QR = 4.8 cm. Which point on the ray is joined to R, through which point is the parallel drawn, and how long is \\(QR'\\)?",
        steps: [
          "Mark 3 equal steps \\(T_1, T_2, T_3\\) on a ray from Q.",
          "Join \\(T_2R\\); draw the parallel through \\(T_3\\).",
          "\\(QR' = \\dfrac{3}{2} \\times 4.8 = 7.2\\) cm",
        ],
        answer: "Join T₂R, parallel through T₃; QR′ = 7.2 cm",
      },
      practiceSet: [
        { prompt: "\\(\\triangle ABC \\sim \\triangle A'BC'\\), AB : A'B = 5 : 6 and BC = 6.5 cm. Find \\(BC'\\).", answer: "\\(BC' = \\dfrac{6}{5} \\times 6.5 = 7.8\\) cm" },
        { prompt: "For AB : A'B = 3 : 8 with common vertex B, which point on the ray is joined to C, and through which point is the parallel drawn?", answer: "Join \\(T_3C\\) and draw the parallel through \\(T_8\\)" },
        { prompt: "\\(\\triangle LMN \\sim \\triangle LST\\) with LM : LS = 5 : 9 and LM = 4.5 cm. Find LS.", answer: "\\(LS = \\dfrac{9}{5} \\times 4.5 = 8.1\\) cm" },
      ],
      pyqExampleId: "11be4dbe-7d00-4f0a-ae92-d04e500f3411",
      traps: [
        {
          title: "Joining the wrong point to C",
          body: "For a larger triangle, the point joined to C is the one for the given side (the smaller number of the ratio), and the parallel goes through the last point. Swapping them gives a smaller triangle.",
        },
        {
          title: "Not extending the sides",
          body: "The new vertices lie beyond the old ones, so extend both sides from the common vertex (ray BA and ray BC) before drawing the parallels.",
        },
        {
          title: "Matching the wrong vertices",
          body: "Read the order of letters: in \\(\\triangle DEF \\sim \\triangle DGH\\), E matches G and F matches H, so G lies on ray DE and H on ray DF.",
        },
      ],
    },
  ],
};
