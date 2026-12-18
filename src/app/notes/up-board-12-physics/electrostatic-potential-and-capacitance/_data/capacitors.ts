import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EP_CAPACITORS_NOTE: SubtopicNote = {
  subtopicName: "Capacitors, Capacitance and their Combinations",
  title: "Capacitors, Capacitance and their Combinations",
  oneLineDefinition:
    "Capacity of a conductor and of a parallel plate capacitor, the capacitance with a dielectric slab partly filling the gap, and capacitors joined in series and in parallel.",
  whyItMatters:
    "29 questions, from every paper from 2023 to 2026: more than half of the chapter. The capacitance of a parallel plate capacitor partly filled with a dielectric is the most repeated derivation, asked six times (2023 twice, 2025 twice, 2026 twice), with two slabs in 2023. The plain parallel plate capacitor and the ways to raise its capacity came six times, and the capacity of a conductor four times, including the Earth as a sphere (2026). Nine questions give a network of capacitors and ask for the equivalent capacity, the charge on one capacitor and the energy stored.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppep-capacity",
      name: "Capacity of a conductor",
      intuition:
        "Give a conductor charge and its potential rises in step. The ratio of charge to potential is its capacity: how much charge it can take for each volt. A bigger sphere spreads the charge out more, so it rises in potential more slowly and has a larger capacity.",
      definition:
        "- **Capacity (capacitance):** \\(C = \\dfrac{Q}{V}\\), the charge needed to raise the conductor's potential by one volt.\n" +
        "- **Unit:** farad (F) = coulomb/volt. Practical units: μF (10⁻⁶ F) and pF (10⁻¹² F). Dimensions [M⁻¹ L⁻² T⁴ A²].\n" +
        "- **Isolated sphere of radius R:** \\(V = \\dfrac{Q}{4\\pi\\varepsilon_0 R}\\), so \\(C = 4\\pi\\varepsilon_0 R\\). The Earth (R = 6400 km) has only about 711 μF.\n" +
        "- Capacity depends on size and shape, on the medium around it, and on nearby conductors; NOT on the charge or the material of the conductor.\n" +
        "- **To raise it:** bring an earthed conductor near it, or surround it with a dielectric.",
      formula: {
        label: "Capacity of a conductor and of a sphere",
        latex: "C = \\frac{Q}{V}, \\qquad C_{\\text{sphere}} = 4\\pi\\varepsilon_0 R",
      },
      authoredExample: {
        prompt: "Find the capacity of an isolated metal sphere of radius 9 cm. What charge raises it to 1000 V?",
        steps: [
          "\\(C = 4\\pi\\varepsilon_0 R = \\dfrac{R}{9 \\times 10^9} = \\dfrac{0.09}{9 \\times 10^9} = 10^{-11}\\) F = 10 pF.",
          "\\(Q = CV = 10^{-11} \\times 1000 = 10^{-8}\\) C.",
        ],
        answer: "10 pF; 10⁻⁸ C",
      },
      selfCheckExample: {
        prompt: "What should be the radius of a sphere to have a capacity of 1 F?",
        steps: ["\\(R = 9 \\times 10^9 \\times C = 9 \\times 10^9\\) m."],
        answer: "9 × 10⁹ m, far bigger than the Earth",
      },
      practiceSet: [
        { prompt: "What is the SI unit of capacity?", answer: "Farad (coulomb per volt)" },
        { prompt: "Does the capacity of a sphere depend on its charge?", answer: "No: only on its radius and the medium" },
        { prompt: "Give one way to raise the capacity of a conductor.", answer: "Bring an earthed conductor near it, or place it in a dielectric" },
      ],
      pyqExampleId: "9db42c4f-04f5-4e94-b065-3907411268bc",
      traps: [
        {
          title: "Diameter used as radius",
          body: "The Earth's diameter is 12,800 km, so R = 6400 km = 6.4 × 10⁶ m. Using the diameter doubles the answer.",
        },
        {
          title: "Capacity rising with charge",
          body: "Q and V rise together, so their ratio C does not change. Capacity depends only on the geometry and the medium.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppep-parallel-plate",
      name: "The parallel plate capacitor",
      intuition:
        "Two large plates close together with equal and opposite charges keep almost all of the field in the narrow gap between them, where it is uniform. A larger plate area holds more charge for the same field; a narrower gap gives a smaller voltage for the same field. Both raise the capacitance.",
      definition:
        "- **Capacitor:** two conductors close together, carrying equal and opposite charges.\n" +
        "- **Field between the plates:** \\(E = \\dfrac{\\sigma}{\\varepsilon_0} = \\dfrac{Q}{\\varepsilon_0 A}\\), uniform; zero outside.\n" +
        "- **Potential difference:** \\(V = Ed = \\dfrac{Qd}{\\varepsilon_0 A}\\).\n" +
        "- **Capacitance:** \\(C = \\dfrac{Q}{V} = \\dfrac{\\varepsilon_0 A}{d}\\); with a dielectric filling the gap, \\(C = \\dfrac{K\\varepsilon_0 A}{d}\\).\n" +
        "- **To raise it:** larger plates, a smaller gap, or a dielectric between the plates.\n" +
        "- Doubling d halves C; halving A halves C; a dielectric multiplies C by K.\n" +
        "- Unit check: \\(\\varepsilon_0 = \\dfrac{Cd}{A}\\), so F/m is the unit of ε₀, the same as C² N⁻¹ m⁻².",
      formula: {
        label: "Parallel plate capacitor",
        latex: "C = \\frac{\\varepsilon_0 A}{d}, \\qquad E = \\frac{Q}{\\varepsilon_0 A}, \\qquad V = Ed",
      },
      authoredExample: {
        prompt: "A parallel plate capacitor has plates of area 200 cm² placed 1.77 mm apart in air. Find its capacitance, and the charge on it when connected to 50 V.",
        steps: [
          "\\(A = 200 \\times 10^{-4} = 2 \\times 10^{-2}\\) m², \\(d = 1.77 \\times 10^{-3}\\) m.",
          "\\(C = \\dfrac{\\varepsilon_0 A}{d} = \\dfrac{8.85 \\times 10^{-12} \\times 2 \\times 10^{-2}}{1.77 \\times 10^{-3}} = 10^{-10}\\) F = 100 pF.",
          "\\(Q = CV = 10^{-10} \\times 50 = 5 \\times 10^{-9}\\) C.",
        ],
        answer: "100 pF; 5 × 10⁻⁹ C",
      },
      selfCheckExample: {
        prompt: "The distance between the plates of a capacitor is doubled and its plate area is doubled too. What happens to the capacitance?",
        steps: ["\\(C \\propto \\dfrac{A}{d}\\): \\(\\dfrac{2}{2} = 1\\)."],
        answer: "It stays the same",
      },
      practiceSet: [
        { prompt: "What is the field outside an ideal parallel plate capacitor?", answer: "Zero" },
        { prompt: "What happens to the capacitance when the plate area is halved?", answer: "It halves" },
        { prompt: "Name three ways to increase the capacitance of a parallel plate capacitor.", answer: "Larger plates, smaller gap, a dielectric between the plates" },
      ],
      pyqExampleId: "e03a3aed-5f36-4e07-a161-8e55559b2815",
      traps: [
        {
          title: "Area in cm²",
          body: "100 cm² is 10⁻² m², not 10⁻⁴ m². Convert before putting A into ε₀A/d.",
        },
        {
          title: "σ/(2ε₀) between the plates",
          body: "Between two oppositely charged plates the fields of both add: E = σ/ε₀. The single-sheet value σ/(2ε₀) is half of it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppep-slab",
      name: "A dielectric slab, and the battery on or off",
      intuition:
        "A slab of thickness t weakens the field inside itself by K, so it is as if the gap were thinner: the slab counts for only t/K of air. That is why the capacitance rises. Whether the charge or the voltage then changes depends on whether the battery is still connected.",
      definition:
        "- **Derivation (slab of thickness t, constant K, in a gap d):** field in air \\(E_0 = \\dfrac{Q}{\\varepsilon_0 A}\\), field in the slab \\(\\dfrac{E_0}{K}\\).\n" +
        "- \\(V = E_0(d - t) + \\dfrac{E_0}{K}t = \\dfrac{Q}{\\varepsilon_0 A}\\left(d - t + \\dfrac{t}{K}\\right)\\), so \\(C = \\dfrac{\\varepsilon_0 A}{d - t + \\dfrac{t}{K}}\\).\n" +
        "- Gap completely filled (t = d): \\(C = \\dfrac{K\\varepsilon_0 A}{d}\\). A **metal** slab (K = ∞): \\(C = \\dfrac{\\varepsilon_0 A}{d - t}\\).\n" +
        "- **Two slabs** of thicknesses d₁, d₂ and constants K₁, K₂ filling the gap: \\(C = \\dfrac{\\varepsilon_0 A}{\\dfrac{d_1}{K_1} + \\dfrac{d_2}{K_2}}\\).\n" +
        "- **Battery removed, slab put in:** Q stays the same; V, E and the energy fall by K (for a full slab).\n" +
        "- **Battery still connected:** V stays the same; Q and the energy rise by K.",
      formula: {
        label: "Capacitance with a slab in part of the gap",
        latex: "C = \\frac{\\varepsilon_0 A}{d - t + \\dfrac{t}{K}}",
      },
      authoredExample: {
        prompt:
          "An air capacitor has a capacitance of 30 pF with a gap of 6 mm. A slab of thickness 3 mm and K = 3 is put between the plates. Find the new capacitance.",
        steps: [
          "\\(C_0 = \\dfrac{\\varepsilon_0 A}{d}\\), so \\(\\varepsilon_0 A = C_0 d = 30 \\times 6 = 180\\) pF mm.",
          "Effective gap: \\(d - t + \\dfrac{t}{K} = 6 - 3 + 1 = 4\\) mm.",
          "\\(C = \\dfrac{180}{4} = 45\\) pF.",
        ],
        answer: "45 pF",
      },
      selfCheckExample: {
        prompt: "A charged capacitor is disconnected from its battery and a slab of K = 5 fills its gap. What happens to the potential difference?",
        steps: ["Q is fixed and C becomes 5C, so \\(V = \\dfrac{Q}{C}\\) becomes one fifth."],
        answer: "It falls to one fifth",
      },
      practiceSet: [
        { prompt: "A metal sheet of thickness t is put in a gap d. What is the new capacitance?", answer: "ε₀A/(d − t)" },
        { prompt: "With the battery connected, a dielectric is inserted. What happens to the charge?", answer: "It increases K times" },
      ],
      pyqExampleId: "7d5f9709-1150-448f-83e5-86c8458fb45b",
      traps: [
        {
          title: "Forgetting which quantity is fixed",
          body: "Battery off: CHARGE fixed. Battery on: VOLTAGE fixed. Decide this first; every other answer follows from it.",
        },
        {
          title: "t·K instead of t/K",
          body: "The slab behaves like a thinner layer of air, t/K. Writing t × K makes the capacitance fall, which is the wrong way.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppep-combination",
      name: "Capacitors in series and in parallel",
      intuition:
        "In parallel, capacitors share one voltage and their plates act like one bigger plate, so the capacitances add. In series, each carries the same charge and the voltages add, which makes the combination smaller than the smallest one.",
      definition:
        "- **Parallel:** same V across each; charges add. \\(C = C_1 + C_2 + C_3 + \\dots\\)\n" +
        "- **Series:** same Q on each; voltages add. \\(\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2} + \\dfrac{1}{C_3} + \\dots\\) For two, \\(C = \\dfrac{C_1C_2}{C_1 + C_2}\\).\n" +
        "- **Derivation (parallel):** \\(Q = Q_1 + Q_2 + Q_3 = (C_1 + C_2 + C_3)V\\), so \\(C = C_1 + C_2 + C_3\\).\n" +
        "- **Charge on one capacitor:** in series it is the total Q; in parallel it is \\(C_iV\\).\n" +
        "- **Given both totals:** \\(C_1 + C_2 = C_p\\) and \\(C_1C_2 = C_s \\times C_p\\); solve the quadratic.\n" +
        "- **Energy of a network:** \\(U = \\dfrac{1}{2}C_{\\text{eq}}V^2\\).",
      formula: {
        label: "Series and parallel",
        latex: "C_{\\text{parallel}} = C_1 + C_2 + \\dots, \\qquad \\frac{1}{C_{\\text{series}}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots",
      },
      authoredExample: {
        prompt:
          "A 6 μF and a 3 μF capacitor in series are joined in parallel with a 4 μF capacitor, across 12 V. Find the equivalent capacity, the charge on the 6 μF capacitor and the total energy.",
        steps: [
          "Series pair: \\(\\dfrac{6 \\times 3}{6 + 3} = 2\\ \\mu\\text{F}\\).",
          "With 4 μF in parallel: \\(C = 2 + 4 = 6\\ \\mu\\text{F}\\).",
          "The series pair has 12 V across it, so its charge is \\(2 \\times 12 = 24\\ \\mu\\text{C}\\), which is the charge on the 6 μF.",
          "\\(U = \\dfrac{1}{2} \\times 6 \\times 10^{-6} \\times 12^2 = 4.32 \\times 10^{-4}\\) J.",
        ],
        answer: "6 μF; 24 μC; 4.32 × 10⁻⁴ J",
      },
      selfCheckExample: {
        prompt: "Three capacitors of 9 μF each are joined in series. What is the equivalent capacity?",
        steps: ["\\(\\dfrac{1}{C} = \\dfrac{3}{9}\\), so C = 3 μF."],
        answer: "3 μF",
      },
      practiceSet: [
        { prompt: "In which combination do capacitors carry the same charge?", answer: "Series" },
        { prompt: "Two capacitors give 25 μF in parallel and 4 μF in series. Find them.", answer: "20 μF and 5 μF" },
      ],
      pyqExampleId: "04b7cc14-53bf-4ba8-86b6-7661047d7101",
      traps: [
        {
          title: "Resistor rules for capacitors",
          body: "Capacitors ADD in parallel and add as reciprocals in series: the opposite of resistors.",
        },
        {
          title: "Splitting the charge in series",
          body: "Capacitors in series all carry the SAME charge, equal to the total charge. It is the voltage that divides among them.",
        },
      ],
    },
  ],
};
