import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_AT_ELEVATION_NOTE: SubtopicNote = {
  subtopicName: "Angle of Elevation Problems",
  title: "Angle of Elevation: Shadows, Towers, Ladders and Wires",
  oneLineDefinition:
    "The angle of elevation is the angle between the horizontal and the line of sight when you look up at a point above your eye; tan, sin or cos of that angle turns one known side of the right triangle into the side you want.",
  whyItMatters:
    "10 questions, the busiest page of the chapter. Five one-mark items link a shadow with the Sun's angle (2023, two in 2024, 2025, 2026), and a 2024 one-mark item asks a tower's height from its angle at 100 m. Two 2-mark answers use a slanting length: a wire joining two pillars (2024) and a ladder against a wall (2025). The same problem, a tower's shadow growing 40 m as the Sun goes down, was set for 2 marks in 2023 and as the 4-mark Q18 in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtmat-sun-angle",
      name: "The Sun's angle from a shadow",
      intuition:
        "A pole, its shadow and the sunray from the top of the pole to the tip of the shadow make a right triangle. The Sun's angle of elevation sits at the tip of the shadow, with the pole opposite it and the shadow next to it. So tan of the angle is height over shadow, and three standard values cover every one-mark item.",
      definition:
        "- \\(\\tan\\theta = \\dfrac{\\text{height of the object}}{\\text{length of its shadow}}\\), where \\(\\theta\\) is the Sun's angle of elevation.\n" +
        "- Shadow **equal** to the height: \\(\\tan\\theta = 1\\), so \\(\\theta = 45^\\circ\\).\n" +
        "- Shadow **longer** than the height: the Sun is **low**, below 45°. Shadow **shorter**: the Sun is **high**, above 45°.\n" +
        "- Shadow \\(= \\dfrac{\\text{height}}{\\tan\\theta}\\): as the Sun rises, the shadow gets shorter.",
      table: {
        columns: ["Sun's angle", "tan of the angle", "Height : shadow", "Shadow of a pole h high"],
        rows: [
          {
            cells: ["30°", "1/√3", "1 : √3", "√3 × h"],
            noteAmber: "Board 2023 asked the Sun's angle when rod : shadow is 1 : √3. Answer: 30°.",
            pyqExampleId: "dfb4f689-845f-48e4-9969-7ff4fb3859c9",
          },
          {
            cells: ["45°", "1", "1 : 1", "h"],
            noteAmber: "Asked in 2024 and again in 2025: a shadow equal to the height means 45°.",
            pyqExampleId: "2478602d-74f0-4f68-af03-4d735d3a0f09",
          },
          {
            cells: ["60°", "√3", "√3 : 1", "h ÷ √3"],
            noteAmber: "A 2024 MCQ gave a shadow 1/√3 times the height. tan = √3, so 60°.",
            pyqExampleId: "b4e52ce0-3870-4e36-b1af-0f3ca98b434d",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A tree 9 m high casts a shadow \\(3\\sqrt{3}\\) m long. Find the angle of elevation of the Sun.",
        steps: [
          "\\(\\tan\\theta = \\dfrac{9}{3\\sqrt{3}} = \\dfrac{3}{\\sqrt{3}} = \\sqrt{3}\\).",
          "\\(\\tan 60^\\circ = \\sqrt{3}\\), so \\(\\theta = 60^\\circ\\).",
        ],
        answer: "60°",
      },
      practiceSet: [
        { prompt: "When the Sun is at 60°, a pole casts a shadow 4 m long. How tall is the pole?", answer: "\\(4 \\tan 60^\\circ = 4\\sqrt{3} \\approx 6.93\\) m" },
        { prompt: "The Sun rises from 30° to 60°. What happens to the shadow of a pole?", answer: "It gets shorter: from \\(\\sqrt{3}h\\) to \\(\\dfrac{h}{\\sqrt{3}}\\), one third of its length." },
      ],
      pyqExampleId: "d0c90f39-b86b-4c64-ae12-52fbe3ed9af3",
      traps: [
        {
          title: "The ratio turned upside down",
          body: "tan of the Sun's angle is height over shadow, not shadow over height. A shadow \\(\\sqrt{3}\\) times the height gives \\(\\tan\\theta = \\dfrac{1}{\\sqrt{3}}\\), so 30°, not 60°.",
        },
        {
          title: "A long shadow read as a high Sun",
          body: "The lower the Sun, the longer the shadow. A shadow longer than the object means an angle below 45°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmat-one-triangle",
      name: "Height or distance from one angle",
      intuition:
        "Standing on level ground and looking up at the top of a tower makes one right triangle: the tower is the side opposite the angle and the ground is the side next to it. tan connects exactly these two, so knowing one side and the angle gives the other.",
      definition:
        "- Draw the vertical height, the level ground and the line of sight. Mark the right angle at the foot and \\(\\theta\\) at the observer.\n" +
        "- \\(\\tan\\theta = \\dfrac{\\text{height}}{\\text{distance}}\\).\n" +
        "- To find the **height**: height \\(=\\) distance \\(\\times \\tan\\theta\\).\n" +
        "- To find the **distance** (or a shadow): distance \\(=\\) height \\(\\div \\tan\\theta\\).\n" +
        "- Use \\(\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}}\\), \\(\\tan 45^\\circ = 1\\), \\(\\tan 60^\\circ = \\sqrt{3}\\). Write the answer with its unit.",
      formula: {
        label: "Opposite side over adjacent side",
        latex: "\\tan\\theta = \\frac{\\text{height}}{\\text{distance}}",
      },
      authoredExample: {
        prompt: "The angle of elevation of the top of a tower from a point 45 m from its foot is 30°. Find the height of the tower.",
        steps: [
          "\\(\\tan 30^\\circ = \\dfrac{h}{45}\\), so \\(h = \\dfrac{45}{\\sqrt{3}}\\).",
          "Rationalise: \\(h = \\dfrac{45\\sqrt{3}}{3} = 15\\sqrt{3}\\).",
          "\\(15 \\times 1.732 = 25.98\\) m.",
        ],
        answer: "\\(15\\sqrt{3}\\) m, about 25.98 m",
      },
      selfCheckExample: {
        prompt: "A tree is 18 m high. The angle of elevation of its top from a point P on the ground is 60°. How far is P from the foot of the tree?",
        steps: [
          "\\(\\tan 60^\\circ = \\dfrac{18}{d}\\), so \\(d = \\dfrac{18}{\\sqrt{3}}\\).",
          "Rationalise: \\(d = \\dfrac{18\\sqrt{3}}{3} = 6\\sqrt{3} \\approx 10.39\\) m.",
        ],
        answer: "\\(6\\sqrt{3}\\) m, about 10.39 m",
      },
      practiceSet: [
        { prompt: "From a point 25 m from the foot of a building, its top is seen at an angle of elevation of 45°. How tall is the building?", answer: "25 m, because \\(\\tan 45^\\circ = 1\\)" },
        { prompt: "A tower is \\(30\\sqrt{3}\\) m high. From a point on the ground its top is seen at 60°. How far is the point from the foot?", answer: "\\(\\dfrac{30\\sqrt{3}}{\\sqrt{3}} = 30\\) m" },
      ],
      pyqExampleId: "759f6e25-19d1-4db4-a542-da0ee51166c1",
      traps: [
        {
          title: "Multiplying when you should divide",
          body: "For a distance, divide the height by tan; for a height, multiply the distance by tan. Write the ratio first and solve it, rather than guessing which to do.",
        },
        {
          title: "sin used where tan is needed",
          body: "When the question gives a height and a ground distance, and no slanting length, the ratio is tan. sin and cos need the hypotenuse.",
        },
        {
          title: "No unit on the answer",
          body: "The answer to a heights question is a length: write m after it. In a written answer the unit carries the last mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmat-slant",
      name: "A slanting length: ladders and wires",
      intuition:
        "A ladder, a wire or a string is the slanting side of the right triangle, the hypotenuse. tan does not involve it, so use sin (the side opposite the angle over the hypotenuse) or cos (the side next to the angle over the hypotenuse).",
      definition:
        "- The ladder or wire is the **hypotenuse**.\n" +
        "- Angle given **with the ground**: the height is opposite it, so \\(\\sin\\theta = \\dfrac{\\text{height}}{\\text{length}}\\).\n" +
        "- Angle given **with the wall** (the vertical): the height is next to it, so \\(\\cos\\theta = \\dfrac{\\text{height}}{\\text{length}}\\). The two angles add up to 90°.\n" +
        "- A wire joining the tops of two poles: the vertical side is the **difference of the heights**, and the angle is with the horizontal.\n" +
        "- Use \\(\\sin 30^\\circ = \\cos 60^\\circ = \\dfrac{1}{2}\\) and \\(\\sin 60^\\circ = \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}\\).",
      formula: {
        label: "With the hypotenuse",
        latex: "\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}, \\quad \\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}}",
      },
      authoredExample: {
        prompt: "A kite is flying on an 80 m string. The string makes an angle of 60° with the level ground. Find the height of the kite, taking the string as straight.",
        steps: [
          "The string is the hypotenuse and the height is opposite the 60° angle.",
          "\\(\\sin 60^\\circ = \\dfrac{h}{80}\\), so \\(h = 80 \\times \\dfrac{\\sqrt{3}}{2} = 40\\sqrt{3}\\).",
          "\\(40 \\times 1.732 = 69.28\\) m.",
        ],
        answer: "\\(40\\sqrt{3}\\) m, about 69.28 m",
      },
      selfCheckExample: {
        prompt: "A ladder leans against a wall and makes an angle of 60° with the ground. Its foot is 2.5 m from the wall. How long is the ladder?",
        steps: [
          "The ground distance is next to the 60° angle and the ladder is the hypotenuse.",
          "\\(\\cos 60^\\circ = \\dfrac{2.5}{l}\\), so \\(l = \\dfrac{2.5}{1/2} = 5\\) m.",
        ],
        answer: "5 m",
      },
      practiceSet: [
        { prompt: "A 20 m wire runs from the top of a pole to the ground and makes 30° with the ground. How tall is the pole?", answer: "\\(20 \\sin 30^\\circ = 10\\) m" },
        { prompt: "Two poles 18 m and 11 m high stand on level ground. A straight wire joins their tops and makes 30° with the horizontal. How long is the wire?", answer: "The rise is 7 m, so the wire is \\(\\dfrac{7}{\\sin 30^\\circ} = 14\\) m" },
      ],
      pyqExampleId: "8993da49-2707-42ec-9c9e-f3965022406a",
      traps: [
        {
          title: "The angle with the wall used as the angle with the ground",
          body: "An angle with the wall is measured from the vertical. The height is then the side next to it, so use cos. If you prefer sin, first take the angle with the ground: 90° minus the angle with the wall.",
        },
        {
          title: "The full pole height used for a wire",
          body: "A wire between two pole tops rises only by the difference of the heights. Draw a horizontal line from the shorter top to see the small triangle.",
        },
        {
          title: "tan used with a slanting length",
          body: "tan links only the two sides at the right angle. When the ladder, wire or string appears, the ratio is sin or cos.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmat-two-angles",
      name: "Two angles, one height",
      intuition:
        "When the angle changes, from two observers or from a Sun going down, you get two right triangles standing on the same vertical side. Write the height from each triangle, set the two equal (or subtract the two distances), and only one unknown is left.",
      definition:
        "- Draw **one** vertical height \\(h\\) and both points on the ground. Name the shorter distance \\(x\\).\n" +
        "- Write \\(\\tan\\theta = \\dfrac{h}{\\text{distance}}\\) for **each** triangle.\n" +
        "- The two distances differ by the given length (a walk, or the growth of a shadow): **subtract** them, or put one into the other.\n" +
        "- Solve for \\(h\\), keeping \\(\\sqrt{3}\\) exact; rationalise and give the decimal last.\n" +
        "- A figure with the right angle, both angles and \\(h\\), \\(x\\) labelled earns marks of its own in a 4-mark answer.",
      formula: {
        label: "Two triangles on one height",
        latex: "\\frac{h}{\\tan\\beta} - \\frac{h}{\\tan\\alpha} = d \\quad (\\alpha > \\beta)",
      },
      authoredExample: {
        prompt: "From a point A on level ground, the angle of elevation of the top of a tower is 30°. After walking 20 m towards the tower to B, it is 45°. Find the height of the tower.",
        steps: [
          "Let the height be \\(h\\) and the distance from B be \\(x\\). At B: \\(\\tan 45^\\circ = \\dfrac{h}{x}\\), so \\(x = h\\).",
          "At A: \\(\\tan 30^\\circ = \\dfrac{h}{x + 20}\\), so \\(x + 20 = h\\sqrt{3}\\).",
          "Put \\(x = h\\): \\(h\\sqrt{3} - h = 20\\), so \\(h = \\dfrac{20}{\\sqrt{3} - 1}\\).",
          "Rationalise: \\(h = \\dfrac{20(\\sqrt{3} + 1)}{2} = 10(\\sqrt{3} + 1) \\approx 27.32\\) m.",
        ],
        answer: "\\(10(\\sqrt{3} + 1)\\) m, about 27.32 m",
      },
      selfCheckExample: {
        prompt: "From a point on the ground, the angles of elevation of the bottom and the top of a 6 m flagstaff fixed on a building are 30° and 45°. Find the height of the building.",
        steps: [
          "Let the building be \\(h\\) and the distance \\(x\\). Top: \\(\\tan 45^\\circ = \\dfrac{h + 6}{x}\\), so \\(x = h + 6\\).",
          "Bottom: \\(\\tan 30^\\circ = \\dfrac{h}{x}\\), so \\(x = h\\sqrt{3}\\).",
          "\\(h\\sqrt{3} = h + 6\\), so \\(h = \\dfrac{6}{\\sqrt{3} - 1} = 3(\\sqrt{3} + 1) \\approx 8.20\\) m.",
        ],
        answer: "\\(3(\\sqrt{3} + 1)\\) m, about 8.20 m",
      },
      practiceSet: [
        { prompt: "From a point on the ground, the angle of elevation of the top of a 10 m building is 30°, and of the top of a flagstaff on it 45°. Find the length of the flagstaff.", answer: "The distance is \\(10\\sqrt{3}\\) m, so the flagstaff is \\(10\\sqrt{3} - 10 = 10(\\sqrt{3} - 1) \\approx 7.32\\) m" },
        { prompt: "A car moving towards a tower sees its top at 45°. After 30 m more it sees the top at 60°. Find the height of the tower to the nearest metre.", answer: "\\(h = x\\sqrt{3} = x + 30\\), so \\(x = 15(\\sqrt{3} + 1)\\) and \\(h = 45 + 15\\sqrt{3} \\approx 71\\) m" },
      ],
      pyqExampleId: "4fab1903-62cb-454b-b4b6-fa32d499ad54",
      traps: [
        {
          title: "Two different heights in the two triangles",
          body: "Both triangles stand on the same tower. Use one letter \\(h\\) in both ratios, or there are three unknowns and no answer.",
        },
        {
          title: "The given length used as a whole distance",
          body: "The 20 m walk is the gap between the two points, not the distance of either point from the foot. The far distance is \\(x + 20\\).",
        },
        {
          title: "Decimals put in too early",
          body: "Keep \\(\\sqrt{3}\\) until the last line, rationalise, then use \\(\\sqrt{3} \\approx 1.732\\). Early rounding shifts the final figure.",
        },
        {
          title: "No figure in a long answer",
          body: "In a 4-mark heights problem, a labelled figure carries a mark. Draw it before the working, with the right angle, both angles and the lengths marked.",
        },
      ],
    },
  ],
};
