import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_DT_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Area of a Triangle and Linear Equations",
  title: "Area of a Triangle and Linear Equations",
  oneLineDefinition:
    "Finding an area from three vertices, and deciding how many solutions a pair of equations has.",
  whyItMatters:
    "5 questions, all of them EASY and 2 of them from 2026. Both topics are short and safe marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmdt-area",
      name: "Area of a triangle",
      intuition:
        "Two sides of the triangle as columns give the area of a parallelogram. The triangle is half of it. The sign only tells you the direction in which the corners were taken, so drop it.",
      definition:
        "- Area \\(=\\dfrac12|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)|\\).\n" +
        "- If two vertices lie on an axis, use base times height.\n" +
        "- Area 0: the three points are in one line.\n" +
        "- Known area, unknown coordinate: the modulus gives two values.",
      formula: {
        label: "Area from three vertices",
        latex: "\\dfrac12\\left|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\\right|",
      },
      authoredExample: {
        prompt: "Find the area of the triangle with vertices \\((1,2)\\), \\((4,8)\\) and \\((6,-1)\\).",
        steps: [
          "\\(1(8+1)+4(-1-2)+6(2-8)\\).",
          "\\(9-12-36=-39\\).",
        ],
        answer: "19.5 sq. units",
      },
      selfCheckExample: {
        prompt: "The triangle with vertices \\((-2,0)\\), \\((6,0)\\), \\((0,k)\\) has area 20. Find \\(k\\).",
        steps: [
          "Base 8: \\(\\dfrac12\\cdot8\\cdot|k|=20\\).",
        ],
        answer: "\\(\\pm5\\)",
      },
      practiceSet: [
        { prompt: "Vertices \\((0,0),(4,0),(0,7)\\). Area?", answer: "14" },
        { prompt: "Are \\((1,1),(2,3),(3,5)\\) in one line?", answer: "Yes" },
        { prompt: "Vertices \\((0,0),(2,5),(4,1)\\). Area?", answer: "9" },
        { prompt: "\\((0,0),(1,2),(3,k)\\) in one line. \\(k\\)?", answer: "6" },
      ],
      pyqExampleId: "32449969-d784-4191-ab03-4e7e433d8fc3",
      traps: [
        {
          title: "Half at the end",
          body: "The bracket for the first question adds up to 31, and the area is 15.5. Stopping at 31 means that the half is missing.",
        },
        {
          title: "Modulus",
          body: "\\(|k|=3\\) gives 3 and \\(-3\\). Only one of them was printed, so there was no doubt.",
        },
        {
          title: "Read what P is",
          body: "The area was written as \\(\\dfrac P4\\). So \\(P\\) is four times the area: \\(4\\times\\dfrac{61}{2}=122\\). The area itself was another option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmdt-system",
      name: "How many solutions",
      intuition:
        "Two equations in two unknowns are two lines. They cross once, or never, or they are the same line. The determinant of the coefficients tells you whether they cross.",
      definition:
        "- \\(\\begin{vmatrix}a_1&b_1\\\\a_2&b_2\\end{vmatrix}\\ne0\\): exactly one solution.\n" +
        "- \\(\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}=\\dfrac{c_1}{c_2}\\): the same line, infinitely many solutions.\n" +
        "- \\(\\dfrac{a_1}{a_2}=\\dfrac{b_1}{b_2}\\ne\\dfrac{c_1}{c_2}\\): parallel lines, no solution.\n" +
        "- For \\(AX=O\\): a nonzero solution exists only when \\(|A|=0\\).",
      formula: {
        label: "Test for one solution",
        latex: "a_1b_2-a_2b_1\\ne0",
      },
      authoredExample: {
        prompt: "For which \\(k\\) does \\(2x+ky=7\\), \\(6x+9y=5\\) have no solution?",
        steps: [
          "\\(2\\cdot9-6k=0\\), so \\(k=3\\).",
          "\\(\\dfrac26=\\dfrac39\\), but \\(\\dfrac75\\ne\\dfrac13\\).",
        ],
        answer: "\\(k=3\\)",
      },
      selfCheckExample: {
        prompt: "How many solutions has \\(3x-y=4\\), \\(6x-2y=8\\)?",
        steps: [
          "The second equation is twice the first.",
        ],
        answer: "Infinitely many",
      },
      practiceSet: [
        { prompt: "\\(x+y=1\\), \\(x-y=3\\): number of solutions?", answer: "1" },
        { prompt: "\\(x+y=1\\), \\(x+y=2\\): number of solutions?", answer: "0" },
        { prompt: "\\(x+5y=0\\), \\(2x+3y=0\\): solution?", answer: "\\((0,0)\\) only" },
        { prompt: "\\(|A|\\ne0\\). Solution of \\(AX=B\\)?", answer: "\\(X=A^{-1}B\\)" },
      ],
      pyqExampleId: "64233167-0728-4c7f-9a02-968508773df4",
      traps: [
        {
          title: "Only two solutions",
          body: "Two different straight lines never meet twice. So \"only two solutions\" is always wrong here, and it was printed both times.",
        },
        {
          title: "Do not solve",
          body: "The question asks how many, not which. For \\(x+2y=3\\), \\(2x+3y=3\\) the determinant is \\(3-4=-1\\), and that finishes it.",
        },
        {
          title: "Check the constants too",
          body: "Equal ratios for \\(x\\) and \\(y\\) are not enough. The constants decide between the same line and parallel lines.",
        },
      ],
    },
  ],
};
