import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_ES_GAUSS_NOTE: SubtopicNote = {
  subtopicName: "Electric Flux and Gauss's Law",
  title: "Electric Flux and Gauss's Law",
  oneLineDefinition:
    "The flux through a flat area and through a closed surface, found from the charge inside.",
  whyItMatters:
    "8 questions, 3 of them from 2025. Count only the charges inside the surface.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpes-law",
      name: "Flux and the meaning of Gauss's law",
      intuition:
        "Think of rain that falls through a window frame. How much goes through depends on the frame's size and tilt. If water comes from outside through a closed box, all of it that goes in must come out again.",
      definition:
        "- \\(\\phi=EA\\cos\\theta\\), with \\(\\theta\\) between \\(\\vec E\\) and the normal of the area.\n" +
        "- Closed surface: \\(\\phi=\\dfrac{q_{in}}{\\varepsilon_0}\\).\n" +
        "- True for every closed surface and for any arrangement of charges.\n" +
        "- A charge outside gives total flux zero.\n" +
        "- A whole dipole inside: zero.\n" +
        "- Unit: V m, the same as \\(N\\,m^2\\,C^{-1}\\).",
      formula: {
        label: "Gauss's law",
        latex: "\\phi=\\dfrac{q_{in}}{\\varepsilon_0}",
      },
      authoredExample: {
        prompt: "A field of 200 N/C passes through a flat frame of \\(0.5\\ m^2\\). The field makes \\(30^\\circ\\) with the plane of the frame. Find the flux.",
        steps: [
          "The angle with the normal is \\(60^\\circ\\).",
          "\\(200\\times0.5\\times\\dfrac12\\).",
        ],
        answer: "50 V m",
      },
      selfCheckExample: {
        prompt: "A closed surface contains \\(+3q\\), \\(-5q\\) and \\(+4q\\). Find the flux.",
        steps: [
          "Total \\(+2q\\).",
        ],
        answer: "\\(\\dfrac{2q}{\\varepsilon_0}\\)",
      },
      practiceSet: [
        { prompt: "Radius of the closed surface doubled, same charge: flux?", answer: "The same" },
        { prompt: "Field parallel to a flat area: flux?", answer: "Zero" },
        { prompt: "Flux zero through a closed surface: charge inside?", answer: "Total zero" },
        { prompt: "Does an outside charge change the field on the surface?", answer: "Yes" },
      ],
      pyqExampleId: "04c399e4-5827-4e97-9704-34bede81a4db",
      traps: [
        {
          title: "Parallel to the ZX plane",
          body: "The normal of such a rectangle points along Y, along the field. So the flux is the full \\(EA\\) and not zero.",
        },
        {
          title: "Centimetres in the area",
          body: "\\(10\\text{ cm}\\times30\\text{ cm}=0.03\\ m^2\\). Change each side to metres first.",
        },
        {
          title: "True and easy are different",
          body: "Gauss's law is always true for closed surfaces. Symmetry is needed only when you want to find \\(E\\) from it.",
        },
        {
          title: "The dipole's size does not matter",
          body: "\\(2aq\\) is given, but the charges inside add to zero. \\(\\dfrac{2q}{\\varepsilon_0}\\) comes from adding their sizes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpes-enclosed",
      name: "Finding the charge enclosed",
      intuition:
        "A charge on the edge of a box is shared with the boxes next to it. Imagine boxes all round it until the charge is completely covered. Each box gets an equal part of the flux.",
      definition:
        "- Charge at the centre of a cube: \\(\\dfrac q{\\varepsilon_0}\\), and \\(\\dfrac q{6\\varepsilon_0}\\) through each face.\n" +
        "- On a face: \\(\\dfrac q{2\\varepsilon_0}\\). On an edge: \\(\\dfrac q{4\\varepsilon_0}\\). At a corner: \\(\\dfrac q{8\\varepsilon_0}\\).\n" +
        "- Field given on two faces: \\(q=\\varepsilon_0(E_{out}-E_{in})A\\).\n" +
        "- For figures, list the charges inside each surface.",
      formula: {
        label: "Field along one direction",
        latex: "q=\\varepsilon_0\\,(E_{out}-E_{in})\\,A",
      },
      authoredExample: {
        prompt: "A field along X enters a cube of side 0.2 m with 500 N/C and leaves it with 300 N/C. Find the flux and the sign of the charge inside.",
        steps: [
          "\\((300-500)\\times0.04=-8\\).",
          "More goes in than comes out.",
        ],
        answer: "\\(-8\\ N\\,m^2\\,C^{-1}\\), negative charge",
      },
      selfCheckExample: {
        prompt: "A charge \\(q\\) is at a corner of a cube. Find the flux through the cube.",
        steps: [
          "8 equal cubes meet at the corner.",
        ],
        answer: "\\(\\dfrac{q}{8\\varepsilon_0}\\)",
      },
      practiceSet: [
        { prompt: "Charge at the centre of a face: share of one cube?", answer: "1/2" },
        { prompt: "Charge at the centre: flux through one face?", answer: "q/(6ε₀)" },
        { prompt: "Closed hemisphere, charge at the centre of its flat face: flux?", answer: "q/(2ε₀)" },
        { prompt: "Charges +2Q and −2Q inside: flux?", answer: "Zero" },
      ],
      pyqExampleId: "5cb520c8-8b6d-4ffa-bf94-dc3c48d3d612",
      traps: [
        {
          title: "Edge, not corner",
          body: "\\(\\dfrac Q{8\\varepsilon_0}\\) is for a corner and it was the first option. At the middle of an edge only 4 cubes meet.",
        },
        {
          title: "Sign of the flux",
          body: "In 2023 more field leaves (9) than enters (6), so the charge is positive. \\(-0.27\\) nC was printed for those who subtract the wrong way.",
        },
        {
          title: "Which charge is inside",
          body: "In the 2025 figure sphere A has its centre at \\(-q\\). \\(+q\\) is \\(2R\\) away and lies outside. So the flux is \\(-\\dfrac q{\\varepsilon_0}\\).",
        },
      ],
    },
  ],
};
