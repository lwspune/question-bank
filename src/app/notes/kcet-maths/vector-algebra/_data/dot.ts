import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_VA_DOT_NOTE: SubtopicNote = {
  subtopicName: "Dot Product, Lengths and Projections",
  title: "Dot Product, Lengths and Projections",
  oneLineDefinition:
    "Lengths of sums and medians, the test for perpendicular vectors, and the part of one vector along another.",
  whyItMatters:
    "9 questions, 7 of them EASY. A length squared is a dot product of a vector with itself.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmva-length",
      name: "Lengths of sums and medians",
      intuition:
        "\\(|\\vec a+\\vec b|\\) is not \\(|\\vec a|+|\\vec b|\\), because the directions differ. Square it, and the dot product brings the angle in.",
      definition:
        "- \\(|\\vec a\\pm\\vec b|^2=|\\vec a|^2+|\\vec b|^2\\pm2|\\vec a||\\vec b|\\cos\\theta\\).\n" +
        "- \\(|x\\hat i+y\\hat j+z\\hat k|=\\sqrt{x^2+y^2+z^2}\\).\n" +
        "- Median through \\(A\\): \\(\\dfrac12\\left(\\overrightarrow{AB}+\\overrightarrow{AC}\\right)\\).\n" +
        "- Unit vectors: \\(|\\hat a+\\hat b|^2=2+2\\cos\\theta\\).\n" +
        "- \\(\\dfrac{\\vec a}{|\\vec a|}\\) is a unit vector.",
      visualizationSlug: "vector-addition",
      formula: {
        label: "Length of a sum",
        latex: "|\\vec a+\\vec b|^2=|\\vec a|^2+|\\vec b|^2+2\\,\\vec a\\cdot\\vec b",
      },
      authoredExample: {
        prompt: "\\(\\overrightarrow{AB}=2\\hat i+\\hat j+5\\hat k\\) and \\(\\overrightarrow{AC}=4\\hat i+3\\hat j-\\hat k\\). Find the length of the median through \\(A\\).",
        steps: [
          "Half the sum is \\(3\\hat i+2\\hat j+2\\hat k\\).",
          "\\(\\sqrt{9+4+4}\\).",
        ],
        answer: "\\(\\sqrt{17}\\)",
      },
      selfCheckExample: {
        prompt: "\\(|\\vec a|=3\\), \\(|\\vec b|=4\\) and the angle is \\(60^\\circ\\). Find \\(|\\vec a-\\vec b|\\).",
        steps: [
          "\\(9+16-2\\cdot3\\cdot4\\cdot\\dfrac12=13\\).",
        ],
        answer: "\\(\\sqrt{13}\\)",
      },
      practiceSet: [
        { prompt: "\\(|2\\hat i-3\\hat j+6\\hat k|\\)?", answer: "7" },
        { prompt: "Unit vector along \\(3\\hat i+4\\hat j\\)?", answer: "\\(\\dfrac{3\\hat i+4\\hat j}{5}\\)" },
        { prompt: "\\(\\hat a\\perp\\hat b\\). \\(|\\hat a+\\hat b|\\)?", answer: "\\(\\sqrt2\\)" },
        { prompt: "\\(\\hat a-\\hat b\\) is a unit vector. Angle?", answer: "\\(60^\\circ\\)" },
      ],
      pyqExampleId: "0dec79a6-5eec-4f2b-808c-08b34bb3993c",
      traps: [
        {
          title: "Take the root at the end",
          body: "\\(\\dfrac{\\vec a}2\\) and \\(\\dfrac{\\vec b}3\\) are unit vectors at \\(120^\\circ\\), so the square of the length is 3 and the length is \\(\\sqrt3\\). The print had 3 but not \\(\\sqrt3\\), and everybody got the mark.",
        },
        {
          title: "Sum or difference",
          body: "\\(|\\hat a+\\hat b|=1\\) needs \\(\\theta=\\dfrac{2\\pi}3\\). The option \\(\\dfrac\\pi3\\) belongs to \\(|\\hat a-\\hat b|=1\\).",
        },
        {
          title: "Half of the sum",
          body: "The sum of the two sides is the diagonal of the parallelogram. The median is half of it, so divide by 2 before you find the length.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmva-perp",
      name: "Perpendicular vectors",
      intuition:
        "The cosine of a right angle is 0. So for non-zero vectors, a dot product of 0 and a right angle always come together. That turns a right angle into one simple equation.",
      definition:
        "- \\(\\vec a\\cdot\\vec b=a_1b_1+a_2b_2+a_3b_3\\).\n" +
        "- Perpendicular: \\(\\vec a\\cdot\\vec b=0\\).\n" +
        "- \\(|\\vec a+\\vec b|^2-|\\vec a-\\vec b|^2=4\\,\\vec a\\cdot\\vec b\\).\n" +
        "- Equal diagonals of a parallelogram mean a rectangle.\n" +
        "- \\((\\vec a+\\lambda\\vec b)\\cdot\\vec c=\\vec a\\cdot\\vec c+\\lambda\\,\\vec b\\cdot\\vec c\\).",
      visualizationSlug: "parallelogram-diagonals",
      formula: {
        label: "Test for a right angle",
        latex: "\\vec a\\perp\\vec b\\ \\Leftrightarrow\\ \\vec a\\cdot\\vec b=0",
      },
      authoredExample: {
        prompt: "\\(\\vec a=3\\hat i+\\hat j+2\\hat k\\), \\(\\vec b=\\hat i+2\\hat j-\\hat k\\), \\(\\vec c=2\\hat i+\\hat j+\\hat k\\). Find \\(\\lambda\\) if \\(\\vec a+\\lambda\\vec b\\) is perpendicular to \\(\\vec c\\).",
        steps: [
          "\\(\\vec a\\cdot\\vec c=6+1+2=9\\).",
          "\\(\\vec b\\cdot\\vec c=2+2-1=3\\).",
          "\\(9+3\\lambda=0\\).",
        ],
        answer: "\\(-3\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(m\\) if \\(m\\hat i+3\\hat j-2\\hat k\\) is perpendicular to \\(2\\hat i+4\\hat j+\\hat k\\).",
        steps: [
          "\\(2m+12-2=0\\).",
        ],
        answer: "\\(-5\\)",
      },
      practiceSet: [
        { prompt: "\\((\\hat i+2\\hat j+3\\hat k)\\cdot(3\\hat i-\\hat k)\\)?", answer: "0" },
        { prompt: "\\(|\\vec a|=|\\vec b|\\). \\((\\vec a+\\vec b)\\cdot(\\vec a-\\vec b)\\)?", answer: "0" },
        { prompt: "Angle between \\(\\hat i+\\hat j\\) and \\(\\hat i\\)?", answer: "\\(45^\\circ\\)" },
        { prompt: "\\(\\hat i\\cdot\\hat j\\)?", answer: "0" },
      ],
      pyqExampleId: "e7315e23-8122-4676-87e4-7dba80c8daf5",
      traps: [
        {
          title: "Keep the sign",
          body: "\\(2+2\\lambda+3=0\\) gives \\(-\\dfrac52\\). The options \\(\\dfrac52\\) and \\(-\\dfrac25\\) change the sign or turn the fraction over.",
        },
        {
          title: "One equation, one value",
          body: "\\(4+4\\lambda=0\\) is linear, so \\(\\pm1\\) cannot be the answer.",
        },
        {
          title: "Only the sum is asked",
          body: "\\(2\\alpha+2\\beta-2=0\\) does not give \\(\\alpha\\) and \\(\\beta\\) one by one. It gives \\(\\alpha+\\beta=1\\), which is enough.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmva-projection",
      name: "Projection and components",
      intuition:
        "Hold a light straight above a line. The shadow of \\(\\vec a\\) on the line of \\(\\vec b\\) is its projection. Its length is \\(|\\vec a|\\cos\\theta\\), and the dot product gives it when you divide by \\(|\\vec b|\\).",
      definition:
        "- Projection of \\(\\vec a\\) on \\(\\vec b\\) (a number): \\(\\dfrac{\\vec a\\cdot\\vec b}{|\\vec b|}\\).\n" +
        "- Part of \\(\\vec a\\) along \\(\\vec b\\) (a vector): \\(\\dfrac{\\vec a\\cdot\\vec b}{|\\vec b|^2}\\,\\vec b\\).\n" +
        "- Part perpendicular to \\(\\vec b\\): \\(\\vec a\\) minus the part along \\(\\vec b\\).\n" +
        "- A negative projection means that the angle is more than \\(90^\\circ\\).",
      visualizationSlug: "vector-projection",
      formula: {
        label: "Projection of a on b",
        latex: "\\dfrac{\\vec a\\cdot\\vec b}{|\\vec b|}",
      },
      authoredExample: {
        prompt: "Find the projection of \\(5\\hat i+2\\hat j+\\hat k\\) on \\(2\\hat i-\\hat j+2\\hat k\\).",
        steps: [
          "Dot product: \\(10-2+2=10\\).",
          "Length of the second vector: 3.",
        ],
        answer: "\\(\\dfrac{10}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Split \\(4\\hat i+7\\hat j\\) into parts parallel and perpendicular to \\(2\\hat i+\\hat j\\).",
        steps: [
          "\\(\\dfrac{8+7}{5}=3\\), so the parallel part is \\(6\\hat i+3\\hat j\\).",
          "The rest is \\(-2\\hat i+4\\hat j\\), and \\(-4+4=0\\) checks it.",
        ],
        answer: "\\(6\\hat i+3\\hat j\\) and \\(-2\\hat i+4\\hat j\\)",
      },
      practiceSet: [
        { prompt: "Projection of \\(\\hat k\\) on \\(3\\hat i+4\\hat k\\)?", answer: "\\(\\dfrac45\\)" },
        { prompt: "\\(\\vec a\\cdot\\vec b=12\\), \\(|\\vec b|=4\\). Projection of \\(\\vec a\\) on \\(\\vec b\\)?", answer: "3" },
        { prompt: "Projection of \\(\\hat i\\) on \\(\\hat j\\)?", answer: "0" },
        { prompt: "Projection of \\(\\hat j\\) on \\(\\hat i+\\hat j+\\hat k\\)?", answer: "\\(\\dfrac{1}{\\sqrt3}\\)" },
      ],
      pyqExampleId: "156f0fa1-1f4c-415b-8908-ae9b6de20104",
      traps: [
        {
          title: "Same number, other form",
          body: "\\(\\dfrac1{\\sqrt6}=\\dfrac{\\sqrt6}6\\). The options \\(\\sqrt6\\) and 6 forget to divide, or divide the wrong way.",
        },
        {
          title: "Once or twice",
          body: "Divide by \\(|\\vec b|\\) for a number, but by \\(|\\vec b|^2\\) for the vector part. For \\(\\vec\\beta_1\\) in 2022 the factor is \\(\\dfrac{-5}{10}=-\\dfrac12\\), so the part points against \\(\\vec\\alpha\\).",
        },
      ],
    },
  ],
};
