import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_SE_SPECIAL_NOTE: SubtopicNote = {
  subtopicName: "Special Purpose p-n Junction Diodes",
  title: "Zener Diode, LED and Photodiode",
  oneLineDefinition:
    "A Zener diode works in reverse breakdown and keeps the voltage nearly constant (a voltage regulator); a photodiode works in reverse bias and detects light; an LED works in forward bias and gives out light as electrons and holes recombine.",
  whyItMatters:
    "3 questions, one in each of 2024, 2025 and 2026: what an LED is with one use (2024 short answer), which diodes work in reverse bias (2025) and which device regulates voltage (2026). The present NCERT book has dropped these diodes, but Bihar still asks them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhpse-special-diodes",
      name: "Diodes for special jobs",
      intuition:
        "The same p-n junction does different jobs depending on how it is built and biased: hold a voltage steady at breakdown, turn light into current, or turn current into light.",
      definition:
        "- **Zener diode:** heavily doped, used in **reverse breakdown**, where the voltage across it stays almost fixed over a wide range of current: a **voltage regulator**.\n" +
        "- **Photodiode:** used in **reverse bias**; light makes electron-hole pairs and the reverse current grows with intensity: a light detector.\n" +
        "- **LED:** heavily doped, used in **forward bias**; electrons and holes recombine near the junction and the energy (about \\(E_g\\)) comes out as light. Made of gallium arsenide phosphide and similar compounds.",
      table: {
        columns: ["Diode", "Bias", "Job", "Uses"],
        rows: [
          { cells: ["Zener diode", "Reverse (breakdown)", "Keeps voltage constant", "Voltage regulator"], noteAmber: "Board 2026 asked: the voltage regulator is a Zener diode." },
          { cells: ["Photodiode", "Reverse", "Light to current", "Light detectors, optical communication"] },
          { cells: ["LED", "Forward", "Current to light", "Indicator lamps, displays, remote controls, lighting"], noteAmber: "Board 2025 asked: Zener and photodiode are reverse biased; the LED is not." },
        ],
      },
      practiceSet: [
        { prompt: "In which bias is an LED operated?", answer: "Forward bias" },
        { prompt: "Which diode is used as a voltage regulator?", answer: "Zener diode" },
        { prompt: "Give one use of an LED.", answer: "Indicator lamps (also displays, remote controls, lighting)" },
      ],
      pyqExampleId: "9fd57248-7253-43f0-9562-f6612e884270",
      traps: [
        {
          title: "LED in reverse bias",
          body: "An LED gives light only in FORWARD bias, when carriers recombine. Zener and photodiodes are the reverse-biased ones.",
        },
        {
          title: "Transformer as a voltage regulator",
          body: "A transformer changes ac voltage; it does not hold a dc voltage steady. That is the Zener diode's job.",
        },
      ],
    },
  ],
};
