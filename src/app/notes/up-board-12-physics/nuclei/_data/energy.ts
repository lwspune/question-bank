import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_NU_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Nuclear Energy",
  title: "Nuclear Energy: Fission, Fusion and Reactors",
  oneLineDefinition:
    "A heavy nucleus splitting (fission) or light nuclei joining (fusion) both end nearer the peak of the binding energy curve, so mass is lost and released as energy; a reactor controls a fission chain reaction that a bomb lets run free.",
  whyItMatters:
    "15 questions, from every year from 2023 to 2026, six of them in 2025. Fission and fusion, explained, compared with examples and with why both release energy, came seven times (three in 2023, 2024, twice in 2025, 2026). Energy sums came four times: Q of a ²³⁵U fission and of a deuterium–tritium fusion from masses, nuclei fissioned per second in a 4 MW reactor (all 2025), and energy from a 0.2% mass defect in 1 kg (2026). The reactor's principle and the chain reaction in a bomb against a reactor were asked in 2025 and 2023, and finding an unknown particle in a reaction twice in 2024.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppnu-fission-fusion",
      name: "Nuclear fission and nuclear fusion",
      intuition:
        "The binding energy curve has its peak in the middle. A uranium nucleus can roll down towards it by splitting in two; two hydrogen nuclei can climb towards it by joining. Either way the products are bound more tightly than what went in, and the difference comes out as energy.",
      definition:
        "**Fission:** a heavy nucleus such as ²³⁵U absorbs a slow neutron and splits into two middle-sized nuclei, releasing about 200 MeV and 2 or 3 neutrons. **Fusion:** light nuclei such as hydrogen isotopes join into a heavier one at very high temperature; it powers the Sun and the stars. In both the products have higher binding energy per nucleon, so mass is lost (m₁ + m₂ is more than the product's mass) and released as energy. The two are compared below.",
      table: {
        columns: ["Point", "Nuclear fission", "Nuclear fusion"],
        rows: [
          { cells: ["Process", "A heavy nucleus splits into two lighter ones", "Light nuclei join into a heavier one"], pyqExampleId: "f1e65feb-31c0-4c5d-af11-8ef3e51ba141" },
          { cells: ["Example", "²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + energy", "4 ¹H → ⁴He + 2 positrons + energy (in the Sun)"], pyqExampleId: "01bf6f92-213b-4183-ae38-dd598d53e135" },
          { cells: ["Condition", "Slow neutrons, ordinary temperature", "Very high temperature (about 10⁷ K) to overcome repulsion"] },
          { cells: ["Energy per nucleon", "About 0.9 MeV", "Several MeV, more per unit mass"] },
          { cells: ["Waste", "Radioactive products", "Mostly helium, far cleaner"] },
          { cells: ["Why energy is released", "Products nearer the peak of the curve", "Product nearer the peak of the curve"], pyqExampleId: "d15769a9-6eb9-43f6-82a5-0a507ca1eae4" },
        ],
      },
      practiceSet: [
        { prompt: "Name the process that produces the Sun's energy.", answer: "Nuclear fusion of hydrogen into helium" },
        { prompt: "Why does fusion need a very high temperature?", answer: "So the nuclei move fast enough to overcome their electric repulsion and come within range of the nuclear force" },
      ],
      pyqExampleId: "f1e65feb-31c0-4c5d-af11-8ef3e51ba141",
      traps: [
        {
          title: "Fusion needs a neutron to start",
          body: "It is FISSION that is started by a slow neutron. Fusion is started by very high temperature.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppnu-reactor",
      name: "Chain reaction and the nuclear reactor",
      intuition:
        "Each fission frees two or three neutrons, and each can split another nucleus. Left alone the count multiplies in a split second: a bomb. A reactor soaks up the extra neutrons so that, on average, exactly one from each fission goes on to cause the next.",
      definition:
        "A **nuclear reactor** works on a **controlled chain reaction** of nuclear fission: the number of neutrons causing fission is kept steady, so energy is released at a steady rate. In a bomb the chain reaction is **uncontrolled**. The parts of a reactor and the comparison are below.",
      table: {
        columns: ["Item", "Reactor (controlled)", "Bomb (uncontrolled)"],
        rows: [
          { cells: ["Chain reaction", "Kept steady: one neutron per fission goes on", "Grows rapidly: every neutron goes on"], pyqExampleId: "d15701be-218f-41b2-8197-dcca39a14ef9" },
          { cells: ["Energy release", "Slow and steady, used for power", "Almost instantaneous, an explosion"] },
          { cells: ["Fuel", "²³⁵U or ²³⁹Pu", "Highly enriched ²³⁵U or ²³⁹Pu above critical mass"] },
          { cells: ["Moderator", "Water, heavy water or graphite slows the neutrons", "None"], pyqExampleId: "4424d6aa-ed23-4fdd-83a9-26cedaff3f67" },
          { cells: ["Control rods", "Cadmium or boron rods absorb extra neutrons", "None"] },
          { cells: ["Coolant", "Water or liquid sodium carries the heat to make steam", "None"] },
        ],
      },
      practiceSet: [
        { prompt: "On what principle does a nuclear reactor work?", answer: "A controlled chain reaction of nuclear fission" },
        { prompt: "What is the job of the control rods?", answer: "To absorb extra neutrons and keep the chain reaction steady" },
      ],
      pyqExampleId: "d15701be-218f-41b2-8197-dcca39a14ef9",
      traps: [
        {
          title: "Moderator stops the reaction",
          body: "The moderator SLOWS neutrons so they can cause fission; the control rods are what absorb them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppnu-energy-numericals",
      name: "Energy from fission and fusion",
      intuition:
        "Two kinds of sum. Either find the mass lost in one reaction and turn it into MeV, or know the energy of one fission and count how many are needed each second for a reactor's power.",
      definition:
        "- **One reaction:** \\(Q = (\\Sigma m_r - \\Sigma m_p) \\times 931\\) MeV.\n" +
        "- **Reactor:** fissions per second \\(= \\dfrac{P}{E_{\\text{one}}}\\), with \\(E_{\\text{one}}\\) in joules (200 MeV = 3.2 × 10⁻¹¹ J).\n" +
        "- **Fraction converted:** a mass defect of x% of mass M releases \\(\\dfrac{x}{100} M c^2\\).",
      formula: {
        label: "Nuclear energy sums",
        latex: "Q = \\Delta m \\times 931\\ \\text{MeV}, \\qquad n = \\frac{P}{E_{\\text{one}}}, \\qquad E = \\frac{x}{100} M c^2",
      },
      authoredExample: {
        prompt: "Each fission of ²³⁵U gives 200 MeV. How many fissions per second does a 1 MW reactor need?",
        steps: [
          "\\(E_{\\text{one}} = 200 \\times 1.6 \\times 10^{-13} = 3.2 \\times 10^{-11}\\) J.",
          "\\(n = \\dfrac{10^6}{3.2 \\times 10^{-11}} \\approx 3.1 \\times 10^{16}\\) per second.",
        ],
        answer: "About 3.1 × 10¹⁶",
      },
      selfCheckExample: {
        prompt: "In a reaction 0.1% of 1 kg of fuel turns into energy. How much energy is released?",
        steps: ["10⁻³ × 1 × 9 × 10¹⁶."],
        answer: "9 × 10¹³ J",
      },
      practiceSet: [
        { prompt: "A reaction loses 0.0050 u. Find the energy released.", answer: "About 4.66 MeV" },
      ],
      pyqExampleId: "48be7f32-4603-4047-b239-a52e50e27063",
      traps: [
        {
          title: "Power in MeV",
          body: "Convert the energy of one fission to joules before dividing it into the power in watts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppnu-reaction-balance",
      name: "Balancing nuclear reactions",
      intuition:
        "Nuclei can rearrange but nucleons and charge are never lost. Add the top numbers on each side and the bottom numbers on each side; whatever is missing is the unknown particle.",
      definition:
        "- **Mass number** and **charge** are each conserved: \\(\\Sigma A_{\\text{left}} = \\Sigma A_{\\text{right}}\\), \\(\\Sigma Z_{\\text{left}} = \\Sigma Z_{\\text{right}}\\).\n" +
        "- Particles: neutron (A = 1, Z = 0), proton (1, 1), deuteron (2, 1), α (4, 2), electron (0, −1), positron (0, +1).",
      formula: {
        label: "Conservation",
        latex: "\\Sigma A_{\\text{left}} = \\Sigma A_{\\text{right}}, \\qquad \\Sigma Z_{\\text{left}} = \\Sigma Z_{\\text{right}}",
      },
      authoredExample: {
        prompt: "Find X in ²⁷₁₃Al + ⁴₂He → ³⁰₁₅P + X.",
        steps: ["A: 27 + 4 = 30 + A, so A = 1. Z: 13 + 2 = 15 + Z, so Z = 0."],
        answer: "A neutron",
      },
      selfCheckExample: {
        prompt: "A particle has A = 2 and Z = 1. What is it?",
        steps: ["One proton and one neutron."],
        answer: "A deuteron",
      },
      practiceSet: [
        { prompt: "Find X in ⁶₃Li + ¹₀n → ⁴₂He + X.", answer: "³₁H, tritium" },
      ],
      pyqExampleId: "8429736e-f0ce-4a14-8321-003786be98ab",
      traps: [
        {
          title: "Balancing only the mass numbers",
          body: "Both the mass numbers AND the charges must balance; A alone cannot tell a proton from a neutron.",
        },
      ],
    },
  ],
};
