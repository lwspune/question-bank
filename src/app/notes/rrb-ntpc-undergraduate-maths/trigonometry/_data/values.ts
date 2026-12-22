import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_TG_VALUES_NOTE: SubtopicNote = {
  subtopicName: "Ratios and Standard Values",
  title: "Ratios and Standard Values",
  oneLineDefinition:
    "The six ratios come from the three sides of a right triangle, so one known ratio fixes the triangle, and five standard angles give the values every question here leans on.",
  whyItMatters:
    "Six questions in the bank, each from a different shift. Three give one ratio and ask for another ratio or an expression built from them. Three give an equation that comes down to a single ratio, whose angle is then read from the values table. All six need only one sketched triangle or one row of that table.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrutgva-sides",
      name: "One ratio fixes the right triangle",
      intuition:
        "In a right triangle the angle decides the shape. Given one ratio, sketch a triangle with those two sides, find the third side by Pythagoras, and read any other ratio straight off the sketch.",
      definition:
        "- For an acute angle \\(\\theta\\): \\(\\sin\\theta = \\frac{P}{H}\\), \\(\\cos\\theta = \\frac{B}{H}\\), \\(\\tan\\theta = \\frac{P}{B}\\), where P is the side opposite \\(\\theta\\), B the side next to it and H the hypotenuse.\n" +
        "- The other three are flips: \\(\\text{cosec}\\,\\theta = \\frac{1}{\\sin\\theta}\\), \\(\\sec\\theta = \\frac{1}{\\cos\\theta}\\), \\(\\cot\\theta = \\frac{1}{\\tan\\theta}\\).\n" +
        "- **Method:** write the given ratio as one side over another, find the third side with \\(P^2 + B^2 = H^2\\), then write each ratio the question needs.\n" +
        "- **Fast route:** know the whole-number triangles 3, 4, 5 and 5, 12, 13 and 8, 15, 17 and 7, 24, 25. A ratio such as \\(\\frac{12}{13}\\) tells you the third side is 5 with no working.\n" +
        "- **Squares only:** if every ratio in the expression is squared, work with \\(\\sin^2\\), \\(\\cos^2\\) and so on, and skip the square roots.",
      formula: {
        label: "The six ratios and Pythagoras",
        latex:
          "\\sin\\theta = \\frac{P}{H} \\quad \\cos\\theta = \\frac{B}{H} \\quad \\tan\\theta = \\frac{P}{B} \\\\ \\text{cosec}\\,\\theta = \\frac{H}{P} \\quad \\sec\\theta = \\frac{H}{B} \\quad \\cot\\theta = \\frac{B}{P} \\\\ P^2 + B^2 = H^2",
        symbols: [
          { symbol: "\\(P\\)", meaning: "the side opposite the angle" },
          { symbol: "\\(B\\)", meaning: "the side next to the angle (not the hypotenuse)" },
          { symbol: "\\(H\\)", meaning: "the hypotenuse, the longest side" },
        ],
      },
      authoredExample: {
        prompt: "If \\(\\sin\\theta = \\frac{8}{17}\\) and \\(\\theta\\) is acute, find \\(\\tan\\theta + \\sec\\theta\\).",
        steps: [
          "Take \\(P = 8\\) and \\(H = 17\\).",
          "\\(B = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15\\).",
          "\\(\\tan\\theta = \\frac{8}{15}\\) and \\(\\sec\\theta = \\frac{17}{15}\\).",
          "Sum \\(= \\frac{25}{15} = \\frac{5}{3}\\).",
        ],
        answer: "\\(\\frac{5}{3}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\cos A = \\frac{5}{13}\\) and A is acute, find \\(\\cot A + \\text{cosec}\\,A\\).",
        steps: [
          "\\(B = 5\\), \\(H = 13\\), so \\(P = 12\\) (the 5, 12, 13 triangle).",
          "\\(\\cot A = \\frac{5}{12}\\) and \\(\\text{cosec}\\,A = \\frac{13}{12}\\).",
          "Sum \\(= \\frac{18}{12} = \\frac{3}{2}\\).",
        ],
        answer: "\\(\\frac{3}{2}\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\tan\\theta = \\frac{7}{24}\\) and \\(\\theta\\) is acute, find \\(\\sin\\theta\\).", answer: "\\(H = 25\\), so \\(\\sin\\theta = \\frac{7}{25}\\)" },
        { prompt: "If \\(\\sec A = \\frac{17}{15}\\) and A is acute, find \\(\\tan A\\).", answer: "\\(B = 15\\), \\(H = 17\\), \\(P = 8\\), so \\(\\tan A = \\frac{8}{15}\\)" },
        { prompt: "If \\(\\cot\\theta = \\frac{4}{3}\\) and \\(\\theta\\) is acute, find \\(\\sin\\theta\\cos\\theta\\).", answer: "\\(H = 5\\), so \\(\\frac{3}{5} \\times \\frac{4}{5} = \\frac{12}{25}\\)" },
        { prompt: "If \\(\\cos A = \\frac{3}{5}\\) and A is acute, find \\(\\sin^2 A + \\tan^2 A\\).", answer: "\\(\\frac{16}{25} + \\frac{16}{9} = \\frac{144 + 400}{225} = \\frac{544}{225}\\)" },
      ],
      pyqExampleId: "04284362-7787-4ca0-9eb6-502bc9514d16",
      traps: [
        {
          title: "Pairing sec with sin",
          body:
            "Each flip pair holds exactly one \"co\": sin goes with cosec, cos goes with sec, tan goes with cot. So \\(\\sec\\theta = \\frac{1}{\\cos\\theta}\\), never \\(\\frac{1}{\\sin\\theta}\\).",
        },
        {
          title: "Taking a shorter side as the hypotenuse",
          body:
            "The hypotenuse is the longest side, so sin and cos are never more than 1, while sec and cosec are never less than 1. In \\(\\sec A = \\frac{17}{15}\\) the 17 is the hypotenuse; in \\(\\cos A = \\frac{15}{17}\\) it is also the 17.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutgva-table",
      name: "The five standard angles and their values",
      intuition:
        "Five angles turn up in nearly every trigonometry question. Their sines are the square roots of 0, 1, 2, 3 and 4, each divided by 2. Their cosines are the same list read backwards. Everything else follows from these two rows.",
      definition:
        "- **sin row:** write \\(\\sqrt{0}, \\sqrt{1}, \\sqrt{2}, \\sqrt{3}, \\sqrt{4}\\) and halve each: \\(0, \\frac{1}{2}, \\frac{1}{\\sqrt{2}}, \\frac{\\sqrt{3}}{2}, 1\\).\n" +
        "- **cos row:** the sin row backwards: \\(1, \\frac{\\sqrt{3}}{2}, \\frac{1}{\\sqrt{2}}, \\frac{1}{2}, 0\\).\n" +
        "- **tan row:** sin divided by cos: \\(0, \\frac{1}{\\sqrt{3}}, 1, \\sqrt{3}\\), and not defined at 90°.\n" +
        "- cosec, sec and cot are the flips of sin, cos and tan. The flip of 0 is not defined.\n" +
        "- **Squares are cleaner:** \\(\\sin^2\\) runs \\(0, \\frac{1}{4}, \\frac{1}{2}, \\frac{3}{4}, 1\\). A square given as \\(\\frac{1}{4}\\), \\(\\frac{1}{2}\\) or \\(\\frac{3}{4}\\) points to one of 30°, 45° or 60° at a glance.",
      formula: {
        label: "The standard values",
        latex:
          "\\sin: \\; 0, \\; \\frac{1}{2}, \\; \\frac{1}{\\sqrt{2}}, \\; \\frac{\\sqrt{3}}{2}, \\; 1 \\\\ \\cos: \\; 1, \\; \\frac{\\sqrt{3}}{2}, \\; \\frac{1}{\\sqrt{2}}, \\; \\frac{1}{2}, \\; 0 \\\\ \\tan: \\; 0, \\; \\frac{1}{\\sqrt{3}}, \\; 1, \\; \\sqrt{3}, \\; \\text{not defined} \\\\ \\text{at } 0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ",
      },
      authoredExample: {
        prompt: "Find \\(2\\sin^2 45^\\circ + \\tan^2 60^\\circ - \\text{cosec}\\,30^\\circ\\).",
        steps: [
          "\\(\\sin^2 45^\\circ = \\frac{1}{2}\\), so the first term is 1.",
          "\\(\\tan^2 60^\\circ = 3\\).",
          "\\(\\text{cosec}\\,30^\\circ = \\frac{1}{\\sin 30^\\circ} = 2\\).",
          "Total \\(= 1 + 3 - 2 = 2\\).",
        ],
        answer: "\\(2\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sec^2 45^\\circ + \\tan^2 30^\\circ - 4\\cos^2 60^\\circ\\).",
        steps: [
          "\\(\\sec^2 45^\\circ = 2\\), \\(\\tan^2 30^\\circ = \\frac{1}{3}\\), \\(4\\cos^2 60^\\circ = 4 \\times \\frac{1}{4} = 1\\).",
          "Total \\(= 2 + \\frac{1}{3} - 1 = \\frac{4}{3}\\).",
        ],
        answer: "\\(\\frac{4}{3}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\sin 30^\\circ \\cos 60^\\circ + \\cos 30^\\circ \\sin 60^\\circ\\).", answer: "\\(\\frac{1}{4} + \\frac{3}{4} = 1\\)" },
        { prompt: "Find \\(\\tan 45^\\circ + \\sec 60^\\circ\\).", answer: "\\(1 + 2 = 3\\)" },
        { prompt: "If \\(\\tan^2 x = 3\\) and x is acute, find x.", answer: "\\(\\tan x = \\sqrt{3}\\), so \\(x = 60^\\circ\\)" },
        { prompt: "Find \\(\\frac{\\tan 60^\\circ}{\\cot 30^\\circ}\\).", answer: "\\(\\frac{\\sqrt{3}}{\\sqrt{3}} = 1\\)" },
      ],
      pyqExampleId: "88b39bdb-349e-46b4-a06b-d4c762c323ff",
      traps: [
        {
          title: "Swapping the values at 30° and 60°",
          body:
            "\\(\\sin 30^\\circ = \\frac{1}{2}\\) and \\(\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}\\). The sine grows as the angle grows from 0° to 90°, so the smaller angle has the smaller sine; the cosine shrinks, so it is the other way round.",
        },
        {
          title: "Treating tan 90° as a number",
          body:
            "\\(\\tan 90^\\circ\\), \\(\\sec 90^\\circ\\), \\(\\cot 0^\\circ\\) and \\(\\text{cosec}\\,0^\\circ\\) are not defined, because each divides by zero. An option that needs one of them as a value is wrong.",
        },
        {
          title: "Reading two forms of one value as different",
          body:
            "\\(\\frac{1}{\\sqrt{2}}\\) and \\(\\frac{\\sqrt{2}}{2}\\) are the same number, and so are \\(\\frac{1}{\\sqrt{3}}\\) and \\(\\frac{\\sqrt{3}}{3}\\). Options may print either form.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutgva-equation",
      name: "Reduce an equation to one ratio, then read the angle",
      intuition:
        "An equation with mixed ratios hides one value. Turn everything into a single ratio, solve the easy algebra, and look the value up in the table. The angle is then put into whatever the question asks.",
      definition:
        "1. **Clear the flips:** if cosec \\(\\theta\\) or sec \\(\\theta\\) appears, multiply every term by \\(\\sin\\theta\\) or \\(\\cos\\theta\\).\n" +
        "2. **Make one ratio:** if \\(\\sin\\theta\\) and \\(\\cos\\theta\\) each appear to the first power, divide by \\(\\cos\\theta\\) to get \\(\\tan\\theta\\). This is safe when \\(\\cos\\theta\\) is not 0, as for an acute angle.\n" +
        "3. **Spot a perfect square:** an equation such as \\(9x^2 - 6x + 1 = 0\\) is \\((3x - 1)^2 = 0\\), so \\(x = \\frac{1}{3}\\) at once.\n" +
        "4. **Read the angle** from the table, then work out what the question asks.\n" +
        "5. **Check** by putting the angle back into the first equation.\n\n" +
        "**Option test:** when the answer is an angle, put each option angle into the equation. With standard angles this takes seconds and needs no algebra.",
      formula: {
        label: "Two moves that make one ratio",
        latex: "a\\sin\\theta = b\\cos\\theta \\;\\Rightarrow\\; \\tan\\theta = \\frac{b}{a} \\\\ p^2 - 2pq + q^2 = (p - q)^2",
      },
      authoredExample: {
        prompt: "If \\(3\\tan\\theta + \\cot\\theta = 2\\sqrt{3}\\) and \\(\\theta\\) is acute, find \\(\\theta\\).",
        steps: [
          "Multiply by \\(\\tan\\theta\\): \\(3\\tan^2\\theta - 2\\sqrt{3}\\tan\\theta + 1 = 0\\).",
          "This is \\((\\sqrt{3}\\tan\\theta - 1)^2 = 0\\), so \\(\\tan\\theta = \\frac{1}{\\sqrt{3}}\\).",
          "From the table, \\(\\theta = 30^\\circ\\).",
          "Check: \\(3 \\times \\frac{1}{\\sqrt{3}} + \\sqrt{3} = \\sqrt{3} + \\sqrt{3} = 2\\sqrt{3}\\).",
        ],
        answer: "\\(30^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\sin\\theta = \\sqrt{3}\\cos\\theta\\) and \\(\\theta\\) is acute, find \\(\\theta\\).",
        steps: ["Divide by \\(\\cos\\theta\\): \\(\\tan\\theta = \\sqrt{3}\\).", "So \\(\\theta = 60^\\circ\\)."],
        answer: "\\(60^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "If \\(2\\cos\\theta + \\sec\\theta = 2\\sqrt{2}\\) and \\(\\theta\\) is acute, find \\(\\theta\\).",
          answer: "\\(2\\cos^2\\theta - 2\\sqrt{2}\\cos\\theta + 1 = (\\sqrt{2}\\cos\\theta - 1)^2 = 0\\), so \\(\\cos\\theta = \\frac{1}{\\sqrt{2}}\\) and \\(\\theta = 45^\\circ\\)",
        },
        { prompt: "If \\(\\sin\\theta = \\cos\\theta\\) and \\(\\theta\\) is acute, find \\(\\sin\\theta\\).", answer: "\\(\\tan\\theta = 1\\), \\(\\theta = 45^\\circ\\), so \\(\\sin\\theta = \\frac{1}{\\sqrt{2}}\\)" },
        { prompt: "If \\(3\\sin\\theta = \\sqrt{3}\\cos\\theta\\) and \\(\\theta\\) is acute, find \\(\\theta\\).", answer: "\\(\\tan\\theta = \\frac{\\sqrt{3}}{3} = \\frac{1}{\\sqrt{3}}\\), so \\(\\theta = 30^\\circ\\)" },
        { prompt: "If \\(4\\cos^2\\theta = 3\\) and \\(\\theta\\) is acute, find \\(\\tan\\theta\\).", answer: "\\(\\cos\\theta = \\frac{\\sqrt{3}}{2}\\), \\(\\theta = 30^\\circ\\), so \\(\\tan\\theta = \\frac{1}{\\sqrt{3}}\\)" },
      ],
      pyqExampleId: "0dd39aed-d5df-46b6-8812-940d035d2ed6",
      traps: [
        {
          title: "Dividing by cos θ when it can be zero",
          body:
            "Dividing by \\(\\cos\\theta\\) is safe only when \\(\\theta\\) cannot be 90°. When the question says \\(\\theta\\) is acute, that settles it; without that, \\(\\theta = 90^\\circ\\) must be checked on its own.",
        },
        {
          title: "Keeping the negative square root",
          body:
            "For an acute angle every ratio is positive. So \\(\\cos^2\\theta = \\frac{1}{4}\\) gives \\(\\cos\\theta = \\frac{1}{2}\\) only, and the angle is 60°.",
        },
      ],
    },
  ],
};
