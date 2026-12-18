import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_SE_EXTRINSIC_NOTE: SubtopicNote = {
  subtopicName: "Intrinsic and Extrinsic Semiconductors",
  title: "Intrinsic and Extrinsic Semiconductors",
  oneLineDefinition:
    "A pure semiconductor has equal electrons and holes; doping with a pentavalent atom gives an n-type (electron-rich) crystal and with a trivalent atom a p-type (hole-rich) one, both electrically neutral, with σ = e(nₑμₑ + nₕμₕ).",
  whyItMatters:
    "19 questions, from every year from 2023 to 2026, six of them in 2023. n-type and p-type semiconductors, their carriers and why each is neutral, came in 2023 (twice), 2024 (three times), 2025 and 2026. Doping and the effect of temperature were asked seven times, including the same MCQ (doping raises conductivity) in 2023, 2025 and 2026 and a pure semiconductor at 0 K in 2025. The conductivity of an n-type sample from its densities and mobilities was set in 2024 and 2026, and the longest wavelength that frees a hole-electron pair in germanium in 2026. Two 2023 MCQs asked about the regions of a transistor.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppse-n-p-type",
      name: "n-type and p-type semiconductors",
      intuition:
        "Silicon has four outer electrons, each shared with a neighbour. Slip in an atom with five and one electron is left over and free to roam: n-type. Slip in an atom with three and one bond is short of an electron, a hole that can wander: p-type. The crystal stays neutral because each impurity atom brought its own matching charge.",
      definition:
        "An **intrinsic** semiconductor is pure Si or Ge, with equal numbers of free electrons and holes. An **extrinsic** semiconductor has been doped with a small, controlled amount of impurity. The two kinds are compared below. Both are **electrically neutral**: every extra electron or hole is balanced by the charge of the impurity ion it came from.",
      table: {
        columns: ["Point", "n-type", "p-type"],
        rows: [
          { cells: ["Impurity", "Pentavalent (P, As, Sb): a donor", "Trivalent (B, Al, Ga, In): an acceptor"], pyqExampleId: "0aa23fff-96a7-4114-a7c6-207c5e88960f" },
          { cells: ["Majority carriers", "Electrons", "Holes"] },
          { cells: ["Minority carriers", "Holes", "Electrons"] },
          { cells: ["Extra energy level", "Donor level just below the conduction band", "Acceptor level just above the valence band"] },
          { cells: ["Overall charge", "Neutral", "Neutral"], pyqExampleId: "45ac193d-8bcf-4293-996e-bed694fc9cec" },
          { cells: ["Conductivity mainly due to", "nₑμₑ (electrons)", "nₕμₕ (holes)"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the majority and minority carriers in a p-type semiconductor.", answer: "Majority: holes; minority: electrons" },
        { prompt: "Why is an n-type semiconductor electrically neutral?", answer: "Each free electron is balanced by the positive charge of the donor ion it left behind" },
      ],
      pyqExampleId: "0aa23fff-96a7-4114-a7c6-207c5e88960f",
      traps: [
        {
          title: "n-type is negatively charged",
          body: "The n stands for NEGATIVE CARRIERS, not negative charge. An n-type crystal as a whole is neutral.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppse-doping",
      name: "Doping and temperature",
      intuition:
        "A pure semiconductor at room temperature has very few free carriers, and the few it has depend wildly on temperature. Doping adds carriers by the million in a controlled way, so the material conducts well and predictably, which is what makes devices possible.",
      definition:
        "**Doping** is adding a very small, controlled amount of a suitable impurity (about 1 atom in 10⁶ to 10⁸) to a pure semiconductor. Its purpose and the effect of temperature are listed below.",
      table: {
        columns: ["Change", "Effect on a semiconductor"],
        rows: [
          { cells: ["Doping", "Conductivity increases many times, in a controlled way"], pyqExampleId: "c2ee4e36-1304-431b-8c19-5c82e83b29b8" },
          { cells: ["Need for doping", "Pure semiconductor has too few carriers, and its conductivity cannot be controlled"] },
          { cells: ["Temperature raised", "More electrons cross the gap, so conductivity increases"], pyqExampleId: "9e320753-b5ad-4465-85d2-8ec799462a8d" },
          { cells: ["Pure semiconductor at 0 K", "No free carriers: behaves as an insulator"] },
          { cells: ["Intrinsic carriers", "nₑ = nₕ = nᵢ; in a doped crystal nₑnₕ = nᵢ²"] },
        ],
      },
      practiceSet: [
        { prompt: "What is doping, and what does it do to conductivity?", answer: "Adding a small controlled impurity to a pure semiconductor; it increases the conductivity" },
      ],
      pyqExampleId: "c2ee4e36-1304-431b-8c19-5c82e83b29b8",
      traps: [
        {
          title: "More impurity is always better",
          body: "Doping is a TRACE amount, about one part per million. Heavy impurity would destroy the crystal's useful semiconductor behaviour.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppse-conductivity",
      name: "Conductivity and the band gap wavelength",
      intuition:
        "Current needs carriers and their speed per unit field. Multiply how many electrons there are by how freely they move, do the same for holes, add, and multiply by the charge. And to free an electron at all, a photon must at least bridge the gap.",
      definition:
        "- **Conductivity:** \\(\\sigma = e(n_e\\mu_e + n_h\\mu_h)\\); resistivity \\(\\rho = 1/\\sigma\\).\n" +
        "- Keep units consistent: densities per m³ with mobilities in m²/V s (1 cm⁻³ = 10⁶ m⁻³, 1 cm²/V s = 10⁻⁴ m²/V s).\n" +
        "- In an n-type sample nₑμₑ is usually far larger than nₕμₕ.\n" +
        "- **Longest wavelength** that can create a hole-electron pair: \\(\\lambda_{max} = \\dfrac{hc}{E_g}\\), or \\(\\dfrac{12400}{E_g(\\text{eV})}\\) Å.",
      formula: {
        label: "Semiconductor conductivity",
        latex: "\\sigma = e(n_e\\mu_e + n_h\\mu_h), \\qquad \\lambda_{max} = \\frac{hc}{E_g}",
      },
      authoredExample: {
        prompt: "A sample has nₑ = 10²⁰ m⁻³ with μₑ = 0.4 m²/V s, and nₕ = 10¹⁸ m⁻³ with μₕ = 0.2 m²/V s. Find its conductivity.",
        steps: [
          "\\(n_e\\mu_e = 4 \\times 10^{19}\\); \\(n_h\\mu_h = 2 \\times 10^{17}\\).",
          "\\(\\sigma = 1.6 \\times 10^{-19} \\times 4.02 \\times 10^{19} \\approx 6.4\\) S/m.",
        ],
        answer: "About 6.4 S/m",
      },
      selfCheckExample: {
        prompt: "Silicon has a band gap of 1.1 eV. What is the longest wavelength that can create a hole-electron pair?",
        steps: ["12400/1.1 ≈ 11270 Å."],
        answer: "About 1.13 μm",
      },
      practiceSet: [
        { prompt: "Write the formula for the conductivity of a semiconductor.", answer: "σ = e(nₑμₑ + nₕμₕ)" },
      ],
      pyqExampleId: "6aac03e7-2e2f-4cca-b446-e7df363a7478",
      traps: [
        {
          title: "Mixing cm and m",
          body: "Densities in cm⁻³ and mobilities in cm²/V s give σ in S/cm. Convert both to SI, or state the unit you used.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppse-transistor-regions",
      name: "The three regions of a transistor",
      intuition:
        "A transistor is two junctions back to back with a very thin, lightly doped middle. Nearly all carriers from the emitter rush through the thin base to the collector, so the collector current is only slightly less than the emitter current, and a tiny base current controls it.",
      definition:
        "A transistor (n-p-n or p-n-p) has three regions, doped and sized for their jobs. The emitter current splits into a very small base current and a large collector current. The regions are compared below.",
      table: {
        columns: ["Region", "Doping", "Size", "Job"],
        rows: [
          { cells: ["Emitter", "Heavily doped", "Medium", "Supplies the majority carriers"], pyqExampleId: "8640e3ca-b51e-4ae2-88ed-135dbb4590ca" },
          { cells: ["Base", "Lightly doped (least of the three)", "Very thin", "Lets most carriers pass to the collector"] },
          { cells: ["Collector", "Moderately doped", "Largest", "Collects the carriers and gets rid of heat"] },
          { cells: ["Currents", "Iₑ = I_b + I_c", "I_c slightly less than Iₑ", "I_b only a few per cent"], pyqExampleId: "6d0fe9ed-56c1-438b-9413-959cb583297f" },
        ],
      },
      practiceSet: [
        { prompt: "Which region of a transistor is the most lightly doped?", answer: "The base" },
      ],
      pyqExampleId: "8640e3ca-b51e-4ae2-88ed-135dbb4590ca",
      traps: [
        {
          title: "Collector current larger than emitter",
          body: "The emitter current splits into base and collector currents, so I_c is slightly LESS than Iₑ.",
        },
      ],
    },
  ],
};
