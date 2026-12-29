import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DI_PIECES_NOTE: SubtopicNote = {
  subtopicName: "Modulus and Greatest Integer Integrals",
  title: "Modulus and Greatest Integer Integrals",
  oneLineDefinition:
    "Breaking the interval where a modulus or a bracket changes, and adding the pieces.",
  whyItMatters:
    "12 questions, 11 of them EASY. Find the break points first, then each piece is a simple integral.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdi-modulus",
      name: "Integrals with a modulus",
      intuition:
        "A modulus changes its formula where the inside is zero. Split there. On each piece the inside has one sign, so the modulus can be removed.",
      definition:
        "- Find where the inside is 0. If this point is outside the interval, there is no split.\n" +
        "- Inside negative: \\(|u|=-u\\).\n" +
        "- For \\(|x-a|\\) the integral is the area of one or two triangles.\n" +
        "- \\(\\dfrac{|x|}{x}\\) is \\(-1\\) for \\(x<0\\) and \\(1\\) for \\(x>0\\).",
      visualizationSlug: "defint-absolute-value-fold",
      formula: {
        label: "Split at the zero",
        latex: "\\int_a^b|x-c|\\,dx=\\dfrac{(c-a)^2+(b-c)^2}{2},\\quad a\\le c\\le b",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_0^4|x^2-4|\\,dx\\).",
        steps: [
          "Zero at \\(x=2\\). On \\([0,2]\\): \\(\\displaystyle\\int(4-x^2)\\,dx=8-\\dfrac83=\\dfrac{16}{3}\\).",
          "On \\([2,4]\\): \\(\\displaystyle\\int(x^2-4)\\,dx=\\dfrac{56}{3}-8=\\dfrac{32}{3}\\).",
        ],
        answer: "16",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_{-1}^{5}|x-1|\\,dx\\).",
        steps: [
          "Two triangles: \\(\\dfrac{2^2}{2}+\\dfrac{4^2}{2}\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_{-3}^{3}|x|\\,dx\\)?", answer: "9" },
        { prompt: "\\(\\displaystyle\\int_0^2|x-5|\\,dx\\)?", answer: "8" },
        { prompt: "\\(\\displaystyle\\int_{-4}^{1}\\dfrac{|x|}{x}\\,dx\\)?", answer: "\\(-3\\)" },
        { prompt: "\\(\\displaystyle\\int_0^{\\pi}|\\cos x|\\,dx\\)?", answer: "2" },
      ],
      pyqExampleId: "a7037bb9-5543-4514-bf76-2ff35a0c7b7a",
      traps: [
        {
          title: "Do not split without need",
          body: "On \\([-2,2]\\), \\(x+3\\) is always positive, so \\(|x+3|=x+3\\). A split at \\(x=-3\\) is outside the interval.",
        },
        {
          title: "Each piece is positive",
          body: "The integral of a modulus is an area, so every piece is 0 or more. A negative piece means that a sign was not changed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdi-floor",
      name: "Greatest integer and fractional part",
      intuition:
        "Between two integers \\([x]\\) is a constant. So the integral is a sum of rectangles, one for each unit step.",
      definition:
        "- \\(\\displaystyle\\int_m^n[x]\\,dx=m+(m+1)+\\dots+(n-1)\\) for integers \\(m<n\\).\n" +
        "- \\(x-[x]\\) has period 1, and its integral over any unit interval is \\(\\dfrac12\\).\n" +
        "- For \\([x^2]\\) break where \\(x^2\\) is an integer: \\(1,\\sqrt2,\\sqrt3,2\\).\n" +
        "- With another factor, such as \\(x^2[x]\\), integrate the factor on each step.",
      visualizationSlug: "defint-greatest-integer-area",
      formula: {
        label: "Sum of steps",
        latex: "\\int_m^n[x]\\,dx=\\sum_{k=m}^{n-1}k",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_0^{\\sqrt3}[x^2]\\,dx\\).",
        steps: [
          "\\([x^2]\\) is 0 up to 1, 1 up to \\(\\sqrt2\\), and 2 up to \\(\\sqrt3\\).",
          "\\((\\sqrt2-1)+2(\\sqrt3-\\sqrt2)\\).",
        ],
        answer: "\\(2\\sqrt3-\\sqrt2-1\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_0^3x[x]\\,dx\\).",
        steps: [
          "\\(\\displaystyle\\int_1^2x\\,dx+2\\int_2^3x\\,dx\\).",
          "\\(\\dfrac32+5\\).",
        ],
        answer: "\\(\\dfrac{13}{2}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^4[x]\\,dx\\)?", answer: "6" },
        { prompt: "\\(\\displaystyle\\int_{-2}^{2}[x]\\,dx\\)?", answer: "\\(-2\\)" },
        { prompt: "\\(\\displaystyle\\int_0^{6}(x-[x])\\,dx\\)?", answer: "3" },
        { prompt: "\\(\\displaystyle\\int_2^4[x-2]\\,dx\\)?", answer: "1" },
      ],
      pyqExampleId: "d897e79c-30db-431c-82a7-b3014b0445e0",
      traps: [
        {
          title: "The last integer is not used",
          body: "From 5 to 10 the steps are 5, 6, 7, 8, 9. Adding 10 gives 45, which KEAM printed.",
        },
        {
          title: "Negative steps",
          body: "\\([x]=-3\\) on \\([-3,-2)\\). So the integral over \\([-3,3]\\) is \\(-3\\), not 0, because \\([x]\\) is not an odd function.",
        },
      ],
    },
  ],
};
