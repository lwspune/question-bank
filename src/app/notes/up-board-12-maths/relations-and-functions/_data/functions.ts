import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_RF_FUNCTIONS_NOTE: SubtopicNote = {
  subtopicName: "One-One and Onto Functions",
  title: "One-One and Onto Functions",
  oneLineDefinition:
    "A function is one-one when different inputs give different outputs, and onto when its range is the whole codomain; a function that is both is a bijection.",
  whyItMatters:
    "32 questions, the biggest page of the chapter: 8 in 2023, 6 in 2024 and 9 each in 2025 and 2026. Most are MCQs naming a function such as 3x, 3x + 5, |x|, [x], x² on N or x³ on Z and asking whether it is one-one, onto, both or neither; the modulus function from R to R⁺ alone came 3 times. Counting questions ask the number of functions from a 3-element set (2024, 2026) or the number of bijections (2024). The longer proofs are pieces and sums: the function on N with f(1) = f(2) = 1 in 2023 and 2025, x/(1 + |x|) in 2025 and 2x/(1 + |x|) in 2026, and sin x + cos x on [0, π/2] three times.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmrf-function",
      name: "When a relation is a function, and counting functions",
      intuition:
        "A function is a relation that answers one question for every input, \"where does this go?\", with exactly one answer. An input left out, or an input sent to two places, breaks it. Counting functions is then simple: each input picks one of the n outputs, independently.",
      definition:
        "- A relation f from X to Y is a **function** if every element of X has **exactly one** image in Y. Two pairs with the same first element, or an element of X with no pair, make it not a function.\n" +
        "- \\(f(X)\\), the set of images, is the **range**; it is always a subset of the codomain Y.\n" +
        "- **Number of functions** from a set of m elements to a set of n elements: \\(n^{m}\\).\n" +
        "- **Number of bijections** between two sets of n elements each: \\(n!\\) (none if the sizes differ).\n" +
        "- On a **finite** set, a function from the set to itself is one-one exactly when it is onto.",
      formula: {
        label: "Counting functions",
        latex: "n(X) = m,\\ n(Y) = n \\;\\Rightarrow\\; \\text{functions} = n^{m}; \\qquad n(X) = n(Y) = n \\;\\Rightarrow\\; \\text{bijections} = n!",
      },
      authoredExample: {
        prompt: "A has 2 elements and B has 4. How many functions are there from A to B? How many bijections from B to B?",
        steps: [
          "Each of the 2 elements of A has 4 choices: \\(4^{2} = 16\\) functions.",
          "A bijection of a 4-element set to itself: \\(4! = 24\\).",
        ],
        answer: "16 functions; 24 bijections",
      },
      selfCheckExample: {
        prompt: "X = {p, q, r}, Y = {1, 2}. Is f = {(p, 1), (q, 2), (q, 1), (r, 2)} a function from X to Y?",
        steps: ["q has two images, 2 and 1."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "How many functions are there from a 4-element set to a 2-element set?", answer: "2⁴ = 16" },
        { prompt: "A = {1, 2}, B = {5, 6, 7}, f = {(1, 6), (2, 6)}. Is f one-one? What is its range?", answer: "Not one-one; range {6}" },
        { prompt: "How many bijections are there from a 3-element set to a 4-element set?", answer: "None: the sizes differ" },
      ],
      pyqExampleId: "48bd5508-bd2e-473b-bdca-be6a891ed2d0",
      traps: [
        {
          title: "n^m the wrong way round",
          body: "The base is the number of possible OUTPUTS, the power the number of INPUTS. From a 3-set to a 2-set there are 2³ = 8 functions, not 3² = 9.",
        },
        {
          title: "Two images hidden in a list",
          body: "Scan the first elements of the pairs. If any element of X appears twice, or not at all, the list is not a function.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmrf-tests",
      name: "Proving a function one-one and onto",
      intuition:
        "One-one asks whether you can go backwards uniquely: equal outputs must come from equal inputs. Onto asks whether every target is hit: solve y = f(x) for x and check that the x you find is allowed. A straight-line function on R passes both; the same formula on N or Z often fails onto because the x you need is not a whole number.",
      definition:
        "- **One-one (injective):** \\(f(x_1) = f(x_2) \\Rightarrow x_1 = x_2\\). To disprove, find \\(x_1 \\ne x_2\\) with equal images (then f is **many-one**).\n" +
        "- **Onto (surjective):** for every y in Y there is an x in X with \\(f(x) = y\\). Solve \\(y = f(x)\\) and check the x lies in X.\n" +
        "- **Bijective:** one-one and onto.\n" +
        "- \\(f(x) = ax + b\\) with \\(a \\ne 0\\) on R to R is a bijection.\n" +
        "- The **same formula on N or Z** can fail onto: \\(x^2\\) on N misses 2, \\(x^3\\) on Z misses 2, both are one-one.\n" +
        "- \\(e^{x}\\) is one-one because it is strictly increasing.",
      formula: {
        label: "One-one and onto",
        latex: "f(x_1) = f(x_2) \\Rightarrow x_1 = x_2; \\qquad \\forall\\, y \\in Y\\ \\exists\\, x \\in X : f(x) = y",
      },
      authoredExample: {
        prompt: "Show that \\(f : R \\to R\\), \\(f(x) = 7x - 4\\), is one-one and onto.",
        steps: [
          "One-one: \\(7x_1 - 4 = 7x_2 - 4 \\Rightarrow x_1 = x_2\\).",
          "Onto: for any real y, \\(x = \\dfrac{y + 4}{7}\\) is real and \\(f(x) = y\\).",
        ],
        answer: "f is a bijection",
      },
      selfCheckExample: {
        prompt: "Is \\(f : N \\to N\\), \\(f(x) = 2x\\), onto?",
        steps: ["Odd numbers are never images: \\(2x = 3\\) has no natural solution."],
        answer: "No (it is one-one but not onto)",
      },
      practiceSet: [
        { prompt: "Is f : Z → Z, f(x) = x + 9, a bijection?", answer: "Yes: one-one, and x = y − 9 is an integer for every integer y" },
        { prompt: "Is f : R → R, f(x) = x³, onto?", answer: "Yes: x = ∛y is real for every real y" },
      ],
      pyqExampleId: "6a19b67d-a633-4c34-9642-c186b8a63388",
      traps: [
        {
          title: "Ignoring the domain when testing onto",
          body: "Solving y = f(x) is only half the work. The x you get must lie in the domain: (y − 3)/2 is not a natural number for every natural y.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmrf-range",
      name: "The range decides onto",
      intuition:
        "Onto is a statement about the codomain written after the arrow. Work out what values the function can actually take; if that set equals the codomain it is onto, if it falls short it is into. Even powers, the modulus and the greatest integer all squash values together, so they are many-one.",
      definition:
        "- \\(f : X \\to Y\\) is onto exactly when **range of f = Y**.\n" +
        "- Useful ranges on R: \\(\\sin x\\) and \\(\\cos x\\): \\([-1, 1]\\); \\(x^2\\): \\([0, \\infty)\\); \\(x^2 + k\\): \\([k, \\infty)\\); \\(|x|\\): \\([0, \\infty)\\); \\([x]\\): the integers Z.\n" +
        "- These are all **many-one** on R, since x and −x (or 1.2 and 1.7 for \\([x]\\)) share an image.\n" +
        "- Whether they are onto depends on the codomain: \\(|x|\\) from R to \\(R^{+} \\cup \\{0\\}\\) is onto, but to R it is not.\n" +
        "- \\(\\dfrac{1}{x}\\) from \\(R^{*}\\) to \\(R^{*}\\) (non-zero reals) is one-one and onto.",
      formula: {
        label: "Onto test with the range",
        latex: "f : X \\to Y \\text{ is onto} \\iff \\text{Range of } f = Y",
      },
      authoredExample: {
        prompt: "Is \\(f : R \\to R\\), \\(f(x) = 1 + x^2\\), one-one? Onto?",
        steps: [
          "\\(f(2) = f(-2) = 5\\), so f is many-one.",
          "\\(x^2 \\ge 0\\), so the range is \\([1, \\infty)\\), not all of R: not onto.",
        ],
        answer: "Neither one-one nor onto",
      },
      selfCheckExample: {
        prompt: "What is the range of \\(f(x) = \\cos x\\) on R?",
        steps: ["\\(\\cos x\\) takes every value from −1 to 1 and no other."],
        answer: "[−1, 1]",
      },
      practiceSet: [
        { prompt: "Is the greatest integer function from R to R one-one?", answer: "No: [1.2] = [1.9] = 1" },
        { prompt: "What is the range of f(x) = x² − 4 on R?", answer: "[−4, ∞)" },
      ],
      pyqExampleId: "041be4ca-ea8c-4ba7-888c-b16b5b2c7606",
      traps: [
        {
          title: "Calling |x| onto without reading the codomain",
          body: "|x| is onto when the codomain is the non-negative reals and into when it is R. The arrow decides the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmrf-pieces",
      name: "Functions in pieces, with a modulus, and sums",
      intuition:
        "When a function changes formula, or carries |x|, split into cases. Inside each case it is an ordinary function; the work is the cross case, an input from one piece against one from another, which is usually settled by sign. For a sum f + g, being one-one is not inherited: two one-one functions can add up to one that repeats.",
      definition:
        "- **Pieces on N:** check one-one by finding two inputs with the same image; check onto by finding an input for each output.\n" +
        "- **Modulus:** write \\(\\dfrac{x}{1 + |x|}\\) as \\(\\dfrac{x}{1 + x}\\) for \\(x \\ge 0\\) and \\(\\dfrac{x}{1 - x}\\) for \\(x < 0\\). The image has the same sign as x, so inputs of opposite signs never share an image; within each case the equation gives \\(x_1 = x_2\\).\n" +
        "- For onto, solve each case for x and check it lands in the right case.\n" +
        "- **Sum of functions:** \\((f + g)(x) = f(x) + g(x)\\). It is not one-one if two inputs give the same sum, even when f and g are each one-one.\n" +
        "- On \\([0, \\tfrac{\\pi}{2}]\\), \\(\\sin x\\) increases and \\(\\cos x\\) decreases, so each is one-one, but \\(\\sin x + \\cos x\\) takes the value 1 at both ends.",
      formula: {
        label: "Case split for a modulus",
        latex: "\\frac{x}{1 + |x|} = \\begin{cases} \\dfrac{x}{1 + x}, & x \\ge 0 \\\\[2mm] \\dfrac{x}{1 - x}, & x < 0 \\end{cases}",
      },
      authoredExample: {
        prompt: "Show that \\(f : R \\to R\\), \\(f(x) = x|x|\\), is one-one and onto.",
        steps: [
          "\\(f(x) = x^2\\) for \\(x \\ge 0\\) and \\(-x^2\\) for \\(x < 0\\); the image has the sign of x.",
          "Same sign: \\(x_1^2 = x_2^2\\) with equal signs gives \\(x_1 = x_2\\). Opposite signs give images of opposite sign, never equal. So one-one.",
          "Onto: for \\(y \\ge 0\\) take \\(x = \\sqrt{y}\\); for \\(y < 0\\) take \\(x = -\\sqrt{-y}\\).",
        ],
        answer: "f is a bijection",
      },
      selfCheckExample: {
        prompt: "f(x) = x and g(x) = −x on R are both one-one. Is f + g one-one?",
        steps: ["\\((f + g)(x) = 0\\) for every x, so all inputs share one image."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "f : N → N, f(n) = n + 1 for odd n and n − 1 for even n. Is f one-one and onto?", answer: "Yes: it swaps 1↔2, 3↔4, …" },
        { prompt: "Find two points of [0, π/2] where sin x + cos x takes the same value.", answer: "x = 0 and x = π/2 (both give 1)" },
      ],
      pyqExampleId: "f30d3a83-69f7-484c-84dd-ad1c88c142ee",
      traps: [
        {
          title: "Skipping the cross case",
          body: "Showing each piece is one-one is not enough. Also show an input from one piece cannot share an image with one from the other, usually by sign.",
        },
        {
          title: "f + g one-one because f and g are",
          body: "Sums do not keep one-one. Look for two inputs with the same sum; ends of the interval are a good first try.",
        },
      ],
    },
  ],
};
