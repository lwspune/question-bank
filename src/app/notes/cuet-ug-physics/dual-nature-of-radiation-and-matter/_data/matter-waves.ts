import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_DN_MATTER_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Matter Waves and the de Broglie Wavelength",
  title: "Matter Waves and the de Broglie Wavelength",
  oneLineDefinition:
    "De Broglie's idea that every moving particle has a wavelength h/p, and how that wavelength depends on kinetic energy and on the voltage that accelerates a charged particle.",
  whyItMatters:
    "This page has 5 questions, all but one EASY. Three use λ = h/p directly: in terms of kinetic energy, for a cricket ball, and for an electron and a photon of equal wavelength. Two accelerate a charge through a voltage: a proton's wavelength when V doubles, and the voltage that gives an alpha particle a proton's wavelength.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpdn-de-broglie",
      name: "The de Broglie wavelength",
      intuition:
        "If light, a wave, can act like particles, de Broglie argued that particles can act like waves. The wavelength is h divided by momentum, so it is tiny for anything heavy or fast. That is why a ball shows no wave behaviour while an electron does.",
      definition:
        "- \\(\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}\\), the same relation as for a photon.\n" +
        "- In terms of kinetic energy K: \\(p = \\sqrt{2mK}\\), so \\(\\lambda = \\dfrac{h}{\\sqrt{2mK}}\\).\n" +
        "- Equal wavelengths mean equal momenta, whatever the particles.\n" +
        "- For everyday objects λ is far too small to observe; electron diffraction (Davisson and Germer) confirmed matter waves.",
      formula: {
        label: "de Broglie",
        latex: "\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}",
      },
      authoredExample: {
        prompt: "Find the de Broglie wavelength of an electron moving at \\(10^{6}\\) m/s (m = \\(9.1 \\times 10^{-31}\\) kg).",
        steps: ["\\(\\lambda = \\dfrac{6.63 \\times 10^{-34}}{9.1 \\times 10^{-31} \\times 10^{6}} = 7.3 \\times 10^{-10}\\ \\text{m}\\), about 0.73 nm."],
        answer: "About 0.73 nm",
      },
      selfCheckExample: {
        prompt: "A proton and an electron have the same kinetic energy. Which has the longer de Broglie wavelength?",
        steps: ["\\(\\lambda = h/\\sqrt{2mK}\\); at equal K the lighter particle has the longer wavelength."],
        answer: "The electron",
      },
      practiceSet: [
        { prompt: "A particle's speed doubles. What happens to its de Broglie wavelength?", answer: "It halves" },
        { prompt: "Two particles have the same de Broglie wavelength. What else do they share?", answer: "Their momentum" },
        { prompt: "Which experiment first confirmed electron waves?", answer: "Davisson and Germer's electron diffraction" },
      ],
      pyqExampleId: "4c0e6612-b766-4bf9-9c0b-9a5b363e9904",
      traps: [
        {
          title: "Mass in kilograms",
          body: "200 g is 0.2 kg. Leaving grams in makes λ a thousand times too small.",
        },
        {
          title: "√(2mK), not √(mK)",
          body: "Kinetic energy is \\(p^{2}/2m\\), so \\(p = \\sqrt{2mK}\\). The factor 2 goes inside the root.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpdn-accelerated",
      name: "Wavelength of an accelerated charge",
      intuition:
        "A charge accelerated from rest through V volts gains kinetic energy qV. A bigger voltage gives more momentum and so a shorter wavelength, though only as the square root.",
      definition:
        "- \\(K = qV\\), so \\(\\lambda = \\dfrac{h}{\\sqrt{2mqV}}\\), and \\(\\lambda \\propto \\dfrac{1}{\\sqrt{V}}\\).\n" +
        "- Electron: \\(\\lambda \\approx \\dfrac{1.227}{\\sqrt{V}}\\) nm.\n" +
        "- Equal wavelengths for two particles need equal \\(mqV\\).\n" +
        "- Alpha particle: 4 times the proton's mass, twice its charge, so \\(mq\\) is 8 times a proton's.",
      formula: {
        label: "Accelerated charge",
        latex: "\\lambda = \\frac{h}{\\sqrt{2mqV}}, \\qquad \\lambda_{\\text{electron}} \\approx \\frac{1.227}{\\sqrt{V}}\\ \\text{nm}",
      },
      authoredExample: {
        prompt: "Find the de Broglie wavelength of an electron accelerated through 100 V.",
        steps: ["\\(\\lambda \\approx \\dfrac{1.227}{\\sqrt{100}} = 0.1227\\) nm."],
        answer: "About 0.123 nm",
      },
      selfCheckExample: {
        prompt: "The accelerating voltage on an electron is made 4 times larger. What happens to its wavelength?",
        steps: ["\\(\\lambda \\propto 1/\\sqrt V\\), and \\(\\sqrt4 = 2\\)."],
        answer: "It halves",
      },
      practiceSet: [
        { prompt: "A deuteron (mass 2m, charge e) and a proton are accelerated through the same V. Compare their wavelengths.", answer: "The deuteron's is 1/√2 of the proton's" },
        { prompt: "Does a larger accelerating voltage give a longer or shorter wavelength?", answer: "Shorter" },
      ],
      pyqExampleId: "42728584-ac44-496b-bf65-75351d514106",
      traps: [
        {
          title: "λ goes as 1/√V, not 1/V",
          body: "Tripling V shrinks λ by \\(\\sqrt3\\), not by 3. A smaller λ, never a larger one, comes from a larger V.",
        },
        {
          title: "An alpha particle has twice the charge too",
          body: "For equal wavelengths compare \\(mqV\\): the alpha particle's mq is 4 × 2 = 8 times a proton's, so it needs V/8.",
        },
      ],
    },
  ],
};
