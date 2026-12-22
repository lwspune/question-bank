import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_AD_MAXIMA_NOTE: SubtopicNote = {
  subtopicName: "Maxima and Minima",
  title: "Maxima and Minima",
  oneLineDefinition:
    "A maximum or minimum value is the greatest or least value a function takes; some can be read from bounds, and the rest are found from the critical points and a derivative test.",
  whyItMatters:
    "7 questions, the most in this chapter, with at least one in every paper. Three are 3-mark answers on two positive numbers: x + y = 60 with xy³ as large as possible (2024, and again in 2025), and two numbers with sum 24 and the largest product (2026 Exam 2). Four are 1-mark parts: the maximum of x on the open interval (1, 2) (2024 MCQ), the minimum of |x| on R (2026 Exam 1 MCQ), the point of inflection of x³ on [−1, 1] (2026 Exam 1 blank) and the maximum of |sin 4x + 1| (2026 Exam 2 blank).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamad-bounds",
      name: "Greatest and least values read from bounds",
      intuition:
        "Some functions show their extreme values without any derivative. A sine or cosine stays between −1 and 1, and a modulus is never negative, so start from those bounds and build up to the function asked.",
      definition:
        "- f has a **maximum value** \\(f(c)\\) on I if \\(f(c) \\ge f(x)\\) for all x in I, and a **minimum value** \\(f(c)\\) if \\(f(c) \\le f(x)\\) for all x in I.\n" +
        "- \\(-1 \\le \\sin kx \\le 1\\) and \\(-1 \\le \\cos kx \\le 1\\) for every k: the number k changes how fast the graph waves, not how high it goes.\n" +
        "- \\(|x| \\ge 0\\) for every real x, with \\(|0| = 0\\). So on R, \\(|x|\\) has minimum value 0 and no maximum value.\n" +
        "- **A modulus of a bounded expression:** find the range of the inside first, then take the modulus of each end. If the inside is never negative, the modulus changes nothing.\n" +
        "- **An open interval:** \\(f(x) = x\\) on \\((a, b)\\) comes as close to b as we like but never reaches it, so it has no maximum value (and no minimum value).",
      formula: {
        label: "Bounds of sine and cosine",
        latex: "-1 \\le \\sin kx \\le 1, \\qquad -1 \\le \\cos kx \\le 1",
      },
      authoredExample: {
        prompt: "Find the maximum and minimum values of \\(f(x) = |\\cos 3x - 2|\\), \\(x \\in \\mathbb{R}\\).",
        steps: [
          "\\(-1 \\le \\cos 3x \\le 1\\), so \\(-3 \\le \\cos 3x - 2 \\le -1\\).",
          "The inside is always negative, so \\(|\\cos 3x - 2| = 2 - \\cos 3x\\), which lies between 1 and 3.",
          "Maximum 3 when \\(\\cos 3x = -1\\); minimum 1 when \\(\\cos 3x = 1\\).",
        ],
        answer: "Maximum value 3, minimum value 1",
      },
      selfCheckExample: {
        prompt: "Find the minimum value of \\(g(x) = |x - 7| + 2\\), \\(x \\in \\mathbb{R}\\).",
        steps: ["\\(|x - 7| \\ge 0\\), so \\(g(x) \\ge 2\\), with equality at \\(x = 7\\)."],
        answer: "2, at \\(x = 7\\)",
      },
      practiceSet: [
        { prompt: "Find the maximum and minimum values of \\(\\sin 2x + 5\\), \\(x \\in \\mathbb{R}\\).", answer: "Maximum 6, minimum 4" },
        { prompt: "Does \\(f(x) = 3x\\), \\(x \\in (0, 5)\\), have a maximum value?", answer: "No: its values come close to 15 but x = 5 is not in the interval" },
      ],
      pyqExampleId: "c5bd2d45-d619-4c80-bce6-c26db31acd22",
      traps: [
        {
          title: "A maximum on an open interval",
          body: "On \\((0, 3)\\), \\(x^2\\) stays below 9 but never equals 9, so it has no maximum value. Choosing the end value 9 is the hurried pick; the option \"does not have a maximum value\" is right.",
        },
        {
          title: "The inside of a modulus",
          body: "\\(\\sin x - 3\\) lies between \\(-4\\) and \\(-2\\), so \\(|\\sin x - 3|\\) lies between 2 and 4. Its maximum is 4, at \\(\\sin x = -1\\), not at \\(\\sin x = 1\\).",
        },
        {
          title: "The value or the point",
          body: "For \\(|x - 6|\\) the minimum value is 0 and the point of minimum is \\(x = 6\\). A blank asking for the value wants 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamad-flat",
      name: "Critical points, the first derivative test and the point of inflection",
      intuition:
        "A hilltop or a valley floor can only sit where the graph is flat or has a corner. Find those points, then watch the sign of f′ as x passes through each one: plus to minus is a hilltop, minus to plus a valley, and no change is neither.",
      definition:
        "- **Critical point:** a point c in the domain where \\(f'(c) = 0\\) or f is not differentiable.\n" +
        "- If f has a local maximum or local minimum at c, then \\(f'(c) = 0\\) or f is not differentiable at c. The converse is false.\n" +
        "- **First derivative test** at a critical point c, as x increases through c:\n" +
        "- \\(f'\\) changes from positive to negative: c is a point of **local maximum**.\n" +
        "- \\(f'\\) changes from negative to positive: c is a point of **local minimum**.\n" +
        "- \\(f'\\) does not change sign: c is neither. Such a point is called a **point of inflection**.",
      formula: {
        label: "Critical point",
        latex: "f'(c) = 0 \\quad \\text{or} \\quad f \\text{ is not differentiable at } c",
      },
      authoredExample: {
        prompt: "Find the points of local maximum and local minimum of \\(f(x) = x^3 - 12x + 4\\) by the first derivative test, and the local values.",
        steps: [
          "\\(f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)\\), zero at \\(x = -2\\) and \\(x = 2\\).",
          "At \\(x = -2\\): f′ goes from positive (left) to negative (right), so a local maximum, \\(f(-2) = -8 + 24 + 4 = 20\\).",
          "At \\(x = 2\\): f′ goes from negative to positive, so a local minimum, \\(f(2) = 8 - 24 + 4 = -12\\).",
        ],
        answer: "Local maximum value 20 at \\(x = -2\\); local minimum value \\(-12\\) at \\(x = 2\\)",
      },
      selfCheckExample: {
        prompt: "Find the critical point of \\(f(x) = x^2 - 8x + 5\\) and decide its kind by the first derivative test.",
        steps: [
          "\\(f'(x) = 2x - 8\\), zero at \\(x = 4\\).",
          "f′ is negative for \\(x < 4\\) and positive for \\(x > 4\\): a local minimum, \\(f(4) = 16 - 32 + 5 = -11\\).",
        ],
        answer: "\\(x = 4\\), a point of local minimum (value \\(-11\\))",
      },
      practiceSet: [
        { prompt: "Find the critical point of \\(f(x) = |x + 4|\\) and say what kind of point it is.", answer: "\\(x = -4\\), where f is not differentiable; f′ is \\(-1\\) to the left and \\(+1\\) to the right, so a local minimum" },
        {
          prompt: "If \\(f'(x) = (x - 1)^2(x - 5)\\), which of \\(x = 1\\) and \\(x = 5\\) is a point of local minimum?",
          answer: "\\(x = 5\\): f′ goes from negative to positive there. At \\(x = 1\\), f′ is negative on both sides, so it is a point of inflection",
        },
      ],
      pyqExampleId: "8e592144-a8a3-4096-9acc-685bee417a98",
      traps: [
        {
          title: "A zero slope is not always a hilltop",
          body: "\\(f(x) = x^5 + 6\\) has \\(f'(x) = 5x^4\\), zero at \\(x = 0\\), but \\(f'\\) is positive on both sides. The graph keeps rising: no maximum or minimum there.",
        },
        {
          title: "Forgetting the corners",
          body: "\\(|x - 2|\\) has no derivative at \\(x = 2\\), yet that is where its least value sits. Searching only for \\(f'(c) = 0\\) misses such a point: a place where f is not differentiable is a critical point too.",
        },
        {
          title: "Answering a blank from the bracket",
          body: "A Part A blank gives a bracket of numbers to choose from. The answer is a value of x (or of f) from that list, written as a number: a word such as \"origin\" does not match the bracket.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamad-twonumbers",
      name: "Two numbers with a fixed sum: the second derivative test",
      intuition:
        "When two numbers must add to a fixed total, choosing one fixes the other. Write the quantity to be made largest in terms of one number, differentiate, and use the second derivative to show the point found is a maximum.",
      definition:
        "- **Second derivative test:** let \\(f'(c) = 0\\) and f be twice differentiable at c.\n" +
        "- \\(f''(c) < 0\\): c is a point of local maximum. \\(f''(c) > 0\\): c is a point of local minimum.\n" +
        "- \\(f''(c) = 0\\): this test gives no answer, so use the sign change of f′ instead.\n" +
        "- **Steps for x + y = k:** put \\(x = k - y\\) (or \\(y = k - x\\)); write the quantity S in one variable; solve \\(S' = 0\\), keeping only roots that make both numbers positive; check the sign of \\(S''\\); write both numbers.",
      formula: {
        label: "Second derivative test",
        latex: "f'(c) = 0:\\quad f''(c) < 0 \\Rightarrow \\text{local maximum}, \\qquad f''(c) > 0 \\Rightarrow \\text{local minimum}",
      },
      authoredExample: {
        prompt: "Find two positive numbers x and y such that \\(x + y = 30\\) and \\(x^2 y\\) is maximum.",
        steps: [
          "\\(y = 30 - x\\), so \\(S = x^2(30 - x) = 30x^2 - x^3\\), with \\(0 < x < 30\\).",
          "\\(S' = 60x - 3x^2 = 3x(20 - x)\\). Since \\(x > 0\\), \\(S' = 0\\) gives \\(x = 20\\).",
          "\\(S'' = 60 - 6x\\), and at \\(x = 20\\), \\(S'' = 60 - 120 = -60 < 0\\): a maximum.",
          "\\(x = 20\\), \\(y = 30 - 20 = 10\\).",
        ],
        answer: "\\(x = 20\\), \\(y = 10\\) (greatest value of \\(x^2 y\\) is 4000)",
      },
      selfCheckExample: {
        prompt: "Find two positive numbers whose sum is 16 and the sum of whose squares is least.",
        steps: [
          "\\(S = x^2 + (16 - x)^2\\), so \\(S' = 2x - 2(16 - x) = 4x - 32 = 0\\) gives \\(x = 8\\).",
          "\\(S'' = 4 > 0\\): a minimum.",
        ],
        answer: "8 and 8 (least sum of squares 128)",
      },
      practiceSet: [
        { prompt: "Find two positive numbers x and y such that \\(x + y = 45\\) and \\(xy^2\\) is maximum.", answer: "\\(P = (45 - y)y^2\\), \\(P' = 3y(30 - y) = 0\\) gives \\(y = 30\\), \\(P'' = 90 - 6y = -90 < 0\\): \\(x = 15\\), \\(y = 30\\)" },
        { prompt: "Find two positive numbers whose product is 49 and whose sum is least.", answer: "\\(S = x + \\dfrac{49}{x}\\), \\(S' = 1 - \\dfrac{49}{x^2} = 0\\) at \\(x = 7\\), \\(S'' = \\dfrac{98}{x^3} > 0\\): 7 and 7" },
      ],
      pyqExampleId: "704eb774-9270-41de-8be5-c6088d1375e7",
      traps: [
        {
          title: "Two variables left in",
          body: "Differentiating \\(xy^2\\) as if y were a constant is wrong: y changes with x. Put \\(y = k - x\\) first so that the quantity has one variable.",
        },
        {
          title: "Keeping a root that is not allowed",
          body: "\\(S' = 3x(20 - x) = 0\\) also gives \\(x = 0\\), but the numbers must be positive. Say why you drop it in one line.",
        },
        {
          title: "Stopping at x",
          body: "The question asks for two numbers. End with both, for example \\(x = 20\\) and \\(y = 10\\); the last mark of a 3-mark answer is for this line.",
        },
        {
          title: "Reading f″ the wrong way",
          body: "A negative second derivative means a maximum and a positive one a minimum. For \\(S = 30x^2 - x^3\\), \\(S''(20) = -60\\) confirms the maximum.",
        },
      ],
    },
  ],
};
