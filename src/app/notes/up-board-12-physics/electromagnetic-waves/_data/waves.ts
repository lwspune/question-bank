import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EW_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Waves and their Properties",
  title: "Electromagnetic Waves and their Properties",
  oneLineDefinition:
    "Electromagnetic waves are electric and magnetic fields oscillating in step, at right angles to each other and to the motion, made by accelerating charges and travelling through vacuum at c = E₀/B₀ = 1/√(μ₀ε₀).",
  whyItMatters:
    "34 questions, from every year from 2023 to 2026, the biggest page of the chapter. Twelve ask what electromagnetic waves are and their properties, often with a diagram of E and B (three in each of 2023, 2025 and 2026, and an MCQ each on their source, their transverse nature and the plane of polarisation). Eleven give the equation of a wave: write B from E or E from B (2023, 2024, twice in 2025, twice in 2026), find the refractive index from it (2023, 2024), find B₀ and λ from E₀ and ν (twice in 2025), or the force on an electron (2023). The rest: E₀ from B₀ (2023, 2024, 2026), the unit of 1/μ₀ε₀ (2023, 2026), what 1/√(ε₀μ₀) is (2024), E₀k = B₀ω (2024), the phase between E and B (2025), how a free electron moves (2025), the direction of travel (2023), and the energy in a cylinder of the wave (2023).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppew-properties",
      name: "What electromagnetic waves are and their properties",
      intuition:
        "Shake a charge and you disturb the field around it. The changing electric field makes a magnetic field, which in turn makes an electric field, and the pair race away through empty space carrying energy. Light, radio and X-rays are all this one thing at different frequencies.",
      definition:
        "**Electromagnetic waves** are waves of oscillating electric and magnetic fields, produced by **accelerating** (oscillating) charges. A charge at rest or moving steadily does not radiate.\n" +
        "- **Diagram:** draw the wave travelling along x, E oscillating along y and B along z, both sine curves in the same phase.\n" +
        "- The table lists the properties boards ask for; any four make a full answer.",
      table: {
        columns: ["Property", "What it says"],
        rows: [
          { cells: ["Transverse", "E and B are at right angles to each other and to the direction of travel; no field points along the motion"], pyqExampleId: "1c7ace71-fcab-4225-8f16-b5e2ae25e51b" },
          { cells: ["Same phase", "E and B reach their peaks and zeros together (phase difference zero)"] },
          { cells: ["No medium needed", "They travel through vacuum, all at the same speed c, 3 × 10⁸ m/s"] },
          { cells: ["Direction of travel", "Along E × B"] },
          { cells: ["Energy and momentum", "They carry both, and press on a surface they fall on"] },
          { cells: ["Uncharged", "Electric and magnetic fields do not bend them"] },
          { cells: ["Polarisation", "Being transverse, they can be polarised; the direction of travel lies in the plane of polarisation"] },
          { cells: ["Effect on a free electron", "It is pushed mainly along E, since the electric force far exceeds the magnetic one"] },
        ],
      },
      practiceSet: [
        { prompt: "What produces electromagnetic waves?", answer: "Accelerating charges" },
        { prompt: "Are electromagnetic waves longitudinal or transverse?", answer: "Transverse" },
        { prompt: "Write two properties of electromagnetic waves.", answer: "They need no medium, and E and B are perpendicular to each other and to the direction of travel" },
      ],
      pyqExampleId: "1c7ace71-fcab-4225-8f16-b5e2ae25e51b",
      traps: [
        {
          title: "Charge moving steadily",
          body: "Only an ACCELERATING charge radiates. A charge at rest or at constant velocity makes no electromagnetic wave.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppew-transverse",
      name: "The fields and the speed of the wave",
      intuition:
        "The electric and magnetic parts of the wave are locked together: fix one and the other follows. Their ratio is the speed of light, which is why a magnetic field of a few hundred nanotesla goes with an electric field of over a hundred volts per metre.",
      definition:
        "- **Ratio of amplitudes:** \\(\\dfrac{E_0}{B_0} = c\\), and at every instant \\(E = cB\\).\n" +
        "- **Speed in vacuum:** \\(c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3 \\times 10^8\\) m/s; so \\(\\dfrac{1}{\\mu_0\\varepsilon_0}\\) has the unit m²/s².\n" +
        "- **In a medium:** \\(v = \\dfrac{1}{\\sqrt{\\mu\\varepsilon}}\\), and the refractive index \\(n = \\dfrac{c}{v}\\).\n" +
        "- From \\(E = E_0\\sin(kx - \\omega t)\\), \\(B = B_0\\sin(kx - \\omega t)\\) and \\(c = \\dfrac{\\omega}{k}\\): \\(E_0 k = B_0\\omega\\).\n" +
        "- **Direction of travel:** along \\(\\vec{E} \\times \\vec{B}\\). E along y and B along z means travel along +x.",
      formula: {
        label: "Fields and speed",
        latex: "\\frac{E_0}{B_0} = c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}, \\qquad c = \\frac{\\omega}{k}, \\qquad E_0 k = B_0\\omega",
      },
      authoredExample: {
        prompt: "The magnetic field amplitude of a wave in vacuum is 200 nT. Find its electric field amplitude.",
        steps: ["\\(E_0 = cB_0 = 3 \\times 10^8 \\times 200 \\times 10^{-9} = 60\\) V/m."],
        answer: "60 V/m",
      },
      selfCheckExample: {
        prompt: "What is the unit of \\(\\dfrac{1}{\\mu_0\\varepsilon_0}\\)?",
        steps: ["It equals c², so its unit is (m/s)²."],
        answer: "m²/s² (m² s⁻²)",
      },
      practiceSet: [
        { prompt: "What does \\(\\dfrac{1}{\\sqrt{\\varepsilon_0\\mu_0}}\\) represent?", answer: "The speed of light in vacuum" },
        { prompt: "What is the phase difference between E and B in an electromagnetic wave?", answer: "Zero" },
      ],
      pyqExampleId: "a2458d6e-f02e-4842-883f-4bb96f75b3fb",
      traps: [
        {
          title: "nT taken as T",
          body: "1 nT is 10⁻⁹ T. Change it before multiplying by c.",
        },
        {
          title: "E = B/c",
          body: "E is the larger number: E = cB, so B = E/c.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppew-wave-equation",
      name: "Reading a wave's equation",
      intuition:
        "A wave's equation is a compact data card. The number in front is the amplitude, the number with t is ω, the number with x is k. From those three you can get the frequency, the wavelength, the speed, and write the other field's equation by dividing the amplitude by the speed.",
      definition:
        "- For \\(E_y = E_0\\sin(kx \\mp \\omega t)\\): amplitude E₀, \\(\\lambda = \\dfrac{2\\pi}{k}\\), \\(f = \\dfrac{\\omega}{2\\pi}\\), speed \\(v = \\dfrac{\\omega}{k}\\).\n" +
        "- **Direction:** \\(kx - \\omega t\\) travels along +x; \\(kx + \\omega t\\) travels along −x.\n" +
        "- **The other field:** same sine, same phase, amplitude \\(B_0 = \\dfrac{E_0}{v}\\), along the axis that makes \\(\\vec{E} \\times \\vec{B}\\) point along the travel. E along y and travel along +x gives B along +z.\n" +
        "- **Refractive index:** \\(n = \\dfrac{c}{v} = \\dfrac{ck}{\\omega}\\).\n" +
        "- From E₀ and ν alone: \\(B_0 = \\dfrac{E_0}{c}\\), \\(\\lambda = \\dfrac{c}{\\nu}\\), \\(\\omega = 2\\pi\\nu\\).",
      formula: {
        label: "Reading the equation",
        latex: "\\lambda = \\frac{2\\pi}{k}, \\quad f = \\frac{\\omega}{2\\pi}, \\quad v = \\frac{\\omega}{k}, \\quad B_0 = \\frac{E_0}{v}, \\quad n = \\frac{c}{v}",
      },
      authoredExample: {
        prompt: "A wave in vacuum is \\(E_y = 30\\sin(2 \\times 10^3 x - 6 \\times 10^{11}t)\\) V/m. Find its wavelength and frequency and write the equation of its magnetic field.",
        steps: [
          "\\(\\lambda = \\dfrac{2\\pi}{2 \\times 10^3} = 3.14 \\times 10^{-3}\\) m; \\(f = \\dfrac{6 \\times 10^{11}}{2\\pi} = 9.5 \\times 10^{10}\\) Hz.",
          "\\(B_0 = \\dfrac{30}{3 \\times 10^8} = 10^{-7}\\) T. It travels along +x with E along y, so B is along z.",
          "\\(B_z = 10^{-7}\\sin(2 \\times 10^3 x - 6 \\times 10^{11}t)\\) T.",
        ],
        answer: "λ ≈ 3.1 mm; f ≈ 9.5 × 10¹⁰ Hz; B_z = 10⁻⁷ sin(2 × 10³x − 6 × 10¹¹t) T",
      },
      selfCheckExample: {
        prompt: "A wave in a medium is \\(E = 20\\cos(9 \\times 10^8 t - 4x)\\) V/m. Find the refractive index of the medium.",
        steps: ["\\(v = \\dfrac{\\omega}{k} = \\dfrac{9 \\times 10^8}{4} = 2.25 \\times 10^8\\) m/s; \\(n = \\dfrac{3 \\times 10^8}{2.25 \\times 10^8}\\)."],
        answer: "About 1.33",
      },
      practiceSet: [
        { prompt: "A wave has E₀ = 90 N/C and frequency 30 MHz in vacuum. Find B₀ and λ.", answer: "3 × 10⁻⁷ T; 10 m" },
        { prompt: "Which way does a wave with sin(kx + ωt) travel?", answer: "Along −x" },
      ],
      pyqExampleId: "697e0f12-9d3c-4240-9cea-a6548f9be98e",
      traps: [
        {
          title: "Dividing by c in a medium",
          body: "In a medium B₀ = E₀/v, where v = ω/k, not c.",
        },
        {
          title: "Changing the phase",
          body: "B has the SAME argument as E, (kx − ωt) or (kx + ωt). Only the amplitude and the axis change.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppew-energy",
      name: "Energy carried by the wave",
      intuition:
        "Both fields store energy in the space they fill, and in an electromagnetic wave the two shares are equal. Multiply the energy per cubic metre by a volume and you have the energy inside it; multiply by c and you have the energy crossing each square metre per second.",
      definition:
        "- Energy densities: \\(u_E = \\dfrac{1}{2}\\varepsilon_0 E^2\\), \\(u_B = \\dfrac{B^2}{2\\mu_0}\\); in a wave they are equal.\n" +
        "- **Average total energy density:** \\(u = \\dfrac{1}{2}\\varepsilon_0 E_0^2\\) (with E₀ the amplitude).\n" +
        "- **Energy in a volume:** \\(U = u \\times \\text{volume}\\).\n" +
        "- **Intensity** (power per unit area): \\(I = uc\\).",
      formula: {
        label: "Energy density and intensity",
        latex: "u = \\frac{1}{2}\\varepsilon_0 E_0^{2}, \\qquad U = u \\times V, \\qquad I = uc",
      },
      authoredExample: {
        prompt: "A wave has an electric field amplitude of 30 V/m. Find its average energy density and its intensity.",
        steps: [
          "\\(u = \\dfrac{1}{2} \\times 8.85 \\times 10^{-12} \\times 900 = 3.98 \\times 10^{-9}\\) J/m³.",
          "\\(I = uc = 3.98 \\times 10^{-9} \\times 3 \\times 10^8 = 1.2\\) W/m².",
        ],
        answer: "4.0 × 10⁻⁹ J/m³; 1.2 W/m²",
      },
      selfCheckExample: {
        prompt: "How do the electric and magnetic energy densities of an electromagnetic wave compare?",
        steps: ["With E = cB and c² = 1/(μ₀ε₀), ½ε₀E² equals B²/(2μ₀)."],
        answer: "They are equal",
      },
      practiceSet: [
        { prompt: "Write the energy stored in a volume V of a wave of field amplitude E₀.", answer: "½ε₀E₀²V" },
      ],
      pyqExampleId: "ec3b1ee0-b193-49e4-9776-20f65d9d55fd",
      traps: [
        {
          title: "cm² and cm for the volume",
          body: "10 cm² is 10⁻³ m² and 50 cm is 0.5 m. Convert before multiplying.",
        },
      ],
    },
  ],
};
