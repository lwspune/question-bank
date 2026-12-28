import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Chemistry, Ch. 5 Thermodynamics. Checked against the NCERT
 * text (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Chemistry",
  subjectRoute: "chemistry",
  chapterName: "Thermodynamics",
  chapterSlug: "thermodynamics",
  source: "NCERT Chemistry Part I (CBSE Class 11), Chapter 5",
  keyPoints: [
    {
      term: "System and surroundings",
      text: "The **system** is the part of the universe under observation; everything else is the **surroundings**, separated by a **boundary**. **Open:** energy and matter both exchanged (reactants in an open beaker). **Closed:** energy only (a sealed vessel). **Isolated:** neither (a thermos flask).",
    },
    {
      term: "State functions",
      text: "Variables like **p, V, T** whose values depend only on the **state** of the system, not on how it was reached. **Internal energy U** and **enthalpy H** are state functions; **q** and **w** depend on the path and are not. An **adiabatic** wall allows no heat transfer (q = 0).",
    },
    {
      term: "First law",
      text: "**ΔU = q + w**: the energy of an isolated system is constant. IUPAC sign convention: q and w are **positive when added to the system** (heat absorbed, work done on the system), negative when lost.",
    },
    {
      term: "Pressure-volume work",
      text: "Against constant external pressure **w = -pex ΔV**. A **reversible** process can be reversed at any moment by an infinitesimal change; there **w = -nRT ln(Vf/Vi)** for isothermal expansion of an ideal gas. **Free expansion** (into vacuum, pex = 0) does no work, reversible or not.",
    },
    {
      term: "Enthalpy",
      text: "**H = U + pV**. At constant pressure the heat exchanged is **ΔH = qp**; at constant volume **ΔU = qV**. For gaseous reactions **ΔH = ΔU + Δng RT**, where Δng = moles of gaseous products minus gaseous reactants. ΔH negative: **exothermic**; positive: **endothermic**.",
    },
    {
      term: "Extensive and intensive",
      text: "**Extensive** properties depend on the amount of matter: mass, volume, U, H, heat capacity. **Intensive** properties do not: temperature, density, pressure. A **molar property** is an extensive property for 1 mol (molar volume, molar heat capacity).",
    },
    {
      term: "Heat capacity",
      text: "**q = C ΔT**. Molar heat capacity Cm = C/n; specific heat c is the heat to raise unit mass by one degree, so **q = c m ΔT**. For an ideal gas **Cp - Cv = R**.",
    },
    {
      term: "Calorimetry",
      text: "**ΔU** is measured in a **bomb calorimeter**: sealed steel bomb, constant volume, so no work and the heat equals qV. **ΔH** is measured at constant pressure (open to the atmosphere). Heat is found from the temperature change and the known heat capacity.",
    },
    {
      term: "Standard enthalpies",
      text: "Standard state: the **pure form at 1 bar**. **ΔfH°:** formation of one mole of a compound from its elements in their most stable states; for an element in its reference state it is **zero**. Also **fusion, vaporisation, sublimation** (always positive), **combustion** (always negative) and **atomisation**.",
    },
    {
      term: "Hess's law",
      text: "Enthalpy is a state function, so the **enthalpy change for a reaction is the same whether it occurs in one step or in a series of steps**. Thermochemical equations can be added and subtracted like algebraic equations to find an unknown ΔH.",
    },
    {
      term: "Bond, lattice and solution enthalpy",
      text: "**ΔrH = Σ bond enthalpies of reactants - Σ bond enthalpies of products** (gases). **Lattice enthalpy:** one mole of an ionic compound dissociates into gaseous ions (NaCl +788 kJ mol-1), found by a **Born-Haber cycle**. **ΔsolH = ΔlatticeH + ΔhydH**; a very high lattice enthalpy can stop dissolution.",
    },
    {
      term: "Spontaneity and entropy",
      text: "A spontaneous process is **irreversible** and may only be reversed by an external agency. Decrease in energy alone does not decide it. **Entropy S** measures disorder: the greater the disorder of an isolated system, the higher its entropy. **ΔS = qrev/T**. For a spontaneous change **ΔStotal > 0**; at equilibrium ΔS = 0.",
    },
    {
      term: "Gibbs energy",
      text: "**G = H - TS**, so at constant temperature **ΔG = ΔH - TΔS**. **ΔG < 0** spontaneous, **ΔG = 0** equilibrium. ΔH negative and ΔS positive: always spontaneous. ΔH positive and ΔS positive: spontaneous only at **high temperature**. **ΔrG° = -RT ln K**.",
    },
    {
      term: "Third law",
      text: "**The entropy of any pure crystalline substance approaches zero as the temperature approaches absolute zero.** It is limited to pure crystalline solids and lets us calculate **absolute entropies** from thermal data.",
    },
  ],
  formulas: [
    { label: "First law", latex: "\\Delta U = q + w" },
    { label: "Work against constant pressure", latex: "w = -p_{ex}\\,\\Delta V" },
    {
      label: "Isothermal reversible work (ideal gas)",
      latex: "w_{rev} = -2.303\\,nRT \\log\\frac{V_f}{V_i}",
    },
    { label: "Enthalpy", latex: "H = U + pV,\\quad \\Delta H = q_p" },
    {
      label: "Enthalpy and internal energy",
      latex: "\\Delta H = \\Delta U + \\Delta n_g RT",
      symbols: [{ symbol: "Δng", meaning: "moles of gaseous products minus moles of gaseous reactants" }],
    },
    { label: "Heat", latex: "q = c\\,m\\,\\Delta T = C\\,\\Delta T" },
    { label: "Cp and Cv", latex: "C_p - C_V = R" },
    {
      label: "Reaction enthalpy from formation",
      latex: "\\Delta_r H^\\circ = \\sum a_i \\Delta_f H^\\circ(\\text{products}) - \\sum b_i \\Delta_f H^\\circ(\\text{reactants})",
    },
    {
      label: "Reaction enthalpy from bond enthalpies",
      latex: "\\Delta_r H^\\circ = \\sum \\Delta_{bond}H^\\circ(\\text{reactants}) - \\sum \\Delta_{bond}H^\\circ(\\text{products})",
    },
    { label: "Enthalpy of solution", latex: "\\Delta_{sol}H^\\circ = \\Delta_{lattice}H^\\circ + \\Delta_{hyd}H^\\circ" },
    { label: "Entropy change", latex: "\\Delta S = \\frac{q_{rev}}{T}" },
    { label: "Gibbs equation", latex: "\\Delta G = \\Delta H - T\\Delta S" },
    { label: "Gibbs energy and K", latex: "\\Delta_r G^\\circ = -RT \\ln K = -2.303\\,RT \\log K" },
  ],
  derivations: [
    {
      title: "ΔU for vaporising 1 mol of water at 100 °C",
      steps: [
        "\\(\\text{H}_2\\text{O}(l) \\rightarrow \\text{H}_2\\text{O}(g)\\), \\(\\Delta H = 41.00\\ \\text{kJ mol}^{-1}\\), \\(\\Delta n_g = 1\\).",
        "\\(\\Delta U = \\Delta H - \\Delta n_g RT = 41.00 - (1)(8.3 \\times 10^{-3})(373)\\).",
        "\\(\\Delta U = 41.00 - 3.096 = 37.904\\ \\text{kJ mol}^{-1}\\).",
      ],
    },
    {
      title: "Cp - Cv = R for an ideal gas",
      steps: [
        "At constant volume \\(q_V = C_V \\Delta T = \\Delta U\\); at constant pressure \\(q_p = C_p \\Delta T = \\Delta H\\).",
        "For one mole of an ideal gas \\(\\Delta H = \\Delta U + \\Delta(pV) = \\Delta U + R\\Delta T\\).",
        "So \\(C_p \\Delta T = C_V \\Delta T + R \\Delta T\\), giving \\(C_p - C_V = R\\).",
      ],
    },
    {
      title: "Spontaneity from ΔStotal to ΔG",
      steps: [
        "\\(\\Delta S_{surr} = -\\Delta H_{sys}/T\\), so \\(\\Delta S_{total} = \\Delta S_{sys} - \\Delta H_{sys}/T\\).",
        "Multiply by \\(T\\): \\(T\\Delta S_{total} = T\\Delta S_{sys} - \\Delta H_{sys} = -\\Delta G_{sys}\\).",
        "A spontaneous process has \\(\\Delta S_{total} > 0\\), so \\(\\Delta G < 0\\).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Open, closed and isolated systems",
      labels: ["open: energy + matter", "closed: energy only", "isolated: neither"],
    },
    {
      title: "Bomb calorimeter",
      labels: ["steel bomb", "pure dioxygen", "water bath", "thermometer", "stirrer"],
    },
    {
      title: "Born-Haber cycle for NaCl",
      labels: ["sublimation of Na", "ionisation of Na", "dissociation of Cl₂", "electron gain by Cl", "lattice enthalpy"],
    },
    {
      title: "Enthalpy diagrams",
      labels: ["exothermic: products below reactants", "endothermic: products above reactants", "ΔH arrow"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Sign of work",
      body: "With the IUPAC convention, work done BY the system (expansion) is negative. Physics books use the opposite sign; do not mix them.",
    },
    {
      title: "Δng counts gases only",
      body: "In ΔH = ΔU + Δng RT, count only gaseous moles. Liquids and solids are left out; if Δng = 0, ΔH = ΔU.",
    },
    {
      title: "R in the right units",
      body: "Use R = 8.314 J mol-1 K-1 and convert to kJ (× 10-3) before adding to a ΔH in kJ.",
    },
    {
      title: "Formation enthalpy of elements",
      body: "Zero only for the element in its reference (most stable) state: graphite, not diamond; O₂, not O₃.",
    },
    {
      title: "Exothermic does not mean spontaneous",
      body: "Spontaneity is decided by ΔG = ΔH - TΔS. An endothermic change with positive ΔS becomes spontaneous at high temperature.",
    },
  ],
};

export default sheet;
