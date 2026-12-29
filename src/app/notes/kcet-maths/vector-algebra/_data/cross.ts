import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_VA_CROSS_NOTE: SubtopicNote = {
  subtopicName: "Cross Product and Triple Product",
  title: "Cross Product and Triple Product",
  oneLineDefinition:
    "The identity that joins both products, the test for parallel vectors, equations with an unknown vector, and volume.",
  whyItMatters:
    "8 questions, 5 of them EASY. Most of the easy ones use a single identity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmva-identity",
      name: "Cross product and the identity",
      intuition:
        "The dot product carries \\(\\cos\\theta\\) and the cross product carries \\(\\sin\\theta\\). Square and add them, and the angle disappears because \\(\\sin^2\\theta+\\cos^2\\theta=1\\).",
      definition:
        "- \\(|\\vec a\\times\\vec b|=|\\vec a||\\vec b|\\sin\\theta\\), the area of the parallelogram.\n" +
        "- \\(|\\vec a\\times\\vec b|^2+(\\vec a\\cdot\\vec b)^2=|\\vec a|^2|\\vec b|^2\\).\n" +
        "- Parallel vectors: \\(\\vec a\\times\\vec b=\\vec0\\).\n" +
        "- \\(\\vec b\\times\\vec a=-(\\vec a\\times\\vec b)\\).\n" +
        "- \\(\\hat i\\times\\hat j=\\hat k\\), \\(\\hat j\\times\\hat k=\\hat i\\), \\(\\hat k\\times\\hat i=\\hat j\\).",
      visualizationSlug: "cross-product-area",
      formula: {
        label: "Identity of the two products",
        latex: "|\\vec a\\times\\vec b|^2+(\\vec a\\cdot\\vec b)^2=|\\vec a|^2|\\vec b|^2",
      },
      authoredExample: {
        prompt: "\\(|\\vec a|=5\\), \\(|\\vec b|=5\\) and \\(\\vec a\\cdot\\vec b=7\\). Find \\(|\\vec a\\times\\vec b|\\).",
        steps: [
          "\\(625-49=576\\).",
        ],
        answer: "24",
      },
      selfCheckExample: {
        prompt: "\\(|\\vec a\\times\\vec b|^2+(\\vec a\\cdot\\vec b)^2=441\\) and \\(|\\vec b|=3\\). Find \\(|\\vec a|\\).",
        steps: [
          "\\(9|\\vec a|^2=441\\), so \\(|\\vec a|^2=49\\).",
        ],
        answer: "7",
      },
      practiceSet: [
        { prompt: "\\(\\hat k\\times\\hat j\\)?", answer: "\\(-\\hat i\\)" },
        { prompt: "\\(|\\vec a|=2,|\\vec b|=3\\), angle \\(30^\\circ\\). \\(|\\vec a\\times\\vec b|\\)?", answer: "3" },
        { prompt: "\\(\\vec a\\times\\vec a\\)?", answer: "\\(\\vec0\\)" },
        { prompt: "Area of the parallelogram on \\(\\hat i\\) and \\(\\hat i+\\hat j\\)?", answer: "1" },
      ],
      pyqExampleId: "5f268162-a472-4044-8648-4c88a61d584b",
      traps: [
        {
          title: "Parallel, not perpendicular",
          body: "\\(\\vec a\\times\\vec b=\\vec0\\) says that \\(\\sin\\theta=0\\), so the vectors are parallel. A right angle belongs to the dot product.",
        },
        {
          title: "Subtract the square",
          body: "\\(400-12^2=256\\) gives 16. Subtracting 12 in place of \\(12^2\\) leaves 388, which is not a square, so you will notice it.",
        },
        {
          title: "Do not stop at the square",
          body: "\\(16|\\vec b|^2=144\\) gives \\(|\\vec b|^2=9\\) and \\(|\\vec b|=3\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmva-equation",
      name: "Vector equations and the triple product",
      intuition:
        "A relation such as \\(\\vec a=-2\\vec b-3\\vec c\\) lets you replace one vector by the others. After that many cross products vanish, because a vector crossed with itself is zero.",
      definition:
        "- Replace one vector, then use \\(\\vec b\\times\\vec b=\\vec0\\) and \\(\\vec c\\times\\vec b=-\\vec b\\times\\vec c\\).\n" +
        "- Unknown \\(\\vec c\\): write \\(x\\hat i+y\\hat j+z\\hat k\\) and compare components.\n" +
        "- \\([\\vec a\\,\\vec b\\,\\vec c]=\\vec a\\cdot(\\vec b\\times\\vec c)\\) is a determinant.\n" +
        "- Its modulus is the volume of the box with those edges.\n" +
        "- The triple product is 0 when two of the three vectors are equal.",
      visualizationSlug: "triple-product-box",
      formula: {
        label: "Scalar triple product",
        latex: "[\\vec a\\,\\vec b\\,\\vec c]=\\begin{vmatrix}a_1&a_2&a_3\\\\b_1&b_2&b_3\\\\c_1&c_2&c_3\\end{vmatrix}",
      },
      authoredExample: {
        prompt: "\\(\\vec a=\\hat i+\\hat k\\), \\(\\vec a\\times\\vec c=-2\\hat i+3\\hat j+2\\hat k\\) and \\(\\vec a\\cdot\\vec c=5\\). Find \\(\\vec c\\).",
        steps: [
          "With \\(\\vec c=x\\hat i+y\\hat j+z\\hat k\\), \\(\\vec a\\times\\vec c=-y\\hat i+(x-z)\\hat j+y\\hat k\\).",
          "\\(y=2\\) and \\(x-z=3\\).",
          "\\(x+z=5\\), so \\(x=4\\) and \\(z=1\\).",
        ],
        answer: "\\(4\\hat i+2\\hat j+\\hat k\\)",
      },
      selfCheckExample: {
        prompt: "Find the volume of the box with edges \\(\\hat i+2\\hat j\\), \\(\\hat j+3\\hat k\\) and \\(2\\hat i+\\hat k\\).",
        steps: [
          "Determinant: \\(1(1-0)-2(0-6)+0\\).",
        ],
        answer: "13 cubic units",
      },
      practiceSet: [
        { prompt: "\\([\\hat i\\,\\hat j\\,\\hat k]\\)?", answer: "1" },
        { prompt: "\\([\\vec a\\,\\vec a\\,\\vec b]\\)?", answer: "0" },
        { prompt: "\\((2\\vec b)\\times\\vec b\\)?", answer: "\\(\\vec0\\)" },
        { prompt: "\\(\\vec c\\times\\vec b\\) in terms of \\(\\vec b\\times\\vec c\\)?", answer: "\\(-\\vec b\\times\\vec c\\)" },
      ],
      pyqExampleId: "1c5bb64a-94e7-4493-9078-048971bbac0c",
      traps: [
        {
          title: "The dot product alone decides",
          body: "In the 2026 question, \\(\\vec a\\cdot\\vec c=3\\) needs components with sum 3. The four options have sums \\(\\dfrac53,\\dfrac53,3\\) and \\(-\\dfrac13\\), so only one remains.",
        },
        {
          title: "Order of the cross product",
          body: "\\(\\vec a\\times\\vec b=-3\\,\\vec c\\times\\vec b=+3\\,\\vec b\\times\\vec c\\). Losing one sign changes 6 into another number.",
        },
        {
          title: "Three ones, three zeros",
          body: "With \\(\\vec p,\\vec q,\\vec r\\) as in the 2024 question, \\(\\vec a\\cdot\\vec p=1\\) but \\(\\vec b\\cdot\\vec p=0\\). So each of the three brackets gives 1.",
        },
      ],
    },
  ],
};
