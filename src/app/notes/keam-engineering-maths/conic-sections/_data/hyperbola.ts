import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_CS_HYPERBOLA_NOTE: SubtopicNote = {
  subtopicName: "Hyperbola: Parts, Eccentricity and Equation",
  title: "Hyperbola: Parts, Eccentricity and Equation",
  oneLineDefinition:
    "The axes, foci, eccentricity and latus rectum of a hyperbola, and its equation from given parts.",
  whyItMatters:
    "12 questions, 8 of them EASY. The formulas match the ellipse except for one sign, so watch that sign.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemcs-hyp-read",
      name: "Axes and foci of a hyperbola",
      intuition:
        "In a hyperbola the focus lies beyond the vertex, so \\(c\\) is the largest of the three lengths. That is why the relation becomes \\(c^2=a^2+b^2\\).",
      definition:
        "- \\(\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1\\): vertices \\((\\pm a,0)\\) and foci \\((\\pm c,0)\\) with \\(c^2=a^2+b^2\\).\n" +
        "- Transverse axis \\(2a\\), conjugate axis \\(2b\\). Here \\(a^2\\) goes with the positive term, whether or not it is larger.\n" +
        "- From a vertex to the nearer focus is \\(c-a\\).\n" +
        "- Same foci as an ellipse: put the two values of \\(c^2\\) equal.",
      visualizationSlug: "jee-hyperbola-focal",
      formula: {
        label: "Hyperbola relation",
        latex: "c^2=a^2+b^2",
      },
      authoredExample: {
        prompt: "Find the distance between the foci of \\(4x^2-5y^2=20\\).",
        steps: [
          "Divide by 20: \\(\\dfrac{x^2}{5}-\\dfrac{y^2}{4}=1\\).",
          "\\(c^2=5+4=9\\), so \\(c=3\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "Find the centre of \\(9x^2-4y^2-18x+16y-43=0\\).",
        steps: [
          "\\(9(x-1)^2-4(y-2)^2=43+9-16=36\\).",
        ],
        answer: "\\((1,2)\\)",
      },
      practiceSet: [
        { prompt: "Axes of \\(\\dfrac{x^2}{16}-\\dfrac{y^2}{49}=1\\)?", answer: "8 and 14" },
        { prompt: "Foci of \\(\\dfrac{x^2}{9}-\\dfrac{y^2}{16}=1\\)?", answer: "\\((\\pm5,0)\\)" },
        { prompt: "Vertex to nearer focus of \\(\\dfrac{x^2}{9}-\\dfrac{y^2}{16}=1\\)?", answer: "2" },
        { prompt: "A hyperbola has the foci of \\(\\dfrac{x^2}{30}+\\dfrac{y^2}{14}=1\\). \\(a^2+b^2\\)?", answer: "16" },
      ],
      pyqExampleId: "ad9e016f-499a-4371-9710-9fab36839ca6",
      traps: [
        {
          title: "Add, do not subtract",
          body: "With \\(a^2=16\\) and \\(b^2=4\\), \\(c^2=20\\). The ellipse rule gives 12, and \\(4\\sqrt3\\) was printed for those who use it.",
        },
        {
          title: "The minus sign when completing squares",
          body: "\\(-4y^2+16y=-4(y-2)^2+16\\). The number added back has the opposite sign to the one in the \\(x\\) part.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcs-eccentricity",
      name: "Eccentricity and latus rectum",
      intuition:
        "The formulas need \\(x\\) and \\(y\\) with coefficient 1 inside the squares. If the bracket is \\((2x-6)\\), take the 2 out. It leaves the bracket as 4 and changes \\(a^2\\).",
      definition:
        "- \\(e^2=1+\\dfrac{b^2}{a^2}\\), so \\(e>1\\).\n" +
        "- Latus rectum \\(=\\dfrac{2b^2}{a}\\).\n" +
        "- \\(\\dfrac{(mx-n)^2}{p}=\\dfrac{(x-n/m)^2}{p/m^2}\\), so \\(a^2=\\dfrac{p}{m^2}\\).",
      formula: {
        label: "Eccentricity of a hyperbola",
        latex: "e=\\sqrt{1+\\dfrac{b^2}{a^2}}",
      },
      authoredExample: {
        prompt: "Find the eccentricity of \\(\\dfrac{(2x-1)^2}{8}-\\dfrac{(3y+2)^2}{9}=1\\).",
        steps: [
          "\\(a^2=\\dfrac84=2\\) and \\(b^2=\\dfrac99=1\\).",
          "\\(e^2=1+\\dfrac12\\).",
        ],
        answer: "\\(\\sqrt{\\dfrac32}\\)",
      },
      selfCheckExample: {
        prompt: "Find the latus rectum of \\(\\dfrac{x^2}{9}-\\dfrac{(2y-1)^2}{12}=1\\).",
        steps: [
          "\\(b^2=\\dfrac{12}{4}=3\\) and \\(a=3\\).",
          "\\(\\dfrac{2\\cdot3}{3}\\).",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "\\(e\\) of \\(\\dfrac{x^2}{9}-\\dfrac{y^2}{7}=1\\)?", answer: "\\(\\dfrac43\\)" },
        { prompt: "\\(e\\) of \\(x^2-y^2=5\\)?", answer: "\\(\\sqrt2\\)" },
        { prompt: "\\(a^2\\) in \\(\\dfrac{(3x+6)^2}{18}-y^2=1\\)?", answer: "2" },
        { prompt: "Latus rectum of \\(\\dfrac{x^2}{4}-\\dfrac{y^2}{6}=1\\)?", answer: "6" },
      ],
      pyqExampleId: "ebb76ff6-17eb-4d22-8977-d442d2b586a1",
      traps: [
        {
          title: "Take the coefficient out squared",
          body: "\\((2x-6)^2=4(x-3)^2\\). Reading \\(a^2\\) as 2 from \\(\\dfrac{(2x-6)^2}{2}\\) misses the 4.",
        },
        {
          title: "The centre does not matter",
          body: "Eccentricity and latus rectum depend only on \\(a^2\\) and \\(b^2\\). Do not spend time on the shift.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcs-hyp-build",
      name: "Equation of a hyperbola",
      intuition:
        "Find the centre, then \\(a\\), then \\(b\\). For a point given with a parameter, build two expressions whose squares differ by a constant. That difference is the equation.",
      definition:
        "- Centre = midpoint of the vertices or of the foci. \\(a\\) is half the distance between the vertices.\n" +
        "- \\(b^2=c^2-a^2\\), or \\(b\\) is half the conjugate axis.\n" +
        "- \\((p+q)^2-(p-q)^2=4pq\\), which is constant when \\(pq\\) is constant, as with \\(\\operatorname{cosec}\\theta\\) and \\(\\sin\\theta\\).",
      formula: {
        label: "Removing the parameter",
        latex: "(p+q)^2-(p-q)^2=4pq",
      },
      authoredExample: {
        prompt: "A hyperbola has foci \\((\\pm5,0)\\) and eccentricity \\(\\dfrac53\\). Find its equation.",
        steps: [
          "\\(ae=5\\), so \\(a=3\\).",
          "\\(b^2=25-9=16\\).",
        ],
        answer: "\\(\\dfrac{x^2}{9}-\\dfrac{y^2}{16}=1\\)",
      },
      selfCheckExample: {
        prompt: "\\(x=2\\left(t+\\dfrac1t\\right)\\), \\(y=3\\left(t-\\dfrac1t\\right)\\). Find the locus.",
        steps: [
          "\\(\\dfrac{x^2}{4}-\\dfrac{y^2}{9}=4\\).",
          "Divide by 4.",
        ],
        answer: "\\(\\dfrac{x^2}{16}-\\dfrac{y^2}{36}=1\\)",
      },
      practiceSet: [
        { prompt: "Ends of the transverse axis \\((0,2)\\) and \\((6,2)\\). Centre and \\(a\\)?", answer: "\\((3,2)\\) and 3" },
        { prompt: "Vertices \\((\\pm4,0)\\), conjugate axis 6?", answer: "\\(\\dfrac{x^2}{16}-\\dfrac{y^2}{9}=1\\)" },
        { prompt: "\\(x=3\\sec\\theta\\), \\(y=2\\tan\\theta\\). Locus?", answer: "\\(\\dfrac{x^2}{9}-\\dfrac{y^2}{4}=1\\)" },
        { prompt: "\\((\\operatorname{cosec}\\theta+\\sin\\theta)^2-(\\operatorname{cosec}\\theta-\\sin\\theta)^2\\)?", answer: "4" },
      ],
      pyqExampleId: "b1a265e3-5830-4025-980c-cdb7f8a22112",
      traps: [
        {
          title: "Halve the axis before squaring",
          body: "A conjugate axis of 4 means \\(b=2\\) and \\(b^2=4\\). Squaring the full length gives 16, which KEAM printed.",
        },
        {
          title: "Subtract to get \\(b^2\\)",
          body: "For a hyperbola \\(b^2=c^2-a^2\\). Adding the squares 40 and 36 gave the printed wrong value 76.",
        },
      ],
    },
  ],
};
