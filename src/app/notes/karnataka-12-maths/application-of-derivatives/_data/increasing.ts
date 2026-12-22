import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_AD_INCREASING_NOTE: SubtopicNote = {
  subtopicName: "Increasing and Decreasing Functions",
  title: "Increasing and Decreasing Functions",
  oneLineDefinition:
    "A function rises where its derivative is positive and falls where its derivative is negative, so each question here is settled by the sign of f′(x).",
  whyItMatters:
    "4 questions, one in every paper from 2024 to 2026. Two are 2-mark answers asking for the interval where a function is decreasing: 2x² − 3x (2024) and 4x³ − 6x² − 72x + 30 (2025). Two are 1-mark MCQs from 2026: a pair of statements on x² and the sign of dy/dx (Exam 1), and the condition on a for aˣ to be increasing on R (Exam 2).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamad-slope",
      name: "The sign of the derivative decides it",
      intuition:
        "f′(x) measures how steep the graph is at x. A positive slope everywhere in an interval means the graph climbs there, and a negative slope means it drops. So find f′(x) and say why its sign is fixed.",
      definition:
        "- **Strictly increasing** on an interval I: \\(x_1 < x_2\\) in I gives \\(f(x_1) < f(x_2)\\). **Strictly decreasing:** it gives \\(f(x_1) > f(x_2)\\).\n" +
        "- **Theorem:** let f be continuous on \\([a, b]\\) and differentiable on \\((a, b)\\). If \\(f'(x) > 0\\) for each x in \\((a, b)\\), f is increasing in \\([a, b]\\); if \\(f'(x) < 0\\), f is decreasing; if \\(f'(x) = 0\\), f is constant.\n" +
        "- **Exponential:** \\(\\dfrac{d}{dx}(a^x) = a^x \\log a\\), and \\(a^x > 0\\). So \\(a^x\\) is increasing on R when \\(a > 1\\) (\\(\\log a > 0\\)) and decreasing when \\(0 < a < 1\\) (\\(\\log a < 0\\)).\n" +
        "- **A statement pair (Karnataka MCQ):** judge Statement I and Statement II separately, then pick the option. The paper prints (A) both true, (B) both false, (C) I true and II false, (D) I false and II true.",
      formula: {
        label: "First derivative test for increasing and decreasing",
        latex: "f'(x) > 0 \\text{ on } (a, b) \\Rightarrow f \\text{ increasing}, \\qquad f'(x) < 0 \\text{ on } (a, b) \\Rightarrow f \\text{ decreasing}",
      },
      authoredExample: {
        prompt: "Show that the function given by \\(f(x) = 5^x + x^3\\) is increasing on R.",
        steps: [
          "\\(f'(x) = 5^x \\log 5 + 3x^2\\).",
          "\\(5^x > 0\\) and \\(\\log 5 > 0\\) since \\(5 > 1\\), so \\(5^x \\log 5 > 0\\). Also \\(3x^2 \\ge 0\\).",
          "So \\(f'(x) > 0\\) for every real x, and f is increasing on R.",
        ],
        answer: "\\(f'(x) = 5^x \\log 5 + 3x^2 > 0\\) for every real x",
      },
      selfCheckExample: {
        prompt: "True or false: the function \\(f(x) = x^3\\) is decreasing on \\((-\\infty, 0)\\).",
        steps: ["\\(f'(x) = 3x^2 > 0\\) for every \\(x < 0\\), so f is increasing there."],
        answer: "False: \\(x^3\\) is increasing on \\((-\\infty, 0)\\)",
      },
      practiceSet: [
        { prompt: "Is \\(f(x) = (0.3)^x\\) increasing or decreasing on R?", answer: "Decreasing: \\(f'(x) = (0.3)^x \\log 0.3 < 0\\), since \\(0.3 < 1\\)" },
        { prompt: "True or false: \\(f(x) = e^{-2x}\\) is increasing on R.", answer: "False: \\(f'(x) = -2e^{-2x} < 0\\) for every real x, so f is decreasing" },
      ],
      pyqExampleId: "7a1a0149-9ee2-4412-97e2-6a7cd40f6975",
      traps: [
        {
          title: "a > 0 is not enough",
          body: "With \\(a = 0.5\\), \\(a^x\\) falls as x grows: \\(f'(x) = (0.5)^x \\log 0.5 < 0\\). The base must be greater than 1 for an increasing exponential, so the option \"a > 0\" is the hurried pick.",
        },
        {
          title: "The power rule on aˣ",
          body: "\\(\\dfrac{d}{dx}(a^x)\\) is \\(a^x \\log a\\), not \\(x a^{x - 1}\\). The power rule is for \\(x^n\\), where the power is fixed and x is the base.",
        },
        {
          title: "One answer for the whole real line",
          body: "\\(x^2\\) is decreasing on \\((-\\infty, 0)\\) and increasing on \\((0, \\infty)\\). Name the interval before you call a function increasing or decreasing.",
        },
        {
          title: "Judging the two statements together",
          body: "In a Statement I and II question, one statement can be true and the other false. Mark T or F beside each first; reading the pair as one claim leads to option (A) or (B) by mistake.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamad-cutline",
      name: "Finding the interval where a function rises or falls",
      intuition:
        "The zeros of f′(x) cut the number line into pieces, and in each piece f′(x) keeps one sign. Factorise f′(x), mark its zeros, test one point in each piece, and read off where f falls.",
      definition:
        "- **Step 1:** find \\(f'(x)\\) and factorise it fully, taking out any common number first.\n" +
        "- **Step 2:** solve \\(f'(x) = 0\\). These points split the real line into disjoint intervals.\n" +
        "- **Step 3:** find the sign of \\(f'(x)\\) in each interval (test one point).\n" +
        "- **Step 4:** \\(f'(x) > 0\\) gives strictly increasing, \\(f'(x) < 0\\) gives strictly decreasing. Write the answer as an interval.\n" +
        "- For \\(f'(x) = k(x - p)(x - q)\\) with \\(k > 0\\) and \\(p < q\\): negative between p and q, positive outside.",
      formula: {
        label: "Sign of f′ between and outside its two zeros",
        latex: "k(x - p)(x - q) < 0 \\text{ exactly when } p < x < q \\quad (k > 0,\\ p < q)",
      },
      authoredExample: {
        prompt: "Find the intervals in which \\(f(x) = 2x^3 - 9x^2 - 24x + 7\\) is (a) strictly increasing (b) strictly decreasing.",
        steps: [
          "\\(f'(x) = 6x^2 - 18x - 24 = 6(x^2 - 3x - 4) = 6(x - 4)(x + 1)\\).",
          "\\(f'(x) = 0\\) at \\(x = -1\\) and \\(x = 4\\).",
          "At \\(x = 0\\): \\(f'(0) = -24 < 0\\). At \\(x = 5\\): \\(f'(5) = 36 > 0\\). At \\(x = -2\\): \\(f'(-2) = 36 > 0\\).",
          "(a) Strictly increasing in \\((-\\infty, -1)\\) and \\((4, \\infty)\\). (b) Strictly decreasing in \\((-1, 4)\\).",
        ],
        answer: "Increasing in \\((-\\infty, -1)\\) and \\((4, \\infty)\\); decreasing in \\((-1, 4)\\)",
      },
      selfCheckExample: {
        prompt: "Find the interval in which \\(f(x) = 3x^2 - 12x + 5\\) is strictly decreasing.",
        steps: ["\\(f'(x) = 6x - 12 = 6(x - 2)\\), negative when \\(x < 2\\)."],
        answer: "\\((-\\infty, 2)\\)",
      },
      practiceSet: [
        { prompt: "Find the interval in which \\(f(x) = x^3 - 12x\\) is strictly decreasing.", answer: "\\(f'(x) = 3(x - 2)(x + 2) < 0\\) for \\(-2 < x < 2\\): the interval \\((-2, 2)\\)" },
        { prompt: "Find the interval in which \\(f(x) = 10 - 6x - x^2\\) is strictly increasing.", answer: "\\(f'(x) = -6 - 2x > 0\\) when \\(x < -3\\): the interval \\((-\\infty, -3)\\)" },
      ],
      pyqExampleId: "abae3a68-225b-4624-b50f-aa36793e0214",
      traps: [
        {
          title: "Outside the roots for inside",
          body: "For \\(f'(x) = 3(x + 5)(x - 3)\\), f′ is negative only BETWEEN \\(-5\\) and 3. Writing \\(x < -5\\) or \\(x > 3\\) for decreasing gives the increasing intervals instead.",
        },
        {
          title: "A slip in factorising",
          body: "\\(3x^2 + 6x - 45 = 3(x^2 + 2x - 15) = 3(x + 5)(x - 3)\\). Put each root back into \\(f'(x)\\) to check it gives 0 before you split the line.",
        },
        {
          title: "Roots are not the answer",
          body: "\"x = 1 and x = 6\" names only where f′ is zero. The question asks for an interval, so write one, such as \\((1, 6)\\). In a 2-mark answer, f′(x), its sign and the interval each carry marks.",
        },
      ],
    },
  ],
};
