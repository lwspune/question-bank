import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_CS_ELLIPSE_EQUATION_NOTE: SubtopicNote = {
  subtopicName: "Ellipse: Equation, Focal Distances and Contact",
  title: "Ellipse: Equation, Focal Distances and Contact",
  oneLineDefinition:
    "Writing the equation of an ellipse from a focus, a directrix or the eccentricity, and using points on the curve.",
  whyItMatters:
    "6 questions, 3 of them in 2025. The focal distance questions take seconds if you know that the sum is constant.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemcs-build",
      name: "Equation from a focus, a directrix and e",
      intuition:
        "When the centre is at the origin, find \\(a\\) and \\(b\\) and write the standard form. When it is not, go back to the definition: distance to the focus is \\(e\\) times the distance to the directrix.",
      definition:
        "- Centre at the origin: foci \\((\\pm ae,0)\\) and directrices \\(x=\\pm\\dfrac ae\\).\n" +
        "- From \\(ae\\) and \\(e\\), or from \\(\\dfrac ae\\) and \\(e\\), find \\(a\\). Then \\(b^2=a^2(1-e^2)\\).\n" +
        "- In general \\(SP^2=e^2\\,PM^2\\). Square, clear the fraction and collect terms.",
      formula: {
        label: "Focus and directrix definition",
        latex: "SP=e\\cdot PM",
      },
      authoredExample: {
        prompt: "An ellipse has focus \\((2,1)\\), directrix \\(x=10\\) and \\(e=\\dfrac13\\). Find its equation.",
        steps: [
          "\\((x-2)^2+(y-1)^2=\\dfrac19(x-10)^2\\).",
          "\\(9(x^2-4x+4+y^2-2y+1)=x^2-20x+100\\).",
          "Collect the terms.",
        ],
        answer: "\\(8x^2+9y^2-16x-18y-55=0\\)",
      },
      selfCheckExample: {
        prompt: "Centre at the origin, \\(e=\\dfrac12\\), one directrix \\(x=8\\). Find the equation.",
        steps: [
          "\\(\\dfrac ae=8\\), so \\(a=4\\).",
          "\\(b^2=16\\cdot\\dfrac34=12\\).",
        ],
        answer: "\\(3x^2+4y^2=48\\)",
      },
      practiceSet: [
        { prompt: "Foci \\((\\pm2,0)\\), \\(e=\\dfrac12\\)?", answer: "\\(\\dfrac{x^2}{16}+\\dfrac{y^2}{12}=1\\)" },
        { prompt: "Foci \\((\\pm4,0)\\), \\(a=5\\)?", answer: "\\(\\dfrac{x^2}{25}+\\dfrac{y^2}{9}=1\\)" },
        { prompt: "Directrices of \\(\\dfrac{x^2}{25}+\\dfrac{y^2}{16}=1\\)?", answer: "\\(x=\\pm\\dfrac{25}{3}\\)" },
        { prompt: "Vertices \\((0,\\pm6)\\), \\(b=4\\)?", answer: "\\(\\dfrac{x^2}{16}+\\dfrac{y^2}{36}=1\\)" },
      ],
      pyqExampleId: "1142e333-e9fd-4688-87fd-f74cb016a698",
      traps: [
        {
          title: "Square \\(e\\) as well",
          body: "\\(SP^2=e^2PM^2\\). With \\(e=\\dfrac12\\) the factor is \\(\\dfrac14\\), so multiply through by 4.",
        },
        {
          title: "Focus multiplies, directrix divides",
          body: "The focus is at \\(ae\\) and the directrix at \\(\\dfrac ae\\). The directrix is always further from the centre than the vertex.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcs-points",
      name: "Points on an ellipse",
      intuition:
        "Every point of an ellipse has the same total distance to the two foci, \\(2a\\). For a line that touches the curve, put the line into the ellipse. The repeated root is the point of contact.",
      definition:
        "- \\(PS+PS'=2a\\) for every point \\(P\\) on the ellipse. A shift of centre changes nothing.\n" +
        "- A line touches when the quadratic has equal roots. The root is \\(-\\dfrac{B}{2A}\\) for \\(Ax^2+Bx+C=0\\).\n" +
        "- Tangent at \\((x_1,y_1)\\): \\(\\dfrac{xx_1}{a^2}+\\dfrac{yy_1}{b^2}=1\\).",
      visualizationSlug: "jee-ellipse-focal",
      formula: {
        label: "Sum of the focal distances",
        latex: "PS+PS'=2a",
      },
      authoredExample: {
        prompt: "Where does the line \\(x+2y=4\\) touch the ellipse \\(x^2+4y^2=8\\)?",
        steps: [
          "Put \\(x=4-2y\\): \\((4-2y)^2+4y^2=8\\).",
          "\\(8y^2-16y+8=0\\), so \\((y-1)^2=0\\).",
          "\\(y=1\\) and \\(x=2\\).",
        ],
        answer: "\\((2,1)\\)",
      },
      selfCheckExample: {
        prompt: "\\(P\\) is on \\(16(x-1)^2+25(y+3)^2=400\\). Find the sum of its distances from the foci.",
        steps: [
          "Divide by 400: \\(\\dfrac{(x-1)^2}{25}+\\dfrac{(y+3)^2}{16}=1\\).",
          "\\(a=5\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "Sum of the focal distances for \\(\\dfrac{x^2}{9}+\\dfrac{y^2}{49}=1\\)?", answer: "14" },
        { prompt: "On \\(\\dfrac{x^2}{25}+\\dfrac{y^2}{16}=1\\) a point is 3 from one focus. Its distance from the other?", answer: "7" },
        { prompt: "Tangent to \\(x^2+4y^2=8\\) at \\((2,1)\\)?", answer: "\\(x+2y=4\\)" },
        { prompt: "\\(y=mx+c\\) touches \\(\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=1\\) when?", answer: "\\(c^2=a^2m^2+b^2\\)" },
      ],
      pyqExampleId: "1fe8b36e-440f-4af0-8d68-0592a8edabec",
      traps: [
        {
          title: "Do not find the foci",
          body: "The sum is \\(2a\\) without any distances. Working out both foci for a shifted ellipse wastes a minute.",
        },
        {
          title: "\\(2a\\), not \\(a\\) or \\(2b\\)",
          body: "For semi-axes 6 and 4 the sum is 12. KEAM printed 6 and 8 beside it.",
        },
      ],
    },
  ],
};
