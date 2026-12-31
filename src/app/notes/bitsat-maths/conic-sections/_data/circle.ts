import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_CS_CIRCLE_NOTE: SubtopicNote = {
  subtopicName: "Circle",
  title: "Circle",
  oneLineDefinition:
    "Centre and radius, intercepts, tangents, normals and the locus of chord mid-points.",
  whyItMatters:
    "10 questions, 5 of them EASY. Most need only the centre, the radius and one distance.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmcs-intercept",
      name: "Intercepts and the position of a point",
      intuition:
        "A circle cuts the X-axis where \\(y=0\\). That leaves a quadratic in \\(x\\), and the intercept is the gap between its two roots.",
      definition:
        "- **General circle**: \\(x^2+y^2+2gx+2fy+c=0\\), centre \\((-g,-f)\\), radius \\(\\sqrt{g^2+f^2-c}\\).\n" +
        "- **X-intercept**: length \\(2\\sqrt{g^2-c}\\). **Y-intercept**: length \\(2\\sqrt{f^2-c}\\).\n" +
        "- **Position of a point**: put it in the left side. Negative is inside, zero is on, positive is outside.\n" +
        "- **Segment of a chord**: the side of the line that holds the centre is the larger segment.\n" +
        "- **Through a point**: every circle of a family passes through \\((p,q)\\) if the point satisfies it for all parameter values.",
      visualizationSlug: "circ-circle-anatomy",
      formula: {
        label: "Intercept on the X-axis",
        latex: "L_x=2\\sqrt{g^2-c}",
      },
      authoredExample: {
        prompt: "Find the X-intercept of \\(x^2+y^2-4x-2y-5=0\\).",
        steps: [
          "Put \\(y=0\\): \\(x^2-4x-5=0\\).",
          "The roots are \\(5\\) and \\(-1\\).",
        ],
        answer: "\\(6\\)",
      },
      selfCheckExample: {
        prompt: "Find the Y-intercept of \\(x^2+y^2+2x-10y+9=0\\).",
        steps: [
          "Put \\(x=0\\): \\(y^2-10y+9=0\\).",
          "The roots are \\(1\\) and \\(9\\).",
        ],
        answer: "\\(8\\)",
      },
      practiceSet: [
        { prompt: "Centre of \\(x^2+y^2-6x+8y=0\\)?", answer: "\\((3,-4)\\)" },
        { prompt: "X-intercept of \\(x^2+y^2=49\\)?", answer: "\\(14\\)" },
        { prompt: "Is \\((1,2)\\) inside \\(x^2+y^2=9\\)?", answer: "Yes, since \\(1+4-9<0\\)" },
        { prompt: "X-intercept of \\(x^2+y^2-8x+2y+15=0\\)?", answer: "\\(2\\)" },
        { prompt: "When does the circle touch the X-axis?", answer: "When \\(g^2=c\\)" },
      ],
      pyqExampleId: "9d7e674c-9e6b-4dfa-9fbd-bd8ee29161e7",
      traps: [
        {
          title: "Radius is not the intercept",
          body: "The intercept is measured along the axis. Do not report the diameter \\(2\\sqrt{g^2+f^2-c}\\) in its place.",
        },
        {
          title: "Halved linear terms",
          body: "In \\(2gx\\), the value of \\(g\\) is half the coefficient of \\(x\\). Using the full coefficient gives a wrong length.",
        },
        {
          title: "Two conditions for a segment",
          body: "Inside the circle is only one condition. You also need the correct side of the chord.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmcs-tangent",
      name: "Tangents and normals",
      intuition:
        "A tangent stays exactly one radius from the centre. A normal is a radius extended, so it passes through the centre.",
      definition:
        "- **Touching test**: distance from centre to line equals the radius.\n" +
        "- **Slope form** for \\(x^2+y^2=a^2\\): \\(y=mx\\pm a\\sqrt{1+m^2}\\).\n" +
        "- **Point form**: \\(x\\cos\\theta+y\\sin\\theta=a\\) touches at \\((a\\cos\\theta,a\\sin\\theta)\\).\n" +
        "- **Normal**: the line through the point and the centre.\n" +
        "- **Locus**: write the moving point \\((h,k)\\) using \\(\\theta\\), then remove \\(\\theta\\) with \\(\\sin^2\\theta+\\cos^2\\theta=1\\).",
      formula: {
        label: "Condition for a line to touch",
        latex: "\\dfrac{|c|}{\\sqrt{1+m^2}}=a",
      },
      authoredExample: {
        prompt: "Find the tangents of slope \\(\\dfrac34\\) to \\(x^2+y^2=9\\).",
        steps: [
          "\\(\\sqrt{1+m^2}=\\dfrac54\\).",
          "\\(c=\\pm3\\times\\dfrac54\\).",
        ],
        answer: "\\(y=\\dfrac34x\\pm\\dfrac{15}{4}\\)",
      },
      selfCheckExample: {
        prompt: "For which \\(k\\) does \\(3x+4y=k\\) touch \\(x^2+y^2=16\\)?",
        steps: [
          "Distance from the origin is \\(\\dfrac{|k|}{5}\\).",
          "Set it equal to \\(4\\).",
        ],
        answer: "\\(k=\\pm20\\)",
      },
      practiceSet: [
        { prompt: "Tangent to \\(x^2+y^2=25\\) at \\((3,4)\\)?", answer: "\\(3x+4y=25\\)" },
        { prompt: "Normal to \\(x^2+y^2=25\\) at \\((3,4)\\)?", answer: "\\(4x-3y=0\\)" },
        { prompt: "Normal to \\(x^2+y^2-2x-4y=0\\) at \\((2,4)\\)?", answer: "\\(y=2x\\)" },
        { prompt: "Where does \\(x\\cos\\theta+y\\sin\\theta=2\\) meet the X-axis?", answer: "\\(\\left(\\dfrac{2}{\\cos\\theta},0\\right)\\)" },
      ],
      pyqExampleId: "94abc9b5-ffb2-46b9-bdfe-f887eb9f8709",
      traps: [
        {
          title: "Both signs of slope",
          body: "A line at a given angle to a horizontal line can lean either way, so check both slopes.",
        },
        {
          title: "Mid-point is half the intercept",
          body: "For a line cutting the axes at \\(P\\) and \\(Q\\), halve each intercept before removing \\(\\theta\\). Skipping this changes the number in the locus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmcs-locus",
      name: "Chord mid-points and loci",
      intuition:
        "The line from the centre to the mid-point of a chord is perpendicular to the chord. Every locus here comes from that one fact.",
      definition:
        "- **Chord with mid-point** \\((h,k)\\) of \\(x^2+y^2=a^2\\): \\(hx+ky=h^2+k^2\\).\n" +
        "- **Chord of contact** from \\((x_1,y_1)\\): \\(xx_1+yy_1=a^2\\).\n" +
        "- **Parallel chords**: their mid-points lie on the perpendicular diameter.\n" +
        "- **Angle** \\(2\\alpha\\) at the centre: the mid-point is at distance \\(a\\cos\\alpha\\).\n" +
        "- **Parametric points**: remove the parameter to find the curve.\n" +
        "- If one line is given in two forms, compare coefficients.",
      visualizationSlug: "jee-chord-length",
      formula: {
        label: "Chord with a given mid-point",
        latex: "hx+ky=h^2+k^2",
      },
      authoredExample: {
        prompt: "Tangents are drawn to \\(x^2+y^2=4\\) from points on \\(x+2y=4\\). Find the locus of the mid-point of the chord of contact.",
        steps: [
          "Match \\(xx_1+yy_1=4\\) with \\(hx+ky=h^2+k^2\\).",
          "So \\(x_1=\\dfrac{4h}{h^2+k^2}\\) and \\(y_1=\\dfrac{4k}{h^2+k^2}\\).",
          "Use \\(x_1+2y_1=4\\).",
        ],
        answer: "\\(x^2+y^2-x-2y=0\\)",
      },
      selfCheckExample: {
        prompt: "Find the chord of \\(x^2+y^2=16\\) whose mid-point is \\((1,2)\\).",
        steps: [
          "\\(hx+ky=h^2+k^2\\) with \\(h=1\\), \\(k=2\\).",
        ],
        answer: "\\(x+2y=5\\)",
      },
      practiceSet: [
        { prompt: "Mid-points of chords of \\(x^2+y^2=10\\) parallel to \\(y=3x\\)?", answer: "\\(x+3y=0\\)" },
        { prompt: "A chord of a circle of radius \\(6\\) subtends \\(60^\\circ\\) at the centre. Distance of its mid-point?", answer: "\\(3\\sqrt3\\)" },
        { prompt: "Chord of contact from \\((3,4)\\) to \\(x^2+y^2=9\\)?", answer: "\\(3x+4y=9\\)" },
        { prompt: "Curve of \\(x=3\\cos t,\\ y=3\\sin t\\)?", answer: "\\(x^2+y^2=9\\)" },
        { prompt: "Radius \\(5\\), chord at distance \\(3\\). Length?", answer: "\\(8\\)" },
      ],
      pyqExampleId: "b768f5de-1f04-4c0c-8371-1c1145f4eab2",
      traps: [
        {
          title: "Locus of chords, not of the line",
          body: "Mid-points of parallel chords lie on the perpendicular diameter, not on a line parallel to the chords.",
        },
        {
          title: "Signs after clearing",
          body: "When you substitute \\(x_1,y_1\\) in the given line and multiply out, keep the sign of each term. Wrong options only flip these signs.",
        },
        {
          title: "Half angle",
          body: "A chord that subtends an angle at the centre makes half that angle between each radius and the line to its mid-point.",
        },
      ],
    },
  ],
};
