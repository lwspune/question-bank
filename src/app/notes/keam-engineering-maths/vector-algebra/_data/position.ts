import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_VA_POSITION_NOTE: SubtopicNote = {
  subtopicName: "Position Vectors, Ratios and Collinearity",
  title: "Position Vectors, Ratios and Collinearity",
  oneLineDefinition:
    "Lengths, joining vectors, points that divide a segment and vectors along the same line.",
  whyItMatters:
    "17 questions, 12 of them in 2026. The rule to know by heart: end point minus starting point.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemva-length",
      name: "Joining two points, length and unit vector",
      intuition:
        "A vector between two points is the position of the end minus the position of the start. Its length is the square root of the sum of squares. Equal vectors have equal components, so one vector equation is three ordinary ones.",
      definition:
        "- \\(\\overrightarrow{PQ}=\\overrightarrow{OQ}-\\overrightarrow{OP}\\).\n" +
        "- \\(|x\\hat i+y\\hat j+z\\hat k|=\\sqrt{x^2+y^2+z^2}\\) and \\(|\\lambda\\vec a|=|\\lambda|\\,|\\vec a|\\).\n" +
        "- Unit vector along \\(\\vec a\\): \\(\\dfrac{\\vec a}{|\\vec a|}\\).\n" +
        "- The bisector of the angle between \\(\\vec a\\) and \\(\\vec b\\) is along \\(\\dfrac{\\vec a}{|\\vec a|}+\\dfrac{\\vec b}{|\\vec b|}\\).",
      formula: {
        label: "Length",
        latex: "|x\\hat i+y\\hat j+z\\hat k|=\\sqrt{x^2+y^2+z^2}",
      },
      authoredExample: {
        prompt: "\\(\\vec a=\\hat i+3\\hat j+2\\hat k\\), \\(\\vec b=5\\hat i+\\alpha\\hat j+\\hat k\\) and \\(|\\vec a+\\vec b|=7\\). Find \\(\\alpha\\).",
        steps: [
          "\\(\\vec a+\\vec b=6\\hat i+(3+\\alpha)\\hat j+3\\hat k\\).",
          "\\(36+(3+\\alpha)^2+9=49\\), so \\(3+\\alpha=\\pm2\\).",
        ],
        answer: "\\(-1\\) or \\(-5\\)",
      },
      selfCheckExample: {
        prompt: "\\(P(1,2,-1)\\) and \\(\\overrightarrow{PQ}=2\\hat i-4\\hat j+7\\hat k\\). Find the distance of \\(Q\\) from the origin.",
        steps: [
          "\\(Q=(3,-2,6)\\).",
          "\\(\\sqrt{9+4+36}\\).",
        ],
        answer: "7",
      },
      practiceSet: [
        { prompt: "\\(|2\\hat i-3\\hat j+6\\hat k|\\)?", answer: "7" },
        { prompt: "Unit vector along \\(4\\hat i-3\\hat k\\)?", answer: "\\(\\dfrac{4\\hat i-3\\hat k}{5}\\)" },
        { prompt: "\\(|\\vec a|=5\\). \\(|-3\\vec a|\\)?", answer: "15" },
        { prompt: "\\(A(1,0,2)\\), \\(B(4,4,2)\\). \\(|\\overrightarrow{AB}|\\)?", answer: "5" },
      ],
      pyqExampleId: "17ac0170-8aa7-402a-9efd-58282c730276",
      traps: [
        {
          title: "A square root gives two values",
          body: "\\((\\alpha-5)^2=4\\) gives 3 and 7. KEAM's options are pairs, and \\(\\pm2\\) is what you get if you forget to add the 5.",
        },
        {
          title: "Bisector needs unit vectors",
          body: "\\(\\vec a+\\vec b\\) bisects the angle only when the two lengths are equal. Otherwise divide each by its own length first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemva-ratio",
      name: "Section formula",
      intuition:
        "The point that divides \\(AB\\) in the ratio \\(m:n\\) is a weighted average, and each weight goes with the opposite end. The part of the segment is then a simple fraction of \\(\\overrightarrow{AB}\\).",
      definition:
        "- Internal division \\(AP:PB=m:n\\): \\(\\vec p=\\dfrac{m\\vec b+n\\vec a}{m+n}\\).\n" +
        "- Midpoint: \\(\\dfrac{\\vec a+\\vec b}{2}\\).\n" +
        "- \\(\\overrightarrow{AP}=\\dfrac{m}{m+n}\\overrightarrow{AB}\\) and \\(\\overrightarrow{PB}=\\dfrac{n }{m+n}\\overrightarrow{AB}\\).\n" +
        "- The bisector of angle \\(POQ\\) meets \\(PQ\\) in the ratio \\(OP:OQ\\).",
      visualizationSlug: "section-formula",
      formula: {
        label: "Section formula",
        latex: "\\vec p=\\dfrac{m\\vec b+n\\vec a}{m+n}",
      },
      authoredExample: {
        prompt: "The points \\(A\\) and \\(B\\) have position vectors \\(\\vec a+4\\vec b\\) and \\(6\\vec a-\\vec b\\). \\(P\\) divides \\(AB\\) internally in the ratio \\(2:3\\). Find its position vector.",
        steps: [
          "\\(\\dfrac{2(6\\vec a-\\vec b)+3(\\vec a+4\\vec b)}{5}\\).",
          "\\(\\dfrac{15\\vec a+10\\vec b}{5}\\).",
        ],
        answer: "\\(3\\vec a+2\\vec b\\)",
      },
      selfCheckExample: {
        prompt: "\\(R\\) with position vector \\(3\\vec a\\) lies on the segment from \\(P\\,(4\\vec a-3\\vec b)\\) to \\(Q\\,(\\vec a+6\\vec b)\\). Find \\(PR:RQ\\).",
        steps: [
          "Let the ratio be \\(m:n\\). The \\(\\vec b\\) part is 0: \\(6m-3n=0\\).",
          "\\(m:n=1:2\\), and \\(\\dfrac{1+8}{3}=3\\) checks.",
        ],
        answer: "\\(1:2\\)",
      },
      practiceSet: [
        { prompt: "Midpoint of \\((3,-1)\\) and \\((5,7)\\)?", answer: "\\((4,3)\\)" },
        { prompt: "\\(AP:PB=1:4\\). \\(\\overrightarrow{AP}\\)?", answer: "\\(\\dfrac15\\overrightarrow{AB}\\)" },
        { prompt: "\\(AP:PB=3:4\\). \\(\\overrightarrow{PB}\\)?", answer: "\\(\\dfrac47\\overrightarrow{AB}\\)" },
        { prompt: "Midpoint of \\(\\vec a+\\vec b\\) and \\(\\vec a-\\vec b\\)?", answer: "\\(\\vec a\\)" },
      ],
      pyqExampleId: "e8b6b252-ffc6-4aa2-b167-cb8bff4c2587",
      traps: [
        {
          title: "The weights cross over",
          body: "\\(m\\) goes with \\(\\vec b\\), the far end. Writing \\(\\dfrac{m\\vec a+n\\vec b}{m+n}\\) gives the point that divides in the ratio \\(n:m\\).",
        },
        {
          title: "Which piece is asked",
          body: "\\(\\overrightarrow{AP}\\) has \\(m\\) on top and \\(\\overrightarrow{PB}\\) has \\(n\\). Read the letters in the question again before you choose.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemva-collinear",
      name: "Collinear points and parallel vectors",
      intuition:
        "Two vectors are parallel when one is a number times the other. The same number must work for every component.",
      definition:
        "- \\(\\vec a\\parallel\\vec b\\) when \\(\\vec b=k\\vec a\\), so the components are in one ratio.\n" +
        "- \\(A,B,C\\) are collinear when \\(\\overrightarrow{AC}=k\\overrightarrow{AB}\\).\n" +
        "- If \\(x\\vec b+y\\vec c=\\vec0\\) and \\(\\vec b,\\vec c\\) are not collinear, then \\(x=0\\) and \\(y=0\\).",
      formula: {
        label: "Parallel vectors",
        latex: "\\dfrac{a_1}{b_1}=\\dfrac{a_2}{b_2}=\\dfrac{a_3}{b_3}",
      },
      authoredExample: {
        prompt: "\\(\\vec a=2\\hat i-3\\hat j+6\\hat k\\), \\(\\vec b\\parallel\\vec a\\) and \\(\\vec a\\cdot\\vec b=98\\). Find \\(|\\vec b|\\).",
        steps: [
          "\\(\\vec b=k\\vec a\\), so \\(k\\cdot49=98\\) and \\(k=2\\).",
          "\\(|\\vec b|=2\\cdot7\\).",
        ],
        answer: "14",
      },
      selfCheckExample: {
        prompt: "\\(3\\hat i+\\lambda\\hat j-9\\hat k\\) and \\(-2\\hat i+8\\hat j+6\\hat k\\) are collinear. Find \\(\\lambda\\).",
        steps: [
          "The ratio is \\(\\dfrac{3}{-2}\\).",
          "\\(\\lambda=8\\cdot\\left(-\\dfrac32\\right)\\).",
        ],
        answer: "\\(-12\\)",
      },
      practiceSet: [
        { prompt: "Is \\(4\\hat i-6\\hat j\\) parallel to \\(-2\\hat i+3\\hat j\\)?", answer: "Yes" },
        { prompt: "\\((1,2,3)\\), \\((2,4,6)\\), \\((5,10,15)\\) collinear?", answer: "Yes" },
        { prompt: "\\(\\hat i+p\\hat j\\parallel3\\hat i+12\\hat j\\). \\(p\\)?", answer: "4" },
        { prompt: "\\(\\overrightarrow{AC}=5\\overrightarrow{AB}\\). \\(\\overrightarrow{BC}\\)?", answer: "\\(4\\overrightarrow{AB}\\)" },
      ],
      pyqExampleId: "63714f8e-9267-4a66-8e4d-7287f02f988d",
      traps: [
        {
          title: "Keep the sign of the ratio",
          body: "\\(\\dfrac{4}{-6}=-\\dfrac23\\). Dropping the minus gives \\(\\lambda=8\\) instead of \\(-8\\), and KEAM printed both.",
        },
        {
          title: "Which vector is the multiple",
          body: "\\(\\overrightarrow{BC}=3\\overrightarrow{AB}\\) is not \\(\\overrightarrow{AB}=3\\overrightarrow{BC}\\). The longer vector is the one on the left.",
        },
      ],
    },
  ],
};
