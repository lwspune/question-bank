import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_SE_BANDS_NOTE: SubtopicNote = {
  subtopicName: "Classification of Metals, Conductors and Semiconductors",
  title: "Energy Bands: Conductors, Semiconductors and Insulators",
  oneLineDefinition:
    "In a solid the atoms' levels spread into a valence band and a conduction band; overlapping bands make a conductor, a small gap (about 1 eV) a semiconductor, and a wide gap (over 3 eV) an insulator.",
  whyItMatters:
    "13 questions, from every year from 2023 to 2026. Classifying conductors, semiconductors and insulators by energy bands, or explaining what energy bands are, was asked ten times: in 2023, three times each in 2024, 2025 and 2026. The band gap of a semiconductor (about 1 eV) was a 2026 MCQ, and the effect of temperature on a metal and a semiconductor came in 2023 and 2025. Most are 3 to 5 mark answers that need the three band diagrams side by side.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppse-energy-bands",
      name: "Energy bands and the three kinds of solid",
      intuition:
        "One atom has sharp energy levels. Pack billions of atoms into a crystal and each level spreads into a band of closely spaced levels. Whether a solid conducts depends on one thing: can electrons in the top filled band reach empty levels above it easily, with difficulty, or not at all?",
      definition:
        "In a solid, atomic energy levels broaden into **energy bands**. The highest band filled with electrons is the **valence band**; the next band above is the **conduction band**; the gap between them is the **forbidden energy gap** E_g, where no electron can be. Only electrons in the conduction band (and holes in the valence band) carry current. The three kinds of solid differ in E_g, as below.",
      table: {
        columns: ["Solid", "Band picture", "Energy gap", "Conduction"],
        rows: [
          { cells: ["Conductor (metal)", "Valence and conduction bands overlap, or the conduction band is partly filled", "None", "Very good: many free electrons at any temperature"], pyqExampleId: "94d1ec8f-6456-4162-9d6b-88bf39edbde5" },
          { cells: ["Semiconductor", "Valence band full, conduction band empty at 0 K, small gap", "Small, below 3 eV (Si 1.1 eV, Ge 0.7 eV)", "Poor at 0 K; rises as heat lifts electrons across the gap"] },
          { cells: ["Insulator", "Valence band full, conduction band empty, wide gap", "Large, above 3 eV (diamond about 6 eV)", "Practically none: electrons cannot cross the gap"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the forbidden energy gap?", answer: "The energy gap between the top of the valence band and the bottom of the conduction band, where electrons cannot exist" },
        { prompt: "Diamond has a band gap of about 6 eV. Is it a conductor, semiconductor or insulator?", answer: "An insulator" },
      ],
      pyqExampleId: "94d1ec8f-6456-4162-9d6b-88bf39edbde5",
      traps: [
        {
          title: "Semiconductors conduct at 0 K",
          body: "At 0 K a pure semiconductor's conduction band is empty, so it behaves as an insulator. It conducts only when heat or light lifts electrons across the gap.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppse-gap-temperature",
      name: "Band gap values and the effect of temperature",
      intuition:
        "Heat does two different things. In a metal, which already has plenty of free electrons, it makes the ions vibrate more and get in the way, so conduction falls. In a semiconductor it lifts many more electrons across the gap, and that gain far outweighs the extra collisions, so conduction rises.",
      definition:
        "The size of the gap fixes how a solid responds to heat, and metals and semiconductors respond in **opposite** ways. A semiconductor's gap is about **1 eV**. The comparison is below.",
      table: {
        columns: ["Point", "Metal", "Semiconductor", "Insulator"],
        rows: [
          { cells: ["Typical energy gap", "Zero (bands overlap)", "About 1 eV", "Above 3 eV"], pyqExampleId: "938533ce-d812-4bff-ba95-9300b97cbfe4" },
          { cells: ["Temperature raised", "Conductivity falls (more collisions)", "Conductivity rises (more carriers)", "Stays practically zero"], pyqExampleId: "49a67914-f033-4e97-b67a-17e7c0d9f422" },
          { cells: ["Temperature coefficient of resistance", "Positive", "Negative", "Negative"] },
          { cells: ["At 0 K", "Still conducts", "Behaves as an insulator", "Insulator"] },
        ],
      },
      practiceSet: [
        { prompt: "How does the conductivity of a semiconductor change as its temperature rises?", answer: "It increases" },
      ],
      pyqExampleId: "49a67914-f033-4e97-b67a-17e7c0d9f422",
      traps: [
        {
          title: "Both conduct better when hot",
          body: "Only the semiconductor does. A metal's conductivity FALLS with temperature.",
        },
      ],
    },
  ],
};
