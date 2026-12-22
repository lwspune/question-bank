import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_M2_CIRCLES_NOTE: SubtopicNote = {
  subtopicName: "Circles, Arcs and Sectors",
  title: "Circles, Arcs and Sectors",
  oneLineDefinition:
    "The circumference and area of a circle, and the arc and sector cut off by an angle at the centre, which are the same fraction of the circumference and of the area.",
  whyItMatters:
    "Six questions in the bank, all EASY. Two are about the whole circle (a circumference from a diameter, and a circle whose area is a set multiple of its perimeter), two ask for an arc length, and two are sectors (an angle found from the area, and an area found from the perimeter). Each one is a single formula, so these are marks to collect in well under a minute.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbm2ci-circle",
      name: "Circumference and area of a circle",
      intuition:
        "The circumference is the distance once round the circle; the area is the space inside it. Both depend only on the radius, but in different ways: the circumference grows in step with the radius, while the area grows with its square.",
      definition:
        "- **Circumference** \\(= 2\\pi r = \\pi d\\). **Area** \\(= \\pi r^2\\).\n" +
        "- **Which value of \\(\\pi\\):** use \\(\\frac{22}{7}\\) when the radius or diameter is a multiple of 7, and 3.14 only when the question says so.\n" +
        "- **Area as a multiple of the circumference:** if area \\(= k \\times\\) circumference in number, then \\(\\pi r^2 = k \\times 2\\pi r\\), so \\(r = 2k\\). The \\(\\pi\\) cancels.\n" +
        "- **Scaling:** double the radius and the circumference doubles, but the area becomes four times as large.\n" +
        "- **From the area back to the radius:** \\(r = \\sqrt{\\frac{\\text{area}}{\\pi}}\\); with \\(\\frac{22}{7}\\), multiply the area by 7, divide by 22, then take the root.\n" +
        "- **Speed move:** learn three pairs by heart. Radius 7: circumference 44, area 154. Radius 14: 88 and 616. Radius 21: 132 and 1386.",
      formula: {
        label: "Circle",
        latex: "C = 2\\pi r = \\pi d \\qquad A = \\pi r^2",
      },
      authoredExample: {
        prompt: "A circle has an area of 616 sq cm. Find its circumference. (Use \\(\\pi = \\frac{22}{7}\\))",
        steps: [
          "\\(\\frac{22}{7}r^2 = 616\\), so \\(r^2 = \\frac{616 \\times 7}{22} = 196\\) and \\(r = 14\\) cm.",
          "Circumference \\(= 2 \\times \\frac{22}{7} \\times 14 = 88\\) cm.",
        ],
        answer: "88 cm",
      },
      selfCheckExample: {
        prompt:
          "The numerical value of the area of a circle is five times the numerical value of its circumference. Find its diameter.",
        steps: ["\\(\\pi r^2 = 5 \\times 2\\pi r\\), so \\(r = 10\\).", "Diameter \\(= 20\\) units."],
        answer: "20 units",
      },
      practiceSet: [
        { prompt: "Find the circumference of a circle of radius 21 cm. (Use \\(\\pi = \\frac{22}{7}\\))", answer: "132 cm" },
        { prompt: "Find the area of a circle of diameter 28 cm. (Use \\(\\pi = \\frac{22}{7}\\))", answer: "Radius 14 cm, area 616 sq cm" },
        { prompt: "The radius of a circle is doubled. How many times as large does its area become?", answer: "4 times" },
        {
          prompt: "A circle has a circumference of 66 cm. Find its radius. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(\\frac{44}{7}r = 66\\), so \\(r = 10.5\\) cm",
        },
      ],
      pyqExampleId: "8a3cc6c4-b857-4a5a-9814-292d3b3fbabd",
      traps: [
        {
          title: "Putting the diameter into the area formula",
          body:
            "The area is \\(\\pi r^2\\) with the radius. A circle of diameter 28 has area 616, but squaring 28 gives 2464, four times too much.",
        },
        {
          title: "Doubling the diameter as well",
          body: "The circumference is \\(\\pi d\\) or \\(2\\pi r\\). Writing \\(2\\pi d\\) counts the circle twice over.",
        },
        {
          title: "Expecting the area to double with the radius",
          body: "When the radius doubles, the area is multiplied by \\(2^2 = 4\\). Only the circumference doubles.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm2ci-arc",
      name: "Arc length: a fraction of the circumference",
      intuition:
        "An arc is a piece of the circle's edge. The angle it makes at the centre, out of the full 360 degrees, says what fraction of the circle it is, so the arc is that same fraction of the circumference.",
      definition:
        "- **Arc length** \\(l = \\frac{\\theta}{360^\\circ} \\times 2\\pi r\\).\n" +
        "- **Cut the fraction down first:** \\(90^\\circ\\) is \\(\\frac{1}{4}\\), \\(60^\\circ\\) is \\(\\frac{1}{6}\\), \\(45^\\circ\\) is \\(\\frac{1}{8}\\), \\(120^\\circ\\) is \\(\\frac{1}{3}\\), \\(30^\\circ\\) is \\(\\frac{1}{12}\\), and \\(270^\\circ\\) is \\(\\frac{3}{4}\\).\n" +
        "- **Angle from the arc:** \\(\\theta = \\frac{l}{2\\pi r} \\times 360^\\circ\\).\n" +
        "- **Perimeter of a sector** \\(= l + 2r\\): the arc plus the two radii that close it.\n" +
        "- **Speed move:** find the whole circumference first, then take the fraction. With radius 14 the circumference is 88, so a \\(90^\\circ\\) arc is \\(22\\) without any long multiplication.",
      formula: {
        label: "Arc and sector perimeter",
        latex: "l = \\frac{\\theta}{360^\\circ} \\times 2\\pi r \\qquad P_{\\text{sector}} = l + 2r",
      },
      authoredExample: {
        prompt:
          "Find the length of an arc of a circle of radius 21 cm that makes an angle of \\(60^\\circ\\) at the centre. (Use \\(\\pi = \\frac{22}{7}\\))",
        steps: [
          "Circumference \\(= 2 \\times \\frac{22}{7} \\times 21 = 132\\) cm.",
          "\\(60^\\circ\\) is \\(\\frac{1}{6}\\) of the circle, so the arc is \\(\\frac{132}{6} = 22\\) cm.",
        ],
        answer: "22 cm",
      },
      selfCheckExample: {
        prompt:
          "An arc of a circle of radius 14 cm is 11 cm long. Find the angle it makes at the centre. (Use \\(\\pi = \\frac{22}{7}\\))",
        steps: ["Circumference \\(= 88\\) cm.", "\\(\\frac{11}{88} = \\frac{1}{8}\\) of \\(360^\\circ\\) is \\(45^\\circ\\)."],
        answer: "\\(45^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "Find the length of an arc of a circle of radius 28 cm that makes \\(90^\\circ\\) at the centre. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "\\(\\frac{1}{4} \\times 176 = 44\\) cm",
        },
        {
          prompt: "Find the perimeter of a sector of radius 35 cm with a central angle of \\(72^\\circ\\). (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "Arc \\(= \\frac{1}{5} \\times 220 = 44\\) cm, perimeter \\(= 44 + 70 = 114\\) cm",
        },
        { prompt: "What fraction of the circumference is an arc that makes \\(150^\\circ\\) at the centre?", answer: "\\(\\frac{150}{360} = \\frac{5}{12}\\)" },
      ],
      pyqExampleId: "fc05ef0c-22bf-4158-8751-483e10f34a3e",
      traps: [
        {
          title: "Leaving out the two radii",
          body:
            "The arc is only the curved edge. The perimeter of a sector also counts the two straight radii, so it is \\(l + 2r\\).",
        },
        {
          title: "Using half the circumference",
          body:
            "The arc is a fraction of \\(2\\pi r\\). Writing \\(\\frac{\\theta}{360^\\circ} \\times \\pi r\\) gives exactly half the right length.",
        },
        {
          title: "Dividing the angle by 180",
          body: "A full turn is \\(360^\\circ\\). Dividing by 180 makes every arc twice as long as it is.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbm2ci-sector",
      name: "Sector area, from the angle or from the arc",
      intuition:
        "A sector is a slice of the circle, like a slice of a round cake. Its angle is the same fraction of 360 degrees as its area is of the whole circle. If the arc is known instead, the slice behaves like a thin triangle with the arc as its base and the radius as its height, so its area is half the arc times the radius.",
      definition:
        "- **From the angle:** area \\(= \\frac{\\theta}{360^\\circ} \\times \\pi r^2\\).\n" +
        "- **From the arc:** area \\(= \\frac{1}{2} \\times l \\times r\\). No angle and no \\(\\pi\\) are needed.\n" +
        "- **Angle from the area:** \\(\\theta = \\frac{\\text{sector area}}{\\pi r^2} \\times 360^\\circ\\).\n" +
        "- **From the perimeter:** the arc is \\(l = P - 2r\\); then area \\(= \\frac{1}{2}lr\\).\n" +
        "- **One fraction for all three:** \\(\\frac{\\text{sector area}}{\\text{circle area}} = \\frac{\\text{arc}}{\\text{circumference}} = \\frac{\\theta}{360^\\circ}\\).\n" +
        "- **Speed move:** when a question gives the perimeter or the arc, use \\(\\frac{1}{2}lr\\) and skip the angle altogether.",
      formula: {
        label: "Sector area",
        latex: "A = \\frac{\\theta}{360^\\circ} \\times \\pi r^2 = \\frac{1}{2}lr \\qquad l = P - 2r",
      },
      authoredExample: {
        prompt: "A sector of a circle of radius 14 cm has a perimeter of 50 cm. Find its area.",
        steps: [
          "Arc \\(= 50 - 2 \\times 14 = 22\\) cm.",
          "Area \\(= \\frac{1}{2} \\times 22 \\times 14 = 154\\) sq cm.",
          "Check: the circumference is 88, so the arc is \\(\\frac{1}{4}\\) of it, and \\(\\frac{1}{4}\\) of the area 616 is 154.",
        ],
        answer: "154 sq cm",
      },
      selfCheckExample: {
        prompt: "Find the area of a sector of radius 28 cm with a central angle of \\(45^\\circ\\). (Use \\(\\pi = \\frac{22}{7}\\))",
        steps: ["Circle area \\(= \\frac{22}{7} \\times 784 = 2464\\) sq cm.", "\\(45^\\circ\\) is \\(\\frac{1}{8}\\), so the sector is 308 sq cm."],
        answer: "308 sq cm",
      },
      practiceSet: [
        { prompt: "A sector has an arc of 10 cm and a radius of 9 cm. Find its area.", answer: "\\(\\frac{1}{2} \\times 10 \\times 9 = 45\\) sq cm" },
        {
          prompt: "A sector of a circle of radius 7 cm has an area of 38.5 sq cm. Find its central angle. (Use \\(\\pi = \\frac{22}{7}\\))",
          answer: "Circle area 154, \\(\\frac{38.5}{154} = \\frac{1}{4}\\), so \\(90^\\circ\\)",
        },
        { prompt: "A sector of radius 6 cm has a perimeter of 20 cm. Find its area.", answer: "Arc \\(= 8\\) cm, area \\(= \\frac{1}{2} \\times 8 \\times 6 = 24\\) sq cm" },
        { prompt: "What fraction of the area of a circle is a sector with a central angle of \\(30^\\circ\\)?", answer: "\\(\\frac{1}{12}\\)" },
      ],
      pyqExampleId: "6d2b89f0-c079-4db4-a9d6-e4df0c8ae74f",
      traps: [
        {
          title: "Taking only one radius off the perimeter",
          body: "A sector's perimeter has two radii. The arc is \\(P - 2r\\); subtracting one radius leaves the arc too long.",
        },
        {
          title: "Using the circumference in the area formula",
          body:
            "The sector's area is a fraction of \\(\\pi r^2\\), the circle's area. The fraction of \\(2\\pi r\\) is the arc length, a length, not an area.",
        },
        {
          title: "Using the diameter in half the arc times the radius",
          body: "In \\(\\frac{1}{2}lr\\), \\(r\\) is the radius. Using the diameter doubles the answer.",
        },
      ],
    },
  ],
};
