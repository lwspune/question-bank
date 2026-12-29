import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_DI_EVALUATE_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Definite Integrals",
  title: "Evaluating Definite Integrals",
  oneLineDefinition:
    "Changing the letter and the limits, special forms with an exponential, limits of sums, and integrals with steps or a modulus.",
  whyItMatters:
    "9 questions, 5 of them from 2022. Put in the new limits at once, and never go back to x.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmdi-limits",
      name: "Substitution with new limits",
      intuition:
        "A definite integral is a number, so the letter inside does not matter. When you change from \\(x\\) to \\(t\\), change the two limits as well. Then you can forget \\(x\\) completely.",
      definition:
        "- \\(\\displaystyle\\int_a^bf(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)}f(t)\\,dt\\).\n" +
        "- An odd power of \\(\\cos\\): keep one \\(\\cos x\\) for \\(dt\\) and write the rest in \\(\\sin x\\).\n" +
        "- \\(\\dfrac{t}{1+t}=1-\\dfrac{1}{1+t}\\).\n" +
        "- \\(\\displaystyle\\int e^x[f(x)+f'(x)]\\,dx=e^xf(x)+C\\).\n" +
        "- \\(1+\\sin2A=(\\sin A+\\cos A)^2\\).",
      visualizationSlug: "defint-area-region",
      formula: {
        label: "Exponential form",
        latex: "\\int e^x\\left[f(x)+f'(x)\\right]dx=e^xf(x)+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_0^{\\pi/2}\\sin^4x\\cos^3x\\,dx\\).",
        steps: [
          "\\(t=\\sin x\\), limits 0 to 1.",
          "\\(\\displaystyle\\int_0^1t^4(1-t^2)\\,dt=\\dfrac15-\\dfrac17\\).",
        ],
        answer: "\\(\\dfrac{2}{35}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_1^2e^x\\left(\\dfrac1x-\\dfrac{1}{x^2}\\right)dx\\).",
        steps: [
          "\\(f(x)=\\dfrac1x\\) and \\(f'(x)=-\\dfrac1{x^2}\\).",
          "\\(\\left[\\dfrac{e^x}{x}\\right]_1^2\\).",
        ],
        answer: "\\(\\dfrac{e^2}{2}-e\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^1\\dfrac{2x}{1+x^2}dx\\)?", answer: "\\(\\log2\\)" },
        { prompt: "\\(\\displaystyle\\int_2^5f(x-2)\\,dx\\) as an integral of \\(f(x)\\)?", answer: "\\(\\displaystyle\\int_0^3f(x)\\,dx\\)" },
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/2}\\cos x\\,dx\\)?", answer: "1" },
        { prompt: "\\(\\displaystyle\\int_0^1\\dfrac{x}{1+x}dx\\)?", answer: "\\(1-\\log2\\)" },
      ],
      pyqExampleId: "04068ea2-dbb2-4579-bb31-0e69afc7fbd7",
      traps: [
        {
          title: "Shift the limits the right way",
          body: "With \\(t=x+6\\) the lower limit \\(a-6\\) becomes \\(a\\). The function loses its shift and the limits gain it.",
        },
        {
          title: "Split for the exponential form",
          body: "\\(\\dfrac{x}{(2+x)^3}\\) is not yet \\(f+f'\\). Write \\(x=(x+2)-2\\), and it becomes \\(\\dfrac{1}{(x+2)^2}-\\dfrac{2}{(x+2)^3}\\).",
        },
        {
          title: "Root of a square",
          body: "\\(\\sqrt{(\\sin A+\\cos A)^2}\\) is \\(|\\sin A+\\cos A|\\). Check that the sum is positive on the whole interval before you drop the bars.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmdi-sum",
      name: "Limit of a sum",
      intuition:
        "An integral is the limit of many thin strips. So a long sum with \\(n\\) terms, each about \\(\\dfrac1n\\) wide, is an integral in disguise. The other way round, \"as the limit of a sum\" only names the method, and the value is the usual one.",
      definition:
        "- \\(\\displaystyle\\int_a^bf(x)\\,dx=F(b)-F(a)\\) with \\(F'=f\\).\n" +
        "- \\(\\displaystyle \\lim_{n\\to\\infty}\\sum\\dfrac1nf\\left(\\dfrac rn\\right)=\\int f(x)\\,dx\\).\n" +
        "- Lower limit: \\(\\dfrac rn\\) for the first term. Upper limit: \\(\\dfrac rn\\) for the last term.\n" +
        "- \\(\\dfrac n{n^2+r^2}=\\dfrac1n\\cdot\\dfrac{1}{1+(r/n)^2}\\).",
      visualizationSlug: "jee-riemann-sum",
      formula: {
        label: "Sum to integral",
        latex: "\\lim_{n\\to\\infty}\\dfrac1n\\sum_{r=1}^{kn}f\\left(\\dfrac rn\\right)=\\int_0^kf(x)\\,dx",
      },
      authoredExample: {
        prompt: "Find \\(\\lim_{n\\to\\infty}\\dfrac{1^3+2^3+\\dots+n^3}{n^4}\\).",
        steps: [
          "Take out \\(\\dfrac1n\\): the rest is a sum of terms \\(\\left(\\dfrac rn\\right)^3\\).",
          "\\(f(x)=x^3\\), and \\(\\dfrac rn\\) runs from 0 to 1.",
          "\\(\\displaystyle\\int_0^1x^3dx\\).",
        ],
        answer: "\\(\\dfrac14\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_1^4x^2\\,dx\\).",
        steps: [
          "\\(\\dfrac{64-1}{3}\\).",
        ],
        answer: "21",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^2x\\,dx\\)?", answer: "2" },
        { prompt: "\\(\\displaystyle\\int_0^1\\dfrac{dx}{1+x^2}\\)?", answer: "\\(\\dfrac\\pi4\\)" },
        { prompt: "\\(\\displaystyle\\int_1^e\\dfrac{dx}{x}\\)?", answer: "1" },
        { prompt: "\\(\\displaystyle\\int_0^2(3x^2+1)dx\\)?", answer: "10" },
      ],
      pyqExampleId: "4822034f-e425-4c74-a1e9-7034fb3f948f",
      traps: [
        {
          title: "Find the last r",
          body: "The last term \\(\\dfrac{1}{5n}\\) equals \\(\\dfrac n{n^2+(2n)^2}\\), so \\(r\\) ends at \\(2n\\) and the upper limit is 2. Taking 1 gives \\(\\dfrac\\pi4\\), which was printed. KEA left that question out of the marks as outside the syllabus.",
        },
        {
          title: "Method or value",
          body: "\"As the limit of a sum\" does not change the number. In a test with options, use the antiderivative.",
        },
        {
          title: "Where r and n go",
          body: "After you take out \\(\\dfrac1n\\), every \\(\\dfrac rn\\) becomes \\(x\\) and \\(\\dfrac1n\\) becomes \\(dx\\). If an \\(n\\) is still left, the terms were not divided correctly.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmdi-steps",
      name: "Greatest integer and modulus",
      intuition:
        "\\([x]\\) is constant on each unit step, so the integral is a sum of rectangles. \\(|x-3|\\) is two straight lines, so the integral is a sum of triangles. A sketch replaces the calculation.",
      definition:
        "- \\(\\displaystyle\\int_0^n[x]\\,dx=0+1+2+\\dots+(n-1)=\\dfrac{n(n-1)}{2}\\).\n" +
        "- \\(|x-c|=c-x\\) for \\(x\\le c\\) and \\(x-c\\) for \\(x\\ge c\\). Split at \\(c\\).\n" +
        "- Area of the two triangles: \\(\\displaystyle\\int_a^b|x-c|\\,dx=\\dfrac{(c-a)^2+(b-c)^2}{2}\\) for \\(a\\le c\\le b\\).\n" +
        "- \\(\\displaystyle\\int_a^bf=\\int_a^cf+\\int_c^bf\\).",
      visualizationSlug: "defint-absolute-value-fold",
      formula: {
        label: "Modulus with c between the limits",
        latex: "\\int_a^b|x-c|\\,dx=\\dfrac{(c-a)^2+(b-c)^2}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_0^6(|x-2|+|x|)\\,dx\\).",
        steps: [
          "\\(\\displaystyle\\int_0^6|x-2|dx=\\dfrac{4+16}{2}=10\\).",
          "\\(\\displaystyle\\int_0^6x\\,dx=18\\).",
        ],
        answer: "28",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_0^{2.5}[x]\\,dx\\).",
        steps: [
          "Steps: \\(0\\cdot1+1\\cdot1+2\\cdot0.5\\).",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^5[x]\\,dx\\)?", answer: "10" },
        { prompt: "\\(\\displaystyle\\int_{-1}^1|x|\\,dx\\)?", answer: "1" },
        { prompt: "\\(\\displaystyle\\int_{-1}^0[x]\\,dx\\)?", answer: "\\(-1\\)" },
        { prompt: "\\(\\displaystyle\\int_0^4|x-1|\\,dx\\)?", answer: "5" },
      ],
      pyqExampleId: "ac3ab6e0-de40-464b-8fb8-652e8d23152c",
      traps: [
        {
          title: "Eight steps, starting at 0",
          body: "From 0 to 8 the values of \\([x]\\) are 0 to 7. Adding 8 as well gives 36.",
        },
        {
          title: "Only one of them bends",
          body: "On \\([1,5]\\), \\(|1-x|=x-1\\) all the way. Only \\(|x-3|\\) needs a split.",
        },
      ],
    },
  ],
};
