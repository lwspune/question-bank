import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_CI_CHORDS_NOTE: SubtopicNote = {
  subtopicName: "Chords and their Distance from the Centre",
  title: "Chord, Radius and Distance from the Centre",
  oneLineDefinition:
    "The perpendicular from the centre of a circle to a chord cuts the chord into two equal halves, so the radius, half the chord and the distance from the centre make a right triangle.",
  whyItMatters:
    "3 questions, from the 2024 and 2026 papers. Each one gives two of the radius, the chord and its distance from the centre and asks for the third: the length of a chord as a short written answer in 2024, and the distance of a chord from the centre as an MCQ and again as a written answer in 2026. It is a Class 9 fact, but the Bihar paper asks it inside this chapter, so learn it here.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmci-chord-distance",
      name: "Half the chord, the distance and the radius",
      intuition:
        "Join the centre to both ends of a chord. You get an isosceles triangle, because both sides are radii. The line dropped from the centre straight down onto the chord splits that triangle into two equal right triangles, so it meets the chord exactly at its middle.",
      definition:
        "- A **chord** is a segment joining two points of a circle. The chord through the centre is the **diameter**, the longest chord.\n" +
        "- The **distance of a chord from the centre** is the length of the perpendicular from the centre to the chord.\n" +
        "- The perpendicular from the centre to a chord **bisects** the chord.\n" +
        "- So with radius \\(r\\), chord \\(c\\) and distance \\(d\\), the right triangle has hypotenuse \\(r\\) and shorter sides \\(d\\) and \\(\\tfrac{c}{2}\\).\n" +
        "- Equal chords of a circle are at equal distances from the centre. A chord closer to the centre is longer.\n" +
        "- Always write the reason in the first line: the perpendicular from the centre bisects the chord.",
      formula: {
        label: "Radius, half chord and distance",
        latex: "r^2 = d^2 + \\left(\\frac{c}{2}\\right)^2",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
          { symbol: "\\(d\\)", meaning: "perpendicular distance of the chord from the centre" },
          { symbol: "\\(c\\)", meaning: "length of the chord" },
        ],
      },
      authoredExample: {
        prompt: "A chord of a circle of radius 41 cm is 9 cm from the centre. Find the length of the chord.",
        steps: [
          "Let OM be the perpendicular from the centre O to the chord AB. The perpendicular from the centre bisects the chord, so AM = MB.",
          "In right \\(\\triangle OMA\\): \\(OA^2 = OM^2 + AM^2\\).",
          "\\(AM^2 = 41^2 - 9^2 = 1681 - 81 = 1600\\), so \\(AM = 40\\) cm.",
          "\\(AB = 2 \\times AM = 2 \\times 40\\).",
        ],
        answer: "The chord is 80 cm long.",
      },
      selfCheckExample: {
        prompt: "A chord 42 cm long is drawn in a circle of radius 29 cm. How far is it from the centre?",
        steps: [
          "Half the chord is 21 cm, because the perpendicular from the centre bisects it.",
          "Distance \\(= \\sqrt{29^2 - 21^2} = \\sqrt{841 - 441} = \\sqrt{400} = 20\\) cm.",
        ],
        answer: "20 cm",
      },
      practiceSet: [
        {
          prompt: "A circle has radius 7 cm. Find the length of a chord that is 3 cm from the centre.",
          answer: "Half chord \\(= \\sqrt{49 - 9} = \\sqrt{40} = 2\\sqrt{10}\\) cm, so the chord is \\(4\\sqrt{10}\\) cm.",
        },
        {
          prompt: "A chord 22 cm long is 60 cm from the centre of a circle. Find the radius.",
          answer: "\\(r = \\sqrt{11^2 + 60^2} = \\sqrt{121 + 3600} = \\sqrt{3721} = 61\\) cm.",
        },
        {
          prompt: "Two chords of one circle are of equal length. One of them is 4 cm from the centre. How far is the other from the centre?",
          answer: "4 cm, because equal chords are equally far from the centre.",
        },
      ],
      pyqExampleId: "0b399bae-fad3-444b-985f-82e6d0dac182",
      traps: [
        {
          title: "Using the whole chord in Pythagoras",
          body: "The right triangle has only HALF the chord as a side. Halve the chord first. Putting the full chord in gives a negative or wrong value under the root.",
        },
        {
          title: "Adding squares to find the distance",
          body: "The radius is the hypotenuse, the longest side. To find the distance or the half chord, subtract squares from the radius squared. Add only when you want the radius.",
        },
        {
          title: "Stopping at half the chord",
          body: "When the chord is asked, Pythagoras gives only half of it. Write one more line, chord = 2 × half chord.",
        },
        {
          title: "A root left unsimplified",
          body: "Write \\(\\sqrt{40}\\) as \\(2\\sqrt{10}\\) before doubling. An answer left as a root of an unsimplified number may not match any option.",
        },
      ],
    },
  ],
};
