import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_CI_CHORDS_NOTE: SubtopicNote = {
  subtopicName: "Chords and Perpendiculars",
  title: "Chords and Perpendiculars",
  oneLineDefinition:
    "The line from the centre at right angles to a chord cuts it in half, so the radius, the half-chord and the distance from the centre always make a right triangle.",
  whyItMatters:
    "Eight questions in the bank, seven of them from the 2025 shifts, five EASY and three MODERATE. Every sum here is one right triangle, often a Pythagorean triple you can spot without squaring, and the two facts questions are one-line recall.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslcich-facts",
      name: "Parts of a circle and the chord facts",
      intuition:
        "A chord is any straight line joining two points of a circle. The nearer it passes to the centre, the longer it gets, and the one through the centre is the longest of all. A handful of such facts settle the theory questions before any working.",
      definition:
        "- A **chord** joins two points on the circle. A **radius** runs from the centre to the circle, so it is not a chord.\n" +
        "- The **diameter** is the chord through the centre, \\(2r\\) long, and it is the longest chord.\n" +
        "- A **tangent** touches the circle at one point only, so it is not a chord either.\n" +
        "- **Equal chords** are the same distance from the centre and make equal angles at the centre. The converse holds too.\n" +
        "- The centre of every circle through two points lies on the **perpendicular bisector** of the line joining them, so infinitely many circles pass through two points.\n" +
        "- Three points not on one line fix exactly **one** circle; three points on a line fix none.",
      table: {
        columns: ["Question", "Answer", "Why"],
        rows: [
          { cells: ["The longest chord", "The diameter", "It passes through the centre, distance 0"] },
          { cells: ["Is a radius a chord?", "No", "One end is the centre, not a point of the circle"] },
          { cells: ["Circles through two fixed points", "Infinitely many", "Any point of the perpendicular bisector can be the centre"] },
          { cells: ["Circles through three points not on a line", "Exactly one", "Two perpendicular bisectors meet at one point"] },
          { cells: ["Circles through three points on a line", "None", "Their perpendicular bisectors are parallel"] },
          { cells: ["Two equal chords", "Equally far from the centre", "Same half-chord, same radius, same right triangle"] },
        ],
        caption: "The diameter of a circle of radius r is 2r.",
      },
      practiceSet: [
        { prompt: "How many circles can be drawn through three points that lie on one straight line?", answer: "None" },
        {
          prompt: "Two chords of a circle are each 14 cm long. One is 9 cm from the centre. How far from the centre is the other?",
          answer: "9 cm",
        },
        { prompt: "A circle has radius 7.5 cm. How long is its longest chord?", answer: "15 cm" },
      ],
      pyqExampleId: "c83ee804-9d42-4656-9a8f-df802e0d9cff",
      traps: [
        {
          title: "Calling the radius a chord",
          body:
            "A chord has both ends on the circle. A radius has one end at the centre, so when the options list radius and diameter for the longest chord, the answer is the diameter.",
        },
        {
          title: "Two points fix only the line of centres",
          body:
            "Two fixed points do not fix one circle. Every point of their perpendicular bisector is a possible centre, so infinitely many circles pass through them. It takes a third point, off the line, to fix one circle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslcich-halfchord",
      name: "Half-chord, distance from the centre and radius",
      intuition:
        "Drop a line from the centre straight down to a chord. It lands at the chord's midpoint, and the radius to one end of the chord closes a right triangle. Know two sides and Pythagoras gives the third.",
      definition:
        "- The perpendicular from the centre to a chord **bisects** it. With radius \\(r\\), distance \\(d\\) and chord \\(c\\): \\(r^2 = d^2 + \\left(\\frac{c}{2}\\right)^2\\).\n" +
        "- Always work with **half** the chord, then double at the end if the chord is asked.\n" +
        "- **Chord from its angle at the centre**: a chord that makes angle \\(\\theta\\) at the centre is \\(2r\\sin\\frac{\\theta}{2}\\) long. The three SSC angles: \\(60^\\circ\\) gives \\(r\\) (an equilateral triangle), \\(90^\\circ\\) gives \\(r\\sqrt{2}\\), \\(120^\\circ\\) gives \\(r\\sqrt{3}\\).\n" +
        "- **Fast route**: look for a Pythagorean triple before squaring: 3-4-5, 5-12-13, 8-15-17, 7-24-25, 20-21-29, and their multiples. It is safe only when the radius is the largest number of the three; if the numbers fit no triple, square and subtract.",
      formula: {
        label: "Radius, distance and half-chord",
        latex: "r^2 = d^2 + \\left(\\frac{c}{2}\\right)^2 \\qquad c = 2r\\sin\\frac{\\theta}{2}",
      },
      authoredExample: {
        prompt: "A chord of a circle of radius 10 cm is 6 cm from the centre. How long is the chord?",
        steps: [
          "Half the chord \\(= \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\) cm.",
          "The chord is twice that: 16 cm.",
          "Check: 6, 8, 10 is 3-4-5 doubled.",
        ],
        answer: "16 cm",
      },
      selfCheckExample: {
        prompt: "A chord 40 cm long is 21 cm from the centre of a circle. Find the radius.",
        steps: ["Half the chord is 20 cm.", "\\(r = \\sqrt{20^2 + 21^2} = \\sqrt{841} = 29\\) cm."],
        answer: "29 cm",
      },
      practiceSet: [
        {
          prompt: "A circle has radius 13 cm. How far from the centre is a chord 10 cm long?",
          answer: "12 cm",
          method: "\\(\\sqrt{13^2 - 5^2}\\).",
        },
        {
          prompt: "A chord of a circle of radius 26 cm is 10 cm from the centre. How long is the chord?",
          answer: "48 cm",
          method: "Half-chord \\(\\sqrt{676 - 100} = 24\\).",
        },
        { prompt: "A chord makes an angle of \\(60^\\circ\\) at the centre of a circle of radius 9 cm. How long is it?", answer: "9 cm" },
        {
          prompt: "A chord makes an angle of \\(120^\\circ\\) at the centre of a circle of radius 6 cm. How long is it?",
          answer: "\\(6\\sqrt{3}\\) cm",
        },
      ],
      pyqExampleId: "c751961c-a90c-4e93-a90b-32487750cb16",
      traps: [
        {
          title: "Putting the whole chord into Pythagoras",
          body:
            "The right triangle holds half the chord, not the whole of it. For a 10 cm chord in a circle of radius 13 cm, use 5, which gives a distance of 12 cm.",
        },
        {
          title: "Stopping at the half-chord",
          body:
            "Pythagoras gives half the chord. If the question asks for the chord, double the result before you match the options.",
        },
        {
          title: "A right angle at the centre does not give the diameter",
          body:
            "A chord making \\(90^\\circ\\) at the centre is \\(r\\sqrt{2}\\) long, not \\(2r\\). Only a \\(180^\\circ\\) angle at the centre gives the diameter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslcich-parallel",
      name: "Two parallel chords and the gap between them",
      intuition:
        "Each chord has its own distance from the centre. If both lie on the same side of the centre the gap is the difference of those distances; if the centre lies between them it is the sum.",
      definition:
        "- Find each chord's distance from the centre with the half-chord triangle.\n" +
        "- **Same side** of the centre: gap \\(= d_1 - d_2\\). **Opposite sides**: gap \\(= d_1 + d_2\\).\n" +
        "- \"Least distance\" means the same side; \"greatest distance\" means opposite sides.\n" +
        "- When the side is not given, test both: a distance from the centre larger than the radius is impossible, so that case is ruled out.\n" +
        "- **Fast route**: the longer chord is nearer the centre. If the gap given equals the sum of the two distances, the chords are on opposite sides.",
      formula: {
        label: "Gap between parallel chords",
        latex: "\\text{same side: } d_1 - d_2 \\qquad \\text{opposite sides: } d_1 + d_2",
      },
      authoredExample: {
        prompt: "In a circle of radius 13 cm, two parallel chords are 24 cm and 10 cm long. Find the distance between them when they are on the same side of the centre, and when they are on opposite sides.",
        steps: [
          "The 24 cm chord: \\(\\sqrt{13^2 - 12^2} = 5\\) cm from the centre.",
          "The 10 cm chord: \\(\\sqrt{13^2 - 5^2} = 12\\) cm from the centre.",
          "Same side: \\(12 - 5 = 7\\) cm. Opposite sides: \\(12 + 5 = 17\\) cm.",
        ],
        answer: "7 cm and 17 cm",
      },
      selfCheckExample: {
        prompt: "In a circle of radius 10 cm, parallel chords of 16 cm and 12 cm lie on opposite sides of the centre. How far apart are they?",
        steps: ["16 cm chord: \\(\\sqrt{100 - 64} = 6\\) cm from the centre.", "12 cm chord: \\(\\sqrt{100 - 36} = 8\\) cm.", "Opposite sides: \\(6 + 8 = 14\\) cm."],
        answer: "14 cm",
      },
      practiceSet: [
        {
          prompt: "In a circle of radius 25 cm, parallel chords of 14 cm and 30 cm lie on the same side of the centre. How far apart are they?",
          answer: "4 cm",
          method: "Distances 24 and 20.",
        },
        {
          prompt: "In a circle of radius 29 cm, parallel chords are 42 cm and 40 cm long. What is the greatest possible distance between them?",
          answer: "41 cm",
          method: "Distances 20 and 21, on opposite sides.",
        },
        {
          prompt: "Parallel chords 8 cm and 6 cm long in a circle of radius 5 cm are 7 cm apart. Are they on the same side of the centre or on opposite sides?",
          answer: "Opposite sides",
          method: "Distances 3 and 4 add to 7.",
        },
      ],
      pyqExampleId: "d9c091ab-26bf-4f2a-a9eb-cd58a112e479",
      traps: [
        {
          title: "Adding when the chords share a side",
          body:
            "For the least distance between two parallel chords, both lie on the same side of the centre, so subtract their distances. The sum is the greatest distance, and the options usually print both.",
        },
        {
          title: "Placing a chord beyond the radius",
          body:
            "No chord can be farther from the centre than the radius. If a given gap would put the second chord outside the circle on one side, it must lie on the other side of the centre.",
        },
      ],
    },
  ],
};
