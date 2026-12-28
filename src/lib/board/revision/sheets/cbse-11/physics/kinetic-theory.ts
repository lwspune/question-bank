import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 12 Kinetic Theory. Checked against the NCERT
 * text (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Kinetic Theory",
  chapterSlug: "kinetic-theory",
  source: "NCERT Physics Part II (CBSE Class 11), Chapter 12",
  keyPoints: [
    {
      term: "Molecular nature",
      text: "Dalton suggested that the smallest constituents of an element are atoms. In solids atoms are a few angstroms apart; in gases the inter-atomic forces can be neglected and molecules move freely.",
    },
    {
      term: "Avogadro's law",
      text: "Equal volumes of all gases at equal temperature and pressure have the **same number of molecules**. One mole holds Nᴀ ≈ 6.02 × 10²³ molecules and at STP occupies 22.4 litres, the molar volume.",
    },
    {
      term: "Ideal gas",
      text: "A gas obeying PV = μRT exactly at all pressures and temperatures. It is a theoretical model: real gases approach ideal behaviour at **low pressures and high temperatures**.",
    },
    {
      term: "Gas laws",
      text: "At fixed T, PV is constant (**Boyle's law**). At fixed P, V is proportional to absolute T (**Charles' law**). In a mixture of non-reactive gases the total pressure is the sum of partial pressures (**Dalton's law**).",
    },
    {
      term: "Kinetic theory assumptions",
      text: "A gas is a large number of molecules in incessant random motion. Collisions between molecules and with the walls are **elastic**, and the time spent in a collision is negligible compared with the time between collisions.",
    },
    {
      term: "Temperature",
      text: "The average kinetic energy of a molecule is proportional to the absolute temperature; it is **independent of pressure, volume or the nature** of the ideal gas. Average translational KE per molecule = (3/2)kʙT for every ideal gas.",
    },
    {
      term: "rms speed",
      text: "v_rms = √(3kʙT/m). At the same temperature **lighter molecules** have greater rms speed.",
    },
    {
      term: "Degrees of freedom",
      text: "A molecule free to move in space has **3 translational** degrees of freedom. A rigid diatomic molecule has 3 translational and 2 rotational, 5 in all. A polyatomic molecule has 3 translational, 3 rotational and f vibrational modes.",
    },
    {
      term: "Equipartition of energy",
      text: "In thermal equilibrium each squared term in the energy has an average of **½kʙT**. Translational and rotational degrees contribute one squared term each; a vibrational mode contributes two (kinetic and potential), so kʙT.",
    },
    {
      term: "Specific heats of gases",
      text: "Monatomic: Cv = 3R/2, Cp = 5R/2, γ = 5/3. Rigid diatomic: Cv = 5R/2, Cp = 7R/2, γ = 7/5. Diatomic with vibration: Cv = 7R/2, Cp = 9R/2, γ = 9/7. Cp − Cv = R for any ideal gas.",
    },
    {
      term: "Specific heat of solids",
      text: "Each atom vibrates in three dimensions with average energy 3kʙT, so U = 3RT per mole and **C = 3R**. This agrees with experiment at ordinary temperature; carbon is an exception.",
    },
    {
      term: "Mean free path",
      text: "The average distance a molecule travels without colliding; in gases of the order of thousands of angstroms. It depends **inversely** on number density and molecular size, which is why a gas leaking in a kitchen takes time to spread.",
    },
  ],
  formulas: [
    {
      label: "Ideal gas equation",
      latex: "PV = \\mu R T = k_B N T",
      symbols: [
        { symbol: "\\mu", meaning: "number of moles" },
        { symbol: "k_B", meaning: "Boltzmann constant, the same for all gases" },
      ],
    },
    {
      label: "Pressure of a gas",
      latex: "P = \\frac{1}{3} n m \\overline{v^2}",
      symbols: [{ symbol: "n", meaning: "number of molecules per unit volume" }],
    },
    {
      label: "Average kinetic energy",
      latex: "\\frac{1}{2} m \\overline{v^2} = \\frac{3}{2} k_B T",
    },
    {
      label: "Internal energy and pressure",
      latex: "PV = \\frac{2}{3} E",
      symbols: [{ symbol: "E", meaning: "total translational kinetic energy of the gas" }],
    },
    { label: "rms speed", latex: "v_{rms} = \\sqrt{\\frac{3 k_B T}{m}}" },
    {
      label: "Dalton's law",
      latex: "P = (\\mu_1 + \\mu_2 + \\ldots)\\frac{RT}{V}",
    },
    {
      label: "Polyatomic gas",
      latex: "C_v = (3 + f)R, \\quad C_p = (4 + f)R",
      symbols: [{ symbol: "f", meaning: "number of vibrational modes" }],
    },
    { label: "Molar specific heat of solids", latex: "C = 3R" },
    {
      label: "Mean free path",
      latex: "l = \\frac{1}{\\sqrt{2}\\, n \\pi d^2}",
      symbols: [{ symbol: "d", meaning: "diameter of a molecule" }],
    },
  ],
  derivations: [
    {
      title: "Pressure of an ideal gas",
      steps: [
        "A molecule with velocity component vₓ hits a wall parallel to the yz-plane elastically; vₓ reverses, so the momentum given to the wall is 2mvₓ.",
        "In time Δt the molecules within distance vₓΔt of area A can hit it; on average half of them move towards the wall, so ½ n A vₓ Δt hits.",
        "Momentum per unit time per unit area: P = n m vₓ², averaged over all molecules.",
        "By symmetry the average of vₓ² is one third of the average of v², so P = (1/3) n m v̄².",
      ],
    },
    {
      title: "Kinetic interpretation of temperature",
      steps: [
        "From P = (1/3) n m v̄², PV = (2/3) N × (½ m v̄²) = (2/3)E.",
        "Compare with the ideal gas equation PV = Nkʙ T.",
        "So the average kinetic energy per molecule ½ m v̄² = (3/2) kʙT, proportional to absolute temperature.",
      ],
    },
    {
      title: "Cv and Cp of a monatomic gas",
      steps: [
        "Only 3 translational degrees of freedom, so average energy per molecule = (3/2)kʙT.",
        "For one mole U = (3/2)kʙT × Nᴀ = (3/2)RT, so Cv = dU/dT = (3/2)R.",
        "Cp = Cv + R = (5/2)R, and γ = Cp/Cv = 5/3.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Molecule hitting a wall",
      labels: [
        "Wall parallel to the yz-plane, area A",
        "x-component of velocity reverses",
        "y and z components unchanged",
        "Momentum transferred 2mvₓ",
      ],
    },
    {
      title: "Degrees of freedom of a diatomic molecule",
      labels: [
        "Three translational directions",
        "Two independent axes of rotation",
        "Vibration along the interatomic axis (none if rigid)",
      ],
    },
    {
      title: "Volume swept by a molecule",
      labels: [
        "Molecules treated as spheres of diameter d",
        "Cylinder of cross-section πd² swept in time Δt",
        "Any molecule whose centre lies inside collides with it",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Average KE depends on the gas",
      body: "At a given temperature every ideal gas has the **same** average translational KE per molecule, (3/2)kʙT. Only the rms speed differs: lighter molecules move faster.",
    },
    {
      title: "Using Celsius",
      body: "v_rms and kinetic energy go with **absolute** temperature. Convert °C to kelvin first.",
    },
    {
      title: "Counting vibration as one term",
      body: "A vibrational mode contributes **two** squared terms (kinetic and potential), so kʙT, not ½kʙT.",
    },
    {
      title: "Mass ratio in a mixture",
      body: "For the ratio of average KE or rms speed in a mixture, the composition by mass is irrelevant: only temperature and molecular mass matter.",
    },
    {
      title: "n means two things",
      body: "In P = (1/3) n m v̄² and the mean free path, n is the **number of molecules per unit volume**, not the number of moles.",
    },
  ],
};

export default sheet;
