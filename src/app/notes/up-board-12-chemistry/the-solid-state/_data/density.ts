import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SS_DENSITY_NOTE: SubtopicNote = {
  subtopicName: "Calculations Involving Unit Cell Dimensions",
  title: "Density from Unit Cell Dimensions",
  oneLineDefinition:
    "The relation d = ZM/(a³N_A) between the density of a crystal, its unit cell edge and the molar mass, and how to use it to find the density, the molar mass or the number of atoms in a given mass.",
  whyItMatters:
    "4 questions, all from the 2023 UP Board paper, each a 3-mark numerical on silver or a cubic element: the density of silver from its ccp edge length (twice), the atomic mass of silver from its density, and the number of atoms in 20 g of a bcc element. One formula answers all four.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcss-density",
      name: "Density of a cubic crystal",
      intuition:
        "Density is mass over volume, and one unit cell is enough to find it. Its mass is the number of atoms in it times the mass of one atom (M divided by Avogadro's number); its volume is a³. Know any three of density, edge, molar mass and Z, and the fourth follows.",
      definition:
        "- Mass of one unit cell = \\(Z \\times \\dfrac{M}{N_A}\\); volume = \\(a^3\\).\n" +
        "- \\(d = \\dfrac{Z \\times M}{a^3 \\times N_A}\\), with Z = 1 (simple cubic), 2 (bcc) or 4 (fcc or ccp).\n" +
        "- Put a in **cm** (1 pm = 10⁻¹⁰ cm) to get d in g cm⁻³ with M in g mol⁻¹ and \\(N_A = 6.022 \\times 10^{23}\\,\\text{mol}^{-1}\\).\n" +
        "- Rearranged: \\(M = \\dfrac{d\\,a^3 N_A}{Z}\\) and \\(Z = \\dfrac{d\\,a^3 N_A}{M}\\).\n" +
        "- **Atoms in a given mass:** volume of the sample = mass/d; number of unit cells = that volume/a³; atoms = Z × number of cells.",
      formula: {
        label: "Density of a cubic crystal",
        latex: "d = \\frac{Z \\times M}{a^3 \\times N_A}",
      },
      authoredExample: {
        prompt: "Copper forms an fcc lattice with edge length 361 pm. Find its density. (Cu = 63.5 g mol⁻¹)",
        steps: [
          "fcc, so Z = 4. \\(a = 361\\,\\text{pm} = 3.61 \\times 10^{-8}\\,\\text{cm}\\), \\(a^3 = 4.705 \\times 10^{-23}\\,\\text{cm}^3\\).",
          "\\(a^3 N_A = 4.705 \\times 10^{-23} \\times 6.022 \\times 10^{23} = 28.33\\,\\text{cm}^3\\,\\text{mol}^{-1}\\).",
          "\\(d = \\dfrac{4 \\times 63.5}{28.33} = \\dfrac{254}{28.33} = 8.97\\,\\text{g cm}^{-3}\\).",
        ],
        answer: "About 8.97 g cm⁻³",
      },
      selfCheckExample: {
        prompt: "Sodium forms a bcc lattice with edge 424 pm. Find its density. (Na = 23 g mol⁻¹)",
        steps: [
          "Z = 2, \\(a^3 = (4.24 \\times 10^{-8})^3 = 7.622 \\times 10^{-23}\\,\\text{cm}^3\\).",
          "\\(a^3 N_A = 45.90\\), so \\(d = \\dfrac{2 \\times 23}{45.90} = 1.00\\,\\text{g cm}^{-3}\\).",
        ],
        answer: "About 1.00 g cm⁻³",
      },
      practiceSet: [
        { prompt: "Aluminium has density 2.7 g cm⁻³, cubic edge 405 pm and M = 27 g mol⁻¹. Find Z and name the cell.", answer: "Z = 4.0, so face centred cubic" },
        { prompt: "Write 250 pm in cm.", answer: "2.5 × 10⁻⁸ cm" },
        { prompt: "For the same element and the same edge, how does the density of an fcc cell compare with a bcc cell?", answer: "Twice as large, since Z is 4 instead of 2" },
      ],
      pyqExampleId: "827affe1-f758-4dbb-81b5-993dad61b0f6",
      traps: [
        {
          title: "Edge length in picometres",
          body: "Convert pm to cm before cubing: 408.6 pm = 4.086 × 10⁻⁸ cm. Cubing 408.6 directly gives a density off by a factor of 10³⁰.",
        },
        {
          title: "Cubing the power of ten",
          body: "(10⁻⁸)³ = 10⁻²⁴. Cube the number and the power separately, then combine.",
        },
      ],
    },
  ],
};
