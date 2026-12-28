import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_CS_PARABOLA_NOTE: SubtopicNote = {
  subtopicName: "Parabola: Vertex, Focus and Latus Rectum",
  title: "Parabola: Vertex, Focus and Latus Rectum",
  oneLineDefinition:
    "Reading the vertex, focus, directrix and latus rectum of a parabola from its equation.",
  whyItMatters:
    "15 questions, 6 of them in 2026, and 13 are EASY. Complete the square once and every part can be read off.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemcs-standard",
      name: "The four standard parabolas",
      intuition:
        "The squared letter tells you which axis the parabola is symmetric about, and the sign tells you which way it opens. The number beside the other letter is always \\(4a\\).",
      definition:
        "- \\(y^2=4ax\\): focus \\((a,0)\\), directrix \\(x=-a\\), latus rectum \\(4a\\) with ends \\((a,\\pm2a)\\).\n" +
        "- \\(y^2=-4ax\\) opens left, \\(x^2=4ay\\) opens up and \\(x^2=-4ay\\) opens down.\n" +
        "- A general point on \\(y^2=4ax\\) is \\((at^2,2at)\\).\n" +
        "- For a locus, name the moving point \\((h,k)\\), find the point on the curve, and substitute.",
      visualizationSlug: "conics-parabola-diagram",
      formula: {
        label: "Point on the parabola",
        latex: "y^2=4ax:\\quad(at^2,\\,2at)",
      },
      authoredExample: {
        prompt: "\\(O\\) is the origin and \\(R\\) moves on \\(y^2=12x\\). Find the locus of the midpoint of \\(OR\\).",
        steps: [
          "Let the midpoint be \\((h,k)\\). Then \\(R=(2h,2k)\\).",
          "\\((2k)^2=12(2h)\\), so \\(k^2=6h\\).",
        ],
        answer: "\\(y^2=6x\\)",
      },
      selfCheckExample: {
        prompt: "One end of the latus rectum of \\(y^2=20x\\) is \\((5,10)\\). Find the other end and the length.",
        steps: [
          "The ends are symmetric about the \\(x\\)-axis.",
        ],
        answer: "\\((5,-10)\\), length 20",
      },
      practiceSet: [
        { prompt: "Latus rectum of \\(x^2=-7y\\)?", answer: "7" },
        { prompt: "Latus rectum of \\(y^2=-x\\)?", answer: "1" },
        { prompt: "A general point on \\(y^2=12x\\)?", answer: "\\((3t^2,6t)\\)" },
        { prompt: "Focus of \\(x^2=16y\\)?", answer: "\\((0,4)\\)" },
      ],
      pyqExampleId: "ac0a8acb-7b84-4372-9b17-51b80bf7ae77",
      traps: [
        {
          title: "The length is \\(4a\\), not \\(a\\)",
          body: "For \\(y^2=x\\) the latus rectum is 1, although \\(a=\\dfrac14\\). KEAM printed \\(\\dfrac14\\) as an option.",
        },
        {
          title: "The length is never negative",
          body: "\\(x^2=-9y\\) has latus rectum 9. The minus sign only says that the curve opens downward.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcs-vertex",
      name: "The vertex by completing the square",
      intuition:
        "The vertex is where the square is zero. Take out the coefficient of \\(x^2\\), complete the square, and read the vertex from \\(y=p(x-h)^2+k\\).",
      definition:
        "- \\(y=px^2+qx+s\\) has its vertex at \\(x=-\\dfrac{q}{2p}\\). Put this \\(x\\) back to get \\(y\\).\n" +
        "- \\(y=p(x-h)^2+k\\) has vertex \\((h,k)\\).\n" +
        "- If the left side is \\(2y\\) or \\(4y\\), divide the whole equation at the end.",
      formula: {
        label: "Quick x-coordinate of the vertex",
        latex: "y=px^2+qx+s:\\quad x=-\\dfrac{q}{2p}",
      },
      authoredExample: {
        prompt: "Find the vertex of \\(y=3x^2+12x+7\\).",
        steps: [
          "\\(x=-\\dfrac{12}{6}=-2\\).",
          "\\(y=3(4)-24+7=-5\\).",
        ],
        answer: "\\((-2,-5)\\)",
      },
      selfCheckExample: {
        prompt: "Find the vertex of \\(6y=x^2-8x+34\\).",
        steps: [
          "\\((x-4)^2=6y-18=6(y-3)\\).",
        ],
        answer: "\\((4,3)\\)",
      },
      practiceSet: [
        { prompt: "Vertex of \\(y=(x-1)^2+9\\)?", answer: "\\((1,9)\\)" },
        { prompt: "Vertex of \\(y=x^2-10x\\)?", answer: "\\((5,-25)\\)" },
        { prompt: "Vertex of \\(x=y^2+4y\\)?", answer: "\\((-4,-2)\\)" },
        { prompt: "Axis \\(x=2\\), vertex on the \\(x\\)-axis. Vertex?", answer: "\\((2,0)\\)" },
      ],
      pyqExampleId: "570d967a-b0d4-4e9e-9e37-74d378e8b97c",
      traps: [
        {
          title: "Finish the division",
          body: "From \\(2y=-3(x-8)^2-8\\) the vertex has \\(y=-4\\), not \\(-8\\). KEAM printed \\((8,-8)\\) as an option.",
        },
        {
          title: "Take out the coefficient first",
          body: "\\(2x^2-12x\\) is \\(2(x^2-6x)\\), so \\(x=3\\). Halving \\(-12\\) without dividing by 2 gives 6, which was also printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcs-parts",
      name: "Focus, directrix and latus rectum of a shifted parabola",
      intuition:
        "Write the equation as (letter)\\(^2\\) = \\(\\pm4a\\)(other letter). The focus is \\(a\\) inside the curve from the vertex, and the directrix is \\(a\\) behind it. Every part is a step of \\(a\\) from the vertex.",
      definition:
        "- \\((y-k)^2=4a(x-h)\\): focus \\((h+a,k)\\), directrix \\(x=h-a\\), latus rectum along \\(x=h+a\\).\n" +
        "- \\((x-h)^2=4a(y-k)\\): focus \\((h,k+a)\\), directrix \\(y=k-a\\).\n" +
        "- With \\(-4a\\) the focus and the directrix change sides.",
      formula: {
        label: "Shifted parabola",
        latex: "(y-k)^2=4a(x-h):\\quad\\text{focus }(h+a,\\,k),\\ \\ \\text{directrix }x=h-a",
      },
      authoredExample: {
        prompt: "Find the focus and directrix of \\(y^2-6y+12x-15=0\\).",
        steps: [
          "\\((y-3)^2=-12x+24=-12(x-2)\\).",
          "Vertex \\((2,3)\\), \\(a=3\\), opening left.",
          "The focus is 3 to the left and the directrix is 3 to the right.",
        ],
        answer: "Focus \\((-1,3)\\), directrix \\(x=5\\)",
      },
      selfCheckExample: {
        prompt: "Find the focus of \\(x^2+2x-8y+17=0\\).",
        steps: [
          "\\((x+1)^2=8y-16=8(y-2)\\).",
          "Vertex \\((-1,2)\\), \\(a=2\\), opening up.",
        ],
        answer: "\\((-1,4)\\)",
      },
      practiceSet: [
        { prompt: "Directrix of \\((y-1)^2=4(x-3)\\)?", answer: "\\(x=2\\)" },
        { prompt: "Focus of \\((x-2)^2=-12(y+1)\\)?", answer: "\\((2,-4)\\)" },
        { prompt: "Line of the latus rectum of \\((y+2)^2=8x\\)?", answer: "\\(x=2\\)" },
        { prompt: "\\(y^2=kx\\) has directrix \\(x=2\\). \\(k\\)?", answer: "\\(-8\\)" },
      ],
      pyqExampleId: "c73df813-d8da-4143-a691-8a78ff13d969",
      traps: [
        {
          title: "Latus rectum: line or length",
          body: "The equation of the latus rectum is a line through the focus. Its length is \\(4a\\). Read which one the question wants.",
        },
        {
          title: "Do not stop at the vertex",
          body: "In \\((y+2)^2=-8(x+1)\\) the line \\(x+1=0\\) passes through the vertex. The latus rectum is 2 further left, at \\(x+3=0\\). KEAM printed both.",
        },
      ],
    },
  ],
};
