import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_AT_BOHR_NOTE: SubtopicNote = {
  subtopicName: "Bohr Model of the Hydrogen Atom",
  title: "Bohr's Model of the Hydrogen Atom",
  oneLineDefinition:
    "Bohr allowed only orbits with mvr = nh/2π; in them the radius grows as n², the speed falls as 1/n, and the energy is Eₙ = −13.6/n² eV, with kinetic energy +13.6/n² and potential energy −27.2/n².",
  whyItMatters:
    "27 questions, from every year from 2023 to 2026, nine of them in 2023. Eleven use the energy levels: ionisation energy and potential, the energy of He⁺, kinetic and potential energy in the ground state, the photon that raises hydrogen to n = 4 or the highest level a 12.09 eV photon reaches, and the energy formula derived (2025). The postulates were asked seven times (2023 twice, 2024, 2025, three times in 2026), often with an energy level diagram or how Bohr mended Rutherford's model. Angular momentum came seven times, including the same MCQ on the step between successive orbits in 2023, 2025 and 2026. Proofs that r ∝ n² (2025) and T ∝ n³ (2023) complete the set.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppat-postulates",
      name: "Bohr's postulates",
      intuition:
        "Bohr kept Rutherford's nucleus and simply forbade most orbits. In the few he allowed, the electron does not radiate. Light comes out only when it jumps between them. Three rules, and both of Rutherford's failures disappear.",
      definition:
        "Bohr's model of the hydrogen atom rests on three postulates. Write them in this order, each with its equation, and add the energy level diagram when the question asks for lines.",
      table: {
        columns: ["Postulate", "Statement", "Equation"],
        rows: [
          { cells: ["1. Circular orbits", "The electron revolves in circular orbits; the Coulomb attraction gives the centripetal force", "mv²/r = (1/4πε₀) e²/r²"], pyqExampleId: "54a5c5b0-ae5a-4ec3-9d3c-71b4e7331b27" },
          { cells: ["2. Quantum condition", "Only orbits in which the angular momentum is a whole multiple of h/2π are allowed; in these stationary orbits the electron does not radiate", "mvr = nh/2π"] },
          { cells: ["3. Frequency condition", "Radiation is emitted or absorbed only when the electron jumps from one orbit to another", "hν = E₂ − E₁"], pyqExampleId: "e5ab589d-f026-4da1-9e6d-f93b5c8f36b5" },
          { cells: ["Stability (fixes Rutherford)", "No radiation in a stationary orbit, so the atom does not collapse", "From postulate 2"] },
          { cells: ["Line spectrum (fixes Rutherford)", "Only definite jumps, so only definite frequencies", "From postulate 3"] },
          { cells: ["Lines between n = 1 and n = 3", "Emission: 3 lines (3→2, 3→1, 2→1); absorption from the ground state: 2 lines (1→2, 1→3)", "n(n − 1)/2 and n − 1"] },
        ],
      },
      practiceSet: [
        { prompt: "Write Bohr's quantum condition.", answer: "mvr = nh/2π" },
        { prompt: "Which postulate explains the stability of the atom?", answer: "Electrons in stationary orbits do not radiate energy" },
      ],
      pyqExampleId: "54a5c5b0-ae5a-4ec3-9d3c-71b4e7331b27",
      traps: [
        {
          title: "Radiation in an orbit",
          body: "In Bohr's model an electron radiates only while JUMPING between orbits, never while it stays in one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppat-angular-momentum",
      name: "Angular momentum in Bohr orbits",
      intuition:
        "The quantum condition says angular momentum comes in steps of h/2π, like a staircase with fixed risers. So each orbit has one more step than the one below, and the first orbit has just one.",
      definition:
        "- \\(L = mvr = \\dfrac{nh}{2\\pi}\\), with h/2π = 1.05 × 10⁻³⁴ J s.\n" +
        "- **Smallest** (n = 1): h/2π = 1.05 × 10⁻³⁴ J s. Second orbit: h/π = 2.1 × 10⁻³⁴ J s.\n" +
        "- **Step between successive orbits:** h/2π, the same everywhere.\n" +
        "- **From an energy:** find n from Eₙ = −13.6/n² eV, then L = nh/2π.",
      formula: {
        label: "Quantised angular momentum",
        latex: "L = mvr = \\frac{nh}{2\\pi}, \\qquad L_{n+1} - L_n = \\frac{h}{2\\pi}",
      },
      authoredExample: {
        prompt: "An electron in hydrogen has energy −1.51 eV. Find its angular momentum.",
        steps: [
          "\\(n^2 = \\dfrac{13.6}{1.51} = 9\\), so n = 3.",
          "\\(L = \\dfrac{3h}{2\\pi} = 3 \\times 1.05 \\times 10^{-34} = 3.15 \\times 10^{-34}\\) J s.",
        ],
        answer: "3.15 × 10⁻³⁴ J s",
      },
      selfCheckExample: {
        prompt: "What is the least angular momentum an electron in hydrogen can have?",
        steps: ["n = 1."],
        answer: "h/2π, about 1.05 × 10⁻³⁴ J s",
      },
      practiceSet: [
        { prompt: "Find the angular momentum in the fourth orbit.", answer: "2h/π, about 4.2 × 10⁻³⁴ J s" },
      ],
      pyqExampleId: "9f94a87e-e68b-4991-a0fd-b07d2b09d128",
      traps: [
        {
          title: "Step of h",
          body: "The step between orbits is h/2π, not h and not h/π.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppat-radius-speed",
      name: "Radius, speed and period of an orbit",
      intuition:
        "Two equations hold together in every orbit: the Coulomb pull equals the centripetal force, and mvr is a step multiple. Solve them and the orbits spread out as n², the electron slows as 1/n, and one lap takes n³ times as long.",
      definition:
        "- From mv²/r = ke²/r² and mvr = nh/2π: \\(r_n = \\dfrac{\\varepsilon_0 n^2 h^2}{\\pi m e^2} = 0.53\\,n^2\\) Å (for hydrogen), so **r ∝ n²**.\n" +
        "- \\(v_n = \\dfrac{e^2}{2\\varepsilon_0 n h} = \\dfrac{2.19 \\times 10^6}{n}\\) m/s, so **v ∝ 1/n**.\n" +
        "- Period \\(T = \\dfrac{2\\pi r}{v}\\) ∝ n²/(1/n), so **T ∝ n³**.\n" +
        "- For a nucleus of charge Ze: r ∝ n²/Z, v ∝ Z/n.",
      formula: {
        label: "Bohr orbit",
        latex: "r_n = 0.53\\,\\frac{n^2}{Z}\\ \\text{Å}, \\qquad v_n = \\frac{2.19 \\times 10^6\\,Z}{n}\\ \\text{m/s}, \\qquad T \\propto n^3",
      },
      authoredExample: {
        prompt: "Find the radius of the third orbit of hydrogen, and the ratio of the periods of the electron in the second and first orbits.",
        steps: [
          "\\(r_3 = 0.53 \\times 9 = 4.77\\) Å.",
          "\\(\\dfrac{T_2}{T_1} = \\left(\\dfrac{2}{1}\\right)^3 = 8\\).",
        ],
        answer: "4.77 Å; 8 : 1",
      },
      selfCheckExample: {
        prompt: "How does the speed of the electron in the second orbit compare with that in the first?",
        steps: ["v ∝ 1/n."],
        answer: "Half",
      },
      practiceSet: [
        { prompt: "The radius of the first orbit is r. What is the radius of the fourth?", answer: "16r" },
      ],
      pyqExampleId: "aafe32b5-4fb9-456f-af27-21ccf4add9ba",
      traps: [
        {
          title: "Radius proportional to n",
          body: "The radius grows as n SQUARED: the third orbit is 9 times, not 3 times, the first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppat-energy",
      name: "Energy levels, ionisation and excitation",
      intuition:
        "The electron's kinetic energy is positive, its potential energy negative and twice as big, so the total is negative: the electron is bound. The energy needed to set it free is that total with the sign changed, 13.6 eV from the ground state and less from higher ones.",
      definition:
        "- \\(E_n = -\\dfrac{13.6\\,Z^2}{n^2}\\) eV; levels: −13.6, −3.4, −1.51, −0.85, … 0 eV.\n" +
        "- **Kinetic energy** K = −Eₙ; **potential energy** U = 2Eₙ; so E = K + U = −K. In terms of r: \\(K = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{e^2}{2r}\\), \\(E = -\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{e^2}{2r}\\), so E ∝ −1/r.\n" +
        "- **Binding (ionisation) energy** from level n = +13.6/n² eV; **ionisation potential** is the same number in volts.\n" +
        "- **Excitation:** a photon of energy Eₘ − Eₙ lifts the atom from n to m; it must match a gap exactly.\n" +
        "- For He⁺ (Z = 2), every energy is 4 times that of hydrogen.",
      formula: {
        label: "Energy in the n-th orbit",
        latex: "E_n = -\\frac{13.6\\,Z^2}{n^2}\\ \\text{eV}, \\qquad K = -E_n, \\qquad U = 2E_n",
      },
      authoredExample: {
        prompt: "A hydrogen atom in its ground state absorbs a photon of 10.2 eV. Find the level it reaches and the frequency of the photon.",
        steps: [
          "\\(E = -13.6 + 10.2 = -3.4\\) eV, so \\(n^2 = 4\\), n = 2.",
          "\\(\\nu = \\dfrac{10.2 \\times 1.6 \\times 10^{-19}}{6.63 \\times 10^{-34}} \\approx 2.46 \\times 10^{15}\\) Hz.",
        ],
        answer: "n = 2; about 2.46 × 10¹⁵ Hz",
      },
      selfCheckExample: {
        prompt: "In the third orbit of hydrogen, find the kinetic and potential energy of the electron.",
        steps: ["E₃ = −1.51 eV; K = −E, U = 2E."],
        answer: "K = 1.51 eV, U = −3.02 eV",
      },
      practiceSet: [
        { prompt: "Find the energy of Li²⁺ (Z = 3) in its ground state.", answer: "−122.4 eV" },
        { prompt: "What is the ionisation energy of a hydrogen electron in n = 3?", answer: "1.51 eV" },
      ],
      pyqExampleId: "162dffa7-04b2-4762-a536-a994b48b00e9",
      traps: [
        {
          title: "Positive total energy",
          body: "The total energy of a bound electron is NEGATIVE; only its kinetic energy is positive. Ionisation energy is the total with the sign removed.",
        },
      ],
    },
  ],
};
