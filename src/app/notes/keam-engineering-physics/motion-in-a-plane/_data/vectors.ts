import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MP_VECTORS_NOTE: SubtopicNote = {
  subtopicName: "Vectors and Their Products",
  title: "Vectors and Their Products",
  oneLineDefinition:
    "Size and direction of a vector, limits of a resultant, and the scalar and vector products.",
  whyItMatters:
    "11 questions: 2 from KEAM Pharmacy and 9 from KEAM Engineering (all of them EASY). Work with components.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepmp-unit",
      name: "Size, unit vector and direction",
      intuition:
        "Dividing a vector by its own size leaves only its direction. Multiply this unit vector by any length to get a parallel vector of that length.",
      definition:
        "- \\(|\\vec A|=\\sqrt{A_x^2+A_y^2+A_z^2}\\) and \\(\\hat A=\\dfrac{\\vec A}{|\\vec A|}\\).\n" +
        "- A unit vector has the squares of its components adding to 1.\n" +
        "- Angle with the \\(x\\)-axis: \\(\\cos\\alpha=\\dfrac{A_x}{|\\vec A|}\\). The other axes work in the same way.\n" +
        "- In a plane, \\(\\tan\\theta=\\dfrac{A_y}{A_x}\\).",
      visualizationSlug: "magnitude-right-triangle",
      formula: {
        label: "Vector of a given length",
        latex: "\\vec V=V\\,\\dfrac{\\vec A}{|\\vec A|}",
      },
      authoredExample: {
        prompt: "Find the vector of length 26 along \\(5\\hat i+12\\hat j\\).",
        steps: [
          "\\(|5\\hat i+12\\hat j|=13\\).",
          "Multiply by \\(\\dfrac{26}{13}=2\\).",
        ],
        answer: "\\(10\\hat i+24\\hat j\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between \\(2\\hat i+2\\hat j\\) and the \\(x\\)-axis.",
        steps: [
          "\\(\\tan\\theta=\\dfrac22=1\\).",
        ],
        answer: "\\(45^\\circ\\)",
      },
      practiceSet: [
        { prompt: "\\(|2\\hat i-\\hat j+2\\hat k|\\)?", answer: "3" },
        { prompt: "\\(0.6\\hat i+b\\hat j\\) is a unit vector: \\(b>0\\)?", answer: "0.8" },
        { prompt: "Angle of \\(\\hat i+\\sqrt3\\hat j\\) with the \\(x\\)-axis?", answer: "\\(60^\\circ\\)" },
        { prompt: "Cosine of the angle of \\(\\hat i+2\\hat j+2\\hat k\\) with the \\(z\\)-axis?", answer: "\\(\\dfrac23\\)" },
      ],
      pyqExampleId: "06747546-6f80-44ce-b2cb-4cc9bbbeeb8d",
      traps: [
        {
          title: "Forgetting to divide",
          body: "Multiplying the vector itself by the new length makes it too long. First divide by the old size.",
        },
        {
          title: "Square each decimal",
          body: "For \\(0.4\\) and \\(0.3\\) the squares are \\(0.16\\) and \\(0.09\\). Adding the components first gives a wrong third component.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmp-products",
      name: "Resultants and products",
      intuition:
        "Vectors add part by part. The scalar product is a number, and the vector product is a new vector at right angles to both.",
      definition:
        "- The resultant of sizes \\(a\\) and \\(b\\) lies from \\(|a-b|\\) to \\(a+b\\).\n" +
        "- \\(\\vec A\\cdot\\vec B=A_xB_x+A_yB_y+A_zB_z=AB\\cos\\theta\\).\n" +
        "- \\(|\\vec A\\times\\vec B|=AB\\sin\\theta\\) and \\(\\vec B\\times\\vec A=-\\vec A\\times\\vec B\\).\n" +
        "- Only quantities of the same kind can be added. Multiplying different kinds is allowed.\n" +
        "- Difference of two vectors: \\(|\\vec A-\\vec B|=\\sqrt{A^2+B^2-2AB\\cos\\theta}\\).",
      visualizationSlug: "lmf-resultant-parallelogram",
      formula: {
        label: "Resultant",
        latex: "R=\\sqrt{a^2+b^2+2ab\\cos\\theta}",
      },
      authoredExample: {
        prompt: "Find \\(c\\) if \\(4\\hat i+c\\hat j-\\hat k\\) is perpendicular to \\(\\hat i+2\\hat j+6\\hat k\\).",
        steps: [
          "The scalar product is zero: \\(4+2c-6=0\\).",
        ],
        answer: "\\(c=1\\)",
      },
      selfCheckExample: {
        prompt: "Can forces of 6 N and 10 N have a resultant of 3 N?",
        steps: [
          "The smallest resultant is \\(10-6=4\\) N.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "\\((\\hat i+\\hat j)\\cdot(\\hat i-\\hat j)\\)?", answer: "0" },
        { prompt: "\\(\\hat i\\times\\hat j\\)?", answer: "\\(\\hat k\\)" },
        { prompt: "Resultant of 3 and 4 at right angles?", answer: "5" },
        { prompt: "Can a vector be multiplied by a number?", answer: "yes" },
      ],
      pyqExampleId: "b8317fcc-1089-4764-9562-b6fd0f3f3a3c",
      traps: [
        {
          title: "Order of a vector product",
          body: "Changing the order reverses the direction, so the angle between the two results is \\(180^\\circ\\), not \\(0^\\circ\\).",
        },
        {
          title: "Lower limit of the resultant",
          body: "Check \\(|a-b|\\) as well as \\(a+b\\). Sizes 7 and 2 cannot give 4, because the least resultant is 5.",
        },
        {
          title: "Wrong letters",
          body: "The \\(z\\) component of \\(\\vec A-\\vec B+\\vec C\\) uses only \\(z\\) parts. Options with one \\(x\\) or \\(y\\) part look almost the same.",
        },
      ],
    },
  ],
};
