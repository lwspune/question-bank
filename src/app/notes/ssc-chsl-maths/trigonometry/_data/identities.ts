import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_TG_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Identities and Given Sums",
  title: "Identities and Given Sums",
  oneLineDefinition:
    "Three Pythagorean identities and the quotient rules turn a long expression into one ratio or a plain number, and squaring a given sum hands you the product hidden inside it.",
  whyItMatters:
    "Eleven questions in the bank, six of them from the 2025 shifts: three EASY, seven MODERATE and the chapter's only HARD question. Most of the chapter's MODERATE questions sit here, and nearly all of them give way to one rewrite into sin and cos, one squaring, or one swap of a ratio for its equal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsltgid-simplify",
      name: "Simplifying with the Pythagorean identities",
      intuition:
        "An identity holds for every angle. So an expression that looks long is usually 1, a single ratio or a fixed number in disguise, and the job is to strip the disguise.",
      definition:
        "- **Pythagorean**: \\(\\sin^2\\theta + \\cos^2\\theta = 1\\), \\(\\sec^2\\theta - \\tan^2\\theta = 1\\), \\(\\text{cosec}^2\\theta - \\cot^2\\theta = 1\\). Read them any way round: \\(1 - \\sin^2\\theta = \\cos^2\\theta\\), \\(\\sec^2\\theta - 1 = \\tan^2\\theta\\).\n" +
        "- **Quotient and reciprocal**: \\(\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}\\), \\(\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}\\), \\(\\sec\\theta = \\frac{1}{\\cos\\theta}\\), \\(\\text{cosec}\\,\\theta = \\frac{1}{\\sin\\theta}\\), and \\(\\tan\\theta\\cot\\theta = 1\\).\n" +
        "- **Method**: write every term in sin and cos, bring each bracket to one denominator, then use \\(\\sin^2\\theta + \\cos^2\\theta = 1\\).\n" +
        "- Two results worth keeping: \\(\\tan\\theta + \\cot\\theta = \\frac{1}{\\sin\\theta\\cos\\theta}\\), and \\(\\sin\\theta\\cos\\theta = \\frac{\\tan\\theta}{1 + \\tan^2\\theta}\\) when only tan is given.\n" +
        "- A fraction such as \\(\\frac{a\\cos\\theta - b\\sin\\theta}{a\\cos\\theta + b\\sin\\theta}\\): divide top and bottom by \\(\\sin\\theta\\) (or \\(\\cos\\theta\\)) so the given cot (or tan) appears.\n" +
        "- **Fast route (substitution)**: when the options are expressions in \\(\\theta\\), put \\(\\theta = 45^\\circ\\) into the question and into each option, and keep the one that matches. It is safe only when every term is defined at that angle. At 45° sin and cos are equal, so if two options give the same number, try 60° as well.",
      formula: {
        label: "The three Pythagorean identities",
        latex: "\\sin^2\\theta + \\cos^2\\theta = 1 \\quad \\sec^2\\theta - \\tan^2\\theta = 1 \\quad \\text{cosec}^2\\theta - \\cot^2\\theta = 1 \\qquad \\tan\\theta + \\cot\\theta = \\frac{1}{\\sin\\theta\\cos\\theta}",
      },
      authoredExample: {
        prompt: "Simplify \\(\\frac{\\cos\\theta}{1 - \\sin\\theta} - \\frac{\\cos\\theta}{1 + \\sin\\theta}\\).",
        steps: [
          "One denominator: \\(\\frac{\\cos\\theta(1 + \\sin\\theta) - \\cos\\theta(1 - \\sin\\theta)}{1 - \\sin^2\\theta}\\).",
          "The top is \\(2\\sin\\theta\\cos\\theta\\) and the bottom is \\(\\cos^2\\theta\\).",
          "\\(\\frac{2\\sin\\theta\\cos\\theta}{\\cos^2\\theta} = 2\\tan\\theta\\).",
          "Check at 45°: \\(\\frac{1}{\\sqrt{2} - 1} - \\frac{1}{\\sqrt{2} + 1} = (\\sqrt{2} + 1) - (\\sqrt{2} - 1) = 2 = 2\\tan 45^\\circ\\).",
        ],
        answer: "\\(2\\tan\\theta\\)",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\sin^4\\theta - \\cos^4\\theta + \\cos^2\\theta\\).",
        steps: [
          "\\(\\sin^4\\theta - \\cos^4\\theta = (\\sin^2\\theta - \\cos^2\\theta)(\\sin^2\\theta + \\cos^2\\theta) = \\sin^2\\theta - \\cos^2\\theta\\).",
          "Adding \\(\\cos^2\\theta\\) leaves \\(\\sin^2\\theta\\).",
        ],
        answer: "\\(\\sin^2\\theta\\)",
      },
      practiceSet: [
        {
          prompt: "Find the value of \\(\\sec^2\\theta - \\tan^2\\theta + \\sin^2\\theta + \\cos^2\\theta\\).",
          answer: "\\(2\\)",
        },
        {
          prompt: "Simplify \\(\\frac{1}{1 + \\sin\\theta} + \\frac{1}{1 - \\sin\\theta}\\).",
          answer: "\\(2\\sec^2\\theta\\)",
          method: "\\(\\frac{2}{1 - \\sin^2\\theta} = \\frac{2}{\\cos^2\\theta}\\).",
        },
        {
          prompt: "If \\(\\tan\\theta = 2\\), find \\(\\sin\\theta\\cos\\theta\\).",
          answer: "\\(\\frac{2}{5}\\)",
          method: "\\(\\frac{\\tan\\theta}{1 + \\tan^2\\theta} = \\frac{2}{5}\\).",
        },
      ],
      pyqExampleId: "37649e38-d9ae-45c3-91b1-888de52d8b68",
      traps: [
        {
          title: "Writing sec² θ plus tan² θ as 1",
          body:
            "The sec and tan identity is a difference: \\(\\sec^2\\theta - \\tan^2\\theta = 1\\), so \\(\\sec^2\\theta = 1 + \\tan^2\\theta\\). The same holds for cosec and cot.",
        },
        {
          title: "Cancelling across a plus sign",
          body:
            "\\(\\frac{\\sin\\theta + \\cos\\theta}{\\sin\\theta}\\) is \\(1 + \\cot\\theta\\), not \\(\\cos\\theta\\). Split the fraction term by term before you cancel anything.",
        },
        {
          title: "Trusting one test angle when two options agree",
          body:
            "At 45° \\(\\sin\\theta = \\cos\\theta\\), so options such as \\(2\\sin\\theta\\) and \\(2\\cos\\theta\\) both give \\(\\sqrt{2}\\). When substitution leaves a tie, try 60°, where the two differ.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltgid-sums",
      name: "Squared and cubed sums",
      intuition:
        "When a question gives a sum and asks for a different expression, square (or cube) the sum. The cross term that appears is a product you either know already, like tan θ times cot θ, or can now find.",
      definition:
        "- **Reciprocal pair**: if \\(x + \\frac{1}{x} = k\\) (for example \\(\\tan\\theta + \\cot\\theta = k\\)), then \\(x^2 + \\frac{1}{x^2} = k^2 - 2\\) and \\(x^3 + \\frac{1}{x^3} = k^3 - 3k\\).\n" +
        "- **Sine plus cosine**: if \\(\\sin\\theta + \\cos\\theta = s\\), then \\(2\\sin\\theta\\cos\\theta = s^2 - 1\\) and \\((\\sin\\theta - \\cos\\theta)^2 = 2 - s^2\\).\n" +
        "- **Square and add**: for \\(x = a\\cos A + b\\sin A\\) and \\(y = a\\sin A - b\\cos A\\), the middle terms cancel and \\(x^2 + y^2 = a^2 + b^2\\).\n" +
        "- **Back to tan**: from \\(\\sin\\theta\\cos\\theta = p\\), \\(\\tan\\theta + \\cot\\theta = \\frac{1}{p}\\); clear the fraction to get a quadratic in \\(\\tan\\theta\\). Its two roots are reciprocals, so usually one is offered.\n" +
        "- **Fast route**: \\(x + \\frac{1}{x} = 2\\) forces \\(x = 1\\), so every power sum \\(x^n + \\frac{1}{x^n}\\) is 2.\n" +
        "- **Check the premise**: for an acute angle \\(\\sin\\theta + \\cos\\theta\\) lies between 1 and \\(\\sqrt{2}\\) (about 1.414), and \\(\\tan\\theta + \\cot\\theta\\) is at least 2. A value outside that range fits no acute angle; the algebra still gives the printed answer, so do not hunt for the angle.",
      formula: {
        label: "Powers of a reciprocal pair, and the sin plus cos square",
        latex: "x + \\frac{1}{x} = k \\Rightarrow x^2 + \\frac{1}{x^2} = k^2 - 2, \\quad x^3 + \\frac{1}{x^3} = k^3 - 3k \\qquad (\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta",
        symbols: [{ symbol: "\\(x\\)", meaning: "a ratio whose reciprocal also appears, such as tan θ (then 1/x is cot θ)" }],
      },
      authoredExample: {
        prompt: "If \\(\\tan\\theta + \\cot\\theta = 3\\), find \\(\\tan^3\\theta + \\cot^3\\theta\\).",
        steps: [
          "\\(\\tan\\theta\\cot\\theta = 1\\), so this is \\(x + \\frac{1}{x} = 3\\).",
          "\\(x^3 + \\frac{1}{x^3} = 3^3 - 3 \\times 3 = 27 - 9 = 18\\).",
        ],
        answer: "\\(18\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\sin\\theta + \\cos\\theta = \\frac{7}{5}\\), find \\(\\sin\\theta\\cos\\theta\\).",
        steps: [
          "Square: \\(1 + 2\\sin\\theta\\cos\\theta = \\frac{49}{25}\\).",
          "\\(2\\sin\\theta\\cos\\theta = \\frac{24}{25}\\), so \\(\\sin\\theta\\cos\\theta = \\frac{12}{25}\\).",
          "Check: \\(\\sin\\theta = \\frac{3}{5}\\), \\(\\cos\\theta = \\frac{4}{5}\\) add to \\(\\frac{7}{5}\\) and multiply to \\(\\frac{12}{25}\\).",
        ],
        answer: "\\(\\frac{12}{25}\\)",
      },
      practiceSet: [
        {
          prompt: "If \\(\\tan\\theta + \\cot\\theta = 4\\), find \\(\\tan^2\\theta + \\cot^2\\theta\\).",
          answer: "\\(14\\)",
          method: "\\(16 - 2\\).",
        },
        {
          prompt: "If \\(x = 5\\cos A + 12\\sin A\\) and \\(y = 5\\sin A - 12\\cos A\\), find \\(x^2 + y^2\\).",
          answer: "\\(169\\)",
          method: "\\(25 + 144\\).",
        },
        {
          prompt: "If \\(\\sin\\theta + \\cos\\theta = \\frac{6}{5}\\), find \\((\\sin\\theta - \\cos\\theta)^2\\).",
          answer: "\\(\\frac{14}{25}\\)",
          method: "\\(2 - \\frac{36}{25}\\).",
        },
        {
          prompt: "If \\(\\sec\\theta + \\cos\\theta = 2\\), find \\(\\sec^5\\theta + \\cos^5\\theta\\).",
          answer: "\\(2\\)",
          method: "A reciprocal pair adding to 2 means both are 1.",
        },
      ],
      pyqExampleId: "ab24b115-4d0d-4bb3-892e-cfa95a9de681",
      traps: [
        {
          title: "Forgetting the middle term",
          body:
            "\\((\\tan\\theta + \\cot\\theta)^2 = \\tan^2\\theta + 2 + \\cot^2\\theta\\), because the cross term is twice \\(\\tan\\theta\\cot\\theta = 1\\). Subtract 2 from the square, not 1 and not nothing.",
        },
        {
          title: "Cubing the sum and stopping",
          body:
            "\\(x^3 + \\frac{1}{x^3}\\) is \\(k^3 - 3k\\), not \\(k^3\\). With \\(k = 4\\) it is \\(64 - 12 = 52\\), not 64.",
        },
        {
          title: "Searching for an angle that cannot exist",
          body:
            "\\(\\sin\\theta + \\cos\\theta = 0.8\\) fits no acute angle, since for an acute angle the sum is more than 1. When a premise is impossible, finish the algebra and match the option rather than looking for the angle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsltgid-chain",
      name: "Substitution chains and eliminating θ",
      intuition:
        "Some given equations quietly say that one ratio equals another. Spot it, swap one for the other, and the expression asked for turns back into the one you were given.",
      definition:
        "- If \\(\\sin\\theta + \\sin^2\\theta = 1\\), then \\(\\sin\\theta = 1 - \\sin^2\\theta = \\cos^2\\theta\\): any \\(\\sin\\theta\\) may be swapped for \\(\\cos^2\\theta\\), and back.\n" +
        "- In the same way \\(\\cos\\theta + \\cos^2\\theta = 1\\) gives \\(\\cos\\theta = \\sin^2\\theta\\).\n" +
        "- **Eliminating \\(\\theta\\)**: when two equations link \\(\\theta\\) to other letters, write both in the same two ratios, then use \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) or \\(\\sec^2\\theta - \\tan^2\\theta = 1\\) to remove \\(\\theta\\).\n" +
        "- **Fast route**: when the options are in letters, choose angles that satisfy every given equation (for two angles, A = 60° and B = 30° works well), work out the letters from them, and test each option. It is safe only if the angles you choose make every given equation true.",
      formula: {
        label: "The swap",
        latex: "\\sin\\theta + \\sin^2\\theta = 1 \\Rightarrow \\sin\\theta = \\cos^2\\theta \\qquad \\cos\\theta + \\cos^2\\theta = 1 \\Rightarrow \\cos\\theta = \\sin^2\\theta",
      },
      authoredExample: {
        prompt: "If \\(\\cos\\theta + \\cos^2\\theta = 1\\), find the value of \\(\\sin^4\\theta + \\cos\\theta\\).",
        steps: [
          "\\(\\cos\\theta = 1 - \\cos^2\\theta = \\sin^2\\theta\\).",
          "So \\(\\sin^4\\theta = (\\sin^2\\theta)^2 = \\cos^2\\theta\\).",
          "\\(\\sin^4\\theta + \\cos\\theta = \\cos^2\\theta + \\cos\\theta\\), which the given equation says is 1.",
        ],
        answer: "\\(1\\)",
      },
      selfCheckExample: {
        prompt: "If \\(x = 3\\sec\\theta\\) and \\(y = 3\\tan\\theta\\), find \\(x^2 - y^2\\).",
        steps: ["\\(x^2 - y^2 = 9(\\sec^2\\theta - \\tan^2\\theta)\\).", "That is \\(9 \\times 1 = 9\\)."],
        answer: "\\(9\\)",
      },
      practiceSet: [
        {
          prompt: "If \\(\\sin\\theta + \\sin^2\\theta = 1\\), find \\(\\cos^2\\theta \\times \\text{cosec}\\,\\theta\\).",
          answer: "\\(1\\)",
          method: "\\(\\cos^2\\theta = \\sin\\theta\\), and \\(\\sin\\theta \\times \\frac{1}{\\sin\\theta} = 1\\).",
        },
        { prompt: "If \\(x = 4\\sin\\theta\\) and \\(y = 4\\cos\\theta\\), find \\(x^2 + y^2\\).", answer: "\\(16\\)" },
        {
          prompt: "If \\(\\text{cosec}\\,\\theta + \\cot\\theta = a\\), find \\(\\text{cosec}\\,\\theta - \\cot\\theta\\) in terms of \\(a\\).",
          answer: "\\(\\frac{1}{a}\\)",
          method: "Their product is \\(\\text{cosec}^2\\theta - \\cot^2\\theta = 1\\).",
        },
      ],
      pyqExampleId: "7675c8c2-4af6-4e3b-ae2a-9ed250db5a8a",
      traps: [
        {
          title: "Swapping the wrong way round",
          body:
            "\\(\\sin\\theta + \\sin^2\\theta = 1\\) gives \\(\\sin\\theta = \\cos^2\\theta\\), not \\(\\sin^2\\theta = \\cos\\theta\\). Rewrite the given line as \\(\\sin\\theta = 1 - \\sin^2\\theta\\) before you swap anything.",
        },
        {
          title: "Test values that break the given equations",
          body:
            "In an elimination question the letters must come from the angles you pick. Choosing numbers for the letters first and then an angle almost never satisfies both equations, and the test then proves nothing.",
        },
      ],
    },
  ],
};
