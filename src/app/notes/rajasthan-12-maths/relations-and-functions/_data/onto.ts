import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_RF_ONTO_NOTE: SubtopicNote = {
  subtopicName: "One-One and Onto Functions",
  title: "One-One and Onto Functions",
  oneLineDefinition:
    "A function is one-one when no two inputs share an image and onto when every element of the co-domain is an image; the pre-images of a value are all the inputs that land on it.",
  whyItMatters:
    "1 question, a 1-mark part of the 2020 paper, which was set on the old RBSE syllabus: find the pre-images of 8 and of 9 under x² + 5x + 9 on R. No later paper has asked this page on its own, but the one-one and onto tests here decide every question on whether a function has an inverse, which the next page needs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmrf-injsurj",
      name: "One-one, onto and bijective",
      intuition:
        "Think of arrows going from the inputs to the co-domain. One-one: no element of the co-domain receives two arrows. Onto: no element of the co-domain is left without an arrow. A function can pass one test and fail the other.",
      definition:
        "- \\(f : X \\to Y\\) is **one-one** (injective) if \\(f(x_1) = f(x_2)\\) implies \\(x_1 = x_2\\). Otherwise it is **many-one**.\n" +
        "- f is **onto** (surjective) if every y in Y is \\(f(x)\\) for some x in X, that is, when the range of f equals Y.\n" +
        "- f is **bijective** if it is both one-one and onto.\n" +
        "- To show one-one, assume \\(f(x_1) = f(x_2)\\) and work down to \\(x_1 = x_2\\). To show onto, solve \\(y = f(x)\\) for x and check that this x lies in X.\n" +
        "- To show either test fails, one counter-example is enough: two inputs with one image, or one element of Y that is no image.",
      formula: {
        label: "One-one test",
        latex: "f(x_1) = f(x_2) \\;\\Rightarrow\\; x_1 = x_2",
      },
      authoredExample: {
        prompt:
          "Show that \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = 7x - 2\\), is one-one and onto.",
        steps: [
          "One-one: let \\(f(x_1) = f(x_2)\\). Then \\(7x_1 - 2 = 7x_2 - 2\\), so \\(7x_1 = 7x_2\\) and \\(x_1 = x_2\\).",
          "Onto: take any real y and solve \\(y = 7x - 2\\): \\(x = \\dfrac{y + 2}{7}\\), which is a real number.",
          "Check: \\(f\\left(\\dfrac{y + 2}{7}\\right) = (y + 2) - 2 = y\\).",
          "So every real y is an image, and f is onto.",
        ],
        answer: "f is one-one and onto, so it is bijective",
      },
      selfCheckExample: {
        prompt: "Is \\(f : N \\to N\\), \\(f(x) = x + 3\\), onto?",
        steps: [
          "The smallest image is \\(f(1) = 4\\).",
          "So 1, 2 and 3 have no pre-image in N.",
        ],
        answer: "No, f is not onto",
      },
      practiceSet: [
        {
          prompt: "Is \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = x^3\\), one-one?",
          answer: "Yes: \\(x_1^3 = x_2^3\\) gives \\(x_1 = x_2\\) for real numbers",
        },
        {
          prompt:
            "\\(f : \\{1, 2, 3\\} \\to \\{5, 6\\}\\) has \\(f(1) = 5\\), \\(f(2) = 6\\), \\(f(3) = 5\\). Is f one-one? Is it onto?",
          answer: "Not one-one, since \\(f(1) = f(3)\\); onto, since both 5 and 6 are images",
        },
      ],
      traps: [
        {
          title: "Treating onto as automatic",
          body: "Every function has its range inside the co-domain; onto asks for the range to fill the WHOLE co-domain. The rule \\(x + 3\\) is onto from Z to Z but not from N to N.",
        },
        {
          title: "Solving for x and stopping",
          body: "For onto, finding \\(x = \\dfrac{y + 2}{7}\\) is half the work. You must also say that this x lies in the domain; on N a fraction like this is often not a natural number, and then f is not onto.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmrf-preimg",
      name: "Pre-images of a value",
      intuition:
        "To find which inputs give a value k, set the rule equal to k and solve. A many-one function can have two answers, and a value outside the range has none. That is why the answer is written as a set.",
      definition:
        "- For \\(f : X \\to Y\\) and k in Y, \\(f^{-1}(k)\\) here means the **set of pre-images** \\(\\{x \\in X : f(x) = k\\}\\). It does not mean that f has an inverse.\n" +
        "- For a quadratic rule, \\(f(x) = k\\) becomes a quadratic equation. Solve it by factorising or by the formula \\(x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\).\n" +
        "- Two real roots give a set of two elements, equal roots give one element, and a negative discriminant gives the empty set \\(\\phi\\).\n" +
        "- This question was set in 2020 on the old syllabus; the present NCERT book does not use \\(f^{-1}(k)\\) for a function that is not invertible, so give it less time.",
      formula: {
        label: "Set of pre-images",
        latex: "f^{-1}(k) = \\{x \\in X : f(x) = k\\}",
      },
      authoredExample: {
        prompt:
          "\\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = x^2 - 4x + 7\\). Find \\(f^{-1}(3)\\), \\(f^{-1}(7)\\) and \\(f^{-1}(2)\\).",
        steps: [
          "\\(f(x) = 3\\): \\(x^2 - 4x + 4 = 0\\), that is \\((x - 2)^2 = 0\\), so \\(x = 2\\). \\(f^{-1}(3) = \\{2\\}\\).",
          "\\(f(x) = 7\\): \\(x^2 - 4x = 0\\), that is \\(x(x - 4) = 0\\), so \\(x = 0\\) or \\(4\\). \\(f^{-1}(7) = \\{0, 4\\}\\).",
          "\\(f(x) = 2\\): \\(x^2 - 4x + 5 = 0\\); the discriminant is \\(16 - 20 = -4 < 0\\), so there is no real root. \\(f^{-1}(2) = \\phi\\).",
        ],
        answer: "\\(f^{-1}(3) = \\{2\\}\\), \\(f^{-1}(7) = \\{0, 4\\}\\), \\(f^{-1}(2) = \\phi\\)",
      },
      selfCheckExample: {
        prompt: "\\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = x^2 + 1\\). Find \\(f^{-1}(17)\\).",
        steps: ["\\(x^2 + 1 = 17\\) gives \\(x^2 = 16\\)."],
        answer: "\\(\\{-4, 4\\}\\)",
      },
      practiceSet: [
        {
          prompt: "\\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = 2x + 1\\). Find \\(f^{-1}(11)\\).",
          answer: "\\(\\{5\\}\\)",
        },
        {
          prompt: "\\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = x^2\\). Find \\(f^{-1}(-4)\\).",
          answer: "\\(\\phi\\): no real square is negative",
        },
      ],
      pyqExampleId: "3c9d80d4-cae7-4dd6-9ea0-e8399c668d39",
      traps: [
        {
          title: "Giving one root of two",
          body: "\\(x^2 = 25\\) has the roots 5 and \\(-5\\). Writing only 5 loses the mark, because the question asks for every input that lands on the value.",
        },
        {
          title: "Writing \"does not exist\" for no root",
          body: "When the equation has no real root, the set of pre-images is the empty set. Write \\(\\phi\\), not \"no answer\".",
        },
      ],
    },
  ],
};
