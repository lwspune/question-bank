import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_EW_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Displacement Current and Electromagnetic Waves",
  title: "Displacement Current and Electromagnetic Waves",
  oneLineDefinition:
    "Maxwell's displacement current and his four equations, how the electric and magnetic fields of a wave are related, its speed in vacuum and in a medium, and the energy and momentum it carries.",
  whyItMatters:
    "This page has 11 questions, four of them in 2023 and four in 2026. Three are on displacement current: what causes it, when it equals conduction current, and matching Maxwell's equations to their names. Five are on the wave itself: B from E, E₀/B₀, the speed in a medium, which physicist did what, and a set of statements. Three are on energy: the ratio of energy densities, the momentum given to a mirror, and B₀ from a laser's intensity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpew-displacement",
      name: "Displacement current and Maxwell's equations",
      intuition:
        "While a capacitor charges, current flows in the wires but no charge crosses the gap. Maxwell saw that a changing electric field in the gap acts just like a current, making a magnetic field round it. This displacement current carries the circuit's current across the gap, and with it the four equations predict light.",
      definition:
        "- **Displacement current**: \\(i_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt}\\), from a changing ELECTRIC flux; no charge moves.\n" +
        "- In a charging capacitor \\(i_d\\) in the gap equals the conduction current in the wires at every instant, for an AC or a (charging) DC source.\n" +
        "- Once a capacitor is fully charged on DC, nothing changes: \\(i_d = 0\\).\n" +
        "- **Gauss's law** (electricity): \\(\\oint \\vec E \\cdot d\\vec A = Q/\\varepsilon_0\\), charge is the source of electric field.\n" +
        "- **Gauss's law for magnetism**: \\(\\oint \\vec B \\cdot d\\vec A = 0\\), there are no magnetic monopoles.\n" +
        "- **Faraday's law**: \\(\\oint \\vec E \\cdot d\\vec l = -d\\Phi_B/dt\\), a changing magnetic flux makes an electric field.\n" +
        "- **Ampere-Maxwell law**: \\(\\oint \\vec B \\cdot d\\vec l = \\mu_0 i_c + \\mu_0\\varepsilon_0\\, d\\Phi_E/dt\\), currents and changing electric flux make a magnetic field.",
      formula: {
        label: "Displacement current",
        latex: "i_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}, \\qquad \\oint \\vec B \\cdot d\\vec l = \\mu_0(i_c + i_d)",
      },
      authoredExample: {
        prompt: "The electric flux between the plates of a charging capacitor rises at \\(2 \\times 10^{11}\\) V m/s. Find the displacement current.",
        steps: ["\\(i_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt} = 8.85 \\times 10^{-12} \\times 2 \\times 10^{11} = 1.77\\ \\text{A}\\)."],
        answer: "1.77 A",
      },
      selfCheckExample: {
        prompt: "A capacitor is charging, with 2 A in the connecting wires. What is the displacement current between its plates?",
        steps: ["The displacement current in the gap equals the conduction current in the wires."],
        answer: "2 A",
      },
      practiceSet: [
        { prompt: "Which of Maxwell's equations says there are no magnetic monopoles?", answer: "Gauss's law for magnetism, ∮B·dA = 0" },
        { prompt: "What is the displacement current in a capacitor fully charged on DC?", answer: "Zero" },
        { prompt: "Who introduced the idea of displacement current?", answer: "James Clerk Maxwell" },
      ],
      pyqExampleId: "bfde2635-3fc7-45d7-a446-590afb2ef929",
      traps: [
        {
          title: "Changing ELECTRIC field, no moving charge",
          body: "Displacement current is \\(\\varepsilon_0\\,d\\Phi_E/dt\\). Options with moving charges, or with a changing MAGNETIC flux, describe something else.",
        },
        {
          title: "Two Gauss's laws, two Ampere terms",
          body: "\\(\\oint \\vec E \\cdot d\\vec A\\) gives \\(Q/\\varepsilon_0\\), \\(\\oint \\vec B \\cdot d\\vec A\\) gives 0. The law with both a current and a \\(d\\Phi_E/dt\\) term is the Ampere-Maxwell law; Faraday's law has the minus sign and \\(\\Phi_B\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpew-wave",
      name: "The electromagnetic wave: fields and speed",
      intuition:
        "An EM wave is an electric and a magnetic field oscillating together, at right angles to each other and to the direction the wave moves, each one regenerating the other. In vacuum all of them, from radio to gamma rays, travel at the same speed c. In a medium they slow down.",
      definition:
        "- Transverse: \\(\\vec E \\perp \\vec B \\perp\\) direction of travel, which is along \\(\\vec E \\times \\vec B\\).\n" +
        "- \\(\\dfrac{E_0}{B_0} = c = \\dfrac{\\omega}{k}\\), and at every instant \\(E = cB\\).\n" +
        "- In vacuum \\(c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3 \\times 10^{8}\\) m/s for every frequency.\n" +
        "- In a medium \\(v = \\dfrac{c}{\\sqrt{\\mu_r\\varepsilon_r}}\\); refractive index \\(n = \\sqrt{\\mu_r\\varepsilon_r}\\).\n" +
        "- Any ACCELERATED charge radiates EM waves, including one moving in a circle; a charge at steady speed does not.\n" +
        "- History: Maxwell (displacement current, the theory), Hertz (first made and detected EM waves), J.C. Bose (short, millimetre waves), Marconi (sent them over long distances).",
      formula: {
        label: "Wave relations",
        latex: "\\frac{E_0}{B_0} = c = \\frac{\\omega}{k} = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}, \\qquad v = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}}",
      },
      authoredExample: {
        prompt: "A wave travels along +z, and at one point \\(\\vec E = 6\\hat i\\) V/m. Find \\(\\vec B\\) there.",
        steps: [
          "\\(B = \\dfrac{E}{c} = \\dfrac{6}{3 \\times 10^{8}} = 2 \\times 10^{-8}\\ \\text{T}\\).",
          "Travel along \\(\\vec E \\times \\vec B = \\hat k\\); since \\(\\hat i \\times \\hat j = \\hat k\\), B is along \\(\\hat j\\).",
        ],
        answer: "\\(2 \\times 10^{-8}\\hat j\\) T",
      },
      selfCheckExample: {
        prompt: "Light travels in a non-magnetic medium (μ_r = 1) of relative permittivity 4. Find its speed.",
        steps: ["\\(v = \\dfrac{c}{\\sqrt{1 \\times 4}} = 1.5 \\times 10^{8}\\ \\text{m/s}\\)."],
        answer: "\\(1.5 \\times 10^{8}\\) m/s",
      },
      practiceSet: [
        { prompt: "Do X-rays and radio waves travel at the same speed in vacuum?", answer: "Yes, both at c" },
        { prompt: "Who first produced and detected electromagnetic waves?", answer: "Heinrich Hertz" },
        { prompt: "Does a charge moving at constant velocity radiate EM waves?", answer: "No; only an accelerated charge does" },
        { prompt: "Are EM waves longitudinal or transverse?", answer: "Transverse" },
      ],
      pyqExampleId: "92f835ca-5bfe-4af6-bd92-0aa50f98ef67",
      traps: [
        {
          title: "B is E divided by c",
          body: "\\(B = E/c\\), a very small number in tesla. An option with B equal to E, or along the same axis as E, is wrong.",
        },
        {
          title: "Direction from E × B",
          body: "The wave moves along \\(\\vec E \\times \\vec B\\), so B is the axis that completes the right-handed set with E and the direction of travel.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpew-energy",
      name: "Energy, intensity and momentum of an EM wave",
      intuition:
        "An EM wave carries energy, shared equally between its electric and magnetic fields, and it carries momentum too, so light pushes on what it hits. A mirror sends it straight back, doubling the push.",
      definition:
        "- Energy densities \\(u_E = \\tfrac12\\varepsilon_0E^{2}\\) and \\(u_B = \\dfrac{B^{2}}{2\\mu_0}\\) are EQUAL, ratio 1 : 1.\n" +
        "- Intensity (power per area): \\(I = \\tfrac12 c\\varepsilon_0 E_0^{2} = \\dfrac{cB_0^{2}}{2\\mu_0}\\).\n" +
        "- Momentum of energy U: \\(p = \\dfrac{U}{c}\\). Absorbed fully: transfers \\(\\dfrac{U}{c}\\). Reflected fully: transfers \\(\\dfrac{2U}{c}\\).\n" +
        "- Radiation pressure on a perfect absorber: \\(\\dfrac{I}{c}\\); on a perfect reflector: \\(\\dfrac{2I}{c}\\).",
      formula: {
        label: "Energy and momentum",
        latex: "I = \\frac{1}{2}c\\varepsilon_0E_0^{2}, \\qquad p = \\frac{U}{c} \\ \\text{(absorbed)}, \\ \\frac{2U}{c} \\ \\text{(reflected)}",
      },
      authoredExample: {
        prompt: "A pulse of light carrying 30 J is fully absorbed by a black surface. What momentum does it give the surface?",
        steps: ["\\(p = \\dfrac{U}{c} = \\dfrac{30}{3 \\times 10^{8}} = 10^{-7}\\ \\text{kg m/s}\\)."],
        answer: "\\(10^{-7}\\) kg m/s",
      },
      selfCheckExample: {
        prompt: "In an EM wave E₀ = 300 V/m. Find B₀.",
        steps: ["\\(B_0 = \\dfrac{E_0}{c} = \\dfrac{300}{3 \\times 10^{8}} = 10^{-6}\\ \\text{T}\\)."],
        answer: "\\(10^{-6}\\) T",
      },
      practiceSet: [
        { prompt: "What is the ratio of the electric to the magnetic energy density in an EM wave?", answer: "1 : 1" },
        { prompt: "Does light push harder on a mirror or on a black surface?", answer: "A mirror, twice as hard" },
        { prompt: "The field amplitude of a wave is doubled. What happens to its intensity?", answer: "It becomes 4 times" },
      ],
      pyqExampleId: "1c8ea206-6b21-478a-9df1-22a72bcf94ba",
      traps: [
        {
          title: "A mirror doubles the momentum transfer",
          body: "Reflected radiation reverses its momentum, so the surface receives 2U/c. U/c is for a perfect absorber.",
        },
        {
          title: "Energy densities are equal, fields are not",
          body: "E is c times B, yet the energy densities match because of ε₀ and μ₀. The ratio of energy densities is 1 : 1, not c or c².",
        },
      ],
    },
  ],
};
