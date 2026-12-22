import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_TG_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Angle Rules and Equations",
  title: "Angle Rules and Equations",
  oneLineDefinition:
    "Two angles that make 90° swap sin for cos, tan for cot and sec for cosec; an angle past 90° folds back to an acute one with a sign; and an equation in one ratio usually ends at a table value.",
  whyItMatters:
    "Eight questions in the bank, five of them from the 2025 shifts, five EASY and three MODERATE. The EASY ones are a single swap or a single fold of the angle; the MODERATE ones are equations that become a perfect square or one value from the table.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsltgan-complementary",
      name: "Complementary angles",
      intuition:
        "In a right triangle the side opposite one acute angle is the side next to the other. So the sine of one angle is the cosine of its partner, and the same swap runs through every pair of ratios.",
      definition:
        "- \\(\\sin(90^\\circ - \\theta) = \\cos\\theta\\) and \\(\\cos(90^\\circ - \\theta) = \\sin\\theta\\); likewise tan with cot, and sec with cosec.\n" +
        "- So if \\(\\sin A = \\cos B\\), \\(\\tan A = \\cot B\\) or \\(\\sec A = \\text{cosec}\\,B\\), with both angles acute, then \\(A + B = 90^\\circ\\).\n" +
        "- \\(\\tan\\theta \\times \\tan(90^\\circ - \\theta) = 1\\), so a product of tans whose angles pair up to 90° is 1.\n" +
        "- In a triangle with a right angle at B, \\(A + C = 90^\\circ\\): \\(\\cos C = \\sin A\\) and \\(\\sin C = \\cos A\\), so \\(\\sin A\\cos C + \\cos A\\sin C = \\sin^2 A + \\cos^2 A = 1\\).\n" +
        "- **Fast route**: before working anything out, look for two angles that add to 90° and swap. It is safe only when both angles are acute; the rule says nothing about two angles that add to 180°.",
      formula: {
        label: "The complementary swaps",
        latex: "\\sin(90^\\circ - \\theta) = \\cos\\theta \\quad \\tan(90^\\circ - \\theta) = \\cot\\theta \\quad \\sec(90^\\circ - \\theta) = \\text{cosec}\\,\\theta",
      },
      authoredExample: {
        prompt: "Find the value of \\(\\frac{\\sin 35^\\circ}{\\cos 55^\\circ} + \\tan 20^\\circ \\tan 70^\\circ\\).",
        steps: [
          "\\(35^\\circ + 55^\\circ = 90^\\circ\\), so \\(\\cos 55^\\circ = \\sin 35^\\circ\\) and the fraction is 1.",
          "\\(20^\\circ + 70^\\circ = 90^\\circ\\), so \\(\\tan 70^\\circ = \\cot 20^\\circ\\) and the product is 1.",
          "\\(1 + 1 = 2\\).",
        ],
        answer: "\\(2\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\tan 2\\theta = \\cot(\\theta + 30^\\circ)\\) and both angles are acute, find \\(\\theta\\).",
        steps: ["The two angles add to 90°: \\(2\\theta + \\theta + 30^\\circ = 90^\\circ\\).", "\\(3\\theta = 60^\\circ\\), so \\(\\theta = 20^\\circ\\)."],
        answer: "\\(20^\\circ\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\cos A = \\sin 28^\\circ\\) and A is acute, find A.", answer: "\\(62^\\circ\\)" },
        {
          prompt: "Find the value of \\(\\sin^2 25^\\circ + \\sin^2 65^\\circ\\).",
          answer: "\\(1\\)",
          method: "\\(\\sin 65^\\circ = \\cos 25^\\circ\\).",
        },
        { prompt: "Find the value of \\(\\sec 50^\\circ - \\text{cosec}\\,40^\\circ\\).", answer: "\\(0\\)" },
        {
          prompt: "In triangle PQR, \\(\\angle Q = 90^\\circ\\). Find \\(\\cos P\\cos R - \\sin P\\sin R\\).",
          answer: "\\(0\\)",
          method: "\\(\\cos R = \\sin P\\) and \\(\\sin R = \\cos P\\), so both products are \\(\\sin P\\cos P\\).",
        },
      ],
      pyqExampleId: "6ddc9d0b-0889-4270-bef3-106a9b81953c",
      traps: [
        {
          title: "Making the angles add to 180°",
          body:
            "\\(\\sin\\theta = \\cos 40^\\circ\\) gives \\(\\theta = 50^\\circ\\), because the swap is about angles that make 90°. An option of 140° comes from subtracting from 180° by mistake.",
        },
        {
          title: "Dropping the reciprocal in the swap",
          body:
            "\\(\\text{cosec}(90^\\circ - \\theta)\\) is \\(\\sec\\theta\\), not \\(\\cos\\theta\\). The swap changes sin into cos but keeps a reciprocal a reciprocal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltgan-allied",
      name: "Angles past 90° and compound angles",
      intuition:
        "Any angle can be brought back to an acute one. Take away whole turns, see which quarter of the circle the angle lands in, and that quarter decides the sign.",
      definition:
        "- sin and cos repeat every 360°, and tan every 180°, so take away whole turns first.\n" +
        "- For \\(180^\\circ \\pm \\theta\\) and \\(360^\\circ - \\theta\\) the ratio keeps its name; for \\(90^\\circ \\pm \\theta\\) and \\(270^\\circ \\pm \\theta\\) it changes (sin to cos, tan to cot, sec to cosec).\n" +
        "- **Signs by quarter**: 0° to 90° all ratios are positive; 90° to 180° only sin and cosec; 180° to 270° only tan and cot; 270° to 360° only cos and sec.\n" +
        "- \\(\\sin(-\\theta) = -\\sin\\theta\\), \\(\\cos(-\\theta) = \\cos\\theta\\), \\(\\tan(-\\theta) = -\\tan\\theta\\).\n" +
        "- **Compound angles**: \\(\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B\\), \\(\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B\\), \\(\\sin 2A = 2\\sin A\\cos A\\), \\(\\tan 2A = \\frac{2\\tan A}{1 - \\tan^2 A}\\).\n" +
        "- **Fast route**: for a value, bring the angle into 0° to 90° and attach the quarter's sign. For an expand-the-formula question, check signs only: \\(\\cos(A + B)\\) has a minus between its two terms and \\(\\sin(A - B)\\) has a minus too, which usually leaves one option.",
      formula: {
        label: "Compound and double angles",
        latex: "\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B \\quad \\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B \\quad \\sin 2A = 2\\sin A\\cos A \\quad \\tan 2A = \\frac{2\\tan A}{1 - \\tan^2 A}",
      },
      authoredExample: {
        prompt: "Find the value of \\(\\cos 480^\\circ\\).",
        steps: [
          "Take away one turn: \\(480^\\circ - 360^\\circ = 120^\\circ\\).",
          "120° is in the second quarter, where cos is negative, and \\(120^\\circ = 180^\\circ - 60^\\circ\\).",
          "\\(\\cos 120^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}\\).",
        ],
        answer: "\\(-\\frac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sin 75^\\circ\\) by writing \\(75^\\circ = 45^\\circ + 30^\\circ\\).",
        steps: [
          "\\(\\sin 45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\sin 30^\\circ = \\frac{1}{\\sqrt{2}} \\times \\frac{\\sqrt{3}}{2} + \\frac{1}{\\sqrt{2}} \\times \\frac{1}{2}\\).",
          "That is \\(\\frac{\\sqrt{3} + 1}{2\\sqrt{2}}\\).",
        ],
        answer: "\\(\\frac{\\sqrt{3} + 1}{2\\sqrt{2}}\\)",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\sin 330^\\circ\\).", answer: "\\(-\\frac{1}{2}\\)" },
        { prompt: "Find the value of \\(\\tan 225^\\circ\\).", answer: "\\(1\\)", method: "Take away 180°." },
        {
          prompt: "If \\(\\sin A = \\frac{3}{5}\\) and A is acute, find \\(\\sin 2A\\).",
          answer: "\\(\\frac{24}{25}\\)",
          method: "\\(2 \\times \\frac{3}{5} \\times \\frac{4}{5}\\).",
        },
        {
          prompt: "If \\(\\tan A = \\frac{1}{3}\\), find \\(\\tan 2A\\).",
          answer: "\\(\\frac{3}{4}\\)",
          method: "\\(\\frac{2/3}{1 - 1/9} = \\frac{2/3}{8/9}\\).",
        },
      ],
      pyqExampleId: "b22727d9-7234-4a4a-b635-77135021eb79",
      traps: [
        {
          title: "Dropping the quarter's sign",
          body:
            "\\(\\sin 210^\\circ = -\\frac{1}{2}\\), not \\(\\frac{1}{2}\\): 210° lies between 180° and 270°, where only tan and cot are positive.",
        },
        {
          title: "Keeping the plus sign in cos(A + B)",
          body:
            "\\(\\cos(A + B) = \\cos A\\cos B - \\sin A\\sin B\\). For cos the sign outside is the opposite of the sign inside; for sin it is the same.",
        },
        {
          title: "Doubling tan instead of using the formula",
          body:
            "\\(\\tan 2A\\) is \\(\\frac{2\\tan A}{1 - \\tan^2 A}\\), not \\(2\\tan A\\). With \\(\\tan A = \\frac{1}{2}\\) it is \\(\\frac{4}{3}\\), not 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltgan-equations",
      name: "Solving for the angle",
      intuition:
        "An equation in θ asks which angle fits. Bring every term into one ratio and the result is nearly always a perfect square or a value straight from the table.",
      definition:
        "- **One ratio only**: use \\(\\sin^2\\theta = 1 - \\cos^2\\theta\\), clear a sec by multiplying through by \\(\\cos\\theta\\), and turn \\(\\cos(90^\\circ - \\theta)\\) into \\(\\sin\\theta\\).\n" +
        "- The quadratic you get is often a perfect square, \\((a\\cos\\theta - b)^2 = 0\\), so there is one root. If it factorises into two, throw out a sine or cosine above 1 and any angle outside the range given.\n" +
        "- Read the angle from the table, then answer what was asked: often a different ratio, or a ratio of \\(2\\theta\\) or \\(3\\theta\\).\n" +
        "- Multiplying through by \\(\\cos\\theta\\) is safe for an acute angle; dividing both sides by a ratio can lose a root where that ratio is 0.\n" +
        "- **Fast route (try the options)**: when the options are angles, put each into the equation; 30°, 45° and 60° take seconds. SSC equations land on table angles, so an option such as 25° can usually be dropped at once.",
      formula: {
        label: "The perfect square to look for",
        latex: "a^2\\cos^2\\theta - 2ab\\cos\\theta + b^2 = (a\\cos\\theta - b)^2",
      },
      authoredExample: {
        prompt: "If \\(2\\cos^2\\theta + 3\\sin\\theta - 3 = 0\\) and \\(0^\\circ < \\theta < 90^\\circ\\), find \\(\\theta\\).",
        steps: [
          "Put \\(\\cos^2\\theta = 1 - \\sin^2\\theta\\): \\(2 - 2\\sin^2\\theta + 3\\sin\\theta - 3 = 0\\), so \\(2\\sin^2\\theta - 3\\sin\\theta + 1 = 0\\).",
          "Factorise: \\((2\\sin\\theta - 1)(\\sin\\theta - 1) = 0\\).",
          "\\(\\sin\\theta = 1\\) gives 90°, outside the range, so \\(\\sin\\theta = \\frac{1}{2}\\) and \\(\\theta = 30^\\circ\\).",
        ],
        answer: "\\(30^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\tan\\theta + 3\\cot\\theta = 2\\sqrt{3}\\) and \\(\\theta\\) is acute, find \\(\\theta\\).",
        steps: [
          "Multiply by \\(\\tan\\theta\\): \\(\\tan^2\\theta - 2\\sqrt{3}\\tan\\theta + 3 = 0\\).",
          "That is \\((\\tan\\theta - \\sqrt{3})^2 = 0\\), so \\(\\tan\\theta = \\sqrt{3}\\) and \\(\\theta = 60^\\circ\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      practiceSet: [
        {
          prompt: "If \\(2\\sin\\theta = \\sqrt{3}\\) and \\(\\theta\\) is acute, find \\(\\cos 2\\theta\\).",
          answer: "\\(-\\frac{1}{2}\\)",
          method: "\\(\\theta = 60^\\circ\\), and \\(\\cos 120^\\circ = -\\cos 60^\\circ\\).",
        },
        { prompt: "If \\(4\\sin^2\\theta = 3\\) and \\(\\theta\\) is acute, find \\(\\tan\\theta\\).", answer: "\\(\\sqrt{3}\\)" },
        {
          prompt: "If \\(2\\cos^2\\theta - 2\\cos\\theta + \\frac{1}{2} = 0\\) and \\(\\theta\\) is acute, find \\(\\theta\\).",
          answer: "\\(60^\\circ\\)",
          method: "\\(2\\left(\\cos\\theta - \\frac{1}{2}\\right)^2 = 0\\).",
        },
      ],
      pyqExampleId: "c9d2d197-7384-4cd8-b594-910c8e322b62",
      traps: [
        {
          title: "Keeping a root that cannot be",
          body:
            "A quadratic in \\(\\sin\\theta\\) or \\(\\cos\\theta\\) can give a value such as 2, which no angle has, or an angle outside the stated range. Throw such roots out before you answer.",
        },
        {
          title: "Stopping at θ when the question asks more",
          body:
            "Finding the angle is often the middle step. If \\(\\theta = 20^\\circ\\) and the question asks for \\(\\tan 3\\theta\\), the answer is \\(\\tan 60^\\circ = \\sqrt{3}\\), not \\(\\tan 20^\\circ\\).",
        },
        {
          title: "Dividing out a ratio that may be zero",
          body:
            "From \\(2\\sin\\theta\\cos\\theta = \\sin\\theta\\), dividing by \\(\\sin\\theta\\) leaves only \\(\\cos\\theta = \\frac{1}{2}\\) (60°) and loses \\(\\sin\\theta = 0\\) (0°). Move everything to one side and factorise instead.",
        },
      ],
    },
  ],
};
