import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_TG_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Ratios and Standard Values",
  title: "Ratios and Standard Values",
  oneLineDefinition:
    "Every trigonometric ratio is one side of a right triangle over another, and five angles (0°, 30°, 45°, 60° and 90°) have values you should know without any working.",
  whyItMatters:
    "Nine questions in the bank, eight of them from the 2025 shifts, eight EASY and one MODERATE. Each is a value from the table, a change between degrees and radians, or a triangle drawn from one given ratio, so each should take well under the 36 seconds Tier I allows.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chsltgra-values",
      name: "The table of standard values",
      intuition:
        "Two set squares hold the whole table. The 30-60-90 triangle has sides 1, √3 and 2, and the 45-45-90 triangle has sides 1, 1 and √2. Learn the sine row by its pattern and every other row follows from it.",
      definition:
        "- **Sine pattern**: for 0°, 30°, 45°, 60°, 90° the sine is \\(\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}\\), that is \\(0, \\frac{1}{2}, \\frac{1}{\\sqrt{2}}, \\frac{\\sqrt{3}}{2}, 1\\).\n" +
        "- **Cosine** is the same list read backwards, from 1 down to 0.\n" +
        "- \\(\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}\\), and cosec, sec, cot are the reciprocals of sin, cos, tan.\n" +
        "- \\(\\tan 90^\\circ\\), \\(\\sec 90^\\circ\\), \\(\\text{cosec}\\,0^\\circ\\) and \\(\\cot 0^\\circ\\) are not defined, because each divides by zero.\n" +
        "- **Fast route**: when a ratio comes out equal to a table value and the angle is acute, name the angle at once. \\(\\sec\\theta = 2\\) means \\(\\cos\\theta = \\frac{1}{2}\\), so \\(\\theta = 60^\\circ\\). This is safe only for an angle between 0° and 90°; past 90° several angles share each value.",
      table: {
        columns: ["Ratio", "0°", "30°", "45°", "60°", "90°"],
        rows: [
          { cells: ["sin", "\\(0\\)", "\\(\\frac{1}{2}\\)", "\\(\\frac{1}{\\sqrt{2}}\\)", "\\(\\frac{\\sqrt{3}}{2}\\)", "\\(1\\)"] },
          { cells: ["cos", "\\(1\\)", "\\(\\frac{\\sqrt{3}}{2}\\)", "\\(\\frac{1}{\\sqrt{2}}\\)", "\\(\\frac{1}{2}\\)", "\\(0\\)"] },
          { cells: ["tan", "\\(0\\)", "\\(\\frac{1}{\\sqrt{3}}\\)", "\\(1\\)", "\\(\\sqrt{3}\\)", "not defined"] },
          { cells: ["cosec", "not defined", "\\(2\\)", "\\(\\sqrt{2}\\)", "\\(\\frac{2}{\\sqrt{3}}\\)", "\\(1\\)"] },
          { cells: ["sec", "\\(1\\)", "\\(\\frac{2}{\\sqrt{3}}\\)", "\\(\\sqrt{2}\\)", "\\(2\\)", "not defined"] },
          { cells: ["cot", "not defined", "\\(\\sqrt{3}\\)", "\\(1\\)", "\\(\\frac{1}{\\sqrt{3}}\\)", "\\(0\\)"] },
        ],
        caption: "Each lower row is the upper row turned over: cosec from sin, sec from cos, cot from tan.",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\sin 30^\\circ + \\cos 60^\\circ\\).", answer: "\\(1\\)" },
        { prompt: "If \\(\\text{cosec}\\,\\theta = \\sqrt{2}\\) and \\(\\theta\\) is acute, find \\(\\theta\\).", answer: "\\(45^\\circ\\)" },
        { prompt: "Find the value of \\(\\tan 45^\\circ \\times \\cot 30^\\circ\\).", answer: "\\(\\sqrt{3}\\)" },
        {
          prompt: "Find the value of \\(\\tan^2 60^\\circ - \\sec^2 45^\\circ\\).",
          answer: "\\(1\\)",
          method: "\\(3 - 2\\).",
        },
      ],
      pyqExampleId: "74d584c1-f600-4063-91a5-530a53e1da2c",
      traps: [
        {
          title: "Swapping sin 30° and sin 60°",
          body:
            "\\(\\sin 30^\\circ = \\frac{1}{2}\\) and \\(\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}\\). Sine grows with the angle, so the smaller angle has the smaller sine; cosine does the opposite.",
        },
        {
          title: "Giving tan 90° a value",
          body:
            "\\(\\tan 90^\\circ\\) and \\(\\sec 90^\\circ\\) have no value, because \\(\\cos 90^\\circ = 0\\) sits in the denominator. If your working needs one of them, you have taken a wrong turn.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltgra-radian",
      name: "Degrees and radians",
      intuition:
        "Half a full turn is 180° and is also π radians. Every conversion is that one fact, scaled up or down.",
      definition:
        "- **Degrees to radians**: multiply by \\(\\frac{\\pi}{180}\\) and cancel.\n" +
        "- **Radians to degrees**: put \\(180^\\circ\\) in place of \\(\\pi\\) and simplify.\n" +
        "- **Fast route**: learn \\(\\frac{\\pi}{6} = 30^\\circ\\), \\(\\frac{\\pi}{4} = 45^\\circ\\), \\(\\frac{\\pi}{3} = 60^\\circ\\), \\(\\frac{\\pi}{2} = 90^\\circ\\). Then \\(\\frac{5\\pi}{3}\\) is five lots of 60°, which is 300°. This works when the fraction of \\(\\pi\\) has 2, 3, 4 or 6 below it; reduce the fraction first, and for any other denominator use the full rule.\n" +
        "- An angle in radians with no \\(\\pi\\) in it, such as 2 radians, is a plain number: one radian is \\(\\frac{180}{\\pi}\\), about 57.3°.",
      formula: {
        label: "Degrees and radians",
        latex: "\\theta_{\\text{rad}} = \\theta^\\circ \\times \\frac{\\pi}{180} \\qquad \\theta^\\circ = \\theta_{\\text{rad}} \\times \\frac{180}{\\pi}",
      },
      authoredExample: {
        prompt: "Convert \\(240^\\circ\\) into radians.",
        steps: [
          "\\(240 \\times \\frac{\\pi}{180} = \\frac{240\\pi}{180}\\).",
          "Cancel by 60: \\(\\frac{4\\pi}{3}\\).",
          "Check: \\(\\frac{\\pi}{3} = 60^\\circ\\), and \\(4 \\times 60^\\circ = 240^\\circ\\).",
        ],
        answer: "\\(\\frac{4\\pi}{3}\\)",
      },
      selfCheckExample: {
        prompt: "How many degrees are there in an angle of \\(\\frac{11\\pi}{6}\\) radians?",
        steps: ["\\(\\frac{\\pi}{6} = 30^\\circ\\).", "\\(11 \\times 30^\\circ = 330^\\circ\\)."],
        answer: "\\(330^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Convert \\(72^\\circ\\) into radians.", answer: "\\(\\frac{2\\pi}{5}\\)", method: "\\(\\frac{72}{180} = \\frac{2}{5}\\)." },
        { prompt: "Convert \\(\\frac{5\\pi}{9}\\) radians into degrees.", answer: "\\(100^\\circ\\)", method: "\\(\\frac{5 \\times 180^\\circ}{9}\\)." },
        { prompt: "Convert \\(135^\\circ\\) into radians.", answer: "\\(\\frac{3\\pi}{4}\\)" },
      ],
      pyqExampleId: "5bcff616-a892-4a19-aa44-89861d7c9a65",
      traps: [
        {
          title: "Multiplying by the wrong fraction",
          body:
            "Degrees to radians uses \\(\\frac{\\pi}{180}\\). If an angle in radians comes out with a number bigger than the degree measure you started with, you multiplied by \\(\\frac{180}{\\pi}\\) by mistake.",
        },
        {
          title: "Putting 3.14 for π in a degree conversion",
          body:
            "To change radians into degrees, \\(\\pi\\) stands for \\(180^\\circ\\). Writing \\(\\frac{3\\pi}{2} = \\frac{3 \\times 3.14}{2}\\) gives 4.71, which is still in radians, not 270°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltgra-triangle",
      name: "Every ratio from one ratio",
      intuition:
        "One ratio fixes the shape of the right triangle. Write its two numbers on the sides it names, find the third side with Pythagoras, and every other ratio can be read straight off the drawing.",
      definition:
        "- \\(\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}\\), \\(\\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}}\\), \\(\\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}\\); cosec, sec and cot are these turned over.\n" +
        "- **Method**: given one ratio \\(\\frac{p}{q}\\), put \\(p\\) and \\(q\\) on the two sides it names, find the third side by Pythagoras, then write the ratio asked for.\n" +
        "- A line such as \\(a\\sin\\theta = b\\cos\\theta\\) is a tan in disguise: divide by \\(\\cos\\theta\\) to get \\(\\tan\\theta = \\frac{b}{a}\\).\n" +
        "- For an acute angle every ratio is positive, so take the positive square root.\n" +
        "- In a ladder or rope question the slanting length is the hypotenuse; the height is opposite the angle at the ground and the distance along the ground is adjacent to it.\n" +
        "- **Fast route**: spot the triple instead of squaring: 3-4-5, 5-12-13, 8-15-17, 7-24-25, 9-40-41, 20-21-29 and their multiples. The hypotenuse is always the largest number. It is safe only when the two given numbers sit where a triple puts them; if they fit none, square and subtract.",
      formula: {
        label: "Sides of a right triangle",
        latex: "\\sin\\theta = \\frac{\\text{opp}}{\\text{hyp}} \\quad \\cos\\theta = \\frac{\\text{adj}}{\\text{hyp}} \\quad \\tan\\theta = \\frac{\\text{opp}}{\\text{adj}} \\qquad \\text{opp}^2 + \\text{adj}^2 = \\text{hyp}^2",
      },
      authoredExample: {
        prompt: "If \\(\\cos\\theta = \\frac{8}{17}\\) and \\(\\theta\\) is acute, find \\(\\tan\\theta + \\sec\\theta\\).",
        steps: [
          "Adjacent side 8, hypotenuse 17, so the opposite side is \\(\\sqrt{289 - 64} = 15\\) (the 8-15-17 triple).",
          "\\(\\tan\\theta = \\frac{15}{8}\\) and \\(\\sec\\theta = \\frac{17}{8}\\).",
          "\\(\\frac{15}{8} + \\frac{17}{8} = \\frac{32}{8} = 4\\).",
        ],
        answer: "\\(4\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\sec\\theta = \\frac{25}{7}\\) and \\(\\theta\\) is acute, find \\(\\sin\\theta\\).",
        steps: [
          "\\(\\sec\\theta = \\frac{\\text{hyp}}{\\text{adj}}\\), so the hypotenuse is 25 and the adjacent side is 7.",
          "Opposite side \\(= \\sqrt{625 - 49} = 24\\).",
          "\\(\\sin\\theta = \\frac{24}{25}\\).",
        ],
        answer: "\\(\\frac{24}{25}\\)",
      },
      practiceSet: [
        {
          prompt: "If \\(\\sin\\theta = \\frac{20}{29}\\) and \\(\\theta\\) is acute, find \\(\\tan\\theta\\).",
          answer: "\\(\\frac{20}{21}\\)",
          method: "Adjacent side \\(\\sqrt{841 - 400} = 21\\).",
        },
        { prompt: "If \\(5\\sin\\theta = 3\\cos\\theta\\), find \\(\\tan\\theta\\).", answer: "\\(\\frac{3}{5}\\)" },
        {
          prompt: "A rope 15 m long runs from the top of a pole to a peg on level ground and makes an angle \\(\\theta\\) with the ground, where \\(\\cos\\theta = \\frac{3}{5}\\). How tall is the pole?",
          answer: "12 m",
          method: "The peg is \\(15 \\times \\frac{3}{5} = 9\\) m from the pole, and \\(\\sqrt{225 - 81} = 12\\).",
        },
        {
          prompt: "If \\(\\cot\\theta = \\frac{3}{4}\\) and \\(\\theta\\) is acute, find \\(\\frac{1 + \\sin\\theta}{1 - \\sin\\theta}\\).",
          answer: "\\(9\\)",
          method: "\\(\\sin\\theta = \\frac{4}{5}\\), so \\(\\frac{9/5}{1/5}\\).",
        },
      ],
      pyqExampleId: "1eeab908-4366-4bff-9762-00795f97046e",
      traps: [
        {
          title: "Treating a tan number as the hypotenuse",
          body:
            "In \\(\\tan\\theta = \\frac{8}{15}\\) neither number is the hypotenuse: 8 is opposite and 15 adjacent, so the hypotenuse is \\(\\sqrt{64 + 225} = 17\\). Only sin, cos, cosec and sec carry the hypotenuse.",
        },
        {
          title: "Keeping a negative root for an acute angle",
          body:
            "\\(\\cos\\theta = \\pm\\sqrt{1 - \\sin^2\\theta}\\) in general, but for an angle between 0° and 90° every ratio is positive. A negative option is wrong for an acute angle.",
        },
        {
          title: "Mixing up height and ground distance",
          body:
            "For a ladder at angle \\(x\\) to the ground, the height on the wall is the ladder times \\(\\sin x\\) and the distance of its foot from the wall is the ladder times \\(\\cos x\\). Swapping them picks the wrong option.",
        },
      ],
    },
  ],
};
