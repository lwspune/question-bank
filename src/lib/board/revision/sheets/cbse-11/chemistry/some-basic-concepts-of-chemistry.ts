import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Chemistry, Ch. 1 Some Basic Concepts of Chemistry. Checked
 * against the NCERT text (the book's own wording, trimmed). Class 11 has no
 * board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Chemistry",
  subjectRoute: "chemistry",
  chapterName: "Some Basic Concepts of Chemistry",
  chapterSlug: "some-basic-concepts-of-chemistry",
  source: "NCERT Chemistry Part I (CBSE Class 11), Chapter 1",
  keyPoints: [
    {
      term: "Classification of matter",
      text: "**Mixtures** contain two or more pure substances in any ratio: **homogeneous** (uniform, e.g. sugar solution, air) or **heterogeneous** (not uniform). Components separate by physical methods. **Pure substances** have a fixed composition: **elements** (one kind of atom) and **compounds** (atoms of different elements in a fixed ratio, separable only chemically).",
    },
    {
      term: "SI units",
      text: "Seven base units: metre (length), **kilogram** (mass), second (time), ampere (current), **kelvin** (temperature), **mole** (amount of substance), candela (luminous intensity). **Mass** is the amount of matter (constant); **weight** is the force of gravity on it. Litre is not an SI unit: 1 L = 1000 mL = 1 dm3.",
    },
    {
      term: "Temperature and density",
      text: "Scales: °C, °F and K (the SI unit). **K = °C + 273.15**; negative temperature is not possible on the Kelvin scale. **Density** = mass/volume; SI unit kg m-3, usually written g cm-3.",
    },
    {
      term: "Scientific notation and significant figures",
      text: "Numbers are written as **N × 10ⁿ** (1 ≤ N < 10). Significant figures are meaningful digits known with certainty plus one uncertain digit. Non-zero digits are significant; **zeros preceding** the first non-zero digit are **not**; **zeros between** non-zero digits **are**; terminal zeros after a decimal point are; **exact numbers** have infinite significant figures.",
    },
    {
      term: "Precision and accuracy",
      text: "**Precision:** closeness of repeated measurements of the same quantity to each other. **Accuracy:** agreement of a value with the **true value**. Results can be precise but not accurate. In addition and subtraction, keep the fewest **decimal places**; in multiplication and division, the fewest **significant figures**.",
    },
    {
      term: "Laws of chemical combination",
      text: "**Conservation of mass** (Lavoisier, 1789): matter can neither be created nor destroyed. **Definite proportions** (Proust): a compound always has the same elements in the same proportion by mass. **Multiple proportions** (Dalton, 1803): masses of one element combining with a fixed mass of another are in a small whole number ratio.",
    },
    {
      term: "Gay Lussac's and Avogadro's law",
      text: "**Gay Lussac** (1808): gases combine, or form gaseous products, in a **simple whole number ratio by volume** at the same temperature and pressure (100 mL H2 + 50 mL O2 gives 100 mL water vapour). **Avogadro** (1811): **equal volumes** of all gases at the same temperature and pressure contain **equal numbers of molecules**.",
    },
    {
      term: "Dalton's atomic theory",
      text: "Matter consists of **indivisible atoms**. Atoms of one element have identical properties including mass; atoms of different elements differ in mass. Compounds form when atoms of different elements combine in a **fixed ratio**. Chemical reactions **reorganise** atoms; atoms are neither created nor destroyed.",
    },
    {
      term: "Atomic mass",
      text: "Based on **carbon-12** (agreed in 1961): 12C is assigned exactly 12 amu, now written **u (unified mass)**; 1 amu = 1.66056 × 10-24 g. Periodic table values are **average atomic masses**, weighted by the **relative abundance** of isotopes (carbon: 12.011 u).",
    },
    {
      term: "Molecular and formula mass",
      text: "**Molecular mass** = sum of atomic masses in a molecule (CH4 = 16.043 u). For ionic solids like **NaCl**, which do not exist as single molecules, use **formula mass** (58.5 u).",
    },
    {
      term: "Mole concept",
      text: "One **mole** contains exactly **6.02214076 × 10²³** elementary entities: the **Avogadro constant (NA)**, in mol-1. **Molar mass** = mass of one mole in grams, numerically equal to the atomic, molecular or formula mass in u.",
    },
    {
      term: "Empirical and molecular formula",
      text: "**Empirical formula:** simplest whole number ratio of atoms. **Molecular formula:** exact number of each atom. Molecular formula = (empirical formula) × n, where **n = molar mass ÷ empirical formula mass**. Mass per cent of an element = its mass in the compound × 100 ÷ molar mass.",
    },
    {
      term: "Stoichiometry and limiting reagent",
      text: "Stoichiometric coefficients of a **balanced equation** give the moles (and, for gases, volumes) reacting; a balanced equation has the same number of atoms of each element on both sides. The reactant consumed first limits the product: the **limiting reagent**; the other is in excess.",
    },
    {
      term: "Concentration of solutions",
      text: "**Mass per cent**, **mole fraction**, **molarity (M)** = moles of solute per litre of solution, **molality (m)** = moles of solute per kg of **solvent**. **Molarity depends on temperature** (volume changes); **molality does not** (mass does not). Dilution: M1V1 = M2V2.",
    },
  ],
  formulas: [
    { label: "Moles", latex: "n = \\dfrac{\\text{mass}}{\\text{molar mass}} = \\dfrac{N}{N_A}", symbols: [{ symbol: "NA", meaning: "Avogadro constant, 6.022 × 10²³ mol-1" }, { symbol: "N", meaning: "number of particles" }] },
    { label: "Mass per cent", latex: "\\text{Mass \\%} = \\dfrac{\\text{mass of solute}}{\\text{mass of solution}} \\times 100" },
    { label: "Mole fraction", latex: "x_A = \\dfrac{n_A}{n_A + n_B} \\qquad x_A + x_B = 1" },
    { label: "Molarity", latex: "M = \\dfrac{\\text{moles of solute}}{\\text{volume of solution in litres}}" },
    { label: "Molality", latex: "m = \\dfrac{\\text{moles of solute}}{\\text{mass of solvent in kg}}" },
    { label: "Dilution", latex: "M_1V_1 = M_2V_2" },
    { label: "Molecular formula", latex: "n = \\dfrac{\\text{molar mass}}{\\text{empirical formula mass}} \\qquad \\text{molecular formula} = (\\text{empirical formula})_n" },
    { label: "Average atomic mass", latex: "\\bar{A} = \\sum \\left(\\text{fractional abundance} \\times \\text{isotopic mass}\\right)" },
    { label: "Temperature scales", latex: "K = {}^{\\circ}\\text{C} + 273.15 \\qquad {}^{\\circ}\\text{F} = \\tfrac{9}{5}({}^{\\circ}\\text{C}) + 32" },
  ],
  derivations: [
    {
      title: "Find the empirical and molecular formula from mass per cent",
      steps: [
        "Take **100 g** of the compound, so each mass per cent becomes grams.",
        "Divide each mass by its atomic mass to get **moles** of each element.",
        "Divide all mole values by the **smallest**; round (or multiply) to whole numbers: the **empirical formula**.",
        "Find **n = molar mass ÷ empirical formula mass**; multiply the empirical formula by n for the **molecular formula** (CH2Cl, n = 2: C2H4Cl2).",
      ],
    },
    {
      title: "Find the limiting reagent and the amount of product",
      steps: [
        "Write the **balanced equation** and convert each given mass to **moles**.",
        "Compare the mole ratio given with the ratio the equation needs.",
        "The reactant that runs out first is the **limiting reagent**; the other is in excess.",
        "Use the moles of the limiting reagent and the coefficients to get moles, then mass, of product.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Classification of matter (Fig. 1.2)",
      labels: ["matter", "mixtures: homogeneous, heterogeneous", "pure substances", "elements", "compounds"],
    },
    {
      title: "Two volumes of hydrogen react with one volume of oxygen (Fig. 1.9)",
      labels: ["2 volumes H2", "1 volume O2", "2 volumes water vapour"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Molality per litre of solution",
      body: "**Molality** is per kg of **solvent**; **molarity** is per litre of **solution**.",
    },
    {
      title: "Which concentration changes with temperature",
      body: "**Molarity** changes (volume expands); **molality** and mole fraction do not.",
    },
    {
      title: "Leading zeros counted as significant",
      body: "0.0052 has **two** significant figures; zeros before the first non-zero digit only fix the decimal point.",
    },
    {
      title: "Limiting reagent is the one with less mass",
      body: "Compare **moles against the equation's ratio**, not grams.",
    },
    {
      title: "Molecular mass of NaCl",
      body: "NaCl has no molecules in the solid: use **formula mass**.",
    },
  ],
};

export default sheet;
