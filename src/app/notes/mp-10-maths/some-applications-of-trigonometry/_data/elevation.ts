import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_AT_ELEVATION_NOTE: SubtopicNote = {
  subtopicName: "Angle of Elevation Problems",
  title: "Angle of Elevation: Finding Heights and Lengths",
  oneLineDefinition:
    "The angle of elevation is the angle the line of sight makes with the horizontal when you look up at an object; in a right triangle, tan, sin or cos of that angle turns one known side into the side you want.",
  whyItMatters:
    "13 questions, all from MP Board Class 10 papers of 2023 to 2026. Every year asked one written heights problem with its OR: a tower and a broken tree in 2023, a tower and a tower on a building in 2024, a statue on a pedestal and a tower facing a building in 2025, a chimney and a kite string in 2026. Five one-mark items asked what the line of sight and the angle of elevation mean, and the Sun's angle when a shadow equals its pole.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtmat-terms",
      name: "The words of the chapter",
      intuition:
        "Before any sum, know the four words the book uses. You stand on level ground, your eye looks at a point, and the angle you lift your head through is what the problem gives you. One-mark items test these words exactly as the book prints them.",
      definition:
        "- **Line of sight:** the line drawn from the eye of the observer to the point in the object he is looking at.\n" +
        "- **Angle of elevation:** the angle between the line of sight and the horizontal when the point is **above** the horizontal level (you raise your head).\n" +
        "- **Angle of depression:** the same angle when the point is **below** the horizontal level (you lower your head).\n" +
        "- Both angles are measured from the **horizontal**, never from the vertical.",
      table: {
        columns: ["Term", "What it means", "How the paper asked it"],
        rows: [
          {
            cells: [
              "Line of sight",
              "The line from the observer's eye to the point being looked at",
              "True or false, 2023 and 2026",
            ],
            noteAmber: "The line starts at the eye, not at the observer's feet.",
            pyqExampleId: "7f6788b9-af43-4f4d-a8be-821851900141",
          },
          {
            cells: [
              "Angle of elevation",
              "Angle from the horizontal up to the line of sight, for a point above eye level",
              "Write its definition in one sentence, 2023",
            ],
            pyqExampleId: "0890b5ed-1dba-40e3-8897-02b2bc04066d",
          },
          {
            cells: [
              "Angle of depression",
              "Angle from the horizontal down to the line of sight, for a point below eye level",
              "Learn it beside elevation: a one-mark item can swap the two words",
            ],
          },
          {
            cells: [
              "Heights and distances",
              "Using trigonometric ratios to find a height, a length or a distance without measuring it",
              "True or false, 2024",
            ],
            pyqExampleId: "ece7e4e3-02d0-4d24-a3ff-625198217611",
          },
        ],
        caption: "Each of these one-mark items was answered by the book's own sentence.",
      },
      selfCheckExample: {
        prompt: "Write True or False: the angle of elevation is measured from the vertical line through the observer's eye.",
        steps: [
          "Both angles of elevation and depression are measured from the horizontal line through the eye.",
        ],
        answer: "False",
      },
      practiceSet: [
        { prompt: "You look down from a balcony at a scooter on the road. Is the angle you see it at an angle of elevation or of depression?", answer: "Depression, because the scooter is below the horizontal level of your eye." },
        { prompt: "Write in one sentence what the line of sight is.", answer: "The line drawn from the eye of the observer to the point in the object being viewed." },
      ],
      pyqExampleId: "82771f27-20a2-4af5-95c1-243e43413f21",
      traps: [
        {
          title: "Measuring from the vertical",
          body: "The angle of elevation is between the line of sight and the horizontal. An angle measured from the tower itself is the other angle of the triangle.",
        },
        {
          title: "Elevation and depression swapped",
          body: "Looking up at a point above the eye gives elevation; looking down at a point below it gives depression. Read which way the observer looks before naming the angle.",
        },
        {
          title: "A half-remembered definition",
          body: "A one-sentence answer needs both parts: the angle between the line of sight and the horizontal, and the condition that the point is above the horizontal level.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmat-one-triangle",
      name: "One right triangle: tan links height and distance",
      intuition:
        "Most sums here are a single right triangle. The tower is the upright side, the ground is the flat side, and the line of sight is the slanting side. When the question talks only about a height and a distance on the ground, tan is the ratio that joins them.",
      definition:
        "- Draw the figure first: the vertical object, the level ground, the right angle at the foot, and the given angle at the observer.\n" +
        "- \\(\\tan\\theta = \\dfrac{\\text{height}}{\\text{distance}}\\), so \\(h = d\\tan\\theta\\) and \\(d = \\dfrac{h}{\\tan\\theta}\\).\n" +
        "- **Shadows:** the Sun's angle of elevation has \\(\\tan\\theta = \\dfrac{\\text{height}}{\\text{shadow}}\\). A shadow equal to its pole means \\(\\tan\\theta = 1\\), so \\(\\theta = 45^\\circ\\).\n" +
        "- **An observer's height:** the angle is seen from the eyes, so the triangle gives the height above the eyes. Add the eye height to get the height above the ground.\n" +
        "- \\(\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}}\\), \\(\\tan 45^\\circ = 1\\), \\(\\tan 60^\\circ = \\sqrt{3}\\). Put \\(\\sqrt{3} = 1.732\\) only in the last line.",
      formula: {
        label: "Height from the ground distance",
        latex: "h = d\\tan\\theta",
        symbols: [
          { symbol: "\\(h\\)", meaning: "height of the object above the observer's eye (or the ground)" },
          { symbol: "\\(d\\)", meaning: "horizontal distance from the observer to the foot of the object" },
          { symbol: "\\(\\theta\\)", meaning: "angle of elevation of the top" },
        ],
      },
      authoredExample: {
        prompt: "A lamp post is 7 m tall. How far from its foot must you stand to see its top at an angle of elevation of \\(30^\\circ\\)? (Use \\(\\sqrt{3} = 1.732\\).)",
        steps: [
          "Let the distance be \\(d\\) m. The height and the ground distance are involved, so use tan.",
          "\\(\\tan 30^\\circ = \\dfrac{7}{d}\\), so \\(\\dfrac{1}{\\sqrt{3}} = \\dfrac{7}{d}\\).",
          "\\(d = 7\\sqrt{3} = 7 \\times 1.732 = 12.124\\) m.",
        ],
        answer: "\\(7\\sqrt{3}\\) m, about 12.12 m",
      },
      selfCheckExample: {
        prompt: "A wall \\(4\\sqrt{3}\\) m high casts a shadow 12 m long on level ground. Find the Sun's angle of elevation.",
        steps: [
          "\\(\\tan\\theta = \\dfrac{4\\sqrt{3}}{12} = \\dfrac{\\sqrt{3}}{3} = \\dfrac{1}{\\sqrt{3}}\\).",
          "So \\(\\theta = 30^\\circ\\).",
        ],
        answer: "\\(30^\\circ\\)",
      },
      practiceSet: [
        { prompt: "From a point 24 m from the foot of a tower, the angle of elevation of its top is \\(30^\\circ\\). Find the height of the tower. (Use \\(\\sqrt{3} = 1.732\\).)", answer: "\\(8\\sqrt{3}\\) m, about 13.86 m" },
        { prompt: "How long is the shadow of a 9 m pole when the Sun's angle of elevation is \\(60^\\circ\\)?", answer: "\\(\\dfrac{9}{\\sqrt{3}} = 3\\sqrt{3}\\) m, about 5.20 m" },
        { prompt: "The top of a 33 m tower is seen at an angle of elevation of \\(60^\\circ\\) from a point on the ground. How far is the point from the foot of the tower?", answer: "\\(\\dfrac{33}{\\sqrt{3}} = 11\\sqrt{3}\\) m, about 19.05 m" },
      ],
      pyqExampleId: "bb56e72c-bd29-4b1b-bd46-9c4ab028eb8c",
      traps: [
        {
          title: "Forgetting the observer's height",
          body: "When the angle is seen from a person's eyes, tan gives the height above the eyes only. The full height is that value plus the eye height; leaving it out loses the last mark.",
        },
        {
          title: "tan written upside down",
          body: "tan θ is height over distance. At \\(60^\\circ\\) the height must come out longer than the distance; if it comes out shorter, the ratio was turned over.",
        },
        {
          title: "Rounding too early",
          body: "Keep \\(\\sqrt{3}\\) as it is through the working and put in 1.732 only in the last line. Rounding it to 1.7 halfway through moves the answer away from the one the question wants.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmat-slant",
      name: "A slanting length: strings, ladders and a broken tree",
      intuition:
        "Sometimes the side you know or want is the slanting one: a kite string, a ladder, a rope, or the broken part of a tree. That side is the hypotenuse, so tan no longer fits. Use sin when the height is involved and cos when the ground distance is involved.",
      definition:
        "- **Height and slanting length:** \\(\\sin\\theta = \\dfrac{\\text{height}}{\\text{length}}\\).\n" +
        "- **Ground distance and slanting length:** \\(\\cos\\theta = \\dfrac{\\text{ground distance}}{\\text{length}}\\).\n" +
        "- \"No slack in the string\" means the string is straight, so it is the hypotenuse.\n" +
        "- **A broken tree:** the standing part is upright, the broken part is the hypotenuse, and its top meets the ground. The whole tree was the standing part plus the broken part.\n" +
        "- \\(\\sin 30^\\circ = \\cos 60^\\circ = \\dfrac{1}{2}\\) and \\(\\sin 60^\\circ = \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}\\).",
      formula: {
        label: "Height and ground distance from a slanting length",
        latex: "h = l\\sin\\theta, \\qquad d = l\\cos\\theta",
        symbols: [
          { symbol: "\\(l\\)", meaning: "the slanting length (string, ladder, rope or broken part)" },
          { symbol: "\\(\\theta\\)", meaning: "angle the slanting side makes with the ground" },
        ],
      },
      authoredExample: {
        prompt: "A tree breaks in a storm. Its top touches the ground 5 m from the foot of the tree, and the broken part makes \\(60^\\circ\\) with the ground. Find the height of the tree before it broke. (Use \\(\\sqrt{3} = 1.732\\).)",
        steps: [
          "Let \\(AB\\) be the standing part and \\(AC\\) the broken part, with \\(BC = 5\\) m and \\(\\angle ACB = 60^\\circ\\).",
          "Standing part: \\(\\tan 60^\\circ = \\dfrac{AB}{5}\\), so \\(AB = 5\\sqrt{3}\\) m.",
          "Broken part: \\(\\cos 60^\\circ = \\dfrac{5}{AC}\\), so \\(AC = \\dfrac{5}{1/2} = 10\\) m.",
          "Height of the tree \\(= AB + AC = 10 + 5\\sqrt{3} = 10 + 8.66 = 18.66\\) m.",
        ],
        answer: "\\((10 + 5\\sqrt{3})\\) m, about 18.66 m",
      },
      selfCheckExample: {
        prompt: "A ladder leans against a wall and makes \\(30^\\circ\\) with the ground. Its foot is \\(3\\sqrt{3}\\) m from the wall. How long is the ladder?",
        steps: [
          "The ground distance and the ladder are involved, so use cos.",
          "\\(\\cos 30^\\circ = \\dfrac{3\\sqrt{3}}{l}\\), so \\(l = \\dfrac{3\\sqrt{3}}{\\sqrt{3}/2} = 6\\) m.",
        ],
        answer: "6 m",
      },
      practiceSet: [
        { prompt: "A rope 14 m long is tied from the top of a pole to a peg on the ground and makes \\(30^\\circ\\) with the ground. Find the height of the pole.", answer: "\\(14\\sin 30^\\circ = 7\\) m" },
        { prompt: "A ramp 4 m long makes \\(30^\\circ\\) with the ground. How far along the ground does it run?", answer: "\\(4\\cos 30^\\circ = 2\\sqrt{3}\\) m, about 3.46 m" },
        { prompt: "A pole breaks and its top touches the ground. The broken part is 8 m long and makes \\(30^\\circ\\) with the ground. How tall was the pole?", answer: "Standing part \\(8\\sin 30^\\circ = 4\\) m, so the pole was \\(4 + 8 = 12\\) m" },
      ],
      pyqExampleId: "8cfe4d7d-72dd-4d5f-a853-37d1d1ffdee4",
      traps: [
        {
          title: "tan used for a slanting side",
          body: "tan joins the height and the ground distance only. A string, ladder or rope is the hypotenuse, so it needs sin or cos.",
        },
        {
          title: "Only the standing part counted",
          body: "In a broken-tree sum the tree's height is the standing part plus the broken part. Stopping at the standing part gives about half the answer.",
        },
        {
          title: "sin and cos of 60° mixed up",
          body: "\\(\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}\\) and \\(\\cos 60^\\circ = \\dfrac{1}{2}\\). Check: the side facing the larger angle is the longer one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmat-two-triangles",
      name: "Two triangles that share a side",
      intuition:
        "Some figures hold two right triangles that share one side. A statue on a pedestal or a tower on a building is seen from one point at two angles, so both triangles share the same ground distance. Two buildings facing each other share the gap between them. Find the shared side from one triangle, then use it in the other.",
      definition:
        "- **One thing on top of another,** seen from one point: the ground distance \\(d\\) is the same in both triangles.\n" +
        "- Top of the lower part: \\(\\tan\\alpha = \\dfrac{h_1}{d}\\). Top of the upper part: \\(\\tan\\beta = \\dfrac{h_1 + h_2}{d}\\).\n" +
        "- **Two buildings facing each other:** the gap \\(d\\) between their feet is shared. From each foot, tan of the angle is the other building's height over \\(d\\).\n" +
        "- At \\(45^\\circ\\) the ground distance equals the height in that triangle, which often gives \\(d\\) at once.\n" +
        "- To clear a surd from the bottom, multiply top and bottom by the pair: \\(\\dfrac{k}{\\sqrt{3}-1} = \\dfrac{k(\\sqrt{3}+1)}{2}\\).",
      formula: {
        label: "One point, two angles, one ground distance",
        latex: "\\tan\\alpha = \\frac{h_1}{d}, \\qquad \\tan\\beta = \\frac{h_1 + h_2}{d}",
        symbols: [
          { symbol: "\\(h_1\\)", meaning: "height of the lower part (building or pedestal)" },
          { symbol: "\\(h_2\\)", meaning: "height of the part standing on it (tower, flagstaff or statue)" },
          { symbol: "\\(d\\)", meaning: "ground distance from the point to the foot, the same for both angles" },
        ],
      },
      authoredExample: {
        prompt: "A tower is 36 m high. From the foot of the tower, the angle of elevation of the top of a house is \\(30^\\circ\\); from the foot of the house, the angle of elevation of the top of the tower is \\(60^\\circ\\). Find the height of the house.",
        steps: [
          "Let the gap between the two feet be \\(d\\) m and the house be \\(h\\) m high.",
          "From the foot of the house: \\(\\tan 60^\\circ = \\dfrac{36}{d}\\), so \\(d = \\dfrac{36}{\\sqrt{3}} = 12\\sqrt{3}\\) m.",
          "From the foot of the tower: \\(\\tan 30^\\circ = \\dfrac{h}{d}\\), so \\(h = \\dfrac{12\\sqrt{3}}{\\sqrt{3}} = 12\\) m.",
        ],
        answer: "12 m",
      },
      selfCheckExample: {
        prompt: "From the foot of a tower, the top of an 18 m building is seen at \\(30^\\circ\\). From the foot of the building, the top of the tower is seen at \\(60^\\circ\\). Find the height of the tower.",
        steps: [
          "\\(\\tan 30^\\circ = \\dfrac{18}{d}\\), so the gap \\(d = 18\\sqrt{3}\\) m.",
          "\\(\\tan 60^\\circ = \\dfrac{H}{18\\sqrt{3}}\\), so \\(H = 18\\sqrt{3} \\times \\sqrt{3} = 54\\) m.",
        ],
        answer: "54 m",
      },
      practiceSet: [
        { prompt: "Two poles stand \\(10\\sqrt{3}\\) m apart. From the foot of the first, the top of the second is seen at \\(60^\\circ\\); from the foot of the second, the top of the first is seen at \\(30^\\circ\\). Find both heights.", answer: "Second pole \\(10\\sqrt{3} \\times \\sqrt{3} = 30\\) m, first pole \\(\\dfrac{10\\sqrt{3}}{\\sqrt{3}} = 10\\) m" },
        { prompt: "Clear the surd from the bottom: \\(\\dfrac{10}{\\sqrt{3}-1}\\). Give the value too. (Use \\(\\sqrt{3} = 1.732\\).)", answer: "\\(5(\\sqrt{3}+1)\\), about 13.66" },
        { prompt: "Two buildings face each other. From the foot of each, the top of the other is seen at \\(60^\\circ\\) and \\(30^\\circ\\). How many times the shorter building is the taller one?", answer: "3 times, since \\(\\tan 60^\\circ \\div \\tan 30^\\circ = \\sqrt{3} \\times \\sqrt{3} = 3\\)" },
      ],
      pyqExampleId: "91ba8171-21f4-4e24-8023-20ca5732b664",
      traps: [
        {
          title: "Two different ground distances",
          body: "When both angles are seen from one point, the ground distance is the same in both triangles. Calling it \\(x\\) in one and \\(y\\) in the other leaves too many unknowns.",
        },
        {
          title: "The upper part alone in the upper triangle",
          body: "The line of sight to the top of the statue or tower rises the full height, so its tan is (lower part + upper part) over the distance, not the upper part alone.",
        },
        {
          title: "Rationalising with the wrong sign",
          body: "To clear \\(\\sqrt{3}-1\\) from the bottom, multiply by \\(\\sqrt{3}+1\\). The bottom becomes \\(3-1\\), not \\(3+1\\).",
        },
        {
          title: "Giving the wrong height",
          body: "Read what is asked: the tower on the building, or the building, or the pedestal under the statue. End with one line that names the height you found.",
        },
      ],
    },
  ],
};
