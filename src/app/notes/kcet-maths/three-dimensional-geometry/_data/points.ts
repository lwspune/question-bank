import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_TD_POINTS_NOTE: SubtopicNote = {
  subtopicName: "Points and Direction Cosines",
  title: "Points and Direction Cosines",
  oneLineDefinition:
    "The octant of a point, its distance from the coordinate planes and axes, and the rule for direction cosines.",
  whyItMatters:
    "4 questions, all of them EASY. These are the quickest marks of the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmtd-octant",
      name: "Octants and coordinate planes",
      intuition:
        "The three coordinate planes cut space into eight parts, called octants. The signs of \\(x\\), \\(y\\) and \\(z\\) tell in which part a point lies. The size of \\(x\\) tells how far the point is from the plane where \\(x=0\\).",
      definition:
        "- Octants I to IV have \\(z>0\\) and follow the four quadrants.\n" +
        "- Octants V to VIII have \\(z<0\\) in the same order.\n" +
        "- Distance from the yz-plane: \\(|x|\\); from the zx-plane: \\(|y|\\); from the xy-plane: \\(|z|\\).\n" +
        "- Distance from the x-axis: \\(\\sqrt{y^2+z^2}\\), and so on.\n" +
        "- On the xy-plane, \\(z=0\\).",
      visualizationSlug: "octants-coordinate-planes",
      formula: {
        label: "Distance from the x-axis",
        latex: "\\sqrt{y^2+z^2}",
      },
      authoredExample: {
        prompt: "In which octant is \\((-3,5,-2)\\), and how far is it from the xy-plane?",
        steps: [
          "\\(x<0,\\ y>0\\): second quadrant.",
          "\\(z<0\\): add 4 to get the sixth.",
          "Distance \\(|z|\\).",
        ],
        answer: "Octant VI, 2 units",
      },
      selfCheckExample: {
        prompt: "Find the distance of \\((6,-2,3)\\) from the \\(x\\)-axis.",
        steps: [
          "\\(\\sqrt{4+9}\\).",
        ],
        answer: "\\(\\sqrt{13}\\)",
      },
      practiceSet: [
        { prompt: "Octant of \\((-1,-2,-3)\\)?", answer: "VII" },
        { prompt: "Distance of \\((2,3,6)\\) from the origin?", answer: "7" },
        { prompt: "Distance of \\((4,-7,1)\\) from the zx-plane?", answer: "7" },
        { prompt: "Foot of the perpendicular from \\((1,2,3)\\) to the xy-plane?", answer: "\\((1,2,0)\\)" },
      ],
      pyqExampleId: "78bdc3b9-6242-4e08-ab83-7df284b96de7",
      traps: [
        {
          title: "The missing letter",
          body: "The yz-plane is where \\(x=0\\). So the distance uses \\(x\\), the letter that is not in the name.",
        },
        {
          title: "Fourth or eighth",
          body: "\\((+,-)\\) is the fourth quadrant. With \\(z\\) negative it becomes the eighth octant. Fourth was printed too.",
        },
        {
          title: "No negative distance",
          body: "\\(x=-3\\) gives a distance of 3 units. The option \\(-3\\) units is only the coordinate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmtd-cosines",
      name: "Direction cosines",
      intuition:
        "Take a point at distance 1 along the line. Its coordinates are \\(\\cos\\alpha\\), \\(\\cos\\beta\\) and \\(\\cos\\gamma\\). The square of its distance from the origin is 1, and that gives the rule.",
      definition:
        "- \\(l=\\cos\\alpha,\\ m=\\cos\\beta,\\ n=\\cos\\gamma\\) with \\(l^2+m^2+n^2=1\\).\n" +
        "- \\(\\sin^2\\alpha+\\sin^2\\beta+\\sin^2\\gamma=2\\).\n" +
        "- From direction ratios \\(a,b,c\\): divide by \\(\\sqrt{a^2+b^2+c^2}\\).\n" +
        "- Equal angles with the three axes: each cosine is \\(\\dfrac{1}{\\sqrt3}\\).\n" +
        "- Two of the angles limit the third.",
      visualizationSlug: "direction-cosines",
      formula: {
        label: "Rule for direction cosines",
        latex: "\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1",
      },
      authoredExample: {
        prompt: "A line makes \\(45^\\circ\\) with the \\(x\\)-axis and \\(120^\\circ\\) with the \\(y\\)-axis. Find the acute angle with the \\(z\\)-axis.",
        steps: [
          "\\(\\dfrac12+\\dfrac14+\\cos^2\\gamma=1\\).",
          "\\(\\cos^2\\gamma=\\dfrac14\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Find the direction cosines of a line with direction ratios \\(2,-3,6\\).",
        steps: [
          "\\(\\sqrt{4+9+36}=7\\).",
        ],
        answer: "\\(\\dfrac27,-\\dfrac37,\\dfrac67\\)",
      },
      practiceSet: [
        { prompt: "Direction cosines of the \\(x\\)-axis?", answer: "1, 0, 0" },
        { prompt: "Can a line make \\(30^\\circ\\) with both the \\(x\\) and \\(y\\) axes?", answer: "No" },
        { prompt: "\\(\\sin^2\\alpha+\\sin^2\\beta+\\sin^2\\gamma\\)?", answer: "2" },
        { prompt: "\\(l=m=n\\). Value of \\(l^2\\)?", answer: "\\(\\dfrac13\\)" },
      ],
      pyqExampleId: "829b9b0e-795f-48db-a7c5-20a3111ce94b",
      traps: [
        {
          title: "From the cosine to the angle",
          body: "\\(\\cos^2\\theta=\\dfrac34\\) gives \\(\\cos\\theta=\\dfrac{\\sqrt3}2\\), which is \\(\\dfrac\\pi6\\). The option \\(\\dfrac\\pi3\\) has cosine \\(\\dfrac12\\).",
        },
        {
          title: "The third angle is not equal",
          body: "Three angles of \\(\\dfrac\\pi3\\) would give \\(\\dfrac34\\), not 1. So the third angle must be smaller than \\(\\dfrac\\pi3\\).",
        },
      ],
    },
  ],
};
