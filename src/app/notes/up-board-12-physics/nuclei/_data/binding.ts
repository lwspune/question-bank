import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_NU_BINDING_NOTE: SubtopicNote = {
  subtopicName: "Mass-Energy and Nuclear Binding Energy",
  title: "Mass Defect and Binding Energy",
  oneLineDefinition:
    "A nucleus weighs less than its free nucleons; this mass defect Δm, as Δm c² (931 MeV per u), is the binding energy, and binding energy per nucleon peaks near iron, which is why fission and fusion both release energy.",
  whyItMatters:
    "22 questions, from every year from 2023 to 2026, eight of them in 2024. Mass defect and binding energy, defined and converted with E = mc², came nine times: binding energy for a mass defect of 10⁻⁶ or 2 × 10⁻⁶ kg (2023, 2024), the energy of 1 u (2023, 2024), of 1 g (2026), of 0.3% of 1 kg (2025) and of a neutron's decay (2026). The binding energy per nucleon curve, drawn and used to explain fission and fusion, was asked twice in 2024, in 2025 and twice in 2026 (once as what stability depends on). Binding energy per nucleon of ¹⁶O from masses came twice in 2024, with ⁷Li (2023) and ⁴He (2025), and Q-values of reactions four times.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppnu-mass-defect",
      name: "Mass defect, binding energy and E = mc²",
      intuition:
        "Put protons and neutrons together and the nucleus weighs a little less than the parts did. The missing mass has not vanished: it left as energy when the nucleus formed, and the same energy is needed to pull the nucleus apart again. That is the binding energy.",
      definition:
        "- **Mass defect:** \\(\\Delta m = [Zm_p + (A - Z)m_n] - M_{\\text{nucleus}}\\).\n" +
        "- **Binding energy:** \\(E_b = \\Delta m\\,c^2\\), the energy needed to separate a nucleus into free nucleons.\n" +
        "- **Mass–energy equivalence:** \\(E = mc^2\\); total mass-energy is conserved in every process.\n" +
        "- **1 u** = 1.66 × 10⁻²⁷ kg ≡ 1.49 × 10⁻¹⁰ J ≡ 931 MeV.\n" +
        "- 1 kg ≡ 9 × 10¹⁶ J; to get eV divide joules by 1.6 × 10⁻¹⁹.",
      formula: {
        label: "Binding energy",
        latex: "\\Delta m = [Zm_p + (A - Z)m_n] - M, \\qquad E_b = \\Delta m\\,c^2, \\qquad 1\\ \\text{u} \\equiv 931\\ \\text{MeV}",
      },
      authoredExample: {
        prompt: "In a reaction 5 × 10⁻⁷ kg of mass disappears. Find the energy released in joules and in eV.",
        steps: [
          "\\(E = 5 \\times 10^{-7} \\times (3 \\times 10^8)^2 = 4.5 \\times 10^{10}\\) J.",
          "\\(\\dfrac{4.5 \\times 10^{10}}{1.6 \\times 10^{-19}} \\approx 2.8 \\times 10^{29}\\) eV.",
        ],
        answer: "4.5 × 10¹⁰ J; about 2.8 × 10²⁹ eV",
      },
      selfCheckExample: {
        prompt: "What energy, in MeV, is equivalent to a mass defect of 0.01 u?",
        steps: ["0.01 × 931."],
        answer: "9.31 MeV",
      },
      practiceSet: [
        { prompt: "In a fusion reaction 0.1% of the mass is converted. Find the energy from 2 kg of fuel.", answer: "1.8 × 10¹⁴ J" },
        { prompt: "Define binding energy.", answer: "The energy needed to break a nucleus into its separate protons and neutrons, equal to Δm c²" },
      ],
      pyqExampleId: "241fbbc1-c82a-40e2-948a-b68307a8b7c1",
      traps: [
        {
          title: "Mass defect from atomic masses",
          body: "Given an ATOMIC mass, subtract the Z electrons (or use hydrogen-atom masses for the protons) before finding Δm.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppnu-be-calc",
      name: "Binding energy per nucleon from masses",
      intuition:
        "Total binding energy grows with the size of the nucleus, so to compare nuclei we share it out: binding energy per nucleon tells how firmly each nucleon is held. Most nuclei sit near 8 MeV per nucleon.",
      definition:
        "- Add the masses of the Z protons and A − Z neutrons; subtract the nuclear mass to get Δm in u.\n" +
        "- \\(E_b = \\Delta m \\times 931\\) MeV; **per nucleon** \\(E_{bn} = \\dfrac{E_b}{A}\\).\n" +
        "- Total from per-nucleon: \\(E_b = A \\times E_{bn}\\).",
      formula: {
        label: "Per nucleon",
        latex: "E_b = \\Delta m \\times 931\\ \\text{MeV}, \\qquad E_{bn} = \\frac{E_b}{A}",
      },
      authoredExample: {
        prompt: "Find the binding energy per nucleon of ⁴He (nuclear mass 4.00150 u), with mₚ = 1.00728 u and mₙ = 1.00867 u.",
        steps: [
          "Nucleons: \\(2 \\times 1.00728 + 2 \\times 1.00867 = 4.03190\\) u.",
          "\\(\\Delta m = 4.03190 - 4.00150 = 0.03040\\) u, so \\(E_b = 0.0304 \\times 931 \\approx 28.3\\) MeV.",
          "Per nucleon: \\(\\dfrac{28.3}{4} \\approx 7.07\\) MeV.",
        ],
        answer: "About 7.1 MeV",
      },
      selfCheckExample: {
        prompt: "A nucleus of A = 20 has binding energy per nucleon 8 MeV. Find its total binding energy.",
        steps: ["20 × 8."],
        answer: "160 MeV",
      },
      practiceSet: [
        { prompt: "A nucleus of A = 12 has total binding energy 92 MeV. Find the binding energy per nucleon.", answer: "About 7.7 MeV" },
      ],
      pyqExampleId: "7afe88a1-a561-4bef-9c71-958b02a07f1d",
      traps: [
        {
          title: "Dividing by Z",
          body: "Binding energy per NUCLEON divides by A, all the protons and neutrons, not by Z.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppnu-be-curve",
      name: "The binding energy per nucleon curve",
      intuition:
        "Plot how firmly each nucleon is held against the size of the nucleus. The curve climbs steeply for light nuclei, flattens at about 8.8 MeV near iron, and droops slowly for the heaviest. Any change that moves nuclei towards the peak, from either side, releases energy.",
      definition:
        "The curve of binding energy per nucleon against mass number A is the key to nuclear stability and to nuclear energy. Draw it with A on the x-axis (0 to about 240) and E_b/A on the y-axis (0 to about 9 MeV), mark ⁴He as a sharp point above its neighbours and ⁵⁶Fe at the top. What it shows is listed below.",
      table: {
        columns: ["Region or feature", "What the curve shows"],
        rows: [
          { cells: ["Light nuclei (A below about 20)", "Low and rising steeply; ⁴He, ¹²C, ¹⁶O stand above their neighbours"], pyqExampleId: "d168d178-1c45-4e04-b650-ea4dbcc90eb6" },
          { cells: ["Middle nuclei (A about 30 to 170)", "Nearly flat, about 8 to 8.8 MeV; peak near ⁵⁶Fe, the most stable"] },
          { cells: ["Heavy nuclei (A above 170)", "Falls slowly, to about 7.6 MeV for uranium"] },
          { cells: ["Fusion", "Two light nuclei join, climbing the steep left side: energy released"] },
          { cells: ["Fission", "A heavy nucleus splits into two middle ones, rising towards the peak: energy released"] },
          { cells: ["Stability", "Depends mainly on binding energy per nucleon: the higher, the more stable"], pyqExampleId: "c5ed9a2b-1231-4258-a5e5-11054f4f6d40" },
          { cells: ["Nearly flat middle", "Nuclear force is short-ranged: each nucleon binds only to its near neighbours"] },
        ],
      },
      practiceSet: [
        { prompt: "Which nucleus is the most stable, and why?", answer: "Iron-56, because it has the highest binding energy per nucleon" },
        { prompt: "Use the curve to explain why fission releases energy.", answer: "The products lie nearer the peak, with higher binding energy per nucleon, so the total binding energy rises and the difference is released" },
      ],
      pyqExampleId: "d168d178-1c45-4e04-b650-ea4dbcc90eb6",
      traps: [
        {
          title: "Uranium most tightly bound",
          body: "Uranium has the largest TOTAL binding energy but a lower value PER NUCLEON than iron, which is why it can split and release energy.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppnu-q-value",
      name: "Q-value of a nuclear reaction",
      intuition:
        "Weigh everything before and after a reaction. If the products are lighter, the lost mass appeared as energy and the reaction gives out Q. The same answer comes from binding energies: tighter-bound products mean energy released.",
      definition:
        "- **From masses:** \\(Q = [\\Sigma m_{\\text{reactants}} - \\Sigma m_{\\text{products}}] \\times 931\\) MeV.\n" +
        "- **From binding energies:** \\(Q = \\Sigma E_b(\\text{products}) - \\Sigma E_b(\\text{reactants})\\), with each \\(E_b = A \\times E_{bn}\\).\n" +
        "- Q > 0: energy released (exothermic); Q < 0: energy must be supplied.\n" +
        "- When two nuclei m₁ and m₂ fuse to m with energy released, m₁ + m₂ > m.\n" +
        "- To joules: multiply MeV by 1.6 × 10⁻¹³.",
      formula: {
        label: "Q-value",
        latex: "Q = (\\Sigma m_r - \\Sigma m_p) \\times 931\\ \\text{MeV} = \\Sigma E_b(\\text{products}) - \\Sigma E_b(\\text{reactants})",
      },
      authoredExample: {
        prompt: "Binding energies per nucleon are 1.1 MeV for ²H and 7.0 MeV for ⁴He. Find the energy released when two deuterons fuse into helium.",
        steps: [
          "Reactants: \\(2 \\times (2 \\times 1.1) = 4.4\\) MeV.",
          "Product: \\(4 \\times 7.0 = 28.0\\) MeV.",
          "\\(Q = 28.0 - 4.4 = 23.6\\) MeV.",
        ],
        answer: "23.6 MeV",
      },
      selfCheckExample: {
        prompt: "The reactants of a reaction are lighter than its products. Is energy released?",
        steps: ["Q = (Σmᵣ − Σmₚ) × 931 is negative."],
        answer: "No, energy must be supplied",
      },
      practiceSet: [
        { prompt: "The mass lost in a reaction is 0.02 u. Find Q in MeV and in joules.", answer: "18.6 MeV; about 3.0 × 10⁻¹² J" },
      ],
      pyqExampleId: "e3fb2aec-5dd3-4192-84e1-f969f05ec92b",
      traps: [
        {
          title: "Using per-nucleon values directly",
          body: "Multiply each binding energy per nucleon by its A before subtracting; per-nucleon values cannot be compared across a reaction.",
        },
      ],
    },
  ],
};
