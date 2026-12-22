import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_AT_ELEVATION_NOTE: SubtopicNote = {
  subtopicName: "Angle of Elevation Problems",
  title: "Heights and Distances: Towers, Shadows, Ladders and Kites",
  oneLineDefinition:
    "A height, a ground distance and a slanting length make a right triangle, and tan, sin or cos of the angle of elevation turns the side you know into the side you want.",
  whyItMatters:
    "9 questions, from the papers of 2024 to 2026: four MCQs and five short written answers. A ladder against a wall came every year, and the same 15 m ladder at 60° to the wall was set in 2024 as a written answer and in 2026 as an MCQ. A tower and a building seen from each other's feet came as a written answer in 2024 and again in 2026. The rest asked a tower's height from one angle (2025), the length of a kite string (2025) and the Sun's angle of elevation from a shadow (2026, once as an MCQ and once written).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmat-tan-height",
      name: "Height and ground distance: use tan",
      intuition:
        "Picture yourself on flat ground looking up at the top of a pole. The pole stands straight, the ground runs flat, and your line of sight slants up between them. When a question talks only about the height and the distance along the ground, the ratio that joins those two sides is tan.",
      definition:
        "- **Line of sight:** the straight line joining your eye to the point of the object you are looking at.\n" +
        "- **Angle of elevation:** you raise your head to see a point above eye level; the line of sight then makes this angle with the horizontal.\n" +
        "- **Angle of depression:** you lower your head to see a point below eye level; the angle the line of sight makes with the horizontal is now this one. From the top of a cliff, the angle of depression of a boat equals the angle of elevation of the cliff top from the boat.\n" +
        "- \\(\\tan\\theta = \\dfrac{\\text{height}}{\\text{ground distance}}\\), so height \\(= d\\tan\\theta\\).\n" +
        "- **Shadows:** the Sun's angle of elevation has \\(\\tan\\theta = \\dfrac{\\text{height}}{\\text{shadow}}\\). Find tan first, then read the angle from the table of values.\n" +
        "- \\(\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}}\\), \\(\\tan 45^\\circ = 1\\), \\(\\tan 60^\\circ = \\sqrt{3}\\).\n" +
        "- When a person of some height looks up, the triangle starts at the eyes, not the ground. Work out the part above the eyes, then add how high the eyes are.",
      formula: {
        label: "Height from the ground distance",
        latex: "h = d\\tan\\theta",
        symbols: [
          { symbol: "\\(h\\)", meaning: "height of the object" },
          { symbol: "\\(d\\)", meaning: "distance along the ground from the observer to the foot of the object" },
          { symbol: "\\(\\theta\\)", meaning: "angle of elevation of the top" },
        ],
      },
      authoredExample: {
        prompt: "The top of a flagpole is seen at an angle of elevation of \\(30^\\circ\\) from a point 21 m from its foot. Find the height of the flagpole. (Use \\(\\sqrt{3} = 1.732\\).)",
        steps: [
          "Call the height \\(h\\) m. We know the distance along the ground and want the height: tan links these two.",
          "\\(\\tan 30^\\circ = \\dfrac{h}{21}\\), so \\(h = \\dfrac{21}{\\sqrt{3}}\\).",
          "\\(\\dfrac{21}{\\sqrt{3}} = \\dfrac{21\\sqrt{3}}{3} = 7\\sqrt{3} = 7 \\times 1.732 = 12.124\\).",
        ],
        answer: "\\(7\\sqrt{3}\\) m, about 12.12 m",
      },
      selfCheckExample: {
        prompt: "When the Sun's angle of elevation is \\(60^\\circ\\), a pole casts a shadow 4 m long. Find the height of the pole. (Use \\(\\sqrt{3} = 1.732\\).)",
        steps: [
          "\\(\\tan 60^\\circ = \\dfrac{h}{4}\\), so \\(h = 4\\sqrt{3}\\).",
          "\\(4 \\times 1.732 = 6.928\\).",
        ],
        answer: "\\(4\\sqrt{3}\\) m, about 6.93 m",
      },
      practiceSet: [
        {
          prompt: "From a point on level ground, the top of a 25 m tower is seen at an angle of elevation of \\(45^\\circ\\). How far is the point from the foot of the tower?",
          answer: "\\(\\tan 45^\\circ = 1\\), so the distance equals the height: 25 m.",
        },
        {
          prompt: "A boy whose eyes are 1.2 m above the ground stands 10.2 m from a tree and sees its top at \\(45^\\circ\\). Find the height of the tree.",
          answer: "Height above his eyes \\(= 10.2 \\tan 45^\\circ = 10.2\\) m, so the tree is \\(10.2 + 1.2 = 11.4\\) m tall.",
        },
        {
          prompt: "From the top of a cliff 40 m high, a boat is seen at an angle of depression of \\(45^\\circ\\). How far is the boat from the foot of the cliff?",
          answer: "The angle of elevation of the cliff top from the boat is also \\(45^\\circ\\), so the distance is \\(40 \\div \\tan 45^\\circ = 40\\) m.",
        },
      ],
      pyqExampleId: "80d0b6be-6354-43c8-9566-ebb52e6ada49",
      traps: [
        {
          title: "tan turned upside down",
          body: "tan is height over ground distance. At 60° the height must be the longer of the two; at 30° the shorter. If your answer breaks this, the ratio was written the wrong way up.",
        },
        {
          title: "Measuring the angle from the pole",
          body: "Both these angles start from the HORIZONTAL line through the eye. The angle at the top of the pole is the other acute angle of the triangle, and using it swaps sin with cos.",
        },
        {
          title: "Rounding the root halfway",
          body: "Keep \\(\\sqrt{3}\\) as it is until the last line, then put 1.732. Rounding to 1.7 early shifts the final answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmat-slant-side",
      name: "Ladders and strings: the slanting side",
      intuition:
        "A ladder leaning on a wall, or a kite string pulled tight, is the long slanting side of a right triangle. Once the slanting side is in the question, tan no longer fits. Use sin or cos, and first check whether the angle is given with the ground or with the wall.",
      definition:
        "- The ladder or string is the **hypotenuse**. The wall (or the height) and the ground are the other two sides.\n" +
        "- Angle \\(\\theta\\) with the **ground**: height \\(= l\\sin\\theta\\), foot to wall \\(= l\\cos\\theta\\).\n" +
        "- Angle \\(\\alpha\\) with the **wall**: height \\(= l\\cos\\alpha\\), foot to wall \\(= l\\sin\\alpha\\). The side next to the angle always takes cos.\n" +
        "- The angle with the wall and the angle with the ground add up to \\(90^\\circ\\).\n" +
        "- \\(\\sin 30^\\circ = \\cos 60^\\circ = \\dfrac{1}{2}\\), \\(\\sin 60^\\circ = \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}\\), \\(\\sin 45^\\circ = \\cos 45^\\circ = \\dfrac{1}{\\sqrt{2}}\\).",
      formula: {
        label: "Height reached by a slanting length",
        latex: "h = l\\sin\\theta = l\\cos\\alpha",
        symbols: [
          { symbol: "\\(l\\)", meaning: "length of the ladder or string" },
          { symbol: "\\(\\theta\\)", meaning: "angle the slanting side makes with the ground" },
          { symbol: "\\(\\alpha\\)", meaning: "angle the slanting side makes with the wall" },
        ],
      },
      authoredExample: {
        prompt: "A ladder 10 m long leans against a wall and makes an angle of \\(30^\\circ\\) with the wall. How far from the wall is its foot, and how high up the wall does it reach? (Use \\(\\sqrt{3} = 1.732\\).)",
        steps: [
          "The ladder is the hypotenuse. The angle \\(30^\\circ\\) is at the top, between the ladder and the wall.",
          "The ground distance is opposite this angle: \\(\\sin 30^\\circ = \\dfrac{d}{10}\\), so \\(d = 10 \\times \\dfrac{1}{2} = 5\\) m.",
          "The height is next to this angle: \\(\\cos 30^\\circ = \\dfrac{h}{10}\\), so \\(h = 10 \\times \\dfrac{\\sqrt{3}}{2} = 5\\sqrt{3} = 8.66\\) m.",
        ],
        answer: "The foot is 5 m from the wall and the ladder reaches \\(5\\sqrt{3}\\) m, about 8.66 m, up the wall.",
      },
      selfCheckExample: {
        prompt: "A kite string 80 m long, with no slack, makes an angle of \\(30^\\circ\\) with the ground. How high is the kite?",
        steps: [
          "The string is the hypotenuse and the height is opposite the \\(30^\\circ\\) angle, so use sin.",
          "\\(h = 80\\sin 30^\\circ = 80 \\times \\dfrac{1}{2}\\).",
        ],
        answer: "40 m",
      },
      practiceSet: [
        {
          prompt: "A ladder reaches 6 m up a wall and makes \\(60^\\circ\\) with the ground. Find the length of the ladder. (Use \\(\\sqrt{3} = 1.732\\).)",
          answer: "\\(l = \\dfrac{6}{\\sin 60^\\circ} = \\dfrac{12}{\\sqrt{3}} = 4\\sqrt{3}\\) m, about 6.93 m",
        },
        {
          prompt: "A slide 4 m long makes \\(45^\\circ\\) with the ground. How high is its top? (Use \\(\\sqrt{2} = 1.414\\).)",
          answer: "\\(4\\sin 45^\\circ = \\dfrac{4}{\\sqrt{2}} = 2\\sqrt{2}\\) m, about 2.83 m",
        },
        {
          prompt: "A ladder makes \\(35^\\circ\\) with a wall. What angle does it make with the ground?",
          answer: "\\(90^\\circ - 35^\\circ = 55^\\circ\\)",
        },
      ],
      pyqExampleId: "bb7bad6c-879e-4c29-93a2-ddeaeb4313ab",
      traps: [
        {
          title: "Angle with the wall read as angle with the ground",
          body: "When the angle is with the WALL, the height is the side next to it, so the height takes cos. Using sin here gives the distance of the foot instead.",
        },
        {
          title: "tan for a ladder or a string",
          body: "tan joins only the height and the ground distance. A ladder or a string is the hypotenuse, so it needs sin or cos.",
        },
        {
          title: "No unit or no figure",
          body: "A written answer needs a small labelled figure with the right angle marked, the ratio, and the answer with its unit, like 8.66 m, not just 8.66.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmat-facing-buildings",
      name: "A tower and a building seen from each other's foot",
      intuition:
        "A tower and a building stand on the same level ground. You look up at the tower from the foot of the building, then at the building from the foot of the tower. Both triangles lie on the same stretch of ground between the two feet, so they share that gap. Find the gap from one triangle and use it in the other.",
      definition:
        "- Let the tower be \\(H\\) high, the building \\(h\\) high, and the gap between their feet \\(d\\).\n" +
        "- From the foot of the building, the top of the tower is at angle \\(\\alpha\\): \\(\\tan\\alpha = \\dfrac{H}{d}\\).\n" +
        "- From the foot of the tower, the top of the building is at angle \\(\\beta\\): \\(\\tan\\beta = \\dfrac{h}{d}\\).\n" +
        "- Step 1: find \\(d\\) from the triangle whose height you know. Step 2: put \\(d\\) in the other triangle.\n" +
        "- The bigger angle belongs to the taller one. With \\(60^\\circ\\) and \\(30^\\circ\\), \\(\\dfrac{h}{H} = \\dfrac{\\tan 30^\\circ}{\\tan 60^\\circ} = \\dfrac{1}{3}\\), so the shorter one is a third of the taller.\n" +
        "- To clear \\(\\sqrt{3}\\) from the bottom: \\(\\dfrac{k}{\\sqrt{3}} = \\dfrac{k\\sqrt{3}}{3}\\).",
      formula: {
        label: "Shared ground distance",
        latex: "\\tan\\alpha = \\frac{H}{d}, \\qquad \\tan\\beta = \\frac{h}{d}",
        symbols: [
          { symbol: "\\(H\\)", meaning: "height of the tower" },
          { symbol: "\\(h\\)", meaning: "height of the building" },
          { symbol: "\\(d\\)", meaning: "gap between the two feet, the same in both triangles" },
        ],
      },
      authoredExample: {
        prompt: "Buildings P and Q are 24 m apart on level ground. A girl at the foot of P looks up at the top of Q at \\(60^\\circ\\). A boy at the foot of Q looks up at the top of P at \\(45^\\circ\\). How tall is each building? (Use \\(\\sqrt{3} = 1.732\\).)",
        steps: [
          "The gap \\(d = 24\\) m is shared by both triangles.",
          "Building Q: \\(\\tan 60^\\circ = \\dfrac{H}{24}\\), so \\(H = 24\\sqrt{3} = 24 \\times 1.732 = 41.568\\) m.",
          "Building P: \\(\\tan 45^\\circ = \\dfrac{h}{24}\\), so \\(h = 24\\) m.",
        ],
        answer: "P is 24 m tall and Q is \\(24\\sqrt{3}\\) m, about 41.57 m.",
      },
      selfCheckExample: {
        prompt: "A tower is 27 m high. From the foot of the tower, the top of a house is seen at \\(30^\\circ\\); from the foot of the house, the top of the tower is seen at \\(45^\\circ\\). Find the gap between them and the height of the house.",
        steps: [
          "From the foot of the house: \\(\\tan 45^\\circ = \\dfrac{27}{d}\\), so \\(d = 27\\) m.",
          "From the foot of the tower: \\(\\tan 30^\\circ = \\dfrac{h}{27}\\), so \\(h = \\dfrac{27}{\\sqrt{3}} = 9\\sqrt{3}\\) m.",
        ],
        answer: "The gap is 27 m and the house is \\(9\\sqrt{3}\\) m, about 15.59 m, high.",
      },
      practiceSet: [
        {
          prompt: "Two towers stand 9 m apart. From the foot of the first, the top of the second is seen at \\(60^\\circ\\). How tall is the second tower? (Use \\(\\sqrt{3} = 1.732\\).)",
          answer: "\\(9\\tan 60^\\circ = 9\\sqrt{3}\\) m, about 15.59 m",
        },
        {
          prompt: "A tower and a building face each other on level ground. Why is the same letter used for the ground distance in the triangle at the tower's foot and the triangle at the building's foot?",
          answer: "Both triangles stand on the same stretch of ground between the two feet, so the gap is the same in both.",
        },
      ],
      pyqExampleId: "c08234c6-1582-4b66-a6cd-897ed546e2f8",
      traps: [
        {
          title: "Two letters for one gap",
          body: "Both triangles stand on one stretch of ground. If you name that gap \\(x\\) for the tower and \\(y\\) for the building, you are left with three unknowns and only two equations.",
        },
        {
          title: "Angles matched to the wrong foot",
          body: "Read which angle is seen from which foot. The angle from the building's foot looks at the tower's top. Swapping them makes the shorter one come out three times taller.",
        },
        {
          title: "Leaving a root at the bottom",
          body: "Write \\(\\dfrac{k}{\\sqrt{3}}\\) as \\(\\dfrac{k\\sqrt{3}}{3}\\) before the final value, so the decimal comes out right.",
        },
      ],
    },
  ],
};
