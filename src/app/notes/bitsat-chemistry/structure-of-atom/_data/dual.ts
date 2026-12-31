import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_SA_DUAL_NOTE: SubtopicNote = {
  subtopicName: "Dual Nature and Uncertainty",
  title: "Dual Nature and Uncertainty",
  oneLineDefinition:
    "Link the wavelength of a moving particle with its speed and mass.",
  whyItMatters:
    "2 questions. Both are algebra with the de Broglie relation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcsa-debroglie",
      name: "The de Broglie relation",
      intuition:
        "A moving particle also behaves like a wave. The heavier or faster it is, the shorter its wavelength.",
      definition:
        "- \\(\\lambda=\\dfrac{h}{mv}=\\dfrac{h}{p}\\).\n" +
        "- With kinetic energy \\(E\\): \\(\\lambda=\\dfrac{h}{\\sqrt{2mE}}\\).\n" +
        "- Electron accelerated through \\(V\\) volts: \\(\\lambda\\approx\\dfrac{12.27}{\\sqrt V}\\) Å.\n" +
        "- If the question links \\(\\lambda\\) and \\(v\\), put that link into \\(\\lambda=h/mv\\) and solve.",
      formula: {
        label: "de Broglie wavelength",
        latex: "\\lambda=\\dfrac{h}{mv}",
      },
      authoredExample: {
        prompt: "The wavelength of a particle is numerically 4 times its speed. Find \\(\\lambda\\) in terms of \\(h\\) and \\(m\\).",
        steps: [
          "\\(v=\\lambda/4\\).",
          "\\(\\lambda=\\dfrac{4h}{m\\lambda}\\), so \\(\\lambda^2=4h/m\\).",
        ],
        answer: "\\(2\\sqrt{h/m}\\)",
      },
      selfCheckExample: {
        prompt: "Find the wavelength of an electron accelerated through 150 V.",
        steps: [
          "\\(\\lambda=12.27/\\sqrt{150}\\) Å.",
        ],
        answer: "About 1.0 Å",
      },
      practiceSet: [
        { prompt: "If speed doubles, what happens to \\(\\lambda\\)?", answer: "halves" },
        { prompt: "\\(\\lambda\\) of equal momentum particles?", answer: "the same" },
        { prompt: "Same speed: longer \\(\\lambda\\) for proton or electron?", answer: "electron" },
        { prompt: "If kinetic energy becomes 4 times, \\(\\lambda\\) becomes?", answer: "half" },
      ],
      pyqExampleId: "2438f23d-854f-482a-a6ba-45090e57e70d",
      traps: [
        {
          title: "Square root lost",
          body: "After putting the speed in terms of the wavelength, you get \\(\\lambda^2\\). Take the root of the whole fraction.",
        },
        {
          title: "Speed to mass",
          body: "If a ratio with the mass is asked, divide once more after finding the speed.",
        },
        {
          title: "Fraction upside down",
          body: "Planck's constant stays in the numerator and the mass in the denominator. A swapped pair gives a tempting option.",
        },
      ],
    },
  ],
};
