import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_AT_ELEVATION_NOTE: SubtopicNote = {
  subtopicName: "Angle of Elevation Problems",
  title: "Angle of Elevation: Heights and Distances",
  oneLineDefinition:
    "The angle of elevation is the angle between the horizontal and the line of sight to an object above the eye; with tan of that angle a height and a distance can be found from each other.",
  whyItMatters:
    "14 questions, nearly all six-mark written problems: two poles across a road, a tower and a building, a broken tree, a flagstaff on a building, and shadows that lengthen as the sun goes down. Two one-mark MCQs find the sun's angle from a shadow.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmat-elevation",
      name: "Setting up the right triangle",
      intuition:
        "Every problem is one or two right triangles standing on the ground. Draw them, mark the right angle at the foot of the tower and the given angle at the observer, then use tan, which links the height you want to the distance along the ground.",
      definition:
        "- **Angle of elevation:** from the horizontal **up** to the line of sight.\n" +
        "- Draw the figure: vertical object, horizontal ground, the right angle at the foot.\n" +
        "- Use \\(\\tan\\theta = \\dfrac{\\text{height}}{\\text{distance}}\\) when height and distance are involved; use sin or cos only when a slant length (like a broken part of a tree) is involved.\n" +
        "- **Two triangles sharing a side** (two poles, a building and a flagstaff): write one equation from each triangle and solve the pair.\n" +
        "- \\(\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}}\\), \\(\\tan 45^\\circ = 1\\), \\(\\tan 60^\\circ = \\sqrt{3}\\). Use \\(\\sqrt{3} = 1.732\\) only at the end.",
      formula: {
        label: "Height from distance",
        latex: "\\tan\\theta = \\frac{\\text{height}}{\\text{horizontal distance}}",
      },
      authoredExample: {
        prompt: "A kite string is 60 m long and makes \\(60^\\circ\\) with the ground. How high is the kite (string taut, straight)?",
        steps: [
          "The string is the hypotenuse, the height is opposite the \\(60^\\circ\\) angle.",
          "\\(\\sin 60^\\circ = \\dfrac{h}{60}\\), so \\(h = 60 \\times \\dfrac{\\sqrt{3}}{2}\\).",
        ],
        answer: "\\(30\\sqrt{3}\\) m, about 51.96 m",
      },
      selfCheckExample: {
        prompt: "From a point 30 m from the foot of a tower, the angle of elevation of its top is \\(30^\\circ\\). Find its height.",
        steps: [
          "\\(\\tan 30^\\circ = \\dfrac{h}{30}\\).",
          "\\(h = \\dfrac{30}{\\sqrt{3}} = 10\\sqrt{3}\\).",
        ],
        answer: "\\(10\\sqrt{3}\\) m, about 17.32 m",
      },
      practiceSet: [
        { prompt: "A ladder 10 m long reaches a wall at \\(60^\\circ\\) to the ground. How high up the wall does it reach?", answer: "\\(5\\sqrt{3}\\) m" },
        { prompt: "A tower 15 m high casts a shadow \\(5\\sqrt{3}\\) m long. Find the sun's angle of elevation.", answer: "\\(60^\\circ\\)" },
        { prompt: "From a point on the ground the tops of a 10 m building and a flagstaff on it are seen at \\(45^\\circ\\) and \\(60^\\circ\\). Find the flagstaff's height.", answer: "Distance 10 m, so total height \\(10\\sqrt{3}\\); flagstaff \\(10(\\sqrt{3} - 1)\\) m" },
      ],
      pyqExampleId: "478231f0-0ef1-4965-9ffe-79b6cfd4fb8e",
      traps: [
        {
          title: "Angle at the wrong corner",
          body: "The angle of elevation sits at the observer on the ground, not at the top of the tower. Mark it there before choosing opposite and adjacent.",
        },
        {
          title: "Rounding too early",
          body: "Keep √3 as it is through the working and put in 1.732 at the last step, or the final answer drifts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmat-shadow",
      name: "Shadows that change length",
      intuition:
        "As the sun gets lower its angle falls and the shadow gets longer. The tower's height does not change, so writing the two shadows in terms of h and subtracting gives an equation in h alone.",
      definition:
        "- Shadow at angle \\(\\theta\\): \\(h\\cot\\theta\\) (from \\(\\tan\\theta = \\dfrac{h}{\\text{shadow}}\\)).\n" +
        "- The shadow is **longer** at the **smaller** angle.\n" +
        "- \"30 m longer at \\(30^\\circ\\) than at \\(60^\\circ\\)\": \\(h\\sqrt{3} - \\dfrac{h}{\\sqrt{3}} = 30\\), so \\(\\dfrac{2h}{\\sqrt{3}} = 30\\).\n" +
        "- In general \\(h = \\dfrac{a}{\\cot\\theta - \\cot\\phi}\\) when the shadow grows by a as the angle falls from \\(\\phi\\) to \\(\\theta\\).",
      formula: {
        label: "Height from the change in shadow",
        latex: "h\\cot\\theta - h\\cot\\phi = a \\;\\Rightarrow\\; h = \\frac{a}{\\cot\\theta - \\cot\\phi}",
      },
      authoredExample: {
        prompt: "A pole's shadow is 20 m longer when the sun is at \\(30^\\circ\\) than at \\(60^\\circ\\). Find the pole's height.",
        steps: [
          "Shadows: \\(h\\sqrt{3}\\) at \\(30^\\circ\\) and \\(\\dfrac{h}{\\sqrt{3}}\\) at \\(60^\\circ\\).",
          "\\(h\\sqrt{3} - \\dfrac{h}{\\sqrt{3}} = \\dfrac{2h}{\\sqrt{3}} = 20\\).",
          "\\(h = 10\\sqrt{3}\\).",
        ],
        answer: "\\(10\\sqrt{3}\\) m, about 17.32 m",
      },
      practiceSet: [
        { prompt: "How long is the shadow of a 12 m pole when the sun is at \\(60^\\circ\\)?", answer: "\\(4\\sqrt{3}\\) m, about 6.93 m" },
        { prompt: "A tower's shadow is 60 m longer at \\(30^\\circ\\) than at \\(60^\\circ\\). Find its height.", answer: "\\(30\\sqrt{3}\\) m" },
      ],
      pyqExampleId: "8414187e-3b2d-4086-a4fb-cf7039772d59",
      traps: [
        {
          title: "Longer shadow at the larger angle",
          body: "A higher sun gives a shorter shadow. The extra length belongs to the smaller angle; getting this backwards gives a negative height.",
        },
      ],
    },
  ],
};
