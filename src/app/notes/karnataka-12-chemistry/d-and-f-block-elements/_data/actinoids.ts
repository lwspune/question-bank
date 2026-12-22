import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_DF_ACTINOIDS_NOTE: SubtopicNote = {
  subtopicName: "The Actinoids",
  title: "The Actinoids and Their Highest Oxidation States",
  oneLineDefinition:
    "The actinoids, Th (90) to Lr (103), fill the 5f subshell; they show +3 in general, but the early members reach much higher states because 5f, 6d and 7s are close in energy.",
  whyItMatters:
    "1 question: a 2026 (Exam 1) MCQ matches five actinoids with their maximum oxidation states. Learn how the highest state climbs from thorium to neptunium and then falls.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacdf-an-highest",
      name: "Maximum oxidation states across the actinoids",
      intuition:
        "In the early actinoids the 5f, 6d and 7s electrons are all at about the same energy, so the atom can give away many of them. Further along, the 5f electrons are held more tightly, the high states die away and only +3 is left.",
      definition:
        "- **General state:** the actinoids show +3 in general, and like the lanthanoids they have more compounds in +3 than in +4.\n" +
        "- **Early members go higher:** the maximum oxidation state rises from +4 in Th to +5 in Pa, +6 in U and +7 in Np, then falls in the elements that follow. Pu also reaches +7, Am reaches +6, and the last members show only +3.\n" +
        "- **Why a wide range:** the 5f, 6d and 7s levels have comparable energies.\n" +
        "- **Other points of comparison with the lanthanoids:** all actinoids are radioactive; the actinoid contraction is greater from element to element, because 5f electrons shield more poorly than 4f; the actinoids are highly reactive metals, especially when finely divided.\n" +
        "- **For a match-the-list item:** recall the climb Th, Pa, U, Np (one step at a time), then the fall, ending at lawrencium.",
      table: {
        columns: ["Actinoid", "Atomic number", "Highest oxidation state"],
        rows: [
          { cells: ["Thorium (Th)", "90", "+4"] },
          { cells: ["Protactinium (Pa)", "91", "+5"] },
          { cells: ["Uranium (U)", "92", "+6"] },
          { cells: ["Neptunium (Np)", "93", "+7"] },
          {
            cells: ["Plutonium (Pu)", "94", "+7"],
            noteAmber: "Board 2026 (Exam 1) asked to match five actinoids with their maximum oxidation states.",
          },
          { cells: ["Americium (Am)", "95", "+6"] },
          { cells: ["Lawrencium (Lr)", "103", "+3"] },
        ],
      },
      practiceSet: [
        { prompt: "Which oxidation state do the actinoids show in general?", answer: "+3" },
        { prompt: "Why do the actinoids show a wider range of oxidation states than the lanthanoids?", answer: "Their 5f, 6d and 7s levels have comparable energies, so more electrons can take part" },
        { prompt: "What is the highest oxidation state of americium?", answer: "+6" },
      ],
      pyqExampleId: "6734bc85-98c7-4b0e-b766-b42abd6c3444",
      traps: [
        {
          title: "Giving every actinoid only the common state",
          body: "The common state is the floor, not the ceiling. Uranium and the elements just after it reach far higher states.",
        },
        {
          title: "Letting the maximum keep rising to the end",
          body: "The highest state climbs from thorium to neptunium and then falls. Lawrencium, the last actinoid, shows only the common state.",
        },
      ],
    },
  ],
};
