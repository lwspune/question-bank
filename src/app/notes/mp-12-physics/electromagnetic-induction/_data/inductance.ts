import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EI_INDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Inductance",
  title: "Inductance",
  oneLineDefinition:
    "Self-inductance L links a coil's flux to its own current (NΦ = LI, ε = −L dI/dt) and mutual inductance M links one coil's flux to the current in another (N₁Φ₁ = MI₂); both are measured in henry and depend only on geometry and the core.",
  whyItMatters:
    "5 questions, half of this chapter. The 2023 paper asked what self-inductance is, its expression for a solenoid and the factors it depends on. The 2024 paper asked two differences between self and mutual induction. The 2025 paper asked three: the SI unit of mutual inductance (one word), why sparks fly when a circuit is suddenly broken, and the mutual inductance of two plane circular coils (the last two as OR choices).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppei-self",
      name: "Self-inductance of a long solenoid",
      intuition:
        "A coil makes its own magnetic field, so its own flux depends on its own current. Change the current and the coil's flux changes too, which induces an emf in the very same coil. Self-inductance is the number that tells you how much flux the coil gets for each ampere.",
      definition:
        "- **Self-induction:** an emf is induced in a coil when the current through the SAME coil changes.\n" +
        "- Flux linkage is proportional to current: \\(N\\Phi_B = LI\\). L is the **self-inductance** (coefficient of self-induction). Then \\(\\varepsilon = -L\\dfrac{dI}{dt}\\).\n" +
        "- SI unit **henry** (H); 1 H = 1 Wb A⁻¹ = 1 V s A⁻¹. Inductance is a scalar.\n" +
        "**Derivation for a long solenoid** (length l, area A, n turns per unit length):\n" +
        "- Field inside: \\(B = \\mu_0 nI\\).\n" +
        "- Total turns \\(nl\\), so flux linkage \\(N\\Phi_B = (nl)(\\mu_0 nI)(A)\\).\n" +
        "- \\(L = \\dfrac{N\\Phi_B}{I} = \\mu_0 n^2 Al\\), or with \\(N = nl\\) total turns, \\(L = \\dfrac{\\mu_0 N^2 A}{l}\\).\n" +
        "- With a core of relative permeability \\(\\mu_r\\) (soft iron): \\(L = \\mu_r\\mu_0 n^2 Al\\).\n" +
        "**Factors:** the number of turns (L grows as the square), the area of cross-section, the length, and the permeability of the core. L depends on geometry and the medium, NOT on the current.",
      formula: {
        label: "Self-inductance of a long solenoid",
        latex: "L = \\mu_r\\mu_0 n^2 A l = \\frac{\\mu_r\\mu_0 N^2 A}{l}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "turns per unit length" },
          { symbol: "\\(N\\)", meaning: "total number of turns" },
          { symbol: "\\(\\mu_r\\)", meaning: "relative permeability of the core (1 for air)" },
        ],
      },
      authoredExample: {
        prompt:
          "An air-cored solenoid 30 cm long has 600 turns and a cross-sectional area of 2 cm². Find its self-inductance. What does it become if a soft iron core of relative permeability 500 fills it?",
        steps: [
          "Given: \\(l = 0.3\\ \\text{m}\\), \\(N = 600\\), \\(A = 2 \\times 10^{-4}\\ \\text{m}^2\\), \\(\\mu_0 = 4\\pi \\times 10^{-7}\\ \\text{T m A}^{-1}\\).",
          "Formula: \\(L = \\dfrac{\\mu_0 N^2 A}{l}\\).",
          "Substitution: \\(L = \\dfrac{4\\pi \\times 10^{-7} \\times 3.6 \\times 10^{5} \\times 2 \\times 10^{-4}}{0.3} \\approx 3.0 \\times 10^{-4}\\ \\text{H}\\).",
          "With the core: \\(L' = \\mu_r L = 500 \\times 3.0 \\times 10^{-4} \\approx 0.15\\ \\text{H}\\).",
        ],
        answer: "About 0.30 mH in air; about 0.15 H with the iron core",
      },
      selfCheckExample: {
        prompt:
          "A solenoid has a self-inductance of 2 mH. Its number of turns is halved, keeping its length and area the same. Find the new self-inductance.",
        steps: [
          "\\(L \\propto N^2\\), so halving N makes L one quarter.",
          "\\(L' = \\dfrac{2}{4} = 0.5\\ \\text{mH}\\).",
        ],
        answer: "0.5 mH",
      },
      practiceSet: [
        { prompt: "Does the self-inductance of a coil change if the current through it is doubled?", answer: "No. L depends only on the coil's geometry and core" },
        { prompt: "Write the SI unit of self-inductance and express it in weber and ampere.", answer: "Henry; 1 H = 1 Wb A⁻¹" },
        { prompt: "Why does a soft iron core increase the self-inductance of a solenoid?", answer: "It has a high relative permeability, and L is multiplied by μᵣ" },
      ],
      pyqExampleId: "f6e7aa7a-b55b-4dea-9fe6-2ca98d59bfb7",
      traps: [
        {
          title: "n and N mixed up",
          body: "\\(\\mu_0 n^2 Al\\) uses n, turns per METRE. With N, the total turns, it is \\(\\mu_0 N^2 A/l\\). Mixing the two puts l in the wrong place.",
        },
        {
          title: "L proportional to N",
          body: "Both the field and the number of linked turns grow with the turns, so L grows as \\(N^2\\). Doubling the turns makes L four times.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppei-backemf",
      name: "Back emf and the spark at a switch",
      intuition:
        "Self-inductance behaves like mass. A heavy cart resists being started and resists being stopped; a coil resists its current being started and stopped. Stop the current suddenly and the coil fights back with a large emf, big enough to jump across the gap of the switch as a spark.",
      definition:
        "- The self-induced emf \\(\\varepsilon = -L\\dfrac{dI}{dt}\\) always opposes any change (increase or decrease) of the current. It is called the **back emf**.\n" +
        "- L plays the role of **inertia**: it is the electromagnetic analogue of mass in mechanics.\n" +
        "- Work done against the back emf to build up a current I is stored as magnetic energy: \\(U = \\dfrac{1}{2}LI^2\\) (compare \\(\\dfrac{1}{2}mv^2\\)).\n" +
        "**Why a spark when a circuit is suddenly broken:**\n" +
        "- The current falls to zero in a very short time, so \\(\\dfrac{dI}{dt}\\) is very large.\n" +
        "- The back emf \\(L\\dfrac{dI}{dt}\\) is then very large, and it tries to keep the current flowing (Lenz's law).\n" +
        "- This high emf across the small gap of the switch makes the air there conduct, and the current jumps the gap as a spark.",
      formula: {
        label: "Back emf and stored energy",
        latex: "\\varepsilon = -L\\frac{dI}{dt}, \\qquad U = \\frac{1}{2}LI^2",
      },
      authoredExample: {
        prompt:
          "A current of 4 A in a coil of self-inductance 0.5 H is switched off and falls to zero in 0.01 s. Find the average emf induced in the coil.",
        steps: [
          "Given: \\(L = 0.5\\ \\text{H}\\), \\(\\Delta I = 0 - 4 = -4\\ \\text{A}\\), \\(\\Delta t = 0.01\\ \\text{s}\\).",
          "Formula: \\(\\varepsilon = -L\\dfrac{\\Delta I}{\\Delta t}\\).",
          "Substitution: \\(\\varepsilon = -0.5 \\times \\dfrac{-4}{0.01} = 200\\ \\text{V}\\).",
          "The emf is positive: it acts to keep the falling current going.",
        ],
        answer: "200 V",
      },
      selfCheckExample: {
        prompt:
          "The current in a coil rises at 80 A/s and the back emf across the coil is 12 V. Find the self-inductance of the coil.",
        steps: ["\\(L = \\dfrac{|\\varepsilon|}{dI/dt} = \\dfrac{12}{80} = 0.15\\ \\text{H}\\)."],
        answer: "0.15 H",
      },
      practiceSet: [
        { prompt: "Find the energy stored in a coil of self-inductance 0.2 H carrying a current of 3 A.", answer: "U = ½ × 0.2 × 9 = 0.9 J" },
        { prompt: "Why is self-inductance called the electrical inertia of a coil?", answer: "It opposes both the growth and the decay of current, as mass opposes a change of motion" },
      ],
      pyqExampleId: "15df6b37-01e6-4f80-bdd1-e8bcf1a87bb9",
      traps: [
        {
          title: "Back emf opposes the current",
          body: "It opposes the CHANGE of current. When a circuit is switched off, the back emf acts in the same direction as the current, trying to keep it flowing.",
        },
        {
          title: "Spark blamed on the size of the current",
          body: "The spark comes from the very large rate of change \\(dI/dt\\) at the moment of breaking, not simply from a large current. Write \\(\\varepsilon = -L\\,dI/dt\\) in the reason.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppei-mutual",
      name: "Mutual inductance of two coils",
      intuition:
        "Put a small coil at the centre of a big one. A current in the big coil sends field through the small one. Change that current and the small coil feels a changing flux, so an emf appears in it, with no wire joining the two. Mutual inductance measures how strongly the two coils share flux.",
      definition:
        "- **Mutual induction:** an emf is induced in a coil when the current in a NEIGHBOURING coil changes.\n" +
        "- \\(N_1\\Phi_1 = M_{12}I_2\\), and \\(\\varepsilon_1 = -M_{12}\\dfrac{dI_2}{dt}\\). Also \\(M_{12} = M_{21} = M\\). Unit **henry**.\n" +
        "**Derivation: two plane circular coils** (coaxial, centres together; small coil radius \\(r_1\\), \\(N_1\\) turns; large coil radius \\(r_2\\), \\(N_2\\) turns; \\(r_1 \\ll r_2\\)):\n" +
        "- Let a current \\(I_2\\) flow in the large coil. Field at its centre: \\(B_2 = \\dfrac{\\mu_0 N_2 I_2}{2r_2}\\).\n" +
        "- The small coil is so small that \\(B_2\\) is nearly uniform over its area \\(\\pi r_1^2\\).\n" +
        "- Flux linkage of the small coil: \\(N_1\\Phi_1 = N_1 (\\pi r_1^2) B_2 = \\dfrac{\\mu_0 N_1 N_2 \\pi r_1^2}{2r_2} I_2\\).\n" +
        "- Comparing with \\(N_1\\Phi_1 = MI_2\\): \\(M = \\dfrac{\\mu_0 N_1 N_2 \\pi r_1^2}{2r_2}\\).\n" +
        "- M depends on the turns, the sizes, the **separation** and **relative orientation** of the coils, and the medium (a core multiplies it by \\(\\mu_r\\)).\n" +
        "- For two long coaxial solenoids (inner radius \\(r_1\\), common length l): \\(M = \\mu_0 n_1 n_2 \\pi r_1^2 l\\).",
      formula: {
        label: "Mutual inductance of a small coil at the centre of a large coil",
        latex: "M = \\frac{\\mu_0 N_1 N_2 \\pi r_1^2}{2 r_2}, \\qquad \\varepsilon_1 = -M\\frac{dI_2}{dt}",
        symbols: [
          { symbol: "\\(r_1\\)", meaning: "radius of the small coil" },
          { symbol: "\\(r_2\\)", meaning: "radius of the large coil" },
          { symbol: "\\(N_1, N_2\\)", meaning: "turns of the small and large coils" },
        ],
      },
      authoredExample: {
        prompt:
          "A small coil of 50 turns and radius 1 cm sits at the centre of a coaxial coil of 200 turns and radius 20 cm. Find their mutual inductance.",
        steps: [
          "Given: \\(N_1 = 50\\), \\(r_1 = 0.01\\ \\text{m}\\), \\(N_2 = 200\\), \\(r_2 = 0.2\\ \\text{m}\\).",
          "Formula: \\(M = \\dfrac{\\mu_0 N_1 N_2 \\pi r_1^2}{2 r_2}\\).",
          "Substitution: \\(M = \\dfrac{4\\pi \\times 10^{-7} \\times 50 \\times 200 \\times \\pi \\times 10^{-4}}{2 \\times 0.2} \\approx 9.9 \\times 10^{-6}\\ \\text{H}\\).",
        ],
        answer: "About 9.9 μH",
      },
      selfCheckExample: {
        prompt:
          "Two coils have a mutual inductance of 0.3 H. The current in the first rises from 2 A to 8 A in 0.05 s. Find the emf induced in the second coil.",
        steps: ["\\(|\\varepsilon_2| = M\\dfrac{\\Delta I_1}{\\Delta t} = 0.3 \\times \\dfrac{6}{0.05} = 36\\ \\text{V}\\)."],
        answer: "36 V",
      },
      practiceSet: [
        { prompt: "Two coils are moved farther apart. What happens to their mutual inductance?", answer: "It decreases" },
        { prompt: "Is the mutual inductance of coil 1 with respect to coil 2 equal to that of coil 2 with respect to coil 1?", answer: "Yes, M₁₂ = M₂₁" },
      ],
      pyqExampleId: "79423a77-bddc-41c8-a027-0c3500a83e76",
      traps: [
        {
          title: "Radii in the wrong places",
          body: "The FIELD comes from the large coil, so \\(2r_2\\) is in the denominator. The AREA is the small coil's, so \\(\\pi r_1^2\\) is on top.",
        },
        {
          title: "Unit of M written as weber",
          body: "Weber is the unit of flux. Mutual inductance, like self-inductance, is in henry.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppei-compare",
      name: "Self induction and mutual induction compared",
      intuition:
        "Both are the same effect: a changing current changes a flux, and the changing flux induces an emf. The only question is whose flux. In self induction the coil feels its own change; in mutual induction a second coil feels the first coil's change.",
      definition:
        "- A 'write two differences' answer needs each point to cover BOTH sides.\n" +
        "- Both are measured in henry and both depend only on geometry and the medium.",
      table: {
        columns: ["Point", "Self induction", "Mutual induction"],
        rows: [
          { cells: ["Where the emf appears", "In the same coil whose current changes", "In a neighbouring coil"], pyqExampleId: "c576978f-f2ce-4ee5-a696-684f8f61ed31", noteAmber: "Board 2024 asked: write two differences between self and mutual induction." },
          { cells: ["Coils needed", "One coil", "Two coils"] },
          { cells: ["Constant", "Self-inductance L", "Mutual inductance M"] },
          { cells: ["Flux relation", "\\(N\\Phi_B = LI\\)", "\\(N_1\\Phi_1 = MI_2\\)"] },
          { cells: ["Induced emf", "\\(\\varepsilon = -L\\,dI/dt\\)", "\\(\\varepsilon_1 = -M\\,dI_2/dt\\)"] },
        ],
      },
      practiceSet: [
        { prompt: "In which kind of induction does a change of current in one coil induce an emf in another coil?", answer: "Mutual induction" },
        { prompt: "Name the constant that measures self induction and write its unit.", answer: "Self-inductance L, in henry" },
      ],
      pyqExampleId: "c576978f-f2ce-4ee5-a696-684f8f61ed31",
      traps: [
        {
          title: "One-sided differences",
          body: "Writing only 'self induction needs one coil' earns half a point. Write the matching fact for mutual induction (two coils) in the same line or table row.",
        },
      ],
    },
  ],
};
