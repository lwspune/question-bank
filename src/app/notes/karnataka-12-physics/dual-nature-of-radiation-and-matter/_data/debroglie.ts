import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_DN_DEBROGLIE_NOTE: SubtopicNote = {
  subtopicName: "Wave Nature of Matter",
  title: "de Broglie Wavelength: Mass, Speed and Matter Waves",
  oneLineDefinition:
    "A moving material particle has a matter wave of wavelength λ = h/p = h/mv, so at the same speed a lighter particle has a longer wavelength, a faster particle has a shorter one, and everyday objects have wavelengths far too small to notice.",
  whyItMatters:
    "4 questions, all Part A MCQs: one from 2024, one from 2025 and one from each 2026 sitting. Both 2026 papers listed an electron, a proton, a neutron and an alpha particle at the same speed: Exam 1 asked which has the longest de Broglie wavelength, Exam 2 which has the shortest. 2025 asked how the wavelength of a freely falling ball changes, and 2024 why everyday objects show no wave nature.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapdn-mass-and-lambda",
      name: "Comparing particles at the same speed",
      intuition:
        "In λ = h/mv the mass sits in the bottom. Hold the speed fixed and the wavelength simply follows one over the mass: the lightest particle has the longest wave, the heaviest the shortest. Charge does not appear anywhere in the formula.",
      definition:
        "- **de Broglie relation (1924):** \\(\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}\\), where m is the mass, v the speed and h Planck's constant. λ is a wave idea and p a particle idea, so the relation shows the dual nature of matter.\n" +
        "- **Same speed:** \\(\\lambda \\propto \\dfrac{1}{m}\\). The usual order of mass is \\(m_e < m_p < m_n < m_\\alpha\\), so the order of wavelength is the reverse: \\(\\lambda_e > \\lambda_p > \\lambda_n > \\lambda_\\alpha\\).\n" +
        "- A proton and a neutron have nearly equal masses, so at the same speed their wavelengths are nearly equal. An alpha particle is about four times as heavy as a proton.\n" +
        "- **Same momentum:** every particle has the same λ, whatever its mass.",
      formula: {
        label: "de Broglie wavelength",
        latex: "\\lambda = \\frac{h}{p} = \\frac{h}{mv}",
        symbols: [
          { symbol: "\\(\\lambda\\)", meaning: "de Broglie wavelength, in metre" },
          { symbol: "\\(h\\)", meaning: "Planck's constant, 6.63 × 10⁻³⁴ J s" },
          { symbol: "\\(m\\)", meaning: "mass of the particle, in kg" },
          { symbol: "\\(v\\)", meaning: "speed of the particle, in m/s" },
        ],
      },
      authoredExample: {
        prompt:
          "An electron (mass \\(9.11 \\times 10^{-31}\\) kg) and a proton (mass \\(1.67 \\times 10^{-27}\\) kg) both move at \\(2.5 \\times 10^{6}\\) m/s. Find the de Broglie wavelength of each. (\\(h = 6.63 \\times 10^{-34}\\) J s)",
        steps: [
          "Given: \\(v = 2.5 \\times 10^{6}\\) m/s for both.",
          "Formula: \\(\\lambda = \\dfrac{h}{mv}\\).",
          "Electron: \\(\\lambda_e = \\dfrac{6.63 \\times 10^{-34}}{9.11 \\times 10^{-31} \\times 2.5 \\times 10^{6}} \\approx 2.9 \\times 10^{-10}\\) m (0.29 nm).",
          "Proton: \\(\\lambda_p = \\dfrac{6.63 \\times 10^{-34}}{1.67 \\times 10^{-27} \\times 2.5 \\times 10^{6}} \\approx 1.6 \\times 10^{-13}\\) m.",
          "Answer: the electron's wavelength is about 1800 times the proton's, because it is about 1800 times lighter.",
        ],
        answer: "λ_e ≈ 2.9 × 10⁻¹⁰ m; λ_p ≈ 1.6 × 10⁻¹³ m",
      },
      selfCheckExample: {
        prompt: "A proton and an alpha particle (four times the proton's mass) move with equal speeds. Find the ratio of the proton's de Broglie wavelength to the alpha particle's.",
        steps: ["At equal speed \\(\\lambda \\propto \\dfrac{1}{m}\\), so \\(\\dfrac{\\lambda_p}{\\lambda_\\alpha} = \\dfrac{m_\\alpha}{m_p} = 4\\)."],
        answer: "4 : 1",
      },
      practiceSet: [
        { prompt: "A proton and a neutron move at the same speed. Compare their de Broglie wavelengths.", answer: "Nearly equal, since their masses are nearly equal" },
        { prompt: "The speed of an electron is made three times as large. What happens to its de Broglie wavelength?", answer: "It becomes one third, since λ = h/mv" },
        { prompt: "Two particles of different masses have the same momentum. Compare their de Broglie wavelengths.", answer: "Equal, since λ = h/p" },
      ],
      pyqExampleId: "3937ce90-e833-41f5-b8eb-c88e217e142a",
      traps: [
        {
          title: "Heaviest picked for longest",
          body: "λ is ONE OVER the mass. At the same speed the heaviest particle (alpha) has the SHORTEST wavelength and the lightest (electron) the longest. Read whether the MCQ asks longest or shortest.",
        },
        {
          title: "Charge brought into the comparison",
          body: "λ = h/mv has no charge in it. A neutral neutron has a matter wave just as a charged proton does; only mass and speed matter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapdn-big-objects",
      name: "Speed changes and everyday objects",
      intuition:
        "Momentum is what sets the wavelength. Anything that speeds a body up shortens its matter wave, and anything that slows it down lengthens it. For a ball, a bus or a person, the mass is so large that the wavelength is far below anything that can ever be measured.",
      definition:
        "- \\(\\lambda = \\dfrac{h}{mv}\\): for a fixed mass, \\(\\lambda \\propto \\dfrac{1}{v}\\). A body that gains speed has a shrinking de Broglie wavelength; one that loses speed has a growing wavelength.\n" +
        "- For an everyday object, m is large, so λ is of the order of \\(10^{-34}\\) m or less. This is far too small to measure, which is why objects in daily life show no wave-like properties.\n" +
        "- The wavelength is small but NOT zero: every moving body has a matter wave.\n" +
        "- Only in the sub-atomic world (electrons, protons, neutrons) is λ large enough to be measured.",
      formula: {
        label: "de Broglie wavelength from momentum",
        latex: "\\lambda = \\frac{h}{p}, \\qquad p = mv",
        symbols: [
          { symbol: "\\(p\\)", meaning: "momentum of the body, in kg m/s" },
          { symbol: "\\(v\\)", meaning: "speed of the body at that instant" },
        ],
      },
      authoredExample: {
        prompt: "A football of mass 0.40 kg moves at 15 m/s. Find its de Broglie wavelength and say whether it can be measured. (\\(h = 6.63 \\times 10^{-34}\\) J s)",
        steps: [
          "Given: \\(m = 0.40\\) kg, \\(v = 15\\) m/s.",
          "Momentum: \\(p = mv = 0.40 \\times 15 = 6.0\\) kg m/s.",
          "Formula: \\(\\lambda = \\dfrac{h}{p} = \\dfrac{6.63 \\times 10^{-34}}{6.0} \\approx 1.1 \\times 10^{-34}\\) m.",
          "Answer: about \\(1.1 \\times 10^{-34}\\) m, far smaller than any length that can be measured, so the football shows no wave nature.",
        ],
        answer: "About 1.1 × 10⁻³⁴ m, far too small to measure",
      },
      selfCheckExample: {
        prompt: "A dust particle of mass \\(1.0 \\times 10^{-9}\\) kg drifts at 2.0 m/s. Find its de Broglie wavelength. (\\(h = 6.63 \\times 10^{-34}\\) J s)",
        steps: [
          "\\(p = 1.0 \\times 10^{-9} \\times 2.0 = 2.0 \\times 10^{-9}\\) kg m/s.",
          "\\(\\lambda = \\dfrac{6.63 \\times 10^{-34}}{2.0 \\times 10^{-9}} \\approx 3.3 \\times 10^{-25}\\) m, still far too small to observe.",
        ],
        answer: "About 3.3 × 10⁻²⁵ m",
      },
      practiceSet: [
        { prompt: "A car brakes and slows down. What happens to its de Broglie wavelength?", answer: "It increases, since λ = h/mv and v decreases" },
        { prompt: "Why does an electron show measurable wave behaviour while a cricket ball does not?", answer: "The electron's mass is tiny, so its λ = h/mv is large enough to measure; the ball's λ is far too small" },
      ],
      pyqExampleId: "ea5fed52-6835-4cd9-999d-96b19468cf25",
      traps: [
        {
          title: "\"Wavelength is zero\" for big objects",
          body: "An everyday object's λ is negligibly small, not zero. Pick \"negligibly small\" over \"zero\" or \"no wave at all\".",
        },
        {
          title: "Faster means longer wave",
          body: "Speed is in the bottom of λ = h/mv. As a falling body speeds up, its wavelength keeps DECREASING.",
        },
      ],
    },
  ],
};
