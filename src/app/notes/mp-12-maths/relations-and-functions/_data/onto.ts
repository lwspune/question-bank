import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_RF_ONTO_NOTE: SubtopicNote = {
  subtopicName: "One-One and Onto Functions",
  title: "One-One and Onto Functions",
  oneLineDefinition:
    "A function is one-one when different inputs always give different images, and onto when every element of the co-domain is an image; a function that is both is bijective.",
  whyItMatters:
    "10 questions, the most of any page: 3 in 2023, 3 in 2024, 2 in 2025 and 2 in 2026. Three are the first MCQ of the paper (5x and 3x on R in 2023 and 2025, x squared on R in 2024), and three are true or false on the definitions: onto means the range is the co-domain (2023, 2026) and the one-one test (2024). The four 2-mark answers show that a listed function is one-one (asked in 2023 and again in 2025), that a one-one function from a three-element set to itself is onto (2024), and that 3x on N is one-one but not onto (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmrf-oneone",
      name: "One-one and onto: the two definitions",
      intuition:
        "One-one asks: do two different inputs ever land on the same image? Onto asks: is any element of the co-domain left with no input landing on it? They are separate questions, and a function can pass one and fail the other.",
      definition:
        "- \\(f : X \\to Y\\) is **one-one** (injective) if distinct elements of X have distinct images: \\(f(x_1) = f(x_2)\\) implies \\(x_1 = x_2\\). Otherwise f is **many-one**.\n" +
        "- f is **onto** (surjective) if every element of Y is the image of some element of X. So f is onto exactly when the range of f equals Y.\n" +
        "- f is **bijective** if it is both one-one and onto.\n" +
        "- For a function given as a list of pairs, read off the images: all different means one-one; every element of Y used means onto.\n" +
        "- For a finite set X, a function \\(f : X \\to X\\) is one-one exactly when it is onto.",
      formula: {
        label: "One-one test",
        latex: "f(x_1) = f(x_2) \\;\\Rightarrow\\; x_1 = x_2",
      },
      authoredExample: {
        prompt: "\\(f : \\{a, b, c, d\\} \\to \\{a, b, c, d\\}\\) is an onto function. Show that f is one-one.",
        steps: [
          "f is onto, so each of a, b, c, d is the image of some element.",
          "So the range of f has 4 elements.",
          "There are only 4 inputs. If two of them had the same image, the range would have at most 3 elements.",
          "So the images \\(f(a), f(b), f(c), f(d)\\) are all different, and f is one-one.",
        ],
        answer: "f is one-one",
      },
      selfCheckExample: {
        prompt:
          "True or false: if \\(f : X \\to Y\\) is onto, some element of Y may have no pre-image.",
        steps: ["Onto means every element of Y is an image."],
        answer: "False",
      },
      practiceSet: [
        {
          prompt: "Can a function from \\(\\{p, q\\}\\) to \\(\\{r, s, t\\}\\) be onto?",
          answer: "No: two inputs give at most two images, so one element of the co-domain is always left",
        },
        {
          prompt:
            "\\(f : \\{p, q, r\\} \\to \\{p, q, r\\}\\) is given by \\(f(p) = q\\), \\(f(q) = q\\), \\(f(r) = p\\). Is f one-one? Is it onto?",
          answer: "Neither: \\(f(p) = f(q)\\), and r is the image of no element",
        },
      ],
      pyqExampleId: "49063e3f-af5d-423f-b829-66930de055cb",
      traps: [
        {
          title: "Writing the one-one test the wrong way",
          body: "The test ends with \\(x_1 = x_2\\): equal images force equal inputs. A statement ending with \\(x_1 \\ne x_2\\) is false, and a true or false part on exactly this was set.",
        },
        {
          title: "One-one, hence onto",
          body: "A one-one function into a bigger set leaves some element of the co-domain with no pre-image, so it is not onto. 'One-one implies onto' holds only for a function from a finite set to itself.",
        },
        {
          title: "Range and co-domain mixed up",
          body: "The co-domain is the set after the arrow; the range is the set of images actually reached. Onto means the two are equal. Every function has its range inside the co-domain, so 'range is a subset of Y' does not show onto.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmrf-rules",
      name: "One-one and onto for a rule on R or N",
      intuition:
        "For a formula, one-one is a line of algebra: set two images equal and see whether the inputs must be equal. Onto means solving y = f(x) for x, and then asking whether that x lives in the domain. The same formula can be onto on R and fail on N.",
      definition:
        "- **One-one**: assume \\(f(x_1) = f(x_2)\\) and work down to \\(x_1 = x_2\\).\n" +
        "- **Not one-one**: give two different inputs with the same image.\n" +
        "- **Onto**: take any y in the co-domain, solve \\(y = f(x)\\) for x, check that x is in the domain, and show \\(f(x) = y\\).\n" +
        "- **Not onto**: name one element of the co-domain that has no pre-image in the domain.\n" +
        "- The domain and co-domain decide the answer as much as the formula does.",
      formula: {
        label: "Onto test",
        latex: "\\text{for every } y \\in Y \\text{ there is an } x \\in X \\text{ with } f(x) = y",
      },
      authoredExample: {
        prompt:
          "Show that \\(f : \\mathbb{R} \\to \\mathbb{R}\\), given by \\(f(x) = x^2 + 2\\), is neither one-one nor onto.",
        steps: [
          "Not one-one: \\(f(-3) = 9 + 2 = 11\\) and \\(f(3) = 11\\), but \\(-3 \\ne 3\\).",
          "Not onto: \\(x^2 \\ge 0\\) for every real x, so \\(f(x) \\ge 2\\).",
          "So 1, which is in the co-domain, is the image of no real number.",
          "Hence f is neither one-one nor onto.",
        ],
        answer: "Neither one-one nor onto",
      },
      selfCheckExample: {
        prompt: "Is \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = 7 - 4x\\), onto?",
        steps: [
          "For any real y, take \\(x = \\dfrac{7 - y}{4}\\), which is real.",
          "Then \\(f(x) = 7 - (7 - y) = y\\).",
        ],
        answer: "Yes",
      },
      practiceSet: [
        {
          prompt: "Is \\(f : \\mathbb{Z} \\to \\mathbb{Z}\\), \\(f(x) = x + 9\\), one-one and onto?",
          answer: "Yes, both: the pre-image of y is \\(y - 9\\), an integer",
        },
        {
          prompt: "Is \\(f : \\mathbb{Z} \\to \\mathbb{Z}\\), \\(f(x) = x^2\\), one-one?",
          answer: "No: \\(f(-4) = f(4) = 16\\)",
        },
      ],
      pyqExampleId: "371bf558-f17a-482d-a488-4a64934c0179",
      traps: [
        {
          title: "Forgetting that the domain decides",
          body: "On R, \\(f(x) = 6x\\) is onto, since \\(x = \\dfrac{y}{6}\\) is real. On N its images are 6, 12, 18 and so on, so 1 has no pre-image and the same formula is not onto.",
        },
        {
          title: "x squared on R called many-one onto",
          body: "The hurried pick for \\(x^2\\) on R is 'many-one onto'. It is many-one, but a negative number is never a square, so it is not onto either: the answer is neither one-one nor onto.",
        },
      ],
    },
  ],
};
