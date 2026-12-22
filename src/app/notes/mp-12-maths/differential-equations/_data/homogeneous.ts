import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_DE_HOMOGENEOUS_NOTE: SubtopicNote = {
  subtopicName: "Homogeneous Differential Equations",
  title: "Homogeneous Differential Equations",
  oneLineDefinition:
    "An equation dy/dx = F(x, y) is homogeneous when F is a homogeneous function of degree zero; the substitution y = vx turns it into an equation in v and x whose variables separate.",
  whyItMatters:
    "1 question: the OR of Q22 in 2025, a 4-mark answer, asked the general solution of (x² − y²)dx + 2xy dy = 0, an NCERT exercise question. The 4 marks are for the steps: write dy/dx, put y = vx, separate, integrate, and put v = y/x back.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmde-vx",
      name: "Solving by the substitution y = vx",
      intuition:
        "In a homogeneous equation every term has the same total degree, so dividing top and bottom by a power of x leaves only the ratio y/x. Give that ratio one letter, v, and the equation becomes separable in v and x.",
      definition:
        "- A function \\(F(x, y)\\) is **homogeneous of degree n** if \\(F(\\lambda x, \\lambda y) = \\lambda^n F(x, y)\\) for any nonzero constant \\(\\lambda\\).\n" +
        "- \\(\\dfrac{dy}{dx} = F(x, y)\\) is a **homogeneous differential equation** if \\(F\\) is homogeneous of degree zero. Then \\(F(x, y) = g\\left(\\dfrac{y}{x}\\right)\\).\n" +
        "- In the form \\(M\\,dx + N\\,dy = 0\\), first write \\(\\dfrac{dy}{dx} = -\\dfrac{M}{N}\\).\n" +
        "- Put \\(y = vx\\), so \\(\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}\\).\n" +
        "- This gives \\(x\\dfrac{dv}{dx} = g(v) - v\\). Separate: \\(\\dfrac{dv}{g(v) - v} = \\dfrac{dx}{x}\\), and integrate.\n" +
        "- Replace v by \\(\\dfrac{y}{x}\\) and simplify to get the general solution.",
      formula: {
        label: "Substitution for a homogeneous equation",
        latex: "y = vx, \\qquad \\frac{dy}{dx} = v + x\\frac{dv}{dx}, \\qquad \\int \\frac{dv}{g(v) - v} = \\int \\frac{dx}{x} + C",
      },
      authoredExample: {
        prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = \\dfrac{x^2 + y^2}{xy}\\).",
        steps: [
          "Top and bottom are both of degree 2, so the equation is homogeneous.",
          "Put \\(y = vx\\): \\(v + x\\dfrac{dv}{dx} = \\dfrac{x^2 + v^2x^2}{vx^2} = \\dfrac{1 + v^2}{v}\\).",
          "\\(x\\dfrac{dv}{dx} = \\dfrac{1 + v^2}{v} - v = \\dfrac{1}{v}\\).",
          "Separating: \\(v\\,dv = \\dfrac{dx}{x}\\).",
          "Integrating: \\(\\dfrac{v^2}{2} = \\log|x| + C\\).",
          "Put \\(v = \\dfrac{y}{x}\\): \\(\\dfrac{y^2}{2x^2} = \\log|x| + C\\).",
        ],
        answer: "\\(y^2 = 2x^2\\left(\\log|x| + C\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\dfrac{dy}{dx} = \\dfrac{x^2 - xy}{y^2}\\) homogeneous? If it is, write it as \\(g(v)\\) with \\(v = \\dfrac{y}{x}\\).",
        steps: [
          "Each term on top and bottom has degree 2, so replacing x, y by \\(\\lambda x, \\lambda y\\) cancels \\(\\lambda^2\\).",
          "Divide top and bottom by \\(x^2\\).",
        ],
        answer: "Yes: \\(g(v) = \\dfrac{1 - v}{v^2}\\)",
      },
      practiceSet: [
        { prompt: "Find the general solution of \\(\\dfrac{dy}{dx} = \\dfrac{2x + y}{x}\\).", answer: "\\(y = 2x\\log|x| + Cx\\)" },
        { prompt: "Is \\(\\dfrac{dy}{dx} = \\dfrac{x + y^2}{x}\\) homogeneous?", answer: "No: x is of degree 1 and \\(y^2\\) of degree 2" },
        { prompt: "With \\(y = vx\\), what does \\(\\dfrac{dy}{dx}\\) become?", answer: "\\(v + x\\dfrac{dv}{dx}\\)" },
      ],
      pyqExampleId: "395b9dfa-67ec-4bd4-b4cc-7fc6a31aacbc",
      traps: [
        {
          title: "Writing dy/dx = v",
          body: "y = vx is a product of two functions of x, so \\(\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}\\). Writing only v leaves nothing to separate.",
        },
        {
          title: "The minus sign from the differential form",
          body: "\\((x + y)\\,dx + x\\,dy = 0\\) gives \\(\\dfrac{dy}{dx} = -\\dfrac{x + y}{x}\\). Losing that minus changes every later line.",
        },
        {
          title: "Joining the logs",
          body: "Write the constant as \\(\\log C\\): then \\(\\log|v| = -3\\log|x| + \\log C\\) becomes \\(vx^3 = C\\) in one line.",
        },
        {
          title: "Leaving the answer in v",
          body: "An answer still containing v is not finished. Put \\(v = \\dfrac{y}{x}\\) and clear the fractions to an equation in x and y.",
        },
      ],
    },
  ],
};
