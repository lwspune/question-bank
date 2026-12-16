import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CI_ARCS_NOTE: SubtopicNote = {
  subtopicName: "Arcs of a Circle",
  title: "Arcs of a Circle: Minor, Major and Congruent Arcs",
  oneLineDefinition:
    "A chord cuts a circle into a minor and a major arc, and in one circle congruent chords cut off congruent arcs while congruent arcs stand on congruent chords.",
  whyItMatters:
    "7 questions on this page. One is from a board paper: in 2020 the board gave a central angle and asked for the minor and major arc in a table, with each arc's name and measure. The rest are textbook proofs that use congruent chords and arcs (a rectangle, an equilateral triangle, parallel chords).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgci-minor-major",
      name: "Naming and measuring the two arcs of a chord",
      intuition:
        "A chord AB cuts the circle into a small arc and a big arc. Put a letter on each arc to name it, then measure the small one by its central angle and the big one by what is left of 360°.",
      definition:
        "- Chord AB with X on the minor side and Y on the major side gives the **minor arc** AXB (also written arc AB) and the **major arc** AYB.\n" +
        "- m(minor arc) \\(=\\) its central angle \\(\\angle AOB\\).\n" +
        "- m(major arc) \\(= 360^\\circ -\\) m(minor arc).\n" +
        "- In a table item, write the type of arc, its name with the middle letter, and its measure: three cells a row.\n" +
        "- If three points cut a circle into three arcs of \\(120^\\circ\\) each, the three chords are congruent, so the triangle is equilateral.",
      formula: {
        label: "The two arcs of chord AB",
        latex: "m(\\text{arc } AXB) + m(\\text{arc } AYB) = 360^\\circ",
      },
      authoredExample: {
        prompt:
          "O is the centre of a circle. X lies on the minor arc and Y on the major arc of chord PQ, and \\(\\angle POQ = 140^\\circ\\). Name and measure the minor arc and the major arc.",
        steps: [
          "Minor arc: arc PXQ, \\(m = \\angle POQ = 140^\\circ\\).",
          "Major arc: arc PYQ, \\(m = 360^\\circ - 140^\\circ = 220^\\circ\\).",
        ],
        answer: "Minor arc PXQ = 140°; major arc PYQ = 220°",
      },
      selfCheckExample: {
        prompt:
          "Points A, B, C lie on a circle with m(arc AB) \\(=\\) m(arc BC) \\(= 105^\\circ\\), and the two arcs have only B in common. Find the measure of the third arc AC, and say which sides of \\(\\triangle ABC\\) are equal.",
        steps: [
          "\\(m(\\text{arc } AC) = 360^\\circ - 105^\\circ - 105^\\circ = 150^\\circ\\).",
          "Arc AB \\(\\cong\\) arc BC, so chord AB \\(\\cong\\) chord BC.",
        ],
        answer: "150°; AB = BC, so the triangle is isosceles",
      },
      practiceSet: [
        { prompt: "O is the centre and \\(\\angle AOB = 65^\\circ\\). Find the minor arc AB and the major arc.", answer: "65° and 295°" },
        { prompt: "A major arc of a circle measures \\(200^\\circ\\). Find the corresponding minor arc.", answer: "160°" },
        { prompt: "Three points cut a circle into three arcs of \\(120^\\circ\\) each. What kind of triangle do the points form?", answer: "Equilateral" },
      ],
      pyqExampleId: "f40de1ac-80fb-40bf-a101-a6726b8572a3",
      traps: [
        {
          title: "A table left half filled",
          body: "Each row needs both the name, with its middle letter, and the measure. A name without its measure, or the major arc written as 'arc AB', loses that cell.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgci-chords-arcs",
      name: "Congruent chords and congruent arcs",
      intuition:
        "In one circle a chord and its arc go together: equal chords cut off equal arcs, and equal arcs stand on equal chords.",
      definition:
        "- **Theorem:** the chords corresponding to congruent arcs of a circle (or of congruent circles) are congruent.\n" +
        "- **Theorem:** corresponding arcs of congruent chords of a circle (or of congruent circles) are congruent.\n" +
        "- Idea of the proofs: draw radii to the ends of the chords. Equal arcs give equal central angles, so the two triangles are congruent (SAS) and the chords are equal. Equal chords give congruent triangles (SSS), so the central angles and the arcs are equal.\n" +
        "- Join this with the sum property: equal arcs with a common arc added give equal bigger arcs. In a rectangle PQRS inscribed in a circle, arc SPQ \\(\\cong\\) arc PQR.\n" +
        "- Parallel chords EF and GH cut off equal arcs EG and FH between them, so chord EG \\(\\cong\\) chord FH.",
      formula: {
        label: "In one circle",
        latex: "\\text{arc } AB \\cong \\text{arc } CD \\;\\Rightarrow\\; \\text{chord } AB \\cong \\text{chord } CD, \\qquad \\text{chord } AB \\cong \\text{chord } CD \\;\\Rightarrow\\; \\text{arc } AB \\cong \\text{arc } CD",
      },
      authoredExample: {
        prompt:
          "A, B, C, D lie in that order on a circle with centre O. Chord AB \\(\\cong\\) chord CD, \\(\\angle AOB = 75^\\circ\\) and \\(\\angle BOC = 55^\\circ\\). Find m(arc CD) and m(arc DA).",
        steps: [
          "\\(m(\\text{arc } AB) = 75^\\circ\\) and \\(m(\\text{arc } BC) = 55^\\circ\\) ..... central angles.",
          "Chord AB \\(\\cong\\) chord CD, so arc AB \\(\\cong\\) arc CD and \\(m(\\text{arc } CD) = 75^\\circ\\).",
          "Going once round the circle: \\(m(\\text{arc } DA) = 360^\\circ - 75^\\circ - 55^\\circ - 75^\\circ = 155^\\circ\\).",
        ],
        answer: "m(arc CD) = 75°, m(arc DA) = 155°",
      },
      selfCheckExample: {
        prompt:
          "A square ABCD is inscribed in a circle. Find m(arc AB) and m(arc ABC).",
        steps: [
          "AB, BC, CD, DA are congruent chords, so the four arcs are congruent.",
          "Each arc \\(= \\dfrac{360^\\circ}{4} = 90^\\circ\\), and \\(m(\\text{arc } ABC) = 90^\\circ + 90^\\circ = 180^\\circ\\).",
        ],
        answer: "m(arc AB) = 90°, m(arc ABC) = 180°",
      },
      practiceSet: [
        { prompt: "In a circle, chord PQ \\(\\cong\\) chord RS and m(arc PQ) \\(= 72^\\circ\\). Find m(arc RS).", answer: "72°" },
        { prompt: "In one circle arc XY \\(\\cong\\) arc ZW and chord XY is 5 cm. Find chord ZW.", answer: "5 cm" },
        { prompt: "A rectangle PQRS is inscribed in a circle and m(arc PQ) \\(= 50^\\circ\\). Find m(arc SR).", answer: "50°" },
      ],
      pyqExampleId: "c77761a6-e15d-42f9-93e2-8d72d9327d8a",
      traps: [
        {
          title: "Equal measure taken as congruent",
          body: "Two arcs of different circles can have equal measures and still not be congruent. Arcs are congruent only when their measures and their radii are equal.",
        },
        {
          title: "Leaving out the reason",
          body: "Write 'corresponding arcs of congruent chords are congruent', or its converse, at the step where it is used. The rectangle, triangle and parallel chord proofs all turn on it.",
        },
      ],
    },
  ],
};
