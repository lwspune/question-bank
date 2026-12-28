import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 10 Thermal Properties of Matter. Checked against
 * the NCERT text (the book's own wording, trimmed). Class 11 has no board
 * papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Thermal Properties of Matter",
  chapterSlug: "thermal-properties-of-matter",
  source: "NCERT Physics Part II (CBSE Class 11), Chapter 10",
  keyPoints: [
    {
      term: "Temperature and heat",
      text: "**Temperature** measures hotness; **heat** is energy transferred because of a temperature difference. Heat is in **joule**, temperature in **kelvin** (°C also common).",
    },
    {
      term: "Temperature scales",
      text: "Ice point and steam point: **0 °C and 100 °C**, **32 °F and 212 °F** (100 and 180 divisions). So **tF = (9/5)tC + 32**. **T = tC + 273.15**: kelvin and Celsius units are the same size.",
    },
    {
      term: "Ideal gas and absolute zero",
      text: "**Boyle's law** PV = constant (T fixed); **Charles' law** V/T = constant (P fixed); together **PV = μRT**. Extrapolating P against T for any low-density gas gives the same zero: **absolute zero, -273.15 °C (0 K)**. The **triple point of water**, 273.16 K, is the fixed point of the Kelvin scale.",
    },
    {
      term: "Thermal expansion",
      text: "**Linear:** ΔL/L = αₗΔT. **Area:** ΔA/A = 2αₗΔT. **Volume:** ΔV/V = αᵥΔT, with **αᵥ = 3αₗ**. For an ideal gas at constant pressure **αᵥ = 1/T**, orders of magnitude larger than for liquids. Metals expand more than glass.",
    },
    {
      term: "Anomalous expansion of water",
      text: "Water **contracts on heating from 0 °C to 4 °C**, so it has its **maximum density at 4 °C**. A lake cools from the top: water at 4 °C sinks, colder water stays on top and freezes, so **ice forms at the surface** and life below survives.",
    },
    {
      term: "Specific heat capacity",
      text: "**s = Q/(mΔT)**, unit J kg-1 K-1. **Molar specific heat C = Q/(μΔT)**, J mol-1 K-1; for a gas **Cp** (constant pressure) and **Cv** (constant volume). **Water has the highest** specific heat of common substances, so it warms slowly and sea breezes cool the coast.",
    },
    {
      term: "Calorimetry",
      text: "In an isolated system, **heat gained = heat lost**. A **calorimeter** (a metal vessel and stirrer in an insulating jacket) uses this to find the specific heat of a solid.",
    },
    {
      term: "Change of state",
      text: "**Melting point:** solid and liquid in equilibrium; **boiling point:** liquid and vapour. Temperature stays constant during the change. Boiling point **falls with lower pressure** (high altitude) and **rises with higher pressure** (pressure cooker). **Regelation:** ice melts under pressure and refreezes when it is removed.",
    },
    {
      term: "Sublimation and triple point",
      text: "**Sublimation:** solid directly to vapour (dry ice, iodine). On a P-T diagram the sublimation, fusion and vaporisation curves meet at the **triple point**, where all three phases coexist: for water **273.16 K and 6.11 × 10² Pa**.",
    },
    {
      term: "Latent heat",
      text: "**Q = mL**: heat per unit mass for a change of state at constant temperature. **Latent heat of fusion** of ice Lf = 3.33 × 10⁵ J kg-1; **of vaporisation** of water Lv = 22.6 × 10⁵ J kg-1. So steam at 100 °C burns more than water at 100 °C.",
    },
    {
      term: "Conduction",
      text: "Heat flows between adjacent parts of a body because of a temperature difference, without bulk motion. Heat current **H = KA(Tc - Td)/L**, K the **thermal conductivity** (W m-1 K-1). Metals conduct well; **gases are poor conductors**.",
    },
    {
      term: "Convection",
      text: "Heat transfer by **actual motion of matter** (fluids only). **Natural convection** is driven by gravity: the **sea breeze** (land warms faster by day, warm air rises) and the **trade winds**. **Forced convection** uses a pump: the heart circulating blood, a car's cooling system.",
    },
    {
      term: "Radiation",
      text: "Needs **no medium**; energy carried by **electromagnetic waves**, fast. Dark surfaces absorb and emit better. A **thermos (Dewar) flask** cuts conduction, convection and radiation. **Wien's law:** λₘT = **2.9 × 10-3 m K**. **Stefan-Boltzmann:** H = eσAT⁴, σ = 5.67 × 10-8 W m-2 K-4.",
    },
    {
      term: "Newton's law of cooling",
      text: "The **rate of loss of heat is directly proportional to the temperature difference** between the body and its surroundings, for small differences: -dQ/dt = k(T₂ - T₁).",
    },
  ],
  formulas: [
    { label: "Celsius and Fahrenheit", latex: "\\frac{t_F - 32}{180} = \\frac{t_C}{100}" },
    { label: "Kelvin", latex: "T = t_C + 273.15" },
    { label: "Ideal gas equation", latex: "PV = \\mu RT" },
    { label: "Linear expansion", latex: "\\frac{\\Delta l}{l} = \\alpha_l\\,\\Delta T" },
    { label: "Volume expansion", latex: "\\frac{\\Delta V}{V} = \\alpha_V\\,\\Delta T,\\quad \\alpha_V = 3\\alpha_l" },
    { label: "Specific heat", latex: "Q = m\\,s\\,\\Delta T" },
    { label: "Latent heat", latex: "Q = mL" },
    { label: "Conduction", latex: "H = KA\\frac{T_C - T_D}{L}" },
    { label: "Wien's displacement law", latex: "\\lambda_m T = 2.9 \\times 10^{-3}\\ \\text{m K}" },
    { label: "Stefan-Boltzmann law", latex: "H = e\\sigma A T^4,\\quad \\sigma = 5.67 \\times 10^{-8}\\ \\text{W m}^{-2}\\,\\text{K}^{-4}" },
    { label: "Net radiation loss", latex: "H = e\\sigma A(T^4 - T_s^4)" },
    { label: "Newton's law of cooling", latex: "-\\frac{dQ}{dt} = k(T_2 - T_1)" },
  ],
  derivations: [
    {
      title: "αᵥ = 3αₗ",
      steps: [
        "A cube of side \\(l\\) heated by \\(\\Delta T\\) has side \\(l(1 + \\alpha_l\\Delta T)\\).",
        "\\(V + \\Delta V = l^3(1 + \\alpha_l\\Delta T)^3 \\approx l^3(1 + 3\\alpha_l\\Delta T)\\), dropping small squares and cubes.",
        "\\(\\frac{\\Delta V}{V} = 3\\alpha_l\\Delta T\\), so \\(\\alpha_V = 3\\alpha_l\\).",
      ],
    },
    {
      title: "Coefficient of volume expansion of an ideal gas",
      steps: [
        "At constant pressure \\(PV = \\mu RT\\) gives \\(P\\,\\Delta V = \\mu R\\,\\Delta T\\).",
        "Divide by \\(PV = \\mu RT\\): \\(\\frac{\\Delta V}{V} = \\frac{\\Delta T}{T}\\).",
        "\\(\\alpha_V = \\frac{1}{T}\\): it falls as temperature rises.",
      ],
    },
    {
      title: "Heat to turn ice at -12 °C into steam at 100 °C",
      steps: [
        "Warm ice to 0 °C: \\(Q_1 = m\\,s_{ice}\\,(12)\\).",
        "Melt it: \\(Q_2 = m L_f\\). Warm water to 100 °C: \\(Q_3 = m\\,s_{water}\\,(100)\\).",
        "Boil it: \\(Q_4 = m L_v\\). Total \\(Q = Q_1 + Q_2 + Q_3 + Q_4\\); the plateaus are the latent heat steps.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Comparison of temperature scales",
      labels: ["Kelvin: 273.15 to 373.15", "Celsius: 0 to 100", "Fahrenheit: 32 to 212", "absolute zero"],
    },
    {
      title: "Anomalous expansion of water",
      labels: ["volume against temperature", "minimum volume at 4 °C", "density maximum at 4 °C"],
    },
    {
      title: "Phase diagram (P-T)",
      labels: ["sublimation curve BO", "fusion curve AO", "vaporisation curve CO", "triple point O"],
    },
    {
      title: "Blackbody radiation curves",
      labels: ["energy against wavelength", "curves for different T", "peak λm shifts to shorter wavelength as T rises"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Temperature during melting",
      body: "Heat added during melting or boiling changes the state, not the temperature. Use Q = mL there, not msΔT.",
    },
    {
      title: "Kelvin in gas laws",
      body: "Always use kelvin in PV = μRT and in Stefan's law. A change of 1 °C equals a change of 1 K.",
    },
    {
      title: "Water at 0 °C is densest",
      body: "Water is densest at 4 °C, not 0 °C. That is why ice floats and lakes freeze from the top.",
    },
    {
      title: "Newton's law range",
      body: "Newton's law of cooling holds only for small temperature differences.",
    },
  ],
};

export default sheet;
