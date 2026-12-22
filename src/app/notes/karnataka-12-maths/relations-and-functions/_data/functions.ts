import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_RF_FUNCTIONS_NOTE: SubtopicNote = {
  subtopicName: "One-One and Onto Functions",
  title: "One-One and Onto Functions",
  oneLineDefinition:
    "A function is one-one when different inputs have different images and onto when every element of the co-domain is an image; one that is both is bijective.",
  whyItMatters:
    "2 questions: 1 in 2024 and 1 in 2025. The 2024 paper gave the MCQ Q2: is 3x from Z to Z one-one, onto, both or neither? The 2025 paper gave the 5-mark Q39: is (x − 2)/(x − 3) from R − {3} to R − {1} one-one and onto, with reasons. The same two tests, set two images equal and solve y = f(x) for x, answer both.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamrf-injsurj",
      name: "One-one and onto for a linear rule",
      intuition:
        "One-one asks whether two different inputs can ever share an image. Onto asks whether any element of the co-domain is left with no input. The domain and co-domain matter as much as the formula: a pre-image must come from the domain.",
      definition:
        "- \\(f : X \\to Y\\) is **one-one** (injective) if \\(f(x_1) = f(x_2)\\) implies \\(x_1 = x_2\\). Otherwise f is **many-one**.\n" +
        "- f is **onto** (surjective) if every \\(y \\in Y\\) is \\(f(x)\\) for some \\(x \\in X\\), that is, the range of f is Y.\n" +
        "- f is **bijective** if it is both one-one and onto.\n" +
        "- **Onto test**: take any y in Y, solve \\(y = f(x)\\) for x, and check that this x lies in X.\n" +
        "- **Not onto**: name one element of Y whose solved x is outside X.",
      formula: {
        label: "One-one test",
        latex: "f(x_1) = f(x_2) \\;\\Rightarrow\\; x_1 = x_2",
      },
      authoredExample: {
        prompt: "Is \\(f : \\mathbb{N} \\to \\mathbb{N}\\), \\(f(x) = x + 5\\), one-one? Is it onto?",
        steps: [
          "One-one: \\(x_1 + 5 = x_2 + 5\\) gives \\(x_1 = x_2\\). So f is one-one.",
          "Onto: \\(y = x + 5\\) gives \\(x = y - 5\\).",
          "For \\(y = 2\\), \\(x = -3\\), which is not a natural number.",
          "So 2 has no pre-image in N, and f is not onto.",
        ],
        answer: "f is one-one but not onto",
      },
      selfCheckExample: {
        prompt: "Is \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = 6x - 1\\), onto?",
        steps: [
          "For any real y, \\(x = \\dfrac{y + 1}{6}\\) is real.",
          "And \\(f(x) = (y + 1) - 1 = y\\).",
        ],
        answer: "Yes",
      },
      practiceSet: [
        {
          prompt: "Is \\(f : \\mathbb{Z} \\to \\mathbb{Z}\\), \\(f(x) = x - 8\\), onto?",
          answer: "Yes: the pre-image of y is \\(y + 8\\), an integer",
        },
        {
          prompt: "Is \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = |x|\\), one-one?",
          answer: "No: \\(f(-2) = f(2) = 2\\)",
        },
      ],
      pyqExampleId: "aed09793-f0aa-45fd-b28d-4b780a6503e3",
      traps: [
        {
          title: "Same formula, different domain",
          body: "\\(f(x) = 7x\\) from R to R is onto, since \\(x = \\dfrac{y}{7}\\) is real. From Z to Z it is not: \\(x = \\dfrac{1}{7}\\) is not an integer, so 1 has no pre-image. Read the sets before the formula.",
        },
        {
          title: "Choosing 'both' because the rule is a straight line",
          body: "A linear rule is always one-one, so the hurried pick is 'one-one and onto'. Onto still has to be tested in the given co-domain: on N or Z a multiplier other than 1 or \\(-1\\) leaves gaps.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamrf-rational",
      name: "A fraction rule with one point left out",
      intuition:
        "A rule like (ax + b)/(cx + d) breaks where the denominator is zero, so that x is taken out of the domain. It also never reaches one value of y, so that y is taken out of the co-domain. With both points removed the function becomes one-one and onto.",
      definition:
        "- For \\(f(x) = \\dfrac{ax + b}{cx + d}\\), the domain leaves out \\(x = -\\dfrac{d}{c}\\) and the co-domain leaves out \\(y = \\dfrac{a}{c}\\).\n" +
        "- **One-one**: set \\(f(x_1) = f(x_2)\\), cross-multiply, expand both sides fully and cancel to reach \\(x_1 = x_2\\).\n" +
        "- **Onto**: solve \\(y = f(x)\\) for x. This x is real because y is not the left-out value.\n" +
        "- Show that x is not the left-out point of the domain (assuming it is gives a false statement).\n" +
        "- Substitute x back and simplify to \\(f(x) = y\\). Then write: f is one-one and onto.",
      formula: {
        label: "Solving for the pre-image",
        latex: "y = \\frac{ax + b}{cx + d} \\;\\Rightarrow\\; x = \\frac{dy - b}{a - cy}",
      },
      authoredExample: {
        prompt:
          "Let \\(A = \\mathbb{R} - \\{4\\}\\), \\(B = \\mathbb{R} - \\{2\\}\\) and \\(f : A \\to B\\), \\(f(x) = \\dfrac{2x + 1}{x - 4}\\). Is f one-one and onto?",
        steps: [
          "One-one: \\(f(x_1) = f(x_2)\\) gives \\((2x_1 + 1)(x_2 - 4) = (2x_2 + 1)(x_1 - 4)\\).",
          "\\(2x_1x_2 - 8x_1 + x_2 - 4 = 2x_1x_2 - 8x_2 + x_1 - 4\\), so \\(-9x_1 = -9x_2\\) and \\(x_1 = x_2\\).",
          "Onto: for \\(y \\in B\\), \\(y = \\dfrac{2x + 1}{x - 4}\\) gives \\(xy - 4y = 2x + 1\\), so \\(x = \\dfrac{4y + 1}{y - 2}\\), real since \\(y \\ne 2\\).",
          "If \\(\\dfrac{4y + 1}{y - 2} = 4\\), then \\(4y + 1 = 4y - 8\\), that is \\(1 = -8\\), which is false. So \\(x \\ne 4\\) and \\(x \\in A\\).",
          "\\(f(x) = \\dfrac{\\frac{8y + 2 + y - 2}{y - 2}}{\\frac{4y + 1 - 4y + 8}{y - 2}} = \\dfrac{9y}{9} = y\\).",
          "So every y in B has a pre-image, and f is onto.",
        ],
        answer: "f is one-one and onto",
      },
      selfCheckExample: {
        prompt:
          "\\(f(x) = \\dfrac{5x + 2}{x + 6}\\) on \\(\\mathbb{R} - \\{-6\\}\\). Which real number is never an image of f?",
        steps: ["\\(\\dfrac{5x + 2}{x + 6} = 5\\) would give \\(5x + 2 = 5x + 30\\), which is false."],
        answer: "5",
      },
      practiceSet: [
        {
          prompt:
            "\\(f : \\mathbb{R} - \\{-1\\} \\to \\mathbb{R} - \\{1\\}\\), \\(f(x) = \\dfrac{x + 3}{x + 1}\\). Find the element whose image is 2.",
          answer: "\\(x = 1\\), since \\(f(1) = \\dfrac{4}{2} = 2\\)",
        },
        {
          prompt:
            "Is \\(f : \\mathbb{R} - \\{0\\} \\to \\mathbb{R} - \\{0\\}\\), \\(f(x) = \\dfrac{1}{x}\\), one-one and onto?",
          answer: "Yes, both: the pre-image of y is \\(\\dfrac{1}{y}\\), which is never 0",
        },
      ],
      pyqExampleId: "4cef212b-d21a-4f4b-8df6-97271b29d0fb",
      traps: [
        {
          title: "Not checking that x is in the domain",
          body: "After solving \\(x = \\dfrac{4y + 1}{y - 2}\\), a student stops. The 5-mark answer also shows \\(x \\ne 4\\), the point left out of the domain; otherwise the pre-image might not be allowed.",
        },
        {
          title: "Losing a term while cross-multiplying",
          body: "Expand both products in full before cancelling. Writing \\((2x_1 + 1)(x_2 - 4)\\) as \\(2x_1x_2 - 4\\) drops \\(-8x_1 + x_2\\), and then the cancelling no longer gives \\(x_1 = x_2\\).",
        },
      ],
    },
  ],
};
