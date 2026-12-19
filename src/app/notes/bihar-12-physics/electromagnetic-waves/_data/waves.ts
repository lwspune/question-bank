import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EW_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Waves and their Properties",
  title: "Electromagnetic Waves and their Properties",
  oneLineDefinition:
    "An electromagnetic wave is a transverse wave of electric and magnetic fields at right angles to each other and to its direction of travel, produced by accelerated charges; it needs no medium and travels in vacuum at c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s.",
  whyItMatters:
    "9 questions, the biggest page of this chapter: three from 2022 and two each from 2024, 2025 and 2026. Three are short answers: what an electromagnetic wave is (2022), the same with what its speed depends on (2024), and how it differs from sound (2026). The MCQs ask that it is transverse (2022), the formula for c (2022), its value in cm/s (2024), what the speed in a medium does not depend on (2025), the unit of √(μ₀/ε₀) (2025) and who first explained these waves (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpew-nature",
      name: "What an electromagnetic wave is",
      intuition:
        "Shake a charge and its electric field shakes too. A changing electric field makes a changing magnetic field, which makes a changing electric field, and so on: the pair keeps regenerating itself and races outward, no medium needed.",
      definition:
        "- **Source:** accelerated (oscillating) charges.\n" +
        "- **Fields:** \\(\\vec{E}\\) and \\(\\vec{B}\\) oscillate in phase, perpendicular to each other and to the direction of travel: the wave is **transverse**. Direction of travel is along \\(\\vec{E} \\times \\vec{B}\\).\n" +
        "- \\(E_0 = cB_0\\).\n" +
        "- Needs **no medium**; carries energy and momentum.\n" +
        "- **Maxwell** predicted them mathematically (1864); **Hertz** produced them in the laboratory.\n" +
        "- **Versus sound:** sound is longitudinal in air, needs a medium and travels at about 340 m/s; electromagnetic waves are transverse, travel through vacuum at \\(3 \\times 10^8\\) m/s and are field oscillations, not particle oscillations.",
      formula: { label: "Ratio of field amplitudes", latex: "E_0 = c B_0" },
      authoredExample: {
        prompt: "The magnetic field of a light wave has amplitude \\(2 \\times 10^{-8}\\) T. Find the amplitude of its electric field.",
        steps: ["\\(E_0 = cB_0 = 3 \\times 10^8 \\times 2 \\times 10^{-8} = 6\\) V/m."],
        answer: "6 V/m",
      },
      selfCheckExample: {
        prompt: "An electromagnetic wave travels along the z axis with E along x. Along which axis is B?",
        steps: ["Travel is along \\(\\vec{E} \\times \\vec{B}\\): \\(\\hat{i} \\times \\hat{j} = \\hat{k}\\), so B is along y."],
        answer: "The y axis",
      },
      practiceSet: [
        { prompt: "Are electromagnetic waves transverse or longitudinal?", answer: "Transverse" },
        { prompt: "Who first produced electromagnetic waves in the laboratory?", answer: "Hertz" },
        { prompt: "What kind of charge produces electromagnetic waves?", answer: "An accelerated (oscillating) charge" },
      ],
      pyqExampleId: "1c20eaee-7f1b-493e-9ce0-44a80f0f99f7",
      traps: [
        {
          title: "Hertz for the theory",
          body: "Maxwell explained electromagnetic waves mathematically. Hertz later made and detected them.",
        },
        {
          title: "A charge moving steadily radiates",
          body: "A charge at rest or moving at constant velocity sends out no waves. Only an ACCELERATED charge radiates.",
        },
        {
          title: "E and B a quarter cycle apart",
          body: "In a travelling electromagnetic wave E and B reach their peaks TOGETHER (in phase), at right angles in space.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpew-speed",
      name: "Speed of electromagnetic waves",
      intuition:
        "Maxwell's equations tie the speed of the wave to two constants measured on a bench with charges and currents. Put the numbers in and out comes the speed of light, which is how light was shown to be an electromagnetic wave.",
      definition:
        "- **In vacuum:** \\(c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3 \\times 10^8\\) m/s \\(= 3 \\times 10^{10}\\) cm/s. Depends only on \\(\\mu_0\\) and \\(\\varepsilon_0\\), the same for every wavelength.\n" +
        "- **In a medium:** \\(v = \\dfrac{1}{\\sqrt{\\mu\\varepsilon}}\\), less than c; refractive index \\(n = c/v = \\sqrt{\\mu_r\\varepsilon_r}\\). It varies with wavelength (dispersion) but **not with intensity**.\n" +
        "- \\(\\sqrt{\\mu_0/\\varepsilon_0} = \\mu_0 c \\approx 377\\) Ω, the **impedance of free space**: unit ohm.",
      formula: { label: "Speed in vacuum and in a medium", latex: "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}, \\qquad v = \\frac{1}{\\sqrt{\\mu \\varepsilon}}" },
      authoredExample: {
        prompt: "Find the speed of an electromagnetic wave in a non-magnetic medium of relative permittivity 4.",
        steps: [
          "\\(v = \\dfrac{c}{\\sqrt{\\mu_r\\varepsilon_r}} = \\dfrac{3 \\times 10^8}{\\sqrt{1 \\times 4}}\\).",
          "\\(v = 1.5 \\times 10^8\\) m/s.",
        ],
        answer: "1.5 × 10⁸ m/s",
      },
      selfCheckExample: {
        prompt: "Express \\(3 \\times 10^8\\) m/s in km/s.",
        steps: ["Divide by 1000: \\(3 \\times 10^5\\) km/s."],
        answer: "3 × 10⁵ km/s",
      },
      practiceSet: [
        { prompt: "On which two constants does the speed of light in vacuum depend?", answer: "μ₀ and ε₀" },
        { prompt: "Does a brighter beam travel faster?", answer: "No. Speed does not depend on intensity." },
      ],
      pyqExampleId: "fb1451e5-a89b-4498-bac2-249410141c34",
      traps: [
        {
          title: "√(μ₀ε₀) for c",
          body: "c = 1/√(μ₀ε₀): the product sits UNDER the root and BELOW the line. √(μ₀/ε₀) is an impedance, in ohm.",
        },
        {
          title: "Units of 3 × 10⁸",
          body: "c = 3 × 10⁸ m/s = 3 × 10¹⁰ cm/s = 3 × 10⁵ km/s. Watch which unit an option uses.",
        },
        {
          title: "Speed in a medium is fixed",
          body: "In a medium the speed depends on its ε and μ and changes with wavelength (that is dispersion). Only intensity has no effect.",
        },
      ],
    },
  ],
};
