import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_DN_MATTER_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Photons and Matter Waves",
  title: "Photons and Matter Waves",
  oneLineDefinition:
    "Speed of accelerated electrons and the wavelength that goes with their momentum.",
  whyItMatters:
    "3 questions, 1 of them EASY. Find the momentum first, and the wavelength follows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpdn-speed",
      name: "Electrons accelerated through a voltage",
      intuition:
        "Falling through a potential difference turns electrical energy into kinetic energy, just as falling through a height does.",
      definition:
        "- \\(\\dfrac12mv^2=eV\\).\n" +
        "- \\(v=\\sqrt{\\dfrac{2eV}{m}}\\).\n" +
        "- For an electron \\(v\\approx5.93\\times10^{5}\\sqrt V\\) m/s.\n" +
        "- \\(e=1.6\\times10^{-19}\\) C, \\(m=9.1\\times10^{-31}\\) kg.\n" +
        "- Valid while \\(v\\) is much smaller than \\(c\\).",
      formula: {
        label: "Speed from voltage",
        latex: "v=\\sqrt{\\dfrac{2eV}{m}}",
      },
      authoredExample: {
        prompt: "Find the speed of an electron accelerated through \\(100\\) V.",
        steps: [
          "\\(v=\\sqrt{\\dfrac{2\\times1.6\\times10^{-19}\\times100}{9.1\\times10^{-31}}}\\).",
        ],
        answer: "\\(5.93\\times10^{6}\\) m/s",
      },
      selfCheckExample: {
        prompt: "Find the speed of an electron accelerated through \\(900\\) V.",
        steps: [
          "Speed goes as \\(\\sqrt V\\), so it is three times the value at \\(100\\) V.",
        ],
        answer: "\\(1.78\\times10^{7}\\) m/s",
      },
      practiceSet: [
        { prompt: "\\(V\\) made four times. Speed?", answer: "Doubles" },
        { prompt: "Energy gained through \\(50\\) V?", answer: "\\(50\\) eV" },
        { prompt: "\\(1\\) eV in joules?", answer: "\\(1.6\\times10^{-19}\\) J" },
        { prompt: "Does \\(m\\) affect the energy gained?", answer: "No, only the speed" },
      ],
      pyqExampleId: "f752ffdc-82cf-40b9-9ff6-ba046dc92f5a",
      traps: [
        {
          title: "Square root",
          body: "Speed grows as \\(\\sqrt V\\), not as \\(V\\). A much larger voltage gives only a modest rise.",
        },
        {
          title: "Power of ten",
          body: "Write the mass as \\(9.1\\times10^{-31}\\) and check the exponent after taking the root. Halve it carefully.",
        },
        {
          title: "Missing factor of two",
          body: "The relation is \\(\\dfrac12mv^2=eV\\). Dropping the half lowers the speed by a factor of \\(\\sqrt2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpdn-wavelength",
      name: "De Broglie wavelength",
      intuition:
        "Every moving particle has a wavelength set by its momentum. A faster particle has a shorter one.",
      definition:
        "- \\(\\lambda=\\dfrac hp\\).\n" +
        "- From a voltage: \\(\\lambda=\\dfrac{h}{\\sqrt{2meV}}\\), about \\(\\dfrac{12.27}{\\sqrt V}\\) Å.\n" +
        "- In a uniform field from rest: \\(p=qEt\\).\n" +
        "- Photon: \\(E=pc\\). Slow electron: \\(K=\\dfrac12pv\\).\n" +
        "- Same \\(\\lambda\\) means same \\(p\\).",
      formula: {
        label: "Electron and photon of equal wavelength",
        latex: "\\dfrac{K_e}{E_{ph}}=\\dfrac{v}{2c}",
      },
      authoredExample: {
        prompt: "An electron starts from rest in a field \\(3E\\). Find the rate of change of its wavelength at time \\(t\\).",
        steps: [
          "\\(p=3eEt\\), so \\(\\lambda=\\dfrac{h}{3eEt}\\).",
          "Differentiate.",
        ],
        answer: "\\(-\\dfrac{h}{3eEt^2}\\)",
      },
      selfCheckExample: {
        prompt: "An electron at speed \\(c/10\\) has the same wavelength as a photon. Find \\(K_e:E_{ph}\\).",
        steps: [
          "Ratio \\(=\\dfrac{v}{2c}=\\dfrac1{20}\\).",
        ],
        answer: "\\(1:20\\)",
      },
      practiceSet: [
        { prompt: "\\(\\lambda\\) for \\(p=2p_0\\) compared with \\(p_0\\)?", answer: "Half" },
        { prompt: "Electron through \\(150\\) V. \\(\\lambda\\)?", answer: "about \\(1\\) Å" },
        { prompt: "\\(\\lambda\\) against \\(t\\) in a uniform field?", answer: "\\(\\lambda\\propto1/t\\)" },
        { prompt: "Why is the rate negative?", answer: "Wavelength keeps falling" },
      ],
      pyqExampleId: "78d7cc03-5110-4759-92d2-fa70117563a4",
      traps: [
        {
          title: "Sign of the rate",
          body: "The momentum grows, so the wavelength falls. The rate of change is negative.",
        },
        {
          title: "Field strength given",
          body: "If the field is a multiple of \\(E\\), keep the multiple in \\(p\\). Dropping it changes the answer by that factor.",
        },
        {
          title: "Electron is not a photon",
          body: "Kinetic energy of an electron is \\(\\dfrac12pv\\), not \\(pc\\). Using \\(pc\\) for both gives a ratio of one.",
        },
        {
          title: "Equal wavelength, unequal energy",
          body: "Equal \\(\\lambda\\) means equal momentum, not equal energy. Compare \\(\\dfrac12pv\\) with \\(pc\\).",
        },
      ],
    },
  ],
};
