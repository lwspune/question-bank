import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EW_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Waves and their Properties",
  title: "Electromagnetic Waves and their Properties",
  oneLineDefinition:
    "An electromagnetic wave is a pair of oscillating electric and magnetic fields, at right angles to each other and to the direction of travel, sent out by accelerated charges; it needs no medium and moves through vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s.",
  whyItMatters:
    "4 questions: two in 2024 and one each in 2025 and 2026. The objective parts asked whether these waves can travel only in vacuum (a 2024 true or false), the scientist behind electromagnetic waves in a 2024 match the column, and the nature of their propagation (a 2025 blank: transverse). In 2026 question 9, a 2-mark written answer, asked for two properties of electromagnetic waves.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppew-properties",
      name: "Properties of electromagnetic waves",
      intuition:
        "Jiggle a charge to and fro. Its electric field jiggles with it, the changing electric field makes a changing magnetic field, and that in turn makes a changing electric field. The two fields keep feeding each other and run outward together, so the wave carries itself without any medium.",
      definition:
        "- **Produced by accelerated charges.** A charge at rest or in uniform motion does not radiate. A charge oscillating at frequency \\(\\nu\\) sends out waves of the same frequency \\(\\nu\\).\n" +
        "- **Transverse:** \\(\\vec{E}\\) and \\(\\vec{B}\\) are perpendicular to each other and to the direction of propagation. For a wave along z: \\(E_x = E_0\\sin(kz - \\omega t)\\), \\(B_y = B_0\\sin(kz - \\omega t)\\), so the two fields rise and fall together.\n" +
        "- **No medium needed:** they travel through vacuum, and also through matter such as glass, water and air.\n" +
        "- **Speed in vacuum:** \\(c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3 \\times 10^8\\) m/s, the same for every wavelength.\n" +
        "- **Speed in a medium:** \\(v = \\dfrac{1}{\\sqrt{\\mu\\varepsilon}}\\), so it depends on the electric and magnetic properties of the medium.\n" +
        "- **Field amplitudes:** \\(E_0/B_0 = c\\).\n" +
        "- **They carry energy:** light carries energy from the sun to the earth.\n" +
        "- For a 2-mark \"write two properties\" answer, write any two of these as full sentences.",
      formula: {
        label: "Speed and field ratio",
        latex: "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}, \\qquad \\frac{E_0}{B_0} = c",
        symbols: [
          { symbol: "\\(\\mu_0\\)", meaning: "permeability of free space" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space" },
          { symbol: "\\(E_0, B_0\\)", meaning: "amplitudes of the electric and magnetic fields" },
        ],
      },
      authoredExample: {
        prompt:
          "In a plane electromagnetic wave in vacuum, the electric field has amplitude 45 V/m. Find the amplitude of its magnetic field.",
        steps: [
          "Given: \\(E_0 = 45\\) V/m, \\(c = 3 \\times 10^8\\) m/s.",
          "Formula: \\(B_0 = \\dfrac{E_0}{c}\\).",
          "Substitution: \\(B_0 = \\dfrac{45}{3 \\times 10^8}\\).",
          "Answer: \\(B_0 = 1.5 \\times 10^{-7}\\) T.",
        ],
        answer: "1.5 × 10⁻⁷ T",
      },
      selfCheckExample: {
        prompt:
          "Light enters a non-magnetic glass whose relative permittivity is 2.25. Find its speed in the glass.",
        steps: [
          "For a non-magnetic medium \\(\\mu_r = 1\\), so \\(v = \\dfrac{c}{\\sqrt{\\mu_r\\varepsilon_r}} = \\dfrac{3 \\times 10^8}{\\sqrt{2.25}}\\).",
          "\\(v = \\dfrac{3 \\times 10^8}{1.5} = 2 \\times 10^8\\) m/s.",
        ],
        answer: "2 × 10⁸ m/s",
      },
      practiceSet: [
        {
          prompt: "An electromagnetic wave travels along the +y axis with its electric field along the +z axis. Along which axis is its magnetic field?",
          answer: "Along +x, since the wave travels along \\(\\vec{E} \\times \\vec{B}\\) and \\(\\hat{k} \\times \\hat{i} = \\hat{j}\\).",
        },
        {
          prompt: "A charge moves in a straight line at a steady speed. Does it send out electromagnetic waves?",
          answer: "No. Only an accelerated charge radiates.",
        },
        {
          prompt: "Light passes from vacuum into water. Does its speed rise, fall or stay the same?",
          answer: "It falls, because in a medium \\(v = 1/\\sqrt{\\mu\\varepsilon}\\), which is less than c.",
        },
      ],
      pyqExampleId: "9c0219f0-4012-4f39-9bad-1b45f21089f8",
      traps: [
        {
          title: "Only vacuum carries them",
          body: "Electromagnetic waves need no medium, but they are not limited to vacuum: light travels through glass, water and air too. A statement saying \"only through vacuum\" is false.",
        },
        {
          title: "Calling them longitudinal like sound",
          body: "Sound in air is longitudinal. In an electromagnetic wave both fields vibrate at right angles to the direction of travel, so the wave is transverse.",
        },
        {
          title: "Putting μ₀ε₀ on top",
          body: "The speed is \\(c = 1/\\sqrt{\\mu_0\\varepsilon_0}\\). Writing \\(c = \\sqrt{\\mu_0\\varepsilon_0}\\) gives a tiny number, nowhere near the speed of light.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppew-scientists",
      name: "Scientists behind the laws of the course",
      intuition:
        "A match the column on the MP paper can join names from several chapters at once. Electromagnetic waves go with Maxwell, who predicted them; the other names belong to laws you meet in other chapters of the same book.",
      definition:
        "- **Maxwell** removed the gap in Ampere's law with the displacement current and predicted electromagnetic waves, with light as one of them.\n" +
        "- **Hertz** first produced and detected electromagnetic waves in the laboratory (1887).\n" +
        "- **Jagdish Chandra Bose**, at Calcutta, produced much shorter waves (25 mm to 5 mm) seven years after Hertz.\n" +
        "- **Marconi** in Italy sent electromagnetic waves over many kilometres, the start of communication by these waves.",
      table: {
        columns: ["Scientist", "Linked with", "Chapter"],
        rows: [
          {
            cells: ["Maxwell", "Displacement current and the prediction of electromagnetic waves", "Electromagnetic Waves"],
            noteAmber: "Board 2024 asked: electromagnetic wave goes with Maxwell.",
          },
          { cells: ["Hertz", "First made and detected electromagnetic waves in the laboratory, 1887", "Electromagnetic Waves"] },
          { cells: ["Coulomb", "Force between two point charges", "Electric Charges and Fields"] },
          { cells: ["Ohm", "Current through a conductor is proportional to the voltage across it", "Current Electricity"] },
          { cells: ["Lenz", "Direction of the induced current", "Electromagnetic Induction"] },
          { cells: ["Young", "Double-slit experiment on interference", "Wave Optics"] },
          { cells: ["de Broglie", "Waves linked with moving matter (dual nature of matter)", "Dual Nature of Radiation and Matter"] },
          { cells: ["Einstein", "Mass-energy relation E = mc²", "Nuclei"] },
        ],
      },
      practiceSet: [
        { prompt: "Who first produced electromagnetic waves in a laboratory, and in which year?", answer: "Hertz, in 1887." },
        { prompt: "Which Indian scientist produced electromagnetic waves of wavelength 25 mm to 5 mm?", answer: "Jagdish Chandra Bose." },
        { prompt: "Whose law gives the direction of an induced current?", answer: "Lenz's law." },
      ],
      pyqExampleId: "8eb51c3d-eca4-4978-bae7-9ab103692836",
      traps: [
        {
          title: "Hertz for the prediction",
          body: "Maxwell predicted electromagnetic waves from his equations. Hertz came later and made them in the laboratory. When a column says \"electromagnetic wave\" and offers Maxwell, pick Maxwell.",
        },
        {
          title: "Using every name in column B",
          body: "Column B can have one name more than column A. Match each item by the law it names, and leave the extra name unused rather than forcing it in.",
        },
      ],
    },
  ],
};
