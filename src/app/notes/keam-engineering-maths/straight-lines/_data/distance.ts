import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_SL_DISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Distance, Foot and Midpoint",
  title: "Distance, Foot and Midpoint",
  oneLineDefinition:
    "Distance of a point from a line, the nearest point on a line, and points found from midpoints.",
  whyItMatters:
    "14 questions, 6 from 2025. Write the line with 0 on the right side before you use the distance formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemsl-length",
      name: "Distance from a line",
      intuition:
        "The shortest way from a point to a line is the perpendicular. In a triangle, this same length is the height.",
      definition:
        "- Distance of \\((x_1,y_1)\\) from \\(ax+by+c=0\\): \\(\\dfrac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}\\).\n" +
        "- Parallel lines \\(ax+by+c_1=0\\), \\(ax+by+c_2=0\\): \\(\\dfrac{|c_1-c_2|}{\\sqrt{a^2+b^2}}\\).\n" +
        "- Equilateral triangle with height \\(h\\): side \\(=\\dfrac{2h}{\\sqrt3}\\).\n" +
        "- If the distance is given, the modulus gives two values.",
      visualizationSlug: "lines-distance-point-line",
      formula: {
        label: "Distance from a line",
        latex: "d=\\dfrac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}",
      },
      authoredExample: {
        prompt: "An equilateral triangle has one corner at the origin and its base on \\(x+\\sqrt3y=12\\). Find its side.",
        steps: [
          "Height \\(=\\dfrac{12}{\\sqrt{1+3}}=6\\).",
          "Side \\(=\\dfrac{12}{\\sqrt3}\\).",
        ],
        answer: "\\(4\\sqrt3\\)",
      },
      selfCheckExample: {
        prompt: "Find the distance between \\(5x-12y+4=0\\) and \\(10x-24y-18=0\\).",
        steps: [
          "Second line: \\(5x-12y-9=0\\).",
          "\\(\\dfrac{|4+9|}{13}\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Distance of \\((3,1)\\) from \\(8x+15y-5=0\\)?", answer: "2" },
        { prompt: "Distance of the origin from \\(3x+4y=35\\)?", answer: "7" },
        { prompt: "Distance of \\((2,5)\\) from \\(x=-1\\)?", answer: "3" },
        { prompt: "\\((0,0)\\) is 2 units from \\(6x+8y+k=0\\). \\(k\\)?", answer: "\\(\\pm20\\)" },
      ],
      pyqExampleId: "640bc3f7-c06f-43dc-84d5-a33a338aaee6",
      traps: [
        {
          title: "Same coefficients first",
          body: "\\(3x+4y-6=0\\) and \\(6x+8y+18=0\\) must be brought to the same left side before you subtract the constants.",
        },
        {
          title: "Height is not the side",
          body: "In an equilateral triangle the side is longer than the height. \\(3\\sqrt2\\), the height, was an option in KEAM where the side is \\(2\\sqrt6\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemsl-foot",
      name: "Foot of the perpendicular and image",
      intuition:
        "From the point, move in the direction \\((a,b)\\), which is perpendicular to the line, until you meet the line. Moving the same distance again gives the mirror image.",
      definition:
        "- With \\(k=\\dfrac{ax_1+by_1+c}{a^2+b^2}\\): foot \\(=(x_1-ak,\\ y_1-bk)\\).\n" +
        "- Image \\(=(x_1-2ak,\\ y_1-2bk)\\).\n" +
        "- Image in the \\(x\\)-axis: change the sign of \\(y\\).\n" +
        "- A reflected ray seems to come from the image of the starting point.",
      visualizationSlug: "jee-point-image-line",
      formula: {
        label: "Foot of the perpendicular",
        latex: "\\dfrac{x-x_1}{a}=\\dfrac{y-y_1}{b}=-\\dfrac{ax_1+by_1+c}{a^2+b^2}",
      },
      authoredExample: {
        prompt: "Find the foot of the perpendicular from \\((5,8)\\) to \\(x+3y=9\\).",
        steps: [
          "\\(k=\\dfrac{5+24-9}{10}=2\\).",
          "\\((5-2,\\ 8-6)\\).",
        ],
        answer: "\\((3,2)\\)",
      },
      selfCheckExample: {
        prompt: "Find the image of \\((1,6)\\) in \\(x+y=3\\).",
        steps: [
          "\\(k=\\dfrac{1+6-3}{2}=2\\).",
          "\\((1-4,\\ 6-4)\\).",
        ],
        answer: "\\((-3,2)\\)",
      },
      practiceSet: [
        { prompt: "Image of \\((4,-7)\\) in the \\(x\\)-axis?", answer: "\\((4,7)\\)" },
        { prompt: "Image of \\((2,9)\\) in \\(y=x\\)?", answer: "\\((9,2)\\)" },
        { prompt: "Foot from \\((6,1)\\) to \\(x=2\\)?", answer: "\\((2,1)\\)" },
        { prompt: "Foot from the origin to a line is \\((2,1)\\). Slope of the line?", answer: "\\(-2\\)" },
      ],
      pyqExampleId: "72163c83-83cf-4a4d-a506-b47adeda6582",
      traps: [
        {
          title: "Test the options",
          body: "The nearest point must lie on the line. Several options do not satisfy \\(x+2y=5\\), so substitution removes them at once.",
        },
        {
          title: "Once or twice",
          body: "\\(k\\) gives the foot and \\(2k\\) gives the image. Check that the foot satisfies the equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemsl-middle",
      name: "Midpoints, bisectors and parallelograms",
      intuition:
        "The diagonals of a parallelogram share a midpoint. And a point on a perpendicular bisector is at the same distance from both ends.",
      definition:
        "- Midpoint: \\(\\left(\\dfrac{x_1+x_2}{2},\\dfrac{y_1+y_2}{2}\\right)\\).\n" +
        "- Parallelogram \\(PQRS\\): \\(P+R=Q+S\\), coordinate by coordinate.\n" +
        "- Two sides given as lines meet at one corner. The opposite corner is \\(2\\times\\) centre \\(-\\) corner.\n" +
        "- Perpendicular bisector: through the midpoint, with the perpendicular slope.",
      formula: {
        label: "Parallelogram PQRS",
        latex: "P+R=Q+S",
      },
      authoredExample: {
        prompt: "Find the perpendicular bisector of the segment from \\((1,3)\\) to \\((5,-1)\\).",
        steps: [
          "Midpoint \\((3,1)\\). Slope of the segment is \\(-1\\).",
          "Perpendicular slope 1.",
        ],
        answer: "\\(y=x-2\\)",
      },
      selfCheckExample: {
        prompt: "\\(P(0,1)\\), \\(Q(4,2)\\), \\(R(7,6)\\) and \\(S\\) form a parallelogram \\(PQRS\\). Find \\(S\\).",
        steps: [
          "\\(S=P+R-Q=(7-4,\\ 7-2)\\).",
        ],
        answer: "\\((3,5)\\)",
      },
      practiceSet: [
        { prompt: "Midpoint of \\((-2,8)\\) and \\((6,4)\\)?", answer: "\\((2,6)\\)" },
        { prompt: "Centre \\((1,1)\\), one corner \\((4,3)\\). Opposite corner?", answer: "\\((-2,-1)\\)" },
        { prompt: "Perpendicular bisector of \\((0,2)\\) and \\((0,8)\\)?", answer: "\\(y=5\\)" },
        { prompt: "\\((a,0)\\) is equidistant from \\((1,2)\\) and \\((5,2)\\). \\(a\\)?", answer: "3" },
      ],
      pyqExampleId: "8a933aae-44ec-4ac8-af7d-90eeb85e694b",
      traps: [
        {
          title: "Order of the letters",
          body: "In \\(PQRS\\) the diagonals are \\(PR\\) and \\(QS\\). Using \\(P+Q=R+S\\) gives the wrong corner.",
        },
        {
          title: "Use the quadrant",
          body: "A distance of 8 from the midpoint gives two points. The condition \"first quadrant\" chooses one.",
        },
      ],
    },
  ],
};
