import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 11 Thermodynamics. Checked against the NCERT
 * text (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Thermodynamics",
  chapterSlug: "thermodynamics",
  source: "NCERT Physics Part II (CBSE Class 11), Chapter 11",
  keyPoints: [
    {
      term: "Thermal equilibrium",
      text: "An **adiabatic wall** does not allow heat to flow; a **diathermic wall** does. Two systems joined by a diathermic wall reach thermal equilibrium, and in thermal equilibrium their temperatures are equal.",
    },
    {
      term: "Zeroth law",
      text: "Two systems in thermal equilibrium with a third system separately are in thermal equilibrium with each other. The quantity that has the same value for both is **temperature**.",
    },
    {
      term: "Internal energy",
      text: "U depends only on the **state** of the system, not on how that state was reached. For an ideal gas it is the sum of the kinetic energies of the random motions of its molecules, so it depends only on temperature.",
    },
    {
      term: "Heat and work",
      text: "Heat and work are two modes of **energy transfer** that change internal energy. They are not state variables: a body has internal energy, not heat.",
    },
    {
      term: "First law",
      text: "ΔQ = ΔU + ΔW, where Q is heat supplied **to** the system and W is work done **by** the system. U is path independent; Q and W depend on the path, but Q − W does not.",
    },
    {
      term: "Specific heat capacity",
      text: "s = (1/m) ΔQ/ΔT (J kg⁻¹ K⁻¹); molar specific heat C = (1/μ) ΔQ/ΔT. For water s = 4186 J kg⁻¹ K⁻¹. One calorie raises 1 g of water from 14.5 °C to 15.5 °C; the mechanical equivalent of heat is only a conversion factor, 1 cal = 4.186 J.",
    },
    {
      term: "State variables",
      text: "State variables describe **equilibrium** states. The relation between them is the **equation of state** (for an ideal gas PV = μRT). **Extensive** variables (U, V, mass) halve when the system is halved; **intensive** ones (P, T, density) do not.",
    },
    {
      term: "Quasi-static process",
      text: "At every stage the system's pressure and temperature differ only **infinitesimally** from the surroundings', so it passes through equilibrium states. It is a hypothetical construct; slow real processes approximate it.",
    },
    {
      term: "Special processes",
      text: "**Isothermal**: T fixed, ΔU = 0, Q = W. **Adiabatic**: no heat flows, Q = 0. **Isochoric**: V fixed, W = 0, all heat changes U. **Isobaric**: P fixed. **Cyclic**: returns to the initial state, ΔU = 0.",
    },
    {
      term: "Second law",
      text: "**Kelvin-Planck**: no process is possible whose sole result is absorbing heat from a reservoir and converting it completely into work. **Clausius**: no process is possible whose sole result is transferring heat from a colder object to a hotter one.",
    },
    {
      term: "Reversible processes",
      text: "A process is reversible if it is **quasi-static and non-dissipative**. Free expansion, explosive reactions, friction and viscosity make processes irreversible. The spontaneous processes of nature are irreversible.",
    },
    {
      term: "Carnot engine",
      text: "A reversible heat engine working between two temperatures. Its cycle: isothermal expansion at T₁, adiabatic expansion to T₂, isothermal compression at T₂, adiabatic compression back to T₁. No engine between the same two temperatures is more efficient, and its efficiency does not depend on the working substance.",
    },
  ],
  formulas: [
    { label: "First law", latex: "\\Delta Q = \\Delta U + \\Delta W" },
    { label: "Work at constant pressure", latex: "W = P\\,\\Delta V" },
    {
      label: "Specific and molar heat",
      latex: "s = \\frac{1}{m}\\frac{\\Delta Q}{\\Delta T}, \\quad C = \\frac{1}{\\mu}\\frac{\\Delta Q}{\\Delta T}",
    },
    {
      label: "Mayer's relation (ideal gas)",
      latex: "C_p - C_v = R",
      symbols: [{ symbol: "C_p, C_v", meaning: "molar specific heats at constant pressure and volume" }],
    },
    {
      label: "Isothermal work",
      latex: "W = \\mu R T \\ln\\frac{V_2}{V_1}",
    },
    {
      label: "Adiabatic relation",
      latex: "PV^{\\gamma} = \\text{constant}, \\quad \\gamma = \\frac{C_p}{C_v}",
    },
    {
      label: "Adiabatic work",
      latex: "W = \\frac{P_1V_1 - P_2V_2}{\\gamma - 1} = \\frac{\\mu R (T_1 - T_2)}{\\gamma - 1}",
    },
    {
      label: "Isobaric work",
      latex: "W = P(V_2 - V_1) = \\mu R (T_2 - T_1)",
    },
    {
      label: "Engine efficiency",
      latex: "\\eta = \\frac{W}{Q_1} = 1 - \\frac{Q_2}{Q_1}",
      symbols: [
        { symbol: "Q_1", meaning: "heat absorbed from the hot reservoir" },
        { symbol: "Q_2", meaning: "heat released to the cold reservoir" },
      ],
    },
    {
      label: "Carnot efficiency",
      latex: "\\eta = 1 - \\frac{T_2}{T_1}",
      symbols: [{ symbol: "T_1, T_2", meaning: "hot and cold reservoir temperatures in kelvin" }],
    },
  ],
  derivations: [
    {
      title: "Cp − Cv = R for an ideal gas",
      steps: [
        "First law for 1 mole: ΔQ = ΔU + PΔV.",
        "At constant volume ΔV = 0, so Cv = ΔQ/ΔT = ΔU/ΔT. For an ideal gas U depends only on T.",
        "At constant pressure Cp = ΔQ/ΔT = ΔU/ΔT + P ΔV/ΔT = Cv + P ΔV/ΔT.",
        "For 1 mole PV = RT, so at constant P, P ΔV = R ΔT. Hence Cp − Cv = R.",
      ],
    },
    {
      title: "Work in an isothermal process",
      steps: [
        "W = ∫ P dV from V₁ to V₂, with P = μRT/V at fixed T.",
        "W = μRT ∫ dV/V = μRT ln(V₂/V₁).",
        "ΔU = 0 for an ideal gas at fixed T, so Q = W: in expansion the gas absorbs heat and does work.",
      ],
    },
    {
      title: "Efficiency of a Carnot engine",
      steps: [
        "Isothermal steps: Q₁ = μRT₁ ln(V₂/V₁) absorbed at T₁; Q₂ = μRT₂ ln(V₃/V₄) released at T₂.",
        "Net work W = W₁₂ + W₂₃ − W₃₄ − W₄₁; the two adiabatic terms are each μR(T₁ − T₂)/(γ − 1), so they cancel.",
        "Adiabatic steps give T₁V₂^(γ−1) = T₂V₃^(γ−1) and T₂V₄^(γ−1) = T₁V₁^(γ−1), so V₃/V₄ = V₂/V₁.",
        "Then Q₂/Q₁ = T₂/T₁ and η = 1 − Q₂/Q₁ = 1 − T₂/T₁.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Zeroth law set-up",
      labels: [
        "Systems A and B separated by an adiabatic wall",
        "Each in contact with a third system C via a conducting wall",
        "Later: wall between A and B made conducting, C insulated",
        "A and B are then found in thermal equilibrium",
      ],
    },
    {
      title: "P-V curves: isothermal and adiabatic",
      labels: [
        "Two isotherms at T₁ and T₂",
        "Adiabatic curves connecting the two isotherms",
        "Each curve drawn for an ideal gas",
      ],
    },
    {
      title: "Carnot cycle on a P-V diagram",
      labels: [
        "1→2 isothermal expansion at T₁, absorbs Q₁",
        "2→3 adiabatic expansion, T₁ to T₂",
        "3→4 isothermal compression at T₂, releases Q₂",
        "4→1 adiabatic compression back to T₁",
        "Net work over the cycle W = Q₁ − Q₂",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Sign of W",
      body: "In ΔQ = ΔU + ΔW, W is work done **by** the system. Work done **on** a gas during compression is negative W.",
    },
    {
      title: "Saying a body contains heat",
      body: "Heat is energy in transit. A body in a given state has **internal energy**; heat and work are not state variables.",
    },
    {
      title: "Isothermal versus adiabatic",
      body: "Isothermal means **ΔT = 0** (so ΔU = 0 for an ideal gas). Adiabatic means **Q = 0**; the temperature changes. Adiabatic expansion cools the gas.",
    },
    {
      title: "Celsius in the Carnot formula",
      body: "η = 1 − T₂/T₁ needs temperatures in **kelvin**. With Celsius the answer is wrong.",
    },
    {
      title: "Expecting 100% efficiency",
      body: "The second law says a heat engine's efficiency can never be **unity** and a refrigerator's coefficient of performance can never be infinite.",
    },
  ],
};

export default sheet;
