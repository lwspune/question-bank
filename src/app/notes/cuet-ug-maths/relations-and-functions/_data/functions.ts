import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_RF_FUNCTIONS_NOTE: SubtopicNote = {
  subtopicName: "Functions: One-One, Onto and Invertible",
  title: "Functions: One-One, Onto and Invertible",
  oneLineDefinition:
    "One-one means no two inputs share an output, onto means every element of the codomain is reached, and a function is invertible exactly when it is both.",
  whyItMatters:
    "This page has 5 questions across all four years. Three ask whether a function is one-one and onto (a straight line on the reals, a quadratic on the natural numbers) or which graph is a function at all. One counts the one-one functions between two finite sets, and one tests a function on the natural numbers for all four words: injective, into, surjective, invertible.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmrf-one-one-onto",
      name: "One-one, onto and the vertical line test",
      intuition:
        "A function sends each input to exactly one output. One-one asks the reverse question: can two inputs land on the same output? Onto asks whether anything in the codomain is left unreached. Both answers depend on the sets, not only on the formula: the same rule can be onto the reals and not onto the natural numbers.",
      definition:
        "- A graph is a **function of x** when every vertical line meets it at most once. A circle or a sideways parabola fails.\n" +
        "- **One-one (injective):** \\(f(x_1) = f(x_2) \\Rightarrow x_1 = x_2\\). A strictly increasing or strictly decreasing function is one-one.\n" +
        "- **Onto (surjective):** every y in the codomain equals f(x) for some x in the domain; the range equals the codomain. Otherwise f is **into**.\n" +
        "- **Bijective** = one-one and onto.\n" +
        "- To test onto, solve y = f(x) for x and check that x lands in the domain for every y. On the natural numbers, also check the smallest value f takes: anything below it is never reached.\n" +
        "- An even-power rule such as x² on the reals or integers is many-one, since x and −x give the same output.",
      formula: {
        label: "One-one and onto",
        latex: "f(x_1) = f(x_2) \\Rightarrow x_1 = x_2 \\ (\\text{one-one}), \\qquad \\forall y \\in B\\ \\exists x \\in A : f(x) = y \\ (\\text{onto})",
      },
      authoredExample: {
        prompt: "Is \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = x^2\\) one-one? Is it onto?",
        steps: [
          "\\(f(-2) = f(2) = 4\\): two inputs share an output, so f is not one-one.",
          "\\(x^2 \\ge 0\\), so a negative y such as −1 is never reached: not onto.",
        ],
        answer: "Neither one-one nor onto",
      },
      selfCheckExample: {
        prompt: "Is \\(f : \\mathbb{Z} \\to \\mathbb{Z}\\), \\(f(x) = x + 5\\) one-one and onto?",
        steps: [
          "\\(x_1 + 5 = x_2 + 5\\) gives \\(x_1 = x_2\\): one-one.",
          "Any integer y equals f(y − 5), and y − 5 is an integer: onto.",
        ],
        answer: "Yes, a bijection",
      },
      practiceSet: [
        { prompt: "Is \\(f : \\mathbb{N} \\to \\mathbb{N}\\), f(x) = 2x onto?", answer: "No: odd numbers are never reached" },
        { prompt: "Is the circle x² + y² = 4 the graph of a function of x?", answer: "No: a vertical line through the middle meets it twice" },
        { prompt: "Is \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = x^3\\) one-one?", answer: "Yes: it is strictly increasing" },
      ],
      pyqExampleId: "d3f3f9cf-0b15-415d-a947-cfd25c1ccb47",
      traps: [
        {
          title: "The codomain decides onto",
          body: "The same rule can be onto one set and not another. 2x is onto the reals but not onto the natural numbers. Read the codomain before deciding.",
        },
        {
          title: "Increasing settles one-one",
          body: "To prove one-one, showing f(x + 1) − f(x) > 0 on the natural numbers, or f′ > 0 on an interval, is enough. One counterexample settles 'not one-one'.",
        },
        {
          title: "Many-one is the opposite of one-one",
          body: "Many-one means some two inputs share an output. It is not the opposite of onto: a function can be many-one and onto at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmrf-counting-inverse",
      name: "Counting functions, and when a function has an inverse",
      intuition:
        "Between finite sets you can count functions by choosing an output for each input in turn. One-one functions use up an output at each step, so the choices shrink. A function has an inverse exactly when it can be run backwards without ambiguity: every output comes from one input (one-one) and every element of the codomain is some output (onto).",
      definition:
        "- From a set of m elements to a set of n elements there are \\(n^m\\) functions.\n" +
        "- One-one functions need \\(m \\le n\\); there are \\({}^nP_m = \\dfrac{n!}{(n - m)!}\\) of them, which is also \\({}^nC_m \\times m!\\).\n" +
        "- From an n-element set to itself, one-one, onto and bijective all mean the same thing, and there are n! such functions.\n" +
        "- f is **invertible** if and only if it is a bijection. To find \\(f^{-1}\\), solve y = f(x) for x.\n" +
        "- A function that is its own inverse satisfies f(f(x)) = x for every x.",
      formula: {
        label: "Counting functions",
        latex: "\\#\\text{functions} = n^m, \\qquad \\#\\text{one-one} = {}^nP_m = \\frac{n!}{(n-m)!}, \\qquad \\#\\text{bijections } A \\to A = n!",
        symbols: [
          { symbol: "\\(m\\)", meaning: "number of elements in the domain" },
          { symbol: "\\(n\\)", meaning: "number of elements in the codomain" },
        ],
      },
      authoredExample: {
        prompt: "How many one-one functions are there from a set of 3 elements to a set of 6 elements?",
        steps: [
          "The first element has 6 choices, the second 5, the third 4.",
          "\\({}^6P_3 = 6 \\times 5 \\times 4 = 120\\).",
        ],
        answer: "120",
      },
      selfCheckExample: {
        prompt: "Show that \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = 4x - 7\\) is invertible and find its inverse.",
        steps: [
          "A non-constant straight line is one-one and onto the reals, so f is a bijection.",
          "y = 4x − 7 gives x = (y + 7)/4.",
        ],
        answer: "\\(f^{-1}(y) = \\dfrac{y + 7}{4}\\)",
      },
      practiceSet: [
        { prompt: "How many functions are there from {p, q} to {a, b, c}?", answer: "\\(3^2 = 9\\)" },
        { prompt: "How many bijections are there from a 4-element set to itself?", answer: "4! = 24" },
        { prompt: "Is \\(f : \\mathbb{R} \\to \\mathbb{R}\\), f(x) = x² invertible?", answer: "No: it is not one-one" },
      ],
      pyqExampleId: "91bb99b0-f893-430b-9fee-5f6f20db122f",
      traps: [
        {
          title: "Powers run the other way",
          body: "The number of functions from an m-set to an n-set is n to the power m (each of the m inputs picks one of n outputs), not m to the power n.",
        },
        {
          title: "Permutation, not combination",
          body: "Choosing which outputs to use is a combination, but the outputs also go to particular inputs, so one-one functions number nPm, which is nCm × m!.",
        },
        {
          title: "Invertible needs both",
          body: "A one-one function that misses part of its codomain has no inverse on that codomain. Check onto as well before writing f⁻¹.",
        },
      ],
    },
  ],
};
