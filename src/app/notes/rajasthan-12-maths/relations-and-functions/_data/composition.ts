import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_RF_COMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Composition and Invertible Functions",
  title: "Composition and Invertible Functions",
  oneLineDefinition:
    "The composition g∘f applies f first and then g; it is associative but not commutative, and a function has an inverse exactly when it is one-one and onto.",
  whyItMatters:
    "5 questions, the most of any page: two in 2023 and one each in 2020, 2025 and 2026. Two are the first MCQ of the paper: sin of x squared (2023) and a cube-root function composed with itself (2026). Three are 2-mark proofs: f∘f(x) = x for a fraction (2023 Q4), h∘(g∘f) = (h∘g)∘f (2025 Q4) and, on the old 2020 syllabus, the inverse of g∘f (Q11).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmrf-gof",
      name: "Working out g∘f and f∘g",
      intuition:
        "Read g∘f from right to left: f acts on x first, and g acts on what f gives. So you substitute the whole of f(x) wherever x appears in the rule of g. Swapping the order usually gives a different function.",
      definition:
        "- For \\(f : A \\to B\\) and \\(g : B \\to C\\), the **composition** \\(gof : A \\to C\\) is \\(gof(x) = g(f(x))\\).\n" +
        "- The range of f must lie inside the domain of g, or \\(g(f(x))\\) has no meaning.\n" +
        "- In general \\(gof \\ne fog\\): composition is not commutative.\n" +
        "- \\(fof(x)\\) means \\(f(f(x))\\), the function applied twice. It is not \\([f(x)]^2\\).\n" +
        "- Write one substitution a line: \\(gof(x) = g(f(x)) = g(\\ldots) = \\ldots\\).",
      formula: {
        label: "Composition",
        latex: "(g \\circ f)(x) = g\\big(f(x)\\big)",
      },
      authoredExample: {
        prompt:
          "\\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = 2x - 5\\) and \\(g : \\mathbb{R} \\to \\mathbb{R}\\), \\(g(x) = x^2 + 6\\). Find \\(gof\\) and \\(fog\\), and show that they are not equal.",
        steps: [
          "\\(gof(x) = g(2x - 5) = (2x - 5)^2 + 6 = 4x^2 - 20x + 31\\).",
          "\\(fog(x) = f(x^2 + 6) = 2(x^2 + 6) - 5 = 2x^2 + 7\\).",
          "At \\(x = 0\\): \\(gof(0) = 31\\) but \\(fog(0) = 7\\).",
          "So \\(gof \\ne fog\\).",
        ],
        answer: "\\(gof(x) = 4x^2 - 20x + 31\\), \\(fog(x) = 2x^2 + 7\\), and \\(gof \\ne fog\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x) = x + 5\\) and \\(g(x) = x^4\\) on R. Find \\(fog(x)\\).",
        steps: ["\\(fog(x) = f(g(x)) = f(x^4)\\)."],
        answer: "\\(x^4 + 5\\)",
      },
      practiceSet: [
        {
          prompt: "\\(f(x) = 2x\\) and \\(g(x) = x + 9\\) on R. Find \\(fog(1)\\) and \\(gof(1)\\).",
          answer: "\\(fog(1) = f(10) = 20\\) and \\(gof(1) = g(2) = 11\\)",
        },
        {
          prompt: "\\(f(x) = |x|\\) and \\(g(x) = x - 4\\) on R. Find \\(gof(-1)\\).",
          answer: "\\(gof(-1) = g(1) = -3\\)",
        },
      ],
      pyqExampleId: "574a0d5c-192c-4851-bb4f-c450c10e3f59",
      traps: [
        {
          title: "Putting the power in the wrong place",
          body: "With \\(f(x) = \\cos x\\) and \\(g(x) = x^5\\), \\(fog(x) = \\cos x^5\\) (the angle is raised to the power) but \\(gof(x) = \\cos^5 x\\) (the cosine is raised to the power). The MCQ options are built from exactly this mix-up.",
        },
        {
          title: "Cancelling a square root against a square",
          body: "\\(\\sqrt{x^2} = |x|\\), not x: at \\(x = -6\\) it gives 6. An odd root is different: the cube root of \\(x^3\\) is x for every real x, negative or not.",
        },
        {
          title: "Reading fof as a square",
          body: "\\(fof(x)\\) is \\(f(f(x))\\). For \\(f(x) = x + 8\\), \\(fof(x) = x + 16\\), while \\([f(x)]^2 = x^2 + 16x + 64\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmrf-fofx",
      name: "Showing f∘f(x) = x for a fraction",
      intuition:
        "Put the whole fraction f(x) into f again. Both the new top and the new bottom then have the same denominator, which cancels, and if the function undoes itself you are left with x.",
      definition:
        "- To find \\(fof(x)\\) for \\(f(x) = \\dfrac{ax + b}{cx + d}\\), work out the numerator \\(a f(x) + b\\) and the denominator \\(c f(x) + d\\) **separately**, each over the common denominator \\(cx + d\\).\n" +
        "- The common denominator then cancels from top and bottom.\n" +
        "- When the coefficient of x on top and the constant at the bottom are equal and opposite (\\(d = -a\\)), the result is always x, so f undoes itself and \\(f^{-1} = f\\).\n" +
        "- Keep the excluded value: \\(cx + d \\ne 0\\), so that f(x) is defined.",
      formula: {
        label: "Composing a fraction with itself",
        latex: "(f \\circ f)(x) = \\dfrac{a f(x) + b}{c f(x) + d}",
      },
      authoredExample: {
        prompt:
          "If \\(f(x) = \\dfrac{5x + 2}{3x - 5}\\), \\(x \\ne \\dfrac{5}{3}\\), show that \\((f \\circ f)(x) = x\\).",
        steps: [
          "\\((f \\circ f)(x) = \\dfrac{5 f(x) + 2}{3 f(x) - 5}\\).",
          "Numerator: \\(5 f(x) + 2 = \\dfrac{5(5x + 2) + 2(3x - 5)}{3x - 5} = \\dfrac{25x + 10 + 6x - 10}{3x - 5} = \\dfrac{31x}{3x - 5}\\).",
          "Denominator: \\(3 f(x) - 5 = \\dfrac{3(5x + 2) - 5(3x - 5)}{3x - 5} = \\dfrac{15x + 6 - 15x + 25}{3x - 5} = \\dfrac{31}{3x - 5}\\).",
          "So \\((f \\circ f)(x) = \\dfrac{31x}{31} = x\\).",
        ],
        answer: "\\((f \\circ f)(x) = x\\) for every \\(x \\ne \\dfrac{5}{3}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(f(x) = \\dfrac{x + 1}{x - 1}\\), \\(x \\ne 1\\), find \\((f \\circ f)(x)\\).",
        steps: [
          "\\(f(x) + 1 = \\dfrac{2x}{x - 1}\\) and \\(f(x) - 1 = \\dfrac{2}{x - 1}\\).",
          "Divide the two.",
        ],
        answer: "\\(x\\)",
      },
      practiceSet: [
        {
          prompt: "Show that \\(f(x) = 7 - x\\) on R satisfies \\((f \\circ f)(x) = x\\).",
          answer: "\\(f(f(x)) = 7 - (7 - x) = x\\)",
        },
        {
          prompt: "Find \\((f \\circ f)(x)\\) for \\(f(x) = \\dfrac{1}{x}\\), \\(x \\ne 0\\).",
          answer: "\\(f\\left(\\dfrac{1}{x}\\right) = x\\)",
        },
      ],
      pyqExampleId: "5f83c9ce-69ce-448c-90a8-7debd1bb34ef",
      traps: [
        {
          title: "Dropping the brackets in the numerator",
          body: "In \\(3(5x + 2) - 5(3x - 5)\\) the minus sign multiplies both terms: it is \\(-15x + 25\\), not \\(-15x - 25\\). One slipped sign leaves an x in the denominator and the proof fails.",
        },
        {
          title: "Simplifying top and bottom in one go",
          body: "Work out the numerator and the denominator as two separate lines, each over the same denominator. Mixing them in a single line is where most working goes wrong, and the steps are what carry the marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmrf-assoc",
      name: "Composition is associative",
      intuition:
        "Whichever pair you join first, an input x still goes through f, then g, then h. Both sides end at h(g(f(x))), so the brackets do not matter. The order of the letters still does.",
      definition:
        "- For \\(f : A \\to B\\), \\(g : B \\to C\\) and \\(h : C \\to D\\): \\(h \\circ (g \\circ f) = (h \\circ g) \\circ f\\).\n" +
        "- Proof: \\(\\big(h \\circ (g \\circ f)\\big)(x) = h\\big(g(f(x))\\big)\\) and \\(\\big((h \\circ g) \\circ f\\big)(x) = (h \\circ g)(f(x)) = h\\big(g(f(x))\\big)\\). They agree for every x.\n" +
        "- For given rules, work each side to a formula in x, one composition a line, and say that the two agree for every x in the domain.\n" +
        "- The present NCERT book defines composition but does not prove this law; the 2025 paper asked it, so learn the two-line proof above.",
      formula: {
        label: "Associative law",
        latex: "h \\circ (g \\circ f) = (h \\circ g) \\circ f",
      },
      authoredExample: {
        prompt:
          "\\(f(x) = x + 1\\), \\(g(x) = x^2\\) and \\(h(x) = 5x\\) on R. Verify that \\(h \\circ (g \\circ f) = (h \\circ g) \\circ f\\).",
        steps: [
          "\\((g \\circ f)(x) = g(x + 1) = (x + 1)^2\\), so \\(\\big(h \\circ (g \\circ f)\\big)(x) = 5(x + 1)^2\\).",
          "\\((h \\circ g)(x) = h(x^2) = 5x^2\\), so \\(\\big((h \\circ g) \\circ f\\big)(x) = (h \\circ g)(x + 1) = 5(x + 1)^2\\).",
          "The two sides agree for every real x.",
        ],
        answer: "Both sides equal \\(5(x + 1)^2\\), so \\(h \\circ (g \\circ f) = (h \\circ g) \\circ f\\)",
      },
      selfCheckExample: {
        prompt:
          "\\(f(x) = x + 7\\), \\(g(x) = x^2\\) and \\(h(x) = x - 10\\) on R. Find \\(\\big((h \\circ g) \\circ f\\big)(-5)\\).",
        steps: ["\\(f(-5) = 2\\), \\(g(2) = 4\\), \\(h(4) = -6\\)."],
        answer: "\\(-6\\)",
      },
      practiceSet: [
        {
          prompt: "\\(f(x) = x + 1\\) and \\(g(x) = 5x\\) on R. Is \\(f \\circ g = g \\circ f\\)?",
          answer: "No: \\((f \\circ g)(x) = 5x + 1\\) but \\((g \\circ f)(x) = 5x + 5\\)",
        },
        {
          prompt:
            "\\(f(x) = x + 9\\), \\(g(x) = \\sqrt{x}\\) for \\(x \\ge 0\\), and \\(h(x) = x - 1\\). Find \\(\\big(h \\circ (g \\circ f)\\big)(0)\\).",
          answer: "\\(f(0) = 9\\), \\(g(9) = 3\\), \\(h(3) = 2\\), so the answer is 2",
        },
      ],
      pyqExampleId: "989e3774-7cf0-4d5c-a5a7-95435de7745c",
      traps: [
        {
          title: "Associative read as commutative",
          body: "The law moves the brackets, never the letters. \\(h \\circ (g \\circ f) = (h \\circ g) \\circ f\\) is always true, but \\(g \\circ f\\) and \\(f \\circ g\\) are usually different functions.",
        },
        {
          title: "Checking one value of x",
          body: "Showing that both sides give the same number at one x is not a proof. Work each side to a formula in x and say that the two agree for every x in the domain.",
        },
        {
          title: "A co-domain the values cannot fit",
          body: "Each function must send its values into the set the next one starts from. The sine of a natural number lies between \\(-1\\) and 1 and is not a natural number, so a sine function must be taken into R, not into N.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmrf-invgof",
      name: "Invertible functions and the inverse of g∘f",
      intuition:
        "An inverse walks every image back to the one input it came from. To undo f and then g, you must undo the LAST step first: take off g, then take off f. That is why the order flips.",
      definition:
        "- \\(f : X \\to Y\\) is **invertible** if there is \\(g : Y \\to X\\) with \\(gof = I_X\\) and \\(fog = I_Y\\). Then g is the inverse of f, written \\(f^{-1}\\).\n" +
        "- f is invertible exactly when f is one-one and onto.\n" +
        "- To find \\(f^{-1}\\): write \\(y = f(x)\\), solve for x in terms of y, and check both compositions.\n" +
        "- If \\(f : X \\to Y\\) and \\(g : Y \\to Z\\) are both invertible, then \\((gof)^{-1} = f^{-1}og^{-1}\\).\n" +
        "- Proof outline: \\((gof)o(f^{-1}og^{-1}) = go(fof^{-1})og^{-1} = goI_Yog^{-1} = gog^{-1} = I_Z\\), and in the same way \\((f^{-1}og^{-1})o(gof) = I_X\\).\n" +
        "- This last result was asked on the old 2020 syllabus; the present NCERT book keeps the definition of an invertible function but not this theorem, so give it less time.",
      formula: {
        label: "Inverse of a composite",
        latex: "(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}",
      },
      authoredExample: {
        prompt:
          "\\(f(x) = x + 4\\) and \\(g(x) = 3x\\) on R. Find \\((g \\circ f)^{-1}\\) and check that it equals \\(f^{-1} \\circ g^{-1}\\).",
        steps: [
          "\\((g \\circ f)(x) = g(x + 4) = 3x + 12\\). Put \\(y = 3x + 12\\): \\(x = \\dfrac{y - 12}{3}\\), so \\((g \\circ f)^{-1}(y) = \\dfrac{y - 12}{3}\\).",
          "\\(f^{-1}(y) = y - 4\\) and \\(g^{-1}(y) = \\dfrac{y}{3}\\).",
          "\\((f^{-1} \\circ g^{-1})(y) = f^{-1}\\left(\\dfrac{y}{3}\\right) = \\dfrac{y}{3} - 4 = \\dfrac{y - 12}{3}\\).",
          "The two agree for every real y.",
        ],
        answer: "\\((g \\circ f)^{-1}(y) = \\dfrac{y - 12}{3} = (f^{-1} \\circ g^{-1})(y)\\)",
      },
      selfCheckExample: {
        prompt:
          "\\(f(x) = x - 1\\) and \\(g(x) = 5x\\) on R. Find \\((g \\circ f)^{-1}(10)\\).",
        steps: [
          "Use \\(f^{-1} \\circ g^{-1}\\): \\(g^{-1}(10) = 2\\), then \\(f^{-1}(2) = 2 + 1\\).",
        ],
        answer: "\\(3\\)",
      },
      practiceSet: [
        {
          prompt: "Find the inverse of \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = 4x - 7\\).",
          answer: "\\(f^{-1}(x) = \\dfrac{x + 7}{4}\\)",
        },
        {
          prompt: "Is \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = x^3\\), invertible? If so, find its inverse.",
          answer: "Yes, it is one-one and onto; \\(f^{-1}(x) = x^{1/3}\\), the real cube root",
        },
      ],
      pyqExampleId: "49b9233f-3ea1-48e6-b743-4c426820c71d",
      traps: [
        {
          title: "Keeping the order when inverting",
          body: "\\((g \\circ f)^{-1}\\) is \\(f^{-1} \\circ g^{-1}\\), with the order reversed. Writing \\(g^{-1} \\circ f^{-1}\\) undoes the first step first, which is the wrong way round.",
        },
        {
          title: "Reading the inverse as a reciprocal",
          body: "\\(f^{-1}(x)\\) undoes f; it is not \\(\\dfrac{1}{f(x)}\\). For \\(f(x) = 4x - 7\\), \\(f^{-1}(x) = \\dfrac{x + 7}{4}\\), while \\(\\dfrac{1}{f(x)} = \\dfrac{1}{4x - 7}\\).",
        },
        {
          title: "Checking only one composition",
          body: "An inverse needs both \\(gof = I_X\\) and \\(fog = I_Y\\). The proof of \\((gof)^{-1} = f^{-1}og^{-1}\\) must show both products give the identity, one line each.",
        },
      ],
    },
  ],
};
