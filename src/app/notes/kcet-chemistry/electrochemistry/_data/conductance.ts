import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_EC_CONDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Conductance and Kohlrausch's Law",
  title: "Conductance and Kohlrausch's Law",
  oneLineDefinition:
    "How well a solution carries current, and what happens on dilution.",
  whyItMatters:
    "7 questions. The one HARD question of the chapter joins conductance with pH.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccec-cell",
      name: "Conductivity and cell constant",
      intuition:
        "Resistance depends on the size of the cell. Conductivity takes the size away, and molar conductivity also takes the concentration away.",
      definition:
        "- \\(\\kappa=\\dfrac{G^*}R\\), with cell constant \\(G^*=\\dfrac lA\\), in cm⁻¹.\n" +
        "- \\(\\Lambda_m=\\dfrac{1000\\,\\kappa}C\\), with \\(\\kappa\\) in S cm⁻¹ and \\(C\\) in mol/L. Unit: S cm² mol⁻¹.\n" +
        "- 1 S = 1 ohm⁻¹.\n" +
        "- **Metals** carry current by electrons. It depends on the metal and its number of valence electrons, and falls when heated.\n" +
        "- **Electrolytes** carry current by ions. It depends on the electrolyte, ion size, solvent and concentration, and rises when heated.",
      formula: {
        label: "Two relations",
        latex: "\\kappa=\\dfrac{G^*}R,\\qquad\\Lambda_m=\\dfrac{1000\\,\\kappa}C",
      },
      authoredExample: {
        prompt: "A cell with constant 0.5 cm⁻¹ holds 0.02 M salt solution and has a resistance of 200 ohm. Find the molar conductivity.",
        steps: [
          "\\(\\kappa=\\dfrac{0.5}{200}=2.5\\times10^{-3}\\) S/cm.",
          "\\(\\dfrac{1000\\times2.5\\times10^{-3}}{0.02}\\).",
        ],
        answer: "125 S cm² mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A solution of conductivity 0.012 S/cm shows 50 ohm. Find the cell constant.",
        steps: [
          "\\(0.012\\times50\\).",
        ],
        answer: "0.6 cm⁻¹",
      },
      practiceSet: [
        { prompt: "Unit of cell constant?", answer: "cm⁻¹" },
        { prompt: "Heating a metal: conductance?", answer: "falls" },
        { prompt: "Heating a salt solution: conductance?", answer: "rises" },
        { prompt: "Centimolar means?", answer: "0.01 M" },
      ],
      pyqExampleId: "cfbbaea2-9ebd-4420-bd37-6c021439d3cb",
      traps: [
        {
          title: "Dividing instead of multiplying",
          body: "\\(G^*=\\kappa R\\). Check with units: S cm⁻¹ \\(\\times\\) ohm gives cm⁻¹.",
        },
        {
          title: "Lost powers of ten",
          body: "6.3, 63 and 630 were all options for \\(\\mathrm{HNO_3}\\). \\(\\dfrac{1000\\times0.063}{0.1}=\\dfrac{63}{0.1}=630\\).",
        },
        {
          title: "Electronic is not ionic",
          body: "Size of ions, electrolyte and its concentration belong to solutions. The word electronic points to metals.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccec-dilution",
      name: "Dilution and Kohlrausch's law",
      intuition:
        "Far apart, ions do not hold each other back. Each then gives its own fixed share to the conductivity.",
      definition:
        "- On dilution \\(\\kappa\\) **falls** (fewer ions per cm³) and \\(\\Lambda_m\\) **rises**.\n" +
        "- **Strong**: \\(\\Lambda_m=\\Lambda_m^\\circ-A\\sqrt C\\), a straight line. \\(A\\) depends on the **type**: 1-1 (NaCl, KBr), 2-1 (\\(\\mathrm{CaCl_2}\\)), 2-2 (\\(\\mathrm{MgSO_4}\\)).\n" +
        "- **Weak**: \\(\\Lambda_m\\) shoots up near zero concentration, so \\(\\Lambda_m^\\circ\\) cannot be read from the graph.\n" +
        "- **Kohlrausch**: \\(\\Lambda_m^\\circ=\\nu_+\\lambda_+^\\circ+\\nu_-\\lambda_-^\\circ\\).\n" +
        "- Weak electrolyte: add and subtract strong ones until only its ions are left.",
      visualizationSlug: "cet-molar-conductivity-dilution",
      formula: {
        label: "For ammonium hydroxide",
        latex: "\\Lambda^\\circ_{NH_4OH}=\\Lambda^\\circ_{NH_4Cl}+\\Lambda^\\circ_{NaOH}-\\Lambda^\\circ_{NaCl}",
      },
      authoredExample: {
        prompt: "Limiting values in S cm² mol⁻¹: HCl 426, NaCl 126, CH₃COONa 91. Find that of acetic acid.",
        steps: [
          "\\(426+91-126\\).",
        ],
        answer: "391 S cm² mol⁻¹",
      },
      selfCheckExample: {
        prompt: "For \\(\\mathrm{MgCl_2}\\), \\(\\lambda^\\circ(Mg^{2+})=106\\) and \\(\\lambda^\\circ(Cl^-)=76\\). Find \\(\\Lambda_m^\\circ\\).",
        steps: [
          "\\(106+2\\times76\\).",
        ],
        answer: "258 S cm² mol⁻¹",
      },
      practiceSet: [
        { prompt: "Most dilute has the highest molar conductivity: true?", answer: "true" },
        { prompt: "Conductivity on dilution?", answer: "falls" },
        { prompt: "Type of electrolyte: \\(\\mathrm{Na_2SO_4}\\)?", answer: "1-2" },
        { prompt: "Line for a strong electrolyte: plotted against?", answer: "square root of C" },
      ],
      pyqExampleId: "786b1664-a63a-47fc-b890-3db1bf781966",
      traps: [
        {
          title: "Two quantities, two directions",
          body: "Conductivity falls and **molar** conductivity rises on dilution. The question on 0.001 M to 0.005 M is about the molar one.",
        },
        {
          title: "Which salt to subtract",
          body: "The unwanted ions are \\(\\mathrm{Na^+}\\) and \\(\\mathrm{Cl^-}\\), so NaCl goes with the minus sign. Two options subtract the wrong compound.",
        },
        {
          title: "Same anion, different A",
          body: "NaCl and \\(\\mathrm{CaCl_2}\\) share chloride, but one is 1-1 and the other 2-1. The charges decide, not the names.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccec-alpha",
      name: "Degree of dissociation from conductance",
      intuition:
        "A weak acid carries less current than it could, as few of its molecules have split. The ratio tells how few.",
      definition:
        "- \\(\\alpha=\\dfrac{\\Lambda_m}{\\Lambda_m^\\circ}\\).\n" +
        "- \\([H^+]=C\\alpha\\), then \\(pH=-\\log C\\alpha\\).\n" +
        "- \\(K_a=\\dfrac{C\\alpha^2}{1-\\alpha}\\approx C\\alpha^2\\) for small \\(\\alpha\\).\n" +
        "- Road: \\(R\\to\\kappa\\to\\Lambda_m\\to\\alpha\\to[H^+]\\to pH\\).",
      formula: {
        label: "Degree of dissociation",
        latex: "\\alpha=\\dfrac{\\Lambda_m}{\\Lambda_m^\\circ}",
      },
      authoredExample: {
        prompt: "0.01 M weak acid has molar conductivity 20 S cm² mol⁻¹ and limiting value 400. Find α and the acid constant (small α).",
        steps: [
          "\\(\\alpha=\\dfrac{20}{400}=0.05\\).",
          "\\(0.01\\times(0.05)^2\\).",
        ],
        answer: "\\(\\alpha=0.05\\), \\(K_a=2.5\\times10^{-5}\\)",
      },
      selfCheckExample: {
        prompt: "0.1 M acid is 1% ionised. Find the pH.",
        steps: [
          "\\(0.1\\times0.01=10^{-3}\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Molar conductivity 39, limiting value 390: α?", answer: "0.1" },
        { prompt: "C = 0.01 M, α = 0.1: pH?", answer: "3" },
        { prompt: "α on dilution of a weak acid?", answer: "rises" },
        { prompt: "α of a strong electrolyte?", answer: "about 1" },
      ],
      pyqExampleId: "f93d77bb-1ea3-4ccd-b919-967ae31f927e",
      traps: [
        {
          title: "pH from the concentration alone",
          body: "0.1 M gives pH 1 only for a strong acid. A weak acid needs \\(\\alpha\\).",
        },
        {
          title: "Conductance used as conductivity",
          body: "\\(\\dfrac10\\) is the conductance. Multiply by the cell constant 0.78 before you use the factor 1000.",
        },
      ],
    },
  ],
};
