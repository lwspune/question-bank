import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_SO_YOUNG_NOTE: SubtopicNote = {
  subtopicName: "Stress, Strain and Young's Modulus",
  title: "Stress, Strain and Young's Modulus",
  oneLineDefinition:
    "How much a wire stretches under a load, and what the stress-strain curve tells about a material.",
  whyItMatters:
    "10 questions: 5 from KEAM Pharmacy and 5 from KEAM Engineering (4 from 2026). Write the strain first, then the force.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepso-stretch",
      name: "Stretching a wire",
      intuition:
        "Stress is the force on each unit of area, and strain is the stretch on each unit of length. For small stretches they are proportional.",
      definition:
        "- Stress \\(=\\dfrac FA\\), strain \\(=\\dfrac{\\Delta L}{L}\\), \\(Y=\\dfrac{\\text{stress}}{\\text{strain}}\\).\n" +
        "- Elongation: \\(\\Delta L=\\dfrac{FL}{AY}\\). Force: \\(F=YA\\dfrac{\\Delta L}{L}\\).\n" +
        "- Same material and same force: strain \\(\\propto\\dfrac{1}{r^2}\\) and \\(\\Delta L\\propto\\dfrac{L}{r^2}\\).\n" +
        "- \\(1\\text{ cm}^2=10^{-4}\\text{ m}^2\\) and \\(1\\text{ mm}^2=10^{-6}\\text{ m}^2\\).\n" +
        "- Pulling forces normal to the cross-section give tensile stress.",
      formula: {
        label: "Elongation",
        latex: "\\Delta L=\\dfrac{FL}{AY}",
      },
      authoredExample: {
        prompt: "Find the force that stretches a wire of area \\(0.5\\text{ cm}^2\\) and \\(Y=2\\times10^{11}\\) Pa by \\(0.02\\%\\).",
        steps: [
          "\\(A=5\\times10^{-5}\\text{ m}^2\\) and strain \\(=2\\times10^{-4}\\).",
          "\\(F=2\\times10^{11}\\times5\\times10^{-5}\\times2\\times10^{-4}\\).",
        ],
        answer: "2000 N",
      },
      selfCheckExample: {
        prompt: "Two wires of one material carry the same load. Their radii are in the ratio \\(1:2\\) and lengths \\(1:1\\). Find the ratio of the elongations.",
        steps: [
          "\\(\\Delta L\\propto\\dfrac{1}{r^2}\\).",
        ],
        answer: "\\(4:1\\)",
      },
      practiceSet: [
        { prompt: "Length doubled, same load: elongation?", answer: "doubled" },
        { prompt: "Length doubled, same load: strain?", answer: "unchanged" },
        { prompt: "Unit of Young's modulus?", answer: "\\(N\\,m^{-2}\\)" },
        { prompt: "Strain of 1 mm in 2 m?", answer: "\\(5\\times10^{-4}\\)" },
      ],
      pyqExampleId: "8afb52dd-4903-47b3-8edd-21bbe4276c25",
      traps: [
        {
          title: "Length does not enter the strain",
          body: "For the same force and material, the strain depends only on the area. A given ratio of lengths is extra data.",
        },
        {
          title: "Percentage to number",
          body: "\\(0.1\\%\\) is \\(10^{-3}\\). Writing it as \\(0.1\\) makes the force 100 times too large.",
        },
        {
          title: "Radius squared",
          body: "Radii \\(3:1\\) give areas \\(9:1\\), so the strains are \\(1:9\\). The option \\(1:3\\) forgets the square.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepso-curve",
      name: "Materials and the stress-strain curve",
      intuition:
        "A steep first part of the curve means a stiff material. A long part after the yield point means that it can be drawn out before it breaks.",
      definition:
        "- Slope of the straight part \\(=Y\\).\n" +
        "- Ductile: ultimate strength and fracture points are far apart (copper, mild steel). Brittle: they are close (glass, cast iron).\n" +
        "- Order of \\(Y\\): steel, then copper, brass, and aluminium or glass (about 70 GPa each).\n" +
        "- Elastic in physics means a large modulus, so steel is more elastic than rubber.\n" +
        "- Hooke's law: for small deformation stress \\(\\propto\\) strain, and the constant is the modulus of elasticity.\n" +
        "- Young's modulus and shear modulus exist only for solids. The bulk modulus exists for solids, liquids and gases.\n" +
        "- Elastomers such as rubber stretch a lot and have a small Y.",
      visualizationSlug: "jee-stress-strain",
      formula: {
        label: "Slope of the curve",
        latex: "Y=\\dfrac{\\text{stress}}{\\text{strain}}",
      },
      authoredExample: {
        prompt: "Material P needs a stress of \\(6\\times10^7\\) Pa for a strain of \\(3\\times10^{-4}\\). Q needs \\(4\\times10^7\\) Pa for \\(4\\times10^{-4}\\). Which is stiffer?",
        steps: [
          "\\(Y_P=2\\times10^{11}\\) and \\(Y_Q=1\\times10^{11}\\) Pa.",
        ],
        answer: "P",
      },
      selfCheckExample: {
        prompt: "A rod breaks soon after its greatest stress is reached. Is it ductile or brittle?",
        steps: [
          "The two points are close together.",
        ],
        answer: "Brittle",
      },
      practiceSet: [
        { prompt: "More elastic: steel or rubber?", answer: "steel" },
        { prompt: "Steeper stress-strain line: larger or smaller Y?", answer: "larger" },
        { prompt: "Can a brittle material be drawn into a wire?", answer: "no" },
        { prompt: "What remains after the elastic limit is passed and the load removed?", answer: "a permanent stretch" },
      ],
      pyqExampleId: "8164f1a0-cc17-45b2-8dda-fff8dd6425b1",
      traps: [
        {
          title: "Elastic does not mean stretchy",
          body: "Rubber stretches a lot for a small stress, so its modulus is small.",
        },
        {
          title: "Hard is not brittle or ductile",
          body: "The gap between the two points measures how far the material deforms. It says nothing direct about hardness.",
        },
        {
          title: "Glass looks stiff",
          body: "The modulus of glass is near that of aluminium, far below steel. Steel is the answer when it is in the list.",
        },
      ],
    },
  ],
};
