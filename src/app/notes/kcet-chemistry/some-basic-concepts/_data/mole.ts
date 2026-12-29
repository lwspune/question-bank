import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_BC_MOLE_NOTE: SubtopicNote = {
  subtopicName: "Laws of Combination and the Mole",
  title: "Laws of Combination and the Mole",
  oneLineDefinition:
    "Five laws that led to atoms, and the mole that counts them.",
  whyItMatters:
    "2 questions, both from 2026. One is a match of laws to data, the other a match of amounts.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccbc-laws",
      name: "Laws of chemical combination",
      intuition:
        "Each law compares something different. Look at what is the same in the data: total mass, percentage in one compound, or masses in two compounds.",
      definition:
        "- **Conservation of mass** (Lavoisier): total mass before = total mass after.\n" +
        "- **Definite proportions** (Proust): one compound always has the same percentage of each element, wherever it comes from.\n" +
        "- **Multiple proportions** (Dalton): two elements form **two or more** compounds. The masses of one that join a fixed mass of the other are in a simple whole number ratio.\n" +
        "- **Gaseous volumes** (Gay-Lussac): volumes of gases react in simple ratios at the same \\(T\\) and \\(p\\).\n" +
        "- **Avogadro**: equal volumes of gases at the same \\(T\\) and \\(p\\) hold equal numbers of molecules.",
      formula: {
        label: "Definite proportions",
        latex: "\\dfrac{m_A}{m_B}=\\text{constant for one compound}",
      },
      authoredExample: {
        prompt: "Sulphur forms two oxides. 1 g of sulphur joins with 1 g of oxygen in the first and 1.5 g in the second. Which law does this show?",
        steps: [
          "The mass of sulphur is fixed at 1 g.",
          "Oxygen: \\(1:1.5=2:3\\), a simple ratio.",
        ],
        answer: "Law of multiple proportions",
      },
      selfCheckExample: {
        prompt: "5 g of calcium carbonate gives 2.8 g of calcium oxide. How much carbon dioxide is formed, and by which law?",
        steps: [
          "\\(5-2.8=2.2\\).",
        ],
        answer: "2.2 g, by conservation of mass",
      },
      practiceSet: [
        { prompt: "Law named after Proust?", answer: "definite proportions" },
        { prompt: "CO and CO₂ data: which law?", answer: "multiple proportions" },
        { prompt: "1 volume of N₂ with 3 volumes of H₂: which law?", answer: "gaseous volumes" },
        { prompt: "Water from a river and from a lab, same % of H: which law?", answer: "definite proportions" },
      ],
      pyqExampleId: "50989ce6-e409-489c-8e77-5be32674f1ec",
      traps: [
        {
          title: "Two samples or two compounds",
          body: "Natural and synthetic cupric carbonate are two samples of one compound. Multiple proportions needs two different compounds.",
        },
        {
          title: "Percentages that add up to 100",
          body: "\\(51.35+9.74+38.91=100\\) is only how percentages work. It does not make the example one of conservation of mass.",
        },
        {
          title: "Gas law with solids",
          body: "Gay-Lussac's law speaks of volumes of gases. If the table has masses or percentages, it is not the one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccbc-mole",
      name: "Mole, mass, molecules and volume",
      intuition:
        "Change whatever you are given into moles first. From moles you can go to grams, to molecules or to litres in one step.",
      definition:
        "- \\(n=\\dfrac{\\text{mass}}{M}=\\dfrac{\\text{molecules}}{6.022\\times10^{23}}=\\dfrac{V\\text{ at STP}}{22.4\\text{ L}}\\).\n" +
        "- Hydrogen gas is \\(\\mathrm{H_2}\\), so \\(M=2\\) g/mol and 1 g is half a mole.\n" +
        "- Molar masses worth knowing: \\(\\mathrm{H_2O}\\) 18, \\(\\mathrm{N_2}\\) 28, \\(\\mathrm{C_2H_4}\\) 28, \\(\\mathrm{O_2}\\) 32, \\(\\mathrm{CO_2}\\) 44.\n" +
        "- Number of atoms = molecules \\(\\times\\) atoms in one molecule.",
      visualizationSlug: "cet-mole-chain",
      formula: {
        label: "Four ways to moles",
        latex: "n=\\dfrac mM=\\dfrac N{N_A}=\\dfrac V{22.4}",
      },
      authoredExample: {
        prompt: "How many molecules, and what volume at STP, are in 8 g of \\(\\mathrm{O_2}\\)?",
        steps: [
          "\\(n=\\dfrac8{32}=0.25\\) mol.",
          "\\(0.25\\times6.022\\times10^{23}=1.5\\times10^{23}\\) molecules.",
          "\\(0.25\\times22.4=5.6\\) L.",
        ],
        answer: "\\(1.5\\times10^{23}\\) molecules, 5.6 L",
      },
      selfCheckExample: {
        prompt: "Find the mass of 2.5 mol of \\(\\mathrm{NH_3}\\).",
        steps: [
          "\\(M=14+3=17\\) g/mol.",
          "\\(2.5\\times17\\).",
        ],
        answer: "42.5 g",
      },
      practiceSet: [
        { prompt: "Moles in 22 g of \\(\\mathrm{CO_2}\\)?", answer: "0.5" },
        { prompt: "Volume of 3 mol of gas at STP?", answer: "67.2 L" },
        { prompt: "Mass of 0.1 mol of \\(\\mathrm{H_2O}\\)?", answer: "1.8 g" },
        { prompt: "Atoms in 1 mol of \\(\\mathrm{H_2}\\)?", answer: "\\(1.2\\times10^{24}\\)" },
      ],
      pyqExampleId: "142d4cfb-9dee-4e52-be74-ebe0061fb0d7",
      traps: [
        {
          title: "Hydrogen atom or molecule",
          body: "1 g of hydrogen gas is 0.5 mol of \\(\\mathrm{H_2}\\), which fills 11.2 L. Using \\(M=1\\) gives 22.4 L.",
        },
        {
          title: "22.4 L for water",
          body: "Two moles of water vapour matched with a count of molecules, not a volume. 22.4 L works for a gas at STP only.",
        },
        {
          title: "Start with the sure pair",
          body: "In the matching question, \\(2\\times28=56\\) g fixes (a), and only two options are left. Use the surest pair first to save time.",
        },
      ],
    },
  ],
};
