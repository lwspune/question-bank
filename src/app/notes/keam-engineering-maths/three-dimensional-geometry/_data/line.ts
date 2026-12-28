import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TD_LINE_NOTE: SubtopicNote = {
  subtopicName: "Equation of a Line in Space",
  title: "Equation of a Line in Space",
  oneLineDefinition:
    "Writing a line from a point and a direction or from two points, and testing whether a point lies on it.",
  whyItMatters:
    "25 questions, 10 from 2026. One point and one direction give the line in either form.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemtd-forms",
      name: "Vector form and symmetric form",
      intuition:
        "Both forms carry the same two facts. The point sits in the numerators with its signs changed, and the direction sits in the denominators.",
      definition:
        "- Vector form: \\(\\vec r=\\vec a+\\lambda\\vec b\\).\n" +
        "- Symmetric form: \\(\\dfrac{x-x_1}{a}=\\dfrac{y-y_1}{b}=\\dfrac{z-z_1}{c}\\).\n" +
        "- A parallel line keeps the direction and changes the point.\n" +
        "- Parallel to the \\(x\\)-axis: direction \\((1,0,0)\\). Equally inclined to the axes: \\((1,1,1)\\).\n" +
        "- Before reading the direction, make each numerator \\(x-x_1\\): \\(\\dfrac{3-x}{2}=\\dfrac{x-3}{-2}\\) and \\(\\dfrac{2y+1}{6}=\\dfrac{y+\\dfrac12}{3}\\).",
      formula: {
        label: "Symmetric form",
        latex: "\\dfrac{x-x_1}{a}=\\dfrac{y-y_1}{b}=\\dfrac{z-z_1}{c}",
      },
      authoredExample: {
        prompt: "Find the line through \\((2,0,-3)\\) parallel to \\(\\dfrac{4-x}{3}=\\dfrac{3y+1}{6}=\\dfrac{z}{5}\\).",
        steps: [
          "\\(\\dfrac{4-x}{3}=\\dfrac{x-4}{-3}\\) and \\(\\dfrac{3y+1}{6}=\\dfrac{y+\\dfrac13}{2}\\).",
          "Direction: \\((-3,2,5)\\).",
        ],
        answer: "\\(\\dfrac{x-2}{-3}=\\dfrac y2=\\dfrac{z+3}{5}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\dfrac{x+4}{1}=\\dfrac{y-3}{-2}=\\dfrac z7\\) in vector form.",
        steps: [
          "Point \\((-4,3,0)\\), direction \\((1,-2,7)\\).",
        ],
        answer: "\\(\\vec r=-4\\hat i+3\\hat j+\\lambda(\\hat i-2\\hat j+7\\hat k)\\)",
      },
      practiceSet: [
        { prompt: "Point on \\(\\dfrac{x+6}{2}=\\dfrac{y-1}{3}=\\dfrac{z+2}{4}\\) that you can read off?", answer: "\\((-6,1,-2)\\)" },
        { prompt: "Direction of the \\(z\\)-axis?", answer: "\\((0,0,1)\\)" },
        { prompt: "Direction of \\(\\dfrac{5-x}{1}=\\dfrac{y}{2}=\\dfrac{2z}{8}\\)?", answer: "\\((-1,2,4)\\)" },
        { prompt: "Line through the origin along \\(\\hat i+3\\hat j-\\hat k\\)?", answer: "\\(\\dfrac x1=\\dfrac y3=\\dfrac{z}{-1}\\)" },
      ],
      pyqExampleId: "6121592f-77c7-483b-8530-57a32d0d9100",
      traps: [
        {
          title: "Signs in the numerators",
          body: "The point \\((2,-7,11)\\) gives \\(x-2\\), \\(y+7\\), \\(z-11\\). KEAM's wrong options change these signs.",
        },
        {
          title: "Zero in a denominator is allowed",
          body: "In the symmetric form \\(\\dfrac{x-1}{0}\\) only says that \\(x=1\\) all along the line. It is not a division.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemtd-points",
      name: "Line through two points",
      intuition:
        "Subtract the points to get the direction, and use either point as the base. So the same line can be written in many ways, and you may need to scale the ratios to match an option.",
      definition:
        "- Direction: \\((x_2-x_1,\\ y_2-y_1,\\ z_2-z_1)\\).\n" +
        "- Any multiple of the direction is correct, including a negative one.\n" +
        "- To test an option: is the direction a multiple of yours, and is the base point on your line?",
      formula: {
        label: "Two-point form",
        latex: "\\dfrac{x-x_1}{x_2-x_1}=\\dfrac{y-y_1}{y_2-y_1}=\\dfrac{z-z_1}{z_2-z_1}",
      },
      authoredExample: {
        prompt: "Find the line through \\((5,-2,3)\\) and \\((1,4,11)\\) with the smallest whole-number ratios.",
        steps: [
          "Direction: \\((-4,6,8)\\), or \\((-2,3,4)\\).",
        ],
        answer: "\\(\\dfrac{x-5}{-2}=\\dfrac{y+2}{3}=\\dfrac{z-3}{4}\\)",
      },
      selfCheckExample: {
        prompt: "The line through \\((2,1,k)\\) and \\((6,3,4)\\) has direction \\((2,1,-3)\\). Find \\(k\\).",
        steps: [
          "The direction is \\((4,2,4-k)\\), twice the given one.",
          "\\(4-k=-6\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "Direction of the line through \\((1,0,0)\\) and \\((0,0,1)\\)?", answer: "\\((-1,0,1)\\)" },
        { prompt: "Is \\((3,-6,9)\\) the same direction as \\((-1,2,-3)\\)?", answer: "Yes" },
        { prompt: "Line through the origin and \\((2,5,9)\\)?", answer: "\\(\\dfrac x2=\\dfrac y5=\\dfrac z9\\)" },
        { prompt: "\\((2,2,2)\\) and \\((7,7,7)\\) lie on which line?", answer: "\\(x=y=z\\)" },
      ],
      pyqExampleId: "59c3c346-2595-403d-905e-3c4990f8afd1",
      traps: [
        {
          title: "Right direction, wrong point",
          body: "An option may have the correct direction with a base point that is not on the line. Check the point as well.",
        },
        {
          title: "Scale all three",
          body: "\\((4,-6,-4)\\) becomes \\((-2,3,2)\\) when divided by \\(-2\\). Dividing only one of the numbers gives a different line.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemtd-on",
      name: "Is the point on the line?",
      intuition:
        "Every point of the line comes from one value of the parameter. Find that value from one coordinate, then see if the other two agree.",
      definition:
        "- General point: \\((x_1+a\\lambda,\\ y_1+b\\lambda,\\ z_1+c\\lambda)\\).\n" +
        "- Find \\(\\lambda\\) from the simplest coordinate and check the others.\n" +
        "- Line meets the \\(xy\\)-plane where \\(z=0\\), the \\(yz\\)-plane where \\(x=0\\), and the \\(zx\\)-plane where \\(y=0\\).",
      formula: {
        label: "General point",
        latex: "(x_1+a\\lambda,\\ y_1+b\\lambda,\\ z_1+c\\lambda)",
      },
      authoredExample: {
        prompt: "Where does \\(\\dfrac{x-1}{2}=\\dfrac{y+4}{3}=\\dfrac{z-6}{-2}\\) meet the \\(xy\\)-plane?",
        steps: [
          "\\(z=0\\) gives \\(-2\\lambda=-6\\), so \\(\\lambda=3\\).",
          "\\(x=7\\) and \\(y=5\\).",
        ],
        answer: "\\((7,5,0)\\)",
      },
      selfCheckExample: {
        prompt: "\\((9,p,q)\\) lies on the line through \\((3,1,2)\\) and \\((5,4,1)\\). Find \\(p\\) and \\(q\\).",
        steps: [
          "General point: \\((3+2\\lambda,1+3\\lambda,2-\\lambda)\\).",
          "\\(\\lambda=3\\).",
        ],
        answer: "\\(p=10\\), \\(q=-1\\)",
      },
      practiceSet: [
        { prompt: "Is \\((5,7,9)\\) on \\(\\vec r=(1,1,1)+\\lambda(2,3,4)\\)?", answer: "Yes", method: "\\(\\lambda=2\\)" },
        { prompt: "Which coordinate is 0 on the \\(yz\\)-plane?", answer: "\\(x\\)" },
        { prompt: "\\((4,k,1)\\) is on \\(\\dfrac{x}{4}=\\dfrac{y-2}{5}=\\dfrac{z}{1}\\). \\(k\\)?", answer: "7" },
        { prompt: "\\(\\lambda=0\\) gives which point of \\(\\vec r=\\vec a+\\lambda\\vec b\\)?", answer: "\\(\\vec a\\)" },
      ],
      pyqExampleId: "1f722ac5-99e4-498c-8170-22930653f8c5",
      traps: [
        {
          title: "One coordinate is not enough",
          body: "KEAM offers points with two correct coordinates and one wrong. Check all three before you mark.",
        },
        {
          title: "Direction is not a point",
          body: "In \\(\\vec r=\\vec a+\\lambda\\vec b\\), the numbers of \\(\\vec b\\) give a direction. The point \\((b_1,b_2,b_3)\\) usually is not on the line, although it may be printed.",
        },
      ],
    },
  ],
};
