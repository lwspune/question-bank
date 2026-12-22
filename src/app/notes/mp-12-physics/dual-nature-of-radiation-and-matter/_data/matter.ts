import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_DN_MATTER_NOTE: SubtopicNote = {
  subtopicName: "Wave Nature of Matter",
  title: "Matter Waves and the de Broglie Relation",
  oneLineDefinition:
    "Every moving material particle has a wave with it, the matter (de Broglie) wave, of wavelength λ = h/p = h/mv; it does not depend on the particle's charge, and matter waves are not electromagnetic waves.",
  whyItMatters:
    "3 questions, two from 2023 and one from 2026. The same 2-mark written answer came twice: what a de Broglie (matter) wave is, with its formula (2023 and 2026). 2023 also asked, as a true or false, whether de Broglie waves are electromagnetic waves.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppdn-relation",
      name: "The de Broglie relation",
      intuition:
        "Light behaves as a wave in some experiments and as particles in others. In 1924 de Broglie asked the reverse question: if waves can act like particles, can particles act like waves? His answer was yes, and the relation links a wave quantity (λ) with a particle quantity (p).",
      definition:
        "- **Matter wave (de Broglie wave):** the wave associated with a moving material particle, such as an electron or a proton.\n" +
        "- **de Broglie relation:** \\(\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}\\), where m is the mass of the particle, v its speed and h Planck's constant.\n" +
        "- λ is a wave idea and p a particle idea, so the relation itself shows the dual nature of matter.\n" +
        "- A heavier or faster particle has a **shorter** wavelength.\n" +
        "- For a photon, \\(p = h\\nu/c\\), so \\(h/p = c/\\nu = \\lambda\\): its de Broglie wavelength equals the wavelength of its light.",
      formula: {
        label: "de Broglie wavelength",
        latex: "\\lambda = \\frac{h}{p} = \\frac{h}{mv}",
        symbols: [
          { symbol: "\\(\\lambda\\)", meaning: "de Broglie wavelength, in metre" },
          { symbol: "\\(p\\)", meaning: "momentum of the particle" },
          { symbol: "\\(m\\)", meaning: "mass of the particle" },
          { symbol: "\\(v\\)", meaning: "speed of the particle" },
        ],
      },
      authoredExample: {
        prompt: "A proton (mass \\(1.67 \\times 10^{-27}\\) kg) moves at \\(2.0 \\times 10^5\\) m/s. Find its de Broglie wavelength. (\\(h = 6.63 \\times 10^{-34}\\) J s)",
        steps: [
          "Given: \\(m = 1.67 \\times 10^{-27}\\) kg, \\(v = 2.0 \\times 10^5\\) m/s.",
          "Momentum: \\(p = mv = 1.67 \\times 10^{-27} \\times 2.0 \\times 10^5 = 3.34 \\times 10^{-22}\\) kg m/s.",
          "Formula: \\(\\lambda = \\dfrac{h}{p}\\).",
          "Substitution: \\(\\lambda = \\dfrac{6.63 \\times 10^{-34}}{3.34 \\times 10^{-22}} \\approx 1.99 \\times 10^{-12}\\) m.",
        ],
        answer: "About 1.99 × 10⁻¹² m",
      },
      selfCheckExample: {
        prompt: "An electron and a proton move with the same speed. Which has the longer de Broglie wavelength, and why?",
        steps: [
          "\\(\\lambda = \\dfrac{h}{mv}\\): at the same speed, λ is larger for the smaller mass.",
          "The electron is much lighter than the proton.",
        ],
        answer: "The electron, because its mass is smaller",
      },
      practiceSet: [
        { prompt: "The speed of an electron is doubled. What happens to its de Broglie wavelength?", answer: "It is halved, since λ = h/mv" },
        { prompt: "Find the de Broglie wavelength of a 0.05 kg ball moving at 10 m/s (h = 6.63 × 10⁻³⁴ J s).", answer: "λ = 6.63 × 10⁻³⁴ / 0.5 ≈ 1.3 × 10⁻³³ m, far too small to measure" },
        { prompt: "Who put forward the idea of matter waves, and in which year?", answer: "Louis de Broglie, in 1924" },
      ],
      pyqExampleId: "17df71dd-ef83-4f85-bec7-453fa4369228",
      traps: [
        {
          title: "Inverting the relation",
          body: "λ = h/p, not p/h. More momentum means a SHORTER wavelength.",
        },
        {
          title: "Formula without its symbols",
          body: "In a 2-mark \"write its formula\" answer, say what m, v and h are. Name h as Planck's constant.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppdn-matter-facts",
      name: "What matter waves are, and are not",
      intuition:
        "MP asks this as a true or false, so learn each fact with its reason. Most slips come from mixing matter waves with light waves.",
      definition:
        "- A matter wave belongs to **any** moving material particle, charged or neutral.\n" +
        "- The de Broglie wavelength does not depend on the charge or the nature of the particle, only on its momentum.\n" +
        "- It is large enough to measure only for sub-atomic particles such as electrons and protons. For everyday objects it is far too small.",
      table: {
        columns: ["Statement", "True or false", "Why"],
        rows: [
          { cells: ["Matter waves are electromagnetic waves", "False", "They go with any moving material particle, charged or not; electromagnetic waves are electric and magnetic fields"] },
          { cells: ["The de Broglie wavelength depends on the particle's charge", "False", "\\(\\lambda = h/mv\\) contains no charge"] },
          { cells: ["A heavier particle at the same speed has a shorter λ", "True", "λ is inversely proportional to mass"] },
          { cells: ["A ball in daily life shows wave behaviour", "False", "Its λ is about \\(10^{-34}\\) m, far beyond measurement"] },
          { cells: ["An electron's λ can be comparable with X-ray wavelengths", "True", "Its mass, and so its momentum, is very small"] },
        ],
        caption: "A neutral particle such as a neutron has a matter wave too.",
      },
      selfCheckExample: {
        prompt: "True or false: a neutron has no de Broglie wave because it carries no charge. Give the reason.",
        steps: ["The de Broglie wavelength depends only on momentum, not on charge. A moving neutron has a matter wave."],
        answer: "False",
      },
      practiceSet: [
        { prompt: "Why do everyday objects not show wave-like behaviour?", answer: "Their de Broglie wavelength is so small that it cannot be measured" },
        { prompt: "On what does the de Broglie wavelength of a particle depend?", answer: "On its momentum (mass and speed), not on its charge" },
      ],
      pyqExampleId: "43d67b12-6225-4298-aeef-324688507fc2",
      traps: [
        {
          title: "Matter waves as light waves",
          body: "Matter waves are not electromagnetic. Light is an electromagnetic wave of electric and magnetic fields; a matter wave goes with a moving material particle.",
        },
        {
          title: "Only charged particles have matter waves",
          body: "Charge does not enter λ = h/mv. A neutron at the same speed as a proton has nearly the same wavelength.",
        },
      ],
    },
  ],
};
