import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_VA_PRODUCTS_NOTE: SubtopicNote = {
  subtopicName: "Dot, Cross and Triple Products",
  title: "Dot, Cross and Triple Products",
  oneLineDefinition:
    "Using the three vector products for projections, areas, coplanarity and vectors in a plane.",
  whyItMatters:
    "6 questions, 2 of them EASY. A short list of identities covers them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmva-projection",
      name: "Dot product and projection",
      intuition:
        "The projection of \\(\\vec a\\) on \\(\\vec b\\) is the shadow of \\(\\vec a\\) along \\(\\vec b\\). It is a number, found by dotting with the unit vector of \\(\\vec b\\).",
      definition:
        "- \\(\\vec a\\cdot\\vec b=a_1b_1+a_2b_2+a_3b_3\\).\n" +
        "- \\(|\\vec b|=\\sqrt{b_1^2+b_2^2+b_3^2}\\).\n" +
        "- **Scalar projection** of \\(\\vec a\\) on \\(\\vec b\\): \\(\\dfrac{\\vec a\\cdot\\vec b}{|\\vec b|}\\).\n" +
        "- **Vector projection**: \\(\\dfrac{\\vec a\\cdot\\vec b}{|\\vec b|^2}\\,\\vec b\\).",
      visualizationSlug: "vector-projection",
      formula: {
        label: "Projection of a on b",
        latex: "\\dfrac{\\vec a\\cdot\\vec b}{|\\vec b|}",
      },
      authoredExample: {
        prompt: "Find the projection of \\(2\\hat i-\\hat j+3\\hat k\\) on \\(\\hat i+2\\hat j+2\\hat k\\).",
        steps: [
          "Dot: \\(2-2+6=6\\).",
          "\\(|\\vec b|=3\\).",
        ],
        answer: "\\(2\\)",
      },
      selfCheckExample: {
        prompt: "Find the projection of \\(4\\hat i+3\\hat k\\) on \\(3\\hat j+4\\hat k\\).",
        steps: [
          "Dot: \\(12\\). Length: \\(5\\).",
        ],
        answer: "\\(\\dfrac{12}{5}\\)",
      },
      practiceSet: [
        { prompt: "\\(|\\hat i+\\hat j+\\hat k|\\)?", answer: "\\(\\sqrt3\\)" },
        { prompt: "\\((1,0,2)\\cdot(3,5,-1)\\)?", answer: "\\(1\\)" },
        { prompt: "Projection of \\(5\\hat i+2\\hat j\\) on \\(\\hat i\\)?", answer: "\\(5\\)" },
        { prompt: "Projection of \\(\\hat j\\) on \\(\\hat i\\)?", answer: "\\(0\\)" },
      ],
      pyqExampleId: "12c6f9a0-61e2-42fd-b3dc-71fb6774091b",
      traps: [
        {
          title: "Dividing by the wrong length",
          body: "Projection on \\(\\vec b\\) divides by \\(|\\vec b|\\), not by \\(|\\vec a|\\).",
        },
        {
          title: "Sign slip in the dot product",
          body: "Negative components change the sum. Multiply each pair with its sign before adding.",
        },
        {
          title: "Arithmetic in the length",
          body: "Square every component, including negative ones, before adding.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmva-cross",
      name: "Cross product size and Lagrange's identity",
      intuition:
        "The dot product keeps the cosine and the cross product keeps the sine. Squaring and adding them removes the angle.",
      definition:
        "- \\(|\\vec a\\times\\vec b|=|\\vec a||\\vec b|\\sin\\theta\\), and it is perpendicular to both.\n" +
        "- **Lagrange**: \\(|\\vec a\\times\\vec b|^2+(\\vec a\\cdot\\vec b)^2=|\\vec a|^2|\\vec b|^2\\).\n" +
        "- Unit vectors at angle \\(\\theta\\): \\(|\\hat u+\\hat v|=2\\cos\\dfrac\\theta2\\) and \\(|\\hat u-\\hat v|=2\\sin\\dfrac\\theta2\\).\n" +
        "- Perpendicular pieces add by squares: \\(|\\vec p+\\vec q|^2=|\\vec p|^2+|\\vec q|^2\\).",
      visualizationSlug: "cross-product-area",
      formula: {
        label: "Lagrange's identity",
        latex: "|\\vec a\\times\\vec b|^2=|\\vec a|^2|\\vec b|^2-(\\vec a\\cdot\\vec b)^2",
      },
      authoredExample: {
        prompt: "\\(|\\vec a|=3\\), \\(|\\vec b|=5\\) and \\(\\vec a\\cdot\\vec b=9\\). Find \\(|\\vec a\\times\\vec b|\\).",
        steps: [
          "\\(225-81=144\\).",
        ],
        answer: "\\(12\\)",
      },
      selfCheckExample: {
        prompt: "Unit vectors \\(\\hat u,\\hat v\\) make \\(60^\\circ\\). Find \\(|\\hat u-\\hat v|\\).",
        steps: [
          "\\(2\\sin30^\\circ=1\\).",
        ],
        answer: "\\(1\\)",
      },
      practiceSet: [
        { prompt: "\\(\\hat i\\times\\hat j\\)?", answer: "\\(\\hat k\\)" },
        { prompt: "\\(|\\hat u\\times\\hat v|\\) for perpendicular unit vectors?", answer: "\\(1\\)" },
        { prompt: "\\(|\\hat u+\\hat v|\\) when they are perpendicular?", answer: "\\(\\sqrt2\\)" },
        { prompt: "\\(\\vec a\\times\\vec a\\)?", answer: "\\(\\vec0\\)" },
      ],
      pyqExampleId: "76f30abb-5434-4fa4-a201-34baed380bae",
      traps: [
        {
          title: "Forgetting to square",
          body: "The identity subtracts the square of the dot product, not the dot product itself.",
        },
        {
          title: "Product of lengths only",
          body: "\\(|\\vec a|^2|\\vec b|^2\\) equals \\(|\\vec a\\times\\vec b|^2\\) only when the vectors are perpendicular.",
        },
        {
          title: "Half angle mixed up",
          body: "The sum of two unit vectors uses \\(\\cos\\dfrac\\theta2\\) and the difference uses \\(\\sin\\dfrac\\theta2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmva-triple",
      name: "Triple products",
      intuition:
        "The scalar triple product is the determinant of the three component rows, the signed volume of a box. Determinant rules can simplify it.",
      definition:
        "- \\([\\vec a\\,\\vec b\\,\\vec c]=\\vec a\\cdot(\\vec b\\times\\vec c)\\), a determinant.\n" +
        "- Two equal vectors give \\(0\\). Coplanar vectors give \\(0\\).\n" +
        "- Adding a multiple of one column (or row) to another leaves it unchanged.\n" +
        "- \\((\\vec p\\times\\vec q)\\times\\vec r=(\\vec p\\cdot\\vec r)\\vec q-(\\vec q\\cdot\\vec r)\\vec p\\).",
      visualizationSlug: "triple-product-box",
      formula: {
        label: "Box product as a determinant",
        latex: "[\\vec a\\,\\vec b\\,\\vec c]=\\begin{vmatrix}a_1&a_2&a_3\\\\ b_1&b_2&b_3\\\\ c_1&c_2&c_3\\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Find \\([\\vec a\\,\\vec b\\,\\vec c]\\) for \\((1,1,0)\\), \\((0,1,1)\\), \\((1,0,1)\\).",
        steps: [
          "Expand: \\(1(1-0)-1(0-1)+0\\).",
        ],
        answer: "\\(2\\)",
      },
      selfCheckExample: {
        prompt: "For what \\(x\\) are \\((1,0,1)\\), \\((0,1,1)\\), \\((1,1,x)\\) coplanar?",
        steps: [
          "Determinant \\(=1(x-1)+1(0-1)=x-2\\).",
          "Set it to 0.",
        ],
        answer: "\\(x=2\\)",
      },
      practiceSet: [
        { prompt: "\\([\\hat i\\,\\hat j\\,\\hat k]\\)?", answer: "\\(1\\)" },
        { prompt: "\\([\\vec a\\,\\vec a\\,\\vec b]\\)?", answer: "\\(0\\)" },
        { prompt: "\\([\\hat j\\,\\hat i\\,\\hat k]\\)?", answer: "\\(-1\\)" },
        { prompt: "Volume of the box on \\(2\\hat i,3\\hat j,4\\hat k\\)?", answer: "\\(24\\)" },
      ],
      pyqExampleId: "93d5fe3d-47a0-4117-a712-16a976f613fa",
      traps: [
        {
          title: "Judging dependence by sight",
          body: "Letters in the components do not mean the value depends on them. Simplify the determinant first.",
        },
        {
          title: "Swapping changes the sign",
          body: "Interchanging two vectors in a box product multiplies it by \\(-1\\). Cyclic order keeps it.",
        },
        {
          title: "Cross product order",
          body: "\\(\\vec p\\times\\vec q=-\\vec q\\times\\vec p\\). Track the sign in every expansion.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmva-plane",
      name: "A vector in the plane of two vectors",
      intuition:
        "Any vector in the plane of \\(\\vec a\\) and \\(\\vec b\\) is a mix of them. To make it perpendicular to \\(\\vec a\\), choose the mix so its dot with \\(\\vec a\\) is zero.",
      definition:
        "- In the plane of \\(\\vec a,\\vec b\\): \\(\\vec r=m\\vec a+n\\vec b\\).\n" +
        "- Perpendicular to \\(\\vec a\\): \\(\\vec r\\cdot\\vec a=0\\).\n" +
        "- A quick choice: \\((\\vec a\\cdot\\vec b)\\vec a-(\\vec a\\cdot\\vec a)\\vec b\\).\n" +
        "- Divide by its length for a unit vector. Both signs are possible.",
      formula: {
        label: "In the plane and perpendicular to a",
        latex: "\\vec r\\parallel(\\vec a\\cdot\\vec b)\\,\\vec a-(\\vec a\\cdot\\vec a)\\,\\vec b",
      },
      authoredExample: {
        prompt: "Find a unit vector in the plane of \\(\\hat i+\\hat j\\) and \\(\\hat j+\\hat k\\), perpendicular to \\(\\hat i+\\hat j\\).",
        steps: [
          "\\(\\vec a\\cdot\\vec b=1\\), \\(\\vec a\\cdot\\vec a=2\\).",
          "\\(\\vec a-2\\vec b=\\hat i-\\hat j-2\\hat k\\).",
        ],
        answer: "\\(\\dfrac{\\hat i-\\hat j-2\\hat k}{\\sqrt6}\\)",
      },
      selfCheckExample: {
        prompt: "Find a unit vector in the plane of \\(\\hat i\\) and \\(\\hat i+\\hat j+\\hat k\\), perpendicular to \\(\\hat i\\).",
        steps: [
          "Subtract the part along \\(\\hat i\\): \\(\\hat j+\\hat k\\).",
        ],
        answer: "\\(\\dfrac{\\hat j+\\hat k}{\\sqrt2}\\)",
      },
      practiceSet: [
        { prompt: "Unit vector along \\(3\\hat i+4\\hat j\\)?", answer: "\\(\\dfrac{3\\hat i+4\\hat j}{5}\\)" },
        { prompt: "Is \\(\\hat i-\\hat j\\) perpendicular to \\(\\hat i+\\hat j\\)?", answer: "Yes" },
        { prompt: "\\(|\\hat j-\\hat k|\\)?", answer: "\\(\\sqrt2\\)" },
        { prompt: "\\((2,1,0)\\cdot(1,-2,5)\\)?", answer: "\\(0\\)" },
      ],
      pyqExampleId: "deca4d1a-8ea4-407d-8d50-a7e3aa4433b5",
      traps: [
        {
          title: "Checking only one condition",
          body: "An option may be perpendicular but not in the plane. Test both: dot with \\(\\vec a\\) and the box product with \\(\\vec a,\\vec b\\).",
        },
        {
          title: "Not a unit vector",
          body: "Check that the chosen vector has length 1.",
        },
        {
          title: "Using the cross product",
          body: "\\(\\vec a\\times\\vec b\\) is perpendicular to the plane, not a vector inside it.",
        },
      ],
    },
  ],
};
