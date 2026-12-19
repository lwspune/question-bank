import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EF_CHARGE_NOTE: SubtopicNote = {
  subtopicName: "Electric Charge and its Basic Properties",
  title: "Electric Charge and its Basic Properties",
  oneLineDefinition:
    "Charge comes only in whole-number multiples of e = 1.6 × 10⁻¹⁹ C, the total charge of an isolated system never changes, and a spread-out charge is described by its charge per length, per area or per volume.",
  whyItMatters:
    "7 questions, three of them from 2022, three from 2024 and one from 2025. Bihar asks the value of e (2022), the number of electrons in a given charge (2024) and the charge given by a number of electrons (2024), the principle of conservation of charge (2022), and the three charge densities: surface density as a formula (2022), the unit of linear density (2024) and the definition and unit of volume density (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpef-quantisation",
      name: "Quantisation and conservation of charge",
      intuition:
        "Charge is carried by particles, and the smallest free charge is the electron's. So a body can gain or lose only whole electrons, and its charge jumps in steps of e. Rubbing or any other process only moves charge from one body to another; it never makes or destroys any.",
      definition:
        "- **Elementary charge:** \\(e = 1.602 \\times 10^{-19}\\) C. An electron carries \\(-e\\), a proton \\(+e\\).\n" +
        "- **Quantisation:** the charge on any body is \\(q = \\pm ne\\), where n is a whole number.\n" +
        "- **Number of electrons in a charge q:** \\(n = \\dfrac{q}{e}\\).\n" +
        "- A body that GAINS electrons becomes negative; one that LOSES electrons becomes positive.\n" +
        "- **Conservation of charge:** the total charge of an isolated system stays constant. Charge can be moved from one body to another but never created or destroyed.\n" +
        "- **Additivity:** charge is a scalar, so the total charge of a system is the algebraic sum of its charges.",
      formula: {
        label: "Quantisation of charge",
        latex: "q = ne, \\qquad n = \\frac{q}{e}, \\qquad e = 1.6 \\times 10^{-19}\\ \\text{C}",
      },
      authoredExample: {
        prompt: "A metal ball loses \\(2.5 \\times 10^{13}\\) electrons. What charge is left on it?",
        steps: [
          "\\(q = ne = 2.5 \\times 10^{13} \\times 1.6 \\times 10^{-19} = 4 \\times 10^{-6}\\) C.",
          "The ball LOST electrons, so it is positively charged: \\(q = +4\\ \\mu\\)C.",
        ],
        answer: "+4 × 10⁻⁶ C (4 μC)",
      },
      selfCheckExample: {
        prompt: "How many electrons make up a charge of \\(-3.2\\ \\mu\\)C?",
        steps: ["\\(n = \\dfrac{q}{e} = \\dfrac{3.2 \\times 10^{-6}}{1.6 \\times 10^{-19}} = 2 \\times 10^{13}\\)."],
        answer: "2 × 10¹³ electrons",
      },
      practiceSet: [
        { prompt: "Can a body carry a charge of \\(2.4 \\times 10^{-19}\\) C? Give a reason.", answer: "No. It is 1.5e, and charge comes only in whole multiples of e." },
        { prompt: "A glass rod rubbed with silk gets \\(+5\\) nC. What charge does the silk get?", answer: "−5 nC, by conservation of charge" },
        { prompt: "Bodies carry \\(+3\\ \\mu\\)C, \\(-5\\ \\mu\\)C and \\(+1\\ \\mu\\)C. What is the total charge?", answer: "−1 μC (charges add algebraically)" },
      ],
      pyqExampleId: "672ea224-8bc9-4bea-91e8-eab49834430a",
      traps: [
        {
          title: "Wrong sign after adding electrons",
          body: "Adding electrons makes a body NEGATIVE. If the question gives the number of electrons placed on a body, write the charge with a minus sign.",
        },
        {
          title: "The power of ten in e",
          body: "e is \\(1.6 \\times 10^{-19}\\) C. Options with \\(10^{-16}\\), \\(10^{-17}\\) or \\(10^{-18}\\) are there to catch a hurried pick.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhpef-densities",
      name: "Linear, surface and volume charge density",
      intuition:
        "When charge is spread along a wire, over a sheet or through a ball, we do not count it charge by charge. We say how much charge sits on each metre, each square metre or each cubic metre.",
      definition:
        "- **Linear charge density** \\(\\lambda = \\dfrac{\\Delta q}{\\Delta l}\\): charge per unit length, for a wire or a ring.\n" +
        "- **Surface charge density** \\(\\sigma = \\dfrac{\\Delta q}{\\Delta A}\\): charge per unit area, for a sheet or the surface of a conductor.\n" +
        "- **Volume charge density** \\(\\rho = \\dfrac{\\Delta q}{\\Delta V}\\): charge per unit volume, for a charged solid.\n" +
        "- A 2-mark answer gives the definition, the formula and the SI unit.",
      table: {
        columns: ["Density", "Symbol and formula", "Used for", "SI unit"],
        rows: [
          { cells: ["Linear", "λ = q / l", "A wire, a ring", "C m⁻¹"] },
          { cells: ["Surface", "σ = q / A", "A sheet, a conductor's surface", "C m⁻²"] },
          { cells: ["Volume", "ρ = q / V", "A charged solid sphere", "C m⁻³"], noteAmber: "Board 2025 asked this one as a definition with its unit.", pyqExampleId: "96548a23-4749-4e8b-ab3e-ec8f9a53ab31" },
        ],
      },
      practiceSet: [
        { prompt: "A rod 0.5 m long carries a charge of 2 μC spread evenly. Find its linear charge density.", answer: "4 × 10⁻⁶ C m⁻¹" },
        { prompt: "Which charge density has the unit coulomb per square metre?", answer: "Surface charge density σ" },
      ],
      pyqExampleId: "96548a23-4749-4e8b-ab3e-ec8f9a53ab31",
      traps: [
        {
          title: "Mixing up the three symbols",
          body: "λ is per length, σ per area, ρ per volume. The MCQ lists all three formulas as options; match the symbol to its denominator.",
        },
        {
          title: "Unit left out of a definition",
          body: "A 2-mark \"define and write the unit\" answer loses a mark without the unit. Write C m⁻¹, C m⁻² or C m⁻³ at the end.",
        },
      ],
    },
  ],
};
