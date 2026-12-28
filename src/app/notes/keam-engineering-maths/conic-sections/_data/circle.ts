import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_CS_CIRCLE_NOTE: SubtopicNote = {
  subtopicName: "Circle: Centre, Radius and Equation",
  title: "Circle: Centre, Radius and Equation",
  oneLineDefinition:
    "Finding the centre and radius of a circle from its equation, from a diameter, or from points on it.",
  whyItMatters:
    "15 questions, 14 of them EASY. Once you have the centre, the rest of the question is one use of the distance formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemcs-general",
      name: "Reading the general equation",
      intuition:
        "Completing the square turns \\(x^2+y^2+2gx+2fy+c=0\\) into \\((x+g)^2+(y+f)^2=g^2+f^2-c\\). So the centre is half of each coefficient with the sign changed, and the radius comes from what is left.",
      definition:
        "- Centre \\((-g,-f)\\) and radius \\(\\sqrt{g^2+f^2-c}\\).\n" +
        "- If \\(x^2\\) and \\(y^2\\) have a coefficient other than 1, divide by it first.\n" +
        "- An area or a radius given in the question is an equation for the unknown coefficient.",
      formula: {
        label: "Radius from the general equation",
        latex: "r=\\sqrt{g^2+f^2-c}",
      },
      authoredExample: {
        prompt: "The area of the circle \\(x^2+y^2+6x-2y+c=0\\) is \\(40\\pi\\). Find \\(c\\).",
        steps: [
          "\\(g=3\\) and \\(f=-1\\), so \\(r^2=9+1-c\\).",
          "\\(\\pi r^2=40\\pi\\) gives \\(10-c=40\\).",
        ],
        answer: "\\(-30\\)",
      },
      selfCheckExample: {
        prompt: "\\(x^2+y^2+\\alpha x-10y+40=0\\) has radius 1. Find \\(\\alpha\\).",
        steps: [
          "\\(\\dfrac{\\alpha^2}{4}+25-40=1\\).",
          "\\(\\alpha^2=64\\).",
        ],
        answer: "\\(\\pm8\\)",
      },
      practiceSet: [
        { prompt: "Centre of \\(x^2+y^2-8x+2y=0\\)?", answer: "\\((4,-1)\\)" },
        { prompt: "Radius of \\(x^2+y^2-6x+8y=0\\)?", answer: "5" },
        { prompt: "Radius of \\(2x^2+2y^2=18\\)?", answer: "3" },
        { prompt: "\\(x^2+y^2+2x+c=0\\) has radius 2. \\(c\\)?", answer: "\\(-3\\)" },
      ],
      pyqExampleId: "ceec4987-b444-439a-a8ff-7c14e24dcd9f",
      traps: [
        {
          title: "Change both signs for the centre",
          body: "\\(-2x+4y\\) means the centre is \\((1,-2)\\). KEAM has printed the centre with one or both signs unchanged beside the correct radius.",
        },
        {
          title: "A constant on the right",
          body: "In \\(x^2+y^2-2x+4y=8\\) the constant \\(c\\) is \\(-8\\), so \\(r^2=1+4+8\\). Move it to the left before you use the formula.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcs-diameter",
      name: "Using the ends of a diameter",
      intuition:
        "The angle in a semicircle is \\(90^\\circ\\). Writing that the two joining lines are perpendicular gives the equation of the circle at once. The centre is the midpoint, so either end can be found from the other.",
      definition:
        "- Ends \\((x_1,y_1)\\) and \\((x_2,y_2)\\) give \\((x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0\\).\n" +
        "- The centre is the midpoint of the ends.\n" +
        "- Other end \\(=2\\times\\) centre \\(-\\) known end, for each coordinate.",
      formula: {
        label: "Diameter form",
        latex: "(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0",
      },
      authoredExample: {
        prompt: "The line \\(x-y=1\\) is a chord of \\(x^2+y^2=13\\). Find the circle that has this chord as a diameter.",
        steps: [
          "Put \\(x=y+1\\): \\(2y^2+2y-12=0\\), so \\(y=2\\) or \\(y=-3\\).",
          "The ends are \\((3,2)\\) and \\((-2,-3)\\).",
          "\\((x-3)(x+2)+(y-2)(y+3)=0\\).",
        ],
        answer: "\\(x^2+y^2-x+y-12=0\\)",
      },
      selfCheckExample: {
        prompt: "One end of a diameter of \\(x^2+y^2-6x+4y-12=0\\) is \\((6,2)\\). Find the other end.",
        steps: [
          "The centre is \\((3,-2)\\).",
          "\\((2\\cdot3-6,\\ 2(-2)-2)\\).",
        ],
        answer: "\\((0,-6)\\)",
      },
      practiceSet: [
        { prompt: "Centre of \\((x-2)(x-8)+(y+1)(y-5)=0\\)?", answer: "\\((5,2)\\)" },
        { prompt: "Circle on the diameter from \\((0,0)\\) to \\((6,8)\\)?", answer: "\\(x^2+y^2-6x-8y=0\\)" },
        { prompt: "Radius of that circle, with ends \\((0,0)\\) and \\((6,8)\\)?", answer: "5" },
        { prompt: "Circle with diameter ends \\((1,2)\\) and \\((3,4)\\)?", answer: "\\(x^2+y^2-4x-6y+11=0\\)" },
      ],
      pyqExampleId: "b0c1a451-9ad5-47d5-b1f1-2e3fef41bbbe",
      traps: [
        {
          title: "The constant has two products",
          body: "The constant term is \\(x_1x_2+y_1y_2\\). Leaving out one product gives an equation that looks right but does not pass through the ends.",
        },
        {
          title: "Halve for the centre, double for the end",
          body: "From \\(x^2+y^2-6x+\\ldots\\) the centre has \\(x=3\\). The other end uses \\(2\\times3\\), not \\(2\\times6\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcs-find",
      name: "Finding the centre first",
      intuition:
        "The centre is the point at the same distance from every point of the circle. If you know the line it lies on, one unknown is enough. Two equal distances give the equation.",
      definition:
        "- Centre on the \\(y\\)-axis is \\((0,k)\\), and on the \\(x\\)-axis is \\((h,0)\\).\n" +
        "- Two diameters meet at the centre, so solve their equations together.\n" +
        "- \\(x=h+r\\cos\\theta\\), \\(y=k+r\\sin\\theta\\) is the circle \\((x-h)^2+(y-k)^2=r^2\\).",
      formula: {
        label: "Circle with centre (h, k)",
        latex: "(x-h)^2+(y-k)^2=r^2",
      },
      authoredExample: {
        prompt: "A circle passes through \\((0,4)\\) and \\((8,0)\\) and its centre is on the \\(x\\)-axis. Find its radius.",
        steps: [
          "Let the centre be \\((h,0)\\): \\(h^2+16=(8-h)^2\\).",
          "\\(16=64-16h\\), so \\(h=3\\).",
          "\\(r=\\sqrt{9+16}\\).",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt: "Two diameters of a circle lie along \\(x+2y=1\\) and \\(2x-y=7\\). Find the centre.",
        steps: [
          "From the second, \\(y=2x-7\\).",
          "\\(x+4x-14=1\\), so \\(x=3\\) and \\(y=-1\\).",
        ],
        answer: "\\((3,-1)\\)",
      },
      practiceSet: [
        { prompt: "Radius if the centre is \\((1,-2)\\) and the circle passes through \\((4,2)\\)?", answer: "5" },
        { prompt: "\\(x=2+4\\cos\\theta\\), \\(y=4\\sin\\theta-1\\). Cartesian form?", answer: "\\((x-2)^2+(y+1)^2=16\\)" },
        { prompt: "\\((3,k)\\) lies on \\((x-3)^2+(y-2)^2=25\\). \\(k\\)?", answer: "\\(7\\) or \\(-3\\)" },
        { prompt: "Radius of the circle centred at the origin through \\((5,12)\\)?", answer: "13" },
      ],
      pyqExampleId: "6f7d1928-3751-471d-8b25-3bfa1ae178cf",
      traps: [
        {
          title: "A square root has two signs",
          body: "\\((k+1)^2=4\\) gives \\(k=1\\) and \\(k=-3\\). Taking only the positive root loses half the answer.",
        },
        {
          title: "Subtract the centre",
          body: "From \\((-4,0)\\) to \\((2,8)\\) the \\(x\\) difference is \\(2-(-4)=6\\). Writing it as 2 changes the radius.",
        },
      ],
    },
  ],
};
