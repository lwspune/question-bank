import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_VA_CROSS_NOTE: SubtopicNote = {
  subtopicName: "Cross Product, Area and Volume",
  title: "Cross Product, Area and Volume",
  oneLineDefinition:
    "A vector perpendicular to two others, the area they span, and the volume made by three vectors.",
  whyItMatters:
    "17 questions, 6 of them MODERATE. Length gives an area, and direction gives a perpendicular.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemva-area",
      name: "Perpendicular vector and area",
      intuition:
        "\\(\\vec a\\times\\vec b\\) points at right angles to both vectors, and its length is the area of the parallelogram on them. Scale it to get any length you need.",
      definition:
        "- Triangle on \\(\\overrightarrow{AB}\\) and \\(\\overrightarrow{AC}\\): area \\(\\dfrac12|\\overrightarrow{AB}\\times\\overrightarrow{AC}|\\). Parallelogram: no half.\n" +
        "- Vector of length \\(L\\) perpendicular to both: \\(\\pm L\\,\\dfrac{\\vec a\\times\\vec b}{|\\vec a\\times\\vec b|}\\).\n" +
        "- \\((\\vec a+\\vec b)\\times(\\vec a-\\vec b)=-2(\\vec a\\times\\vec b)\\), so the direction line is the same.",
      visualizationSlug: "cross-product-area",
      formula: {
        label: "Cross product",
        latex: "\\vec a\\times\\vec b=\\begin{vmatrix}\\hat i&\\hat j&\\hat k\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Find the vectors of length 14 perpendicular to \\(\\vec a=3\\hat i-2\\hat k\\) and \\(\\vec b=2\\hat j-\\hat k\\).",
        steps: [
          "\\(\\vec a\\times\\vec b=(0+4)\\hat i-(-3-0)\\hat j+6\\hat k=4\\hat i+3\\hat j+6\\hat k\\).",
          "Its length is \\(\\sqrt{61}\\).",
        ],
        answer: "\\(\\pm\\dfrac{14}{\\sqrt{61}}(4\\hat i+3\\hat j+6\\hat k)\\)",
      },
      selfCheckExample: {
        prompt: "Find the area of the triangle with \\(\\overrightarrow{AB}=2\\hat i+\\hat j\\) and \\(\\overrightarrow{AC}=\\hat j+2\\hat k\\).",
        steps: [
          "\\(\\overrightarrow{AB}\\times\\overrightarrow{AC}=2\\hat i-4\\hat j+2\\hat k\\), of length \\(2\\sqrt6\\).",
        ],
        answer: "\\(\\sqrt6\\)",
      },
      practiceSet: [
        { prompt: "\\(\\hat i\\times\\hat j\\)?", answer: "\\(\\hat k\\)" },
        { prompt: "\\(\\hat k\\times\\hat j\\)?", answer: "\\(-\\hat i\\)" },
        { prompt: "Area of the parallelogram on \\(3\\hat i\\) and \\(4\\hat j\\)?", answer: "12" },
        { prompt: "\\(\\vec a\\perp\\vec b,\\vec c\\), \\(|\\vec a|=1\\), \\(|\\vec b\\times\\vec c|=5\\). \\(\\vec a\\)?", answer: "\\(\\pm\\dfrac15(\\vec b\\times\\vec c)\\)" },
      ],
      pyqExampleId: "989a7d17-f09d-4185-bb1d-dcd93e56dc98",
      traps: [
        {
          title: "Half for the triangle only",
          body: "KEAM asked for a triangle and printed \\(3\\sqrt2\\), the parallelogram, as option A. The answer was half of it.",
        },
        {
          title: "Minus on the middle term",
          body: "The \\(\\hat j\\) part of the determinant is subtracted. Check by dotting the result with \\(\\vec a\\): the answer must be 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemva-lagrange",
      name: "Linking the cross and dot products",
      intuition:
        "One product has \\(\\sin\\theta\\) and the other has \\(\\cos\\theta\\). Squaring and adding removes the angle, so from two lengths and one product you get the other product.",
      definition:
        "- \\(|\\vec a\\times\\vec b|=|\\vec a||\\vec b|\\sin\\theta\\).\n" +
        "- \\(|\\vec a\\times\\vec b|^2+(\\vec a\\cdot\\vec b)^2=|\\vec a|^2|\\vec b|^2\\).\n" +
        "- \\(\\dfrac{|\\vec a\\times\\vec b|}{\\vec a\\cdot\\vec b}=\\tan\\theta\\).",
      formula: {
        label: "Lagrange's identity",
        latex: "|\\vec a\\times\\vec b|^2+(\\vec a\\cdot\\vec b)^2=|\\vec a|^2|\\vec b|^2",
      },
      authoredExample: {
        prompt: "\\(|\\vec a|=3\\), \\(|\\vec b|=\\sqrt5\\) and \\(\\vec a\\times\\vec b=2\\hat i-4\\hat j+3\\hat k\\). Find \\(\\vec a\\cdot\\vec b\\).",
        steps: [
          "\\(|\\vec a\\times\\vec b|^2=4+16+9=29\\).",
          "\\((\\vec a\\cdot\\vec b)^2=45-29=16\\).",
        ],
        answer: "\\(\\pm4\\)",
      },
      selfCheckExample: {
        prompt: "The angle is \\(\\dfrac{\\pi}{6}\\) and \\((\\vec a\\cdot\\vec b)^2=27\\). Find \\(|\\vec a\\times\\vec b|^2\\).",
        steps: [
          "Multiply by \\(\\tan^2\\dfrac{\\pi}{6}=\\dfrac13\\).",
        ],
        answer: "9",
      },
      practiceSet: [
        { prompt: "\\(|\\vec a|=2\\), \\(|\\vec b|=5\\), \\(\\vec a\\cdot\\vec b=6\\). \\(|\\vec a\\times\\vec b|\\)?", answer: "8" },
        { prompt: "\\(|\\vec a\\times\\vec b|=\\sqrt3\\,\\vec a\\cdot\\vec b\\). \\(\\theta\\)?", answer: "\\(60^\\circ\\)" },
        { prompt: "\\(|\\vec a|=4\\), \\(|\\vec b|=3\\), \\(\\theta=30^\\circ\\). \\(|\\vec a\\times\\vec b|\\)?", answer: "6" },
        { prompt: "\\(\\vec a\\times\\vec b\\) is a unit vector and \\(|\\vec a||\\vec b|=2\\). Acute \\(\\theta\\)?", answer: "\\(30^\\circ\\)" },
      ],
      pyqExampleId: "aaa320cd-3e04-401d-9e34-504b45fe831a",
      traps: [
        {
          title: "The dot product keeps two signs",
          body: "Squaring loses the sign of \\(\\cos\\theta\\), so \\(\\vec a\\cdot\\vec b=\\pm6\\). The cross product's length is never negative.",
        },
        {
          title: "A sine fits two angles",
          body: "\\(\\sin\\theta=\\dfrac{1}{\\sqrt2}\\) gives \\(\\dfrac{\\pi}{4}\\) and \\(\\dfrac{3\\pi}{4}\\). Choose the one that the options or the question allow.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemva-rules",
      name: "Working with cross product equations",
      intuition:
        "Changing the order of a cross product changes its sign. Bring everything to one side with the same vector on the right, and the bracket on the left must be parallel to it.",
      definition:
        "- \\(\\vec a\\times\\vec b=-\\vec b\\times\\vec a\\) and \\(\\vec a\\times\\vec a=\\vec0\\).\n" +
        "- \\(\\vec u\\times\\vec v=\\vec0\\) means \\(\\vec u=\\lambda\\vec v\\) (for non-zero vectors).\n" +
        "- Find \\(\\lambda\\) from a given length. It takes both signs.",
      formula: {
        label: "Zero cross product",
        latex: "\\vec u\\times\\vec v=\\vec0\\ \\Rightarrow\\ \\vec u=\\lambda\\vec v",
      },
      authoredExample: {
        prompt: "\\(\\vec v=2\\hat i+\\hat j-2\\hat k\\), \\(\\vec a\\times\\vec v=\\vec v\\times\\vec b\\) and \\(|\\vec a+\\vec b|=6\\). Find \\((\\vec a+\\vec b)\\cdot(\\hat i+\\hat j)\\).",
        steps: [
          "\\((\\vec a+\\vec b)\\times\\vec v=\\vec0\\), so \\(\\vec a+\\vec b=\\lambda\\vec v\\).",
          "\\(3|\\lambda|=6\\), so \\(\\lambda=\\pm2\\).",
          "\\(\\lambda(2+1)\\).",
        ],
        answer: "\\(\\pm6\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\vec a\\times\\vec c=\\vec b\\times\\vec c\\). What can you say about \\(\\vec a-\\vec b\\)?",
        steps: [
          "\\((\\vec a-\\vec b)\\times\\vec c=\\vec0\\).",
        ],
        answer: "It is parallel to \\(\\vec c\\) (or zero)",
      },
      practiceSet: [
        { prompt: "\\((2\\vec a)\\times(3\\vec b)\\)?", answer: "\\(6(\\vec a\\times\\vec b)\\)" },
        { prompt: "\\((\\vec a+\\vec b)\\times\\vec a\\)?", answer: "\\(\\vec b\\times\\vec a\\)" },
        { prompt: "\\(\\vec u=\\lambda(2\\hat i+2\\hat j+\\hat k)\\), \\(|\\vec u|=9\\). \\(\\lambda\\)?", answer: "\\(\\pm3\\)" },
        { prompt: "\\((\\vec a+\\vec b)\\times(\\vec a+\\vec b)\\)?", answer: "\\(\\vec0\\)" },
      ],
      pyqExampleId: "74d92be8-bf42-4606-a234-5ec67ed0ebfe",
      traps: [
        {
          title: "Do not cancel a vector",
          body: "\\(\\vec a\\times\\vec v=\\vec b\\times\\vec v\\) does not give \\(\\vec a=\\vec b\\). It gives \\(\\vec a-\\vec b\\) parallel to \\(\\vec v\\).",
        },
        {
          title: "A length fixes the size only",
          body: "\\(|\\lambda|\\sqrt3=3\\sqrt3\\) gives \\(\\lambda=\\pm3\\). The options carry \\(\\pm\\) for this reason.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemva-triple",
      name: "Scalar triple product",
      intuition:
        "\\(\\vec a\\cdot(\\vec b\\times\\vec c)\\) is the volume of the box on the three vectors, with a sign. If two of them are parallel, the box is flat and the value is 0.",
      definition:
        "- Volume of the parallelepiped: \\(|[\\vec a\\,\\vec b\\,\\vec c]|\\), the determinant of the components.\n" +
        "- It is 0 if two vectors are parallel or the three are coplanar. So \\(\\vec a\\cdot(\\vec a\\times\\vec b)=0\\).\n" +
        "- \\((\\vec a\\times\\vec b)\\cdot(\\vec c\\times\\vec d)=(\\vec a\\cdot\\vec c)(\\vec b\\cdot\\vec d)-(\\vec a\\cdot\\vec d)(\\vec b\\cdot\\vec c)\\).",
      visualizationSlug: "triple-product-box",
      formula: {
        label: "Triple product",
        latex: "\\vec a\\cdot(\\vec b\\times\\vec c)=\\begin{vmatrix}a_1&a_2&a_3\\\\b_1&b_2&b_3\\\\c_1&c_2&c_3\\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Find the volume of the parallelepiped on \\(2\\hat i+\\hat j\\), \\(\\hat j-3\\hat k\\) and \\(\\hat i+4\\hat k\\).",
        steps: [
          "\\(2(4-0)-1(0+3)+0\\).",
          "\\(8-3\\).",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt: "\\(\\vec a\\cdot\\vec c=2\\), \\(\\vec b\\cdot\\vec d=5\\), \\(\\vec a\\cdot\\vec d=3\\), \\(\\vec b\\cdot\\vec c=1\\). Find \\((\\vec a\\times\\vec b)\\cdot(\\vec c\\times\\vec d)\\).",
        steps: [
          "\\(2\\cdot5-3\\cdot1\\).",
        ],
        answer: "7",
      },
      practiceSet: [
        { prompt: "\\(\\hat i\\cdot(\\hat j\\times\\hat k)\\)?", answer: "1" },
        { prompt: "\\(\\vec b\\cdot(\\vec a\\times\\vec b)\\)?", answer: "0" },
        { prompt: "\\([\\vec a\\,\\vec b\\,\\vec c]=4\\). \\([\\vec b\\,\\vec a\\,\\vec c]\\)?", answer: "\\(-4\\)" },
        { prompt: "\\(\\vec b=3\\vec a\\). \\((\\vec a\\times\\vec b)\\cdot\\vec c\\)?", answer: "0" },
      ],
      pyqExampleId: "01a71b57-2b1e-46f5-a680-013213ef28a6",
      traps: [
        {
          title: "Look for parallel rows first",
          body: "KEAM gave \\(\\vec b=2\\vec a\\) in full components. Seeing it answers the question at once, while the determinant takes a minute.",
        },
        {
          title: "Volume is positive",
          body: "If the determinant is \\(-20\\), the volume is 20. For a signed product, keep the minus.",
        },
      ],
    },
  ],
};
