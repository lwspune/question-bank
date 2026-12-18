import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_SE_SPECIAL_NOTE: SubtopicNote = {
  subtopicName: "Special Purpose p-n Junction Diodes",
  title: "The Light Emitting Diode",
  oneLineDefinition:
    "An LED is a forward-biased p-n junction in which electrons falling into holes give out their energy as light, whose colour is set by the band gap of the material.",
  whyItMatters:
    "3 questions, all from 2023: why an LED is kept forward biased, and twice its principle, construction and working, once with why LEDs beat filament lamps. Learn the principle, the forward bias and the list of advantages; they answer all three.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppse-led",
      name: "LED: principle, working and advantages",
      intuition:
        "In forward bias electrons cross into the p side and drop into holes. Each drop releases a fixed packet of energy, the band gap. In silicon that energy becomes heat; in materials like gallium arsenide phosphide it comes out as a photon of light.",
      definition:
        "A **light emitting diode** (LED) is a heavily doped p-n junction that gives out light when **forward biased**. Electrons and holes recombine at the junction, and the energy released appears as photons of energy close to the band gap. Gallium arsenide gives infrared, gallium arsenide phosphide red or yellow, gallium nitride blue. In reverse bias there is no recombination, so no light. The details are below.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Principle", "Recombination of electrons and holes at a forward-biased junction releases energy as light"], pyqExampleId: "a0b85ad7-6b6f-416c-b20e-3fb0c8ac51fc" },
          { cells: ["Why forward biased", "Only forward bias sends electrons and holes into the junction to recombine"], pyqExampleId: "09dbd6fa-aacd-4d5d-95c2-eee74f12af12" },
          { cells: ["Construction", "Thin p layer over an n layer of a compound semiconductor, with a transparent window; band gap about 1.8 to 3 eV for visible light"] },
          { cells: ["Colour", "Set by the band gap: larger gap, shorter wavelength"] },
          { cells: ["Advantages over filament lamps", "Low voltage and power, long life, no warm-up, quick switching, nearly one colour, little heat"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is an LED kept in forward bias?", answer: "Only then do electrons and holes meet and recombine at the junction to give light" },
        { prompt: "Give two advantages of LEDs over filament lamps.", answer: "They use less power and last much longer (also: no warm-up, fast switching)" },
      ],
      pyqExampleId: "a0b85ad7-6b6f-416c-b20e-3fb0c8ac51fc",
      traps: [
        {
          title: "LEDs from silicon",
          body: "Silicon and germanium give their recombination energy as heat. LEDs use compound semiconductors such as GaAsP.",
        },
      ],
    },
  ],
};
