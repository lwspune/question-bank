import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_DF_ACTINOIDS_NOTE: SubtopicNote = {
  subtopicName: "The Actinoids",
  title: "The Actinoids Compared With the Lanthanoids",
  oneLineDefinition:
    "Why the actinoids show many more oxidation states than the lanthanoids, which actinoids reach +5, +6 and +7, and how the two series compare in size, contraction and oxidation states.",
  whyItMatters:
    "4 questions, all from the 2025 and 2026 papers. Three are about oxidation states: the oxidation states of the lanthanoids and actinoids (2025), why the range is greater in the actinoids (2026), and a comparison of the two series (2026). The fourth, from 2026, compares their atomic and ionic sizes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcdf-anox",
      name: "Oxidation states of the actinoids",
      intuition:
        "In the lanthanoids the 4f electrons sit deep inside the atom and seldom take part in bonding, so +3 is nearly the whole story. In the actinoids the 5f, 6d and 7s levels are close in energy and the 5f electrons are held less firmly, so more of them can be used and the oxidation states spread much wider.",
      definition:
        "- **Reason for the wider range:** the 5f, 6d and 7s levels have comparable energies, so electrons from all three can take part in bonding.\n" +
        "- The 5f electrons are more effectively shielded from the nuclear charge than the 4f electrons, so they are less firmly held and are available for bonding.\n" +
        "- **+3** is the general oxidation state of the actinoids.\n" +
        "- The **maximum** oxidation state rises from +4 in thorium to +5 in protactinium, +6 in uranium and +7 in neptunium, then falls in the later elements.\n" +
        "- The actinoids, like the lanthanoids, have more compounds in the +3 state than in the +4 state.\n" +
        "- **Lanthanoids, for contrast:** mainly +3, with +2 and +4 in a few, so their range is small.",
      table: {
        columns: ["Element", "Highest oxidation state"],
        rows: [
          { cells: ["Thorium (90)", "+4"] },
          { cells: ["Protactinium (91)", "+5"] },
          {
            cells: ["Uranium (92)", "+6"],
            noteAmber: "Board 2026 asked why the actinoids show a greater range of oxidation states than the lanthanoids.",
            pyqExampleId: "af3d88c0-7c2c-45f8-a6cb-1a0d70b369ad",
          },
          { cells: ["Neptunium (93) and plutonium (94)", "+7"] },
          {
            cells: ["Later actinoids", "Falls back, mostly +3"],
            pyqExampleId: "e373f3fb-6312-4540-950d-8f5f93044279",
          },
        ],
        caption: "The first half of the series shows the high states; the second half behaves more like the lanthanoids.",
      },
      selfCheckExample: {
        prompt: "Which actinoid shows +5 as its highest oxidation state, and which shows +6?",
        steps: [
          "The maximum rises by one from thorium (+4) along the early actinoids.",
          "Protactinium is next (+5), then uranium (+6).",
        ],
        answer: "Protactinium shows +5; uranium shows +6",
      },
      practiceSet: [
        { prompt: "What is the general oxidation state of the actinoids?", answer: "+3" },
        { prompt: "Name an actinoid that reaches +7.", answer: "Neptunium (or plutonium)" },
        { prompt: "Which three sets of orbitals are close in energy in the actinoids?", answer: "5f, 6d and 7s" },
      ],
      pyqExampleId: "af3d88c0-7c2c-45f8-a6cb-1a0d70b369ad",
      traps: [
        {
          title: "Saying actinoids show only +3",
          body: "+3 is common, but the early actinoids go well beyond it: uranium to +6, neptunium to +7. The question is about the wider RANGE, so name the high states.",
        },
        {
          title: "Giving the reason for one series only",
          body: "A comparison needs both sides: 5f, 6d and 7s close in energy in the actinoids, and 4f buried deep and seldom used in the lanthanoids.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcdf-ancompare",
      name: "Lanthanoids and actinoids side by side",
      intuition:
        "Both series fill f orbitals, so both shrink steadily as the nuclear charge rises. The 5f orbitals shield even worse than the 4f, so each step in the actinoids shrinks the atom more. The wider range of oxidation states comes from the actinoids being heavier and their 5f electrons being easier to use.",
      definition:
        "- **Size:** both series show a gradual decrease in the size of atoms and M³⁺ ions with increasing atomic number: the lanthanoid contraction and the actinoid contraction.\n" +
        "- **Cause:** poor shielding of the rising nuclear charge by the f electrons. The actinoid contraction is greater from element to element because 5f electrons shield more poorly.\n" +
        "- **Oxidation states:** lanthanoids mainly +3 (a few +2 or +4); actinoids +3 common but up to +7.\n" +
        "- **Radioactivity:** the actinoids are radioactive elements; the later ones have half-lives from a day down to 3 minutes (lawrencium), which makes them hard to study.\n" +
        "- **How to write a \"compare\" answer:** one row per point, each side named, as in the table.",
      table: {
        columns: ["Point", "Lanthanoids", "Actinoids"],
        rows: [
          { cells: ["Orbitals being filled", "4f", "5f"] },
          {
            cells: ["Atomic and ionic size", "Decrease steadily: the lanthanoid contraction", "Decrease steadily, by more at each step: the actinoid contraction"],
            noteAmber: "Board 2026 asked this comparison of sizes.",
            pyqExampleId: "df58578f-9d03-4342-9fe1-b9744eb3278f",
          },
          { cells: ["Reason for the contraction", "Poor shielding by 4f electrons", "Even poorer shielding by 5f electrons"] },
          { cells: ["Oxidation states", "Mainly +3; +2 and +4 in a few", "+3 common; up to +7 in the early members"] },
          { cells: ["Range of oxidation states", "Small, because 4f electrons seldom take part in bonding", "Wide, because 5f, 6d and 7s are close in energy"] },
        ],
        caption: "Each row is one mark in a \"compare\" question; write both columns.",
      },
      selfCheckExample: {
        prompt: "Which f orbitals shield the nuclear charge less effectively, 4f or 5f, and what does this do to the contraction in each series?",
        steps: [
          "5f electrons shield more poorly than 4f electrons.",
          "So the size falls more sharply from one element to the next in the actinoids.",
        ],
        answer: "5f; the actinoid contraction is greater from element to element",
      },
      practiceSet: [
        { prompt: "Name the orbitals filled in the actinoids.", answer: "5f" },
        { prompt: "Are the actinoids radioactive?", answer: "Yes, all of them" },
        { prompt: "Which series shows the smaller range of oxidation states?", answer: "The lanthanoids" },
      ],
      pyqExampleId: "df58578f-9d03-4342-9fe1-b9744eb3278f",
      traps: [
        {
          title: "Saying the actinoids grow larger",
          body: "Both series get smaller along the row. The actinoids shrink by MORE at each step, not less.",
        },
        {
          title: "Writing one side of the comparison",
          body: "\"Compare\" means both series in every point. An answer about the actinoids alone gets half the marks.",
        },
      ],
    },
  ],
};
