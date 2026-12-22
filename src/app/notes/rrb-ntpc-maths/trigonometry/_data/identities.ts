import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TG_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Simplifying and Proving Identities",
  title: "Simplifying and Proving Identities",
  oneLineDefinition:
    "An identity is true for every angle, so it lets you swap a messy expression for a simpler one before you put in any numbers.",
  whyItMatters:
    "Ten questions in the bank, six EASY and four MODERATE, from ten different shifts. Four of the five MODERATE questions in the chapter are here. Half of them need one of the three square identities; the rest need a fraction written in sin and cos, a pair of angles adding to 90°, or the formula for sin 2A and cos 3A.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtgid-squares",
      name: "The three square identities",
      intuition:
        "In a right triangle the two legs squared add up to the hypotenuse squared. Divide that one fact by the hypotenuse squared and you get sin² + cos² = 1. Divide it by a leg squared instead and you get the other two. All three are the same Pythagoras, seen from different sides.",
      definition:
        "- \\(\\sin^2\\theta + \\cos^2\\theta = 1\\), \\(1 + \\tan^2\\theta = \\sec^2\\theta\\), \\(1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta\\).\n" +
        "- Each also works in its rearranged forms: \\(\\sec^2\\theta - \\tan^2\\theta = 1\\), \\(1 - \\sin^2\\theta = \\cos^2\\theta\\), and as products: \\((1 - \\sin\\theta)(1 + \\sin\\theta) = \\cos^2\\theta\\).\n" +
        "- **Method:** before you substitute any value, turn each bracket into a single squared ratio. The expression usually collapses to one ratio, which the given value then settles.\n" +
        "- **Removing θ:** if \\(x = a\\sin\\theta\\) and \\(y = a\\cos\\theta\\), square and add: \\(x^2 + y^2 = a^2\\). With sec and tan, or cosec and cot, square and subtract.\n" +
        "- **A given sum such as \\(\\sin^2\\theta + \\frac{1}{\\sin^2\\theta} = k\\):** write \\(x = \\sin^2\\theta\\) and solve \\(x + \\frac{1}{x} = k\\). The two roots are a number and its reciprocal, so spot them: \\(\\frac{10}{3} = 3 + \\frac{1}{3}\\).\n" +
        "- **When it breaks:** \\(\\sin^2\\theta\\) and \\(\\cos^2\\theta\\) can never be more than 1. Throw out any root above 1 before you go on.",
      formula: {
        label: "The square identities",
        latex:
          "\\sin^2\\theta + \\cos^2\\theta = 1 \\qquad 1 + \\tan^2\\theta = \\sec^2\\theta \\qquad 1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta",
      },
      authoredExample: {
        prompt:
          "If \\(\\tan A = \\frac{5}{12}\\), find the value of \\((1 - \\cos^2 A)(1 + \\cot^2 A) + (\\sec^2 A - 1)\\).",
        steps: [
          "\\(1 - \\cos^2 A = \\sin^2 A\\) and \\(1 + \\cot^2 A = \\operatorname{cosec}^2 A\\), so the first product is \\(\\sin^2 A \\times \\frac{1}{\\sin^2 A} = 1\\).",
          "\\(\\sec^2 A - 1 = \\tan^2 A = \\frac{25}{144}\\).",
          "Value \\(= 1 + \\frac{25}{144} = \\frac{169}{144}\\). No sine or cosine of A was ever needed.",
        ],
        answer: "\\(\\frac{169}{144}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(x = 4\\sec\\theta\\) and \\(y = 4\\tan\\theta\\), find the value of \\(x^2 - y^2\\).",
        steps: [
          "\\(x^2 - y^2 = 16\\sec^2\\theta - 16\\tan^2\\theta = 16(\\sec^2\\theta - \\tan^2\\theta)\\).",
          "\\(\\sec^2\\theta - \\tan^2\\theta = 1\\), so the value is 16.",
        ],
        answer: "16",
      },
      practiceSet: [
        { prompt: "Find the value of \\((1 - \\sin^2\\theta)\\sec^2\\theta\\).", answer: "\\(\\cos^2\\theta \\times \\sec^2\\theta = 1\\)" },
        {
          prompt: "If \\(\\cos A = 0.4\\), find the value of \\(1 + \\tan^2 A\\).",
          answer: "\\(\\sec^2 A = \\frac{1}{0.16} = 6.25\\)",
        },
        {
          prompt: "If \\(x = 5\\operatorname{cosec}\\theta\\) and \\(y = 5\\cot\\theta\\), find the value of \\(x^2 - y^2\\).",
          answer: "25",
        },
        {
          prompt: "If \\(\\sin^2\\theta + \\frac{1}{\\sin^2\\theta} = \\frac{5}{2}\\), find \\(\\sin^2\\theta\\).",
          answer: "\\(\\frac{5}{2} = 2 + \\frac{1}{2}\\), and 2 is too big, so \\(\\sin^2\\theta = \\frac{1}{2}\\)",
        },
      ],
      pyqExampleId: "0725006e-efe3-44cd-94b2-1d108ff995e6",
      traps: [
        {
          title: "Losing the minus sign in 1 − sec²A",
          body:
            "Since sec²A equals 1 + tan²A, the expression 1 − sec²A equals −tan²A, a negative number. Writing it as tan²A turns a negative answer into a positive one.",
        },
        {
          title: "Keeping a root no angle can have",
          body:
            "Solving sin²θ + 1/sin²θ = 10/3 gives sin²θ = 3 or 1/3. A square of a sine is never more than 1, so only 1/3 is allowed.",
        },
        {
          title: "Treating sin θ + cos θ as 1",
          body:
            "Only the squares add up to 1. At 45°, sin θ + cos θ is √2, which is about 1.41.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtgid-fraction",
      name: "Simplifying a fraction of ratios",
      intuition:
        "Six ratio names hide only two real quantities, sin and cos. Once every term is written in those two, a fraction that looked crowded shows a common factor or a familiar identity, and it shrinks to one ratio.",
      definition:
        "- **Method:** write tan, cot, sec and cosec in sin and cos. Take out any factor common to every term on top and every term below, or add the fractions over one denominator.\n" +
        "- Look for \\(\\sin^2\\theta + \\cos^2\\theta\\) or \\(1 - \\sin^2\\theta\\) as you go, and replace it.\n" +
        "- **Speed move (test angle):** put in an easy angle such as 30°, 45° or 60°, find the value of the question, and keep the option that gives the same value.\n" +
        "- **When the test angle fails:** when two choices match at the angle you picked, test them again at a different angle. Never use an angle where a ratio in the question has no value (no cot or cosec at 0°, no tan or sec at 90°).",
      formula: {
        label: "Ratios in sin and cos",
        latex:
          "\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} \\qquad \\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta} \\qquad \\sec\\theta = \\frac{1}{\\cos\\theta} \\qquad \\operatorname{cosec}\\theta = \\frac{1}{\\sin\\theta}",
      },
      authoredExample: {
        prompt: "Simplify \\(\\frac{1 + \\tan\\theta}{1 + \\cot\\theta}\\).",
        steps: [
          "Top: \\(1 + \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\cos\\theta + \\sin\\theta}{\\cos\\theta}\\). Bottom: \\(1 + \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{\\sin\\theta + \\cos\\theta}{\\sin\\theta}\\).",
          "The brackets \\(\\sin\\theta + \\cos\\theta\\) cancel, leaving \\(\\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta\\).",
          "Test at 30°: \\(\\frac{1 + \\frac{1}{\\sqrt{3}}}{1 + \\sqrt{3}} = \\frac{\\sqrt{3} + 1}{\\sqrt{3}(1 + \\sqrt{3})} = \\frac{1}{\\sqrt{3}} = \\tan 30^\\circ\\).",
        ],
        answer: "\\(\\tan\\theta\\)",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\frac{\\sec\\theta - \\cos\\theta}{\\tan\\theta}\\).",
        steps: [
          "Top: \\(\\frac{1}{\\cos\\theta} - \\cos\\theta = \\frac{1 - \\cos^2\\theta}{\\cos\\theta} = \\frac{\\sin^2\\theta}{\\cos\\theta}\\).",
          "Divide by \\(\\frac{\\sin\\theta}{\\cos\\theta}\\): \\(\\frac{\\sin^2\\theta}{\\cos\\theta} \\times \\frac{\\cos\\theta}{\\sin\\theta} = \\sin\\theta\\).",
        ],
        answer: "\\(\\sin\\theta\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\(\\frac{1 - \\cos^2\\theta}{\\sin\\theta\\cos\\theta}\\).", answer: "\\(\\tan\\theta\\)" },
        { prompt: "Simplify \\(\\sec\\theta - \\tan\\theta\\sin\\theta\\).", answer: "\\(\\frac{1 - \\sin^2\\theta}{\\cos\\theta} = \\cos\\theta\\)" },
        { prompt: "Simplify \\((\\cot\\theta + \\tan\\theta)\\sin\\theta\\cos\\theta\\).", answer: "\\(\\cos^2\\theta + \\sin^2\\theta = 1\\)" },
        {
          prompt: "Simplify \\(\\frac{1}{1 + \\sin\\theta} + \\frac{1}{1 - \\sin\\theta}\\).",
          answer: "\\(\\frac{2}{1 - \\sin^2\\theta} = 2\\sec^2\\theta\\)",
        },
      ],
      pyqExampleId: "fc43e501-9672-4355-8b0f-fa1ae2b77762",
      traps: [
        {
          title: "Striking out a term that is only part of a sum",
          body:
            "In a fraction like (cot θ − cos θ) over (cot θ + cos θ), you may not cross out cot θ from the top and the bottom. Only a factor that multiplies every term can be taken out and cancelled, here cos θ.",
        },
        {
          title: "A test angle where the question has no value",
          body:
            "At 0° the cot and cosec of an angle do not exist, and at 90° the tan and sec do not exist. Testing there gives nothing to compare, so pick 30°, 45° or 60°.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtgid-complement",
      name: "Complementary angles",
      intuition:
        "The two acute angles of a right triangle make 90° together, and whichever leg faces one angle sits beside the other. That is why sin of one equals cos of its partner, and likewise tan pairs with cot and sec pairs with cosec.",
      definition:
        "- If \\(A + B = 90^\\circ\\): \\(\\sin A = \\cos B\\), \\(\\tan A = \\cot B\\), \\(\\sec A = \\operatorname{cosec} B\\), and the other way round.\n" +
        "- In triangle ABC with the right angle at B, \\(A + C = 90^\\circ\\), so \\(\\tan A = \\cot C\\) and \\(\\sin A = \\cos C\\) without finding any side.\n" +
        "- **Method:** find the pairs of angles that add to 90°. Change ONE angle of each pair into its partner's ratio, so both terms of the pair use the same angle. Then use a square identity or simply cancel.\n" +
        "- **When it breaks:** the swap works only for angles that add to exactly 90°. Angles such as 40° and 60° are not a pair.",
      formula: {
        label: "Complementary angle rule",
        latex:
          "\\sin(90^\\circ - \\theta) = \\cos\\theta \\qquad \\tan(90^\\circ - \\theta) = \\cot\\theta \\qquad \\sec(90^\\circ - \\theta) = \\operatorname{cosec}\\theta",
      },
      authoredExample: {
        prompt:
          "Find the value of \\(\\sec^2 52^\\circ - \\cot^2 38^\\circ + \\frac{2\\sin 40^\\circ}{\\cos 50^\\circ}\\).",
        steps: [
          "\\(52^\\circ + 38^\\circ = 90^\\circ\\), so \\(\\cot 38^\\circ = \\tan 52^\\circ\\). The first two terms become \\(\\sec^2 52^\\circ - \\tan^2 52^\\circ = 1\\).",
          "\\(40^\\circ + 50^\\circ = 90^\\circ\\), so \\(\\sin 40^\\circ = \\cos 50^\\circ\\) and the fraction is \\(2 \\times 1 = 2\\).",
          "Value \\(= 1 + 2 = 3\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\tan 25^\\circ \\times \\tan 65^\\circ\\).",
        steps: ["\\(\\tan 65^\\circ = \\cot 25^\\circ\\), so the product is \\(\\tan 25^\\circ \\cot 25^\\circ = 1\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\frac{\\sin 37^\\circ}{\\cos 53^\\circ}\\).", answer: "1" },
        { prompt: "Find the value of \\(\\cos^2 20^\\circ + \\cos^2 70^\\circ\\).", answer: "\\(\\cos^2 20^\\circ + \\sin^2 20^\\circ = 1\\)" },
        { prompt: "In triangle PQR, \\(\\angle Q = 90^\\circ\\). Find the value of \\(\\sin P - \\cos R\\).", answer: "0" },
        { prompt: "Find the value of \\(\\operatorname{cosec}^2 58^\\circ - \\tan^2 32^\\circ\\).", answer: "\\(\\operatorname{cosec}^2 58^\\circ - \\cot^2 58^\\circ = 1\\)" },
      ],
      pyqExampleId: "3a2838e4-ab80-4516-b3fb-f30be41b558d",
      traps: [
        {
          title: "Changing both angles of a pair",
          body:
            "To simplify cos² 20° + cos² 70°, change only the 70° term, to sin² 20°. Changing both gives sin² 70° + sin² 20°, which is just the same problem again.",
        },
        {
          title: "Swapping ratios for angles that are not a pair",
          body:
            "sin 40° is not cos 60°. The swap needs the two angles to add up to exactly 90°, so add them before you change anything.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtgid-multiple",
      name: "Double and triple angle formulas",
      intuition:
        "sin 2A is not twice sin A: doubling an angle does not double its sine. The double and triple angle formulas tell you what the ratios of 2A and 3A really are, in terms of sin A and cos A, which a triangle gives you.",
      definition:
        "- \\(\\sin 2A = 2\\sin A\\cos A\\), and also \\(\\sin 2A = \\frac{2\\tan A}{1 + \\tan^2 A}\\).\n" +
        "- \\(\\cos 2A = \\cos^2 A - \\sin^2 A = 1 - 2\\sin^2 A = 2\\cos^2 A - 1\\).\n" +
        "- \\(\\tan 2A = \\frac{2\\tan A}{1 - \\tan^2 A}\\).\n" +
        "- \\(\\sin 3A = 3\\sin A - 4\\sin^3 A\\) and \\(\\cos 3A = 4\\cos^3 A - 3\\cos A\\): in sin 3A the cube comes second, in cos 3A it comes first.\n" +
        "- **Method:** find sin A and cos A from the given ratio (a triple helps), then put them into the formula.\n" +
        "- **Speed move:** when a stem is one of these right-hand sides with a standard angle, read it backwards: \\(2\\sin 15^\\circ\\cos 15^\\circ = \\sin 30^\\circ\\).",
      formula: {
        label: "Double and triple angles",
        latex:
          "\\sin 2A = 2\\sin A\\cos A = \\frac{2\\tan A}{1 + \\tan^2 A} \\qquad \\cos 2A = \\cos^2 A - \\sin^2 A = 1 - 2\\sin^2 A = 2\\cos^2 A - 1 \\qquad \\tan 2A = \\frac{2\\tan A}{1 - \\tan^2 A} \\qquad \\sin 3A = 3\\sin A - 4\\sin^3 A \\qquad \\cos 3A = 4\\cos^3 A - 3\\cos A",
      },
      authoredExample: {
        prompt: "If \\(\\cos A = \\frac{12}{13}\\) and A is an acute angle, find \\(\\sin 2A\\) and \\(\\cos 2A\\).",
        steps: [
          "The triple 5, 12, 13 gives \\(\\sin A = \\frac{5}{13}\\).",
          "\\(\\sin 2A = 2 \\times \\frac{5}{13} \\times \\frac{12}{13} = \\frac{120}{169}\\).",
          "\\(\\cos 2A = \\frac{144}{169} - \\frac{25}{169} = \\frac{119}{169}\\).",
          "Check: \\(120^2 + 119^2 = 14400 + 14161 = 28561 = 169^2\\), so the two values obey \\(\\sin^2 + \\cos^2 = 1\\).",
        ],
        answer: "\\(\\sin 2A = \\frac{120}{169}\\), \\(\\cos 2A = \\frac{119}{169}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\sin A = \\frac{1}{2}\\) and A is acute, find \\(\\cos 3A\\) using \\(4\\cos^3 A - 3\\cos A\\).",
        steps: [
          "\\(\\cos A = \\frac{\\sqrt{3}}{2}\\), so \\(\\cos^3 A = \\frac{3\\sqrt{3}}{8}\\).",
          "\\(4 \\times \\frac{3\\sqrt{3}}{8} - 3 \\times \\frac{\\sqrt{3}}{2} = \\frac{3\\sqrt{3}}{2} - \\frac{3\\sqrt{3}}{2} = 0\\).",
          "Check: A is 30°, and \\(\\cos 90^\\circ = 0\\).",
        ],
        answer: "0",
      },
      practiceSet: [
        { prompt: "If \\(\\tan A = \\frac{1}{2}\\), find \\(\\tan 2A\\).", answer: "\\(\\frac{1}{1 - \\frac{1}{4}} = \\frac{4}{3}\\)" },
        { prompt: "Find the value of \\(2\\sin 15^\\circ\\cos 15^\\circ\\).", answer: "\\(\\sin 30^\\circ = \\frac{1}{2}\\)" },
        { prompt: "Find the value of \\(\\cos^2 22.5^\\circ - \\sin^2 22.5^\\circ\\).", answer: "\\(\\cos 45^\\circ = \\frac{1}{\\sqrt{2}}\\)" },
        { prompt: "If \\(\\cos A = 0.8\\), find \\(\\cos 2A\\).", answer: "\\(2 \\times 0.64 - 1 = 0.28\\)" },
      ],
      pyqExampleId: "16015cc0-f14a-4c96-be07-62293f4eb0f1",
      traps: [
        {
          title: "Writing sin 2A as 2 sin A",
          body:
            "With sin A = 5/13, twice sin A is 10/13, but sin 2A is 2 × 5/13 × 12/13 = 120/169. The cosine of A is always part of sin 2A.",
        },
        {
          title: "Mixing up the order in sin 3A and cos 3A",
          body:
            "sin 3A is 3 sin A − 4 sin³A and cos 3A is 4 cos³A − 3 cos A. Swapping the order flips the sign of the answer, and the flipped value is usually among the options.",
        },
      ],
    },
  ],
};
