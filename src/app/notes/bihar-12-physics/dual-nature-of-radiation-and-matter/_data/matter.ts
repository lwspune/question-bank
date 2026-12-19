import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_DN_MATTER_NOTE: SubtopicNote = {
  subtopicName: "Wave Nature of Matter",
  title: "Matter Waves and the de Broglie Wavelength",
  oneLineDefinition:
    "Every moving particle has a de Broglie wavelength λ = h/p = h/mv = h/√(2mK), which does not depend on its charge; for an electron accelerated through V, λ = h/√(2meV) ≈ 1.227/√V nm.",
  whyItMatters:
    "5 questions: one from 2024, two from 2025 and two from 2026. Short answers ask which of an electron and a proton of equal kinetic energy has the longer wavelength (2025) and two characteristics of matter waves (2026). The MCQs ask the de Broglie formula (2024), what it does not depend on (2025, charge) and the wavelength ratio for two accelerating voltages (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpdn-de-broglie",
      name: "de Broglie wavelength",
      intuition:
        "If light, a wave, can behave like particles, de Broglie asked whether particles behave like waves. They do: an electron beam diffracts from a crystal. The heavier or faster the particle, the shorter its wave, which is why a cricket ball shows no wave at all.",
      definition:
        "- **de Broglie wavelength:** \\(\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}\\).\n" +
        "- In terms of kinetic energy: \\(p = \\sqrt{2mK}\\), so \\(\\lambda = \\dfrac{h}{\\sqrt{2mK}}\\). For equal K, the lighter particle has the longer λ (electron longer than proton, by \\(\\sqrt{m_p/m_e} \\approx 43\\) times).\n" +
        "- **Electron through V:** \\(\\lambda = \\dfrac{h}{\\sqrt{2meV}} \\approx \\dfrac{1.227}{\\sqrt{V}}\\) nm, so \\(\\lambda \\propto \\dfrac{1}{\\sqrt{V}}\\).\n" +
        "- **Characteristics:** depends on mass and velocity, not on charge; matter waves are not electromagnetic; noticeable only when λ is comparable with the obstacle (electron diffraction, Davisson and Germer).",
      formula: { label: "de Broglie wavelength", latex: "\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}" },
      authoredExample: {
        prompt: "An electron is accelerated through 100 V. Find its de Broglie wavelength.",
        steps: ["\\(\\lambda = \\dfrac{1.227}{\\sqrt{100}} = 0.1227\\) nm."],
        answer: "About 0.123 nm",
      },
      selfCheckExample: {
        prompt: "Two electrons are accelerated through 25 V and 100 V. Find the ratio of their de Broglie wavelengths.",
        steps: ["\\(\\dfrac{\\lambda_1}{\\lambda_2} = \\sqrt{\\dfrac{V_2}{V_1}} = \\sqrt{\\dfrac{100}{25}} = 2\\)."],
        answer: "2 : 1",
      },
      practiceSet: [
        { prompt: "Does the de Broglie wavelength depend on the charge of the particle?", answer: "No" },
        { prompt: "Are matter waves electromagnetic?", answer: "No" },
        { prompt: "What happens to an electron's de Broglie wavelength if its speed doubles?", answer: "It halves" },
      ],
      pyqExampleId: "94be0ecf-13a8-49ef-a39f-822e8fe8768b",
      traps: [
        {
          title: "Heavier particle, longer wave",
          body: "For the same kinetic energy λ ∝ 1/√m: the LIGHTER particle (the electron) has the longer wavelength.",
        },
        {
          title: "λ ∝ 1/V",
          body: "For an accelerated electron λ ∝ 1/√V. Quadrupling V halves λ.",
        },
        {
          title: "Charge in the formula",
          body: "λ = h/mv contains no charge. A neutron and a proton of equal speed have nearly the same λ.",
        },
      ],
    },
  ],
};
