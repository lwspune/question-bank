import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PG_PHASES_NOTE: SubtopicNote = {
  subtopicName: "Phases of Growth",
  title: "Phases of Growth: Cell Division, Enlargement and Maturation",
  oneLineDefinition:
    "The three phases of growth, cell formation, cell enlargement and cell maturation, and the lag, log and stationary rates that match them.",
  whyItMatters:
    "One exercise question: list the phases of growth. Each phase lines up with one part of the sigmoid growth curve on a later page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpg-phases",
      name: "The three phases of growth",
      intuition:
        "First the cells are made, then they swell up with water, then they settle into their final jobs. Growth is slow, then fast, then slow again.",
      definition:
        "Meristem cells divide, enlarge and differentiate, giving three phases:\n" +
        "- **Phase of cell division (formation):** thin-walled, non-vacuolated cells with a prominent nucleus divide by mitosis; one daughter stays meristematic. Growth is **slow (lag phase)**.\n" +
        "- **Phase of cell enlargement (elongation):** the new cell becomes **vacuolated**, absorbs water, turns turgid and enlarges; new wall material is made. Growth is **fastest (log or exponential phase)**.\n" +
        "- **Phase of cell maturation (differentiation):** the cell specializes and matures. Growth slows to a **steady state (stationary phase)**.\n\n" +
        "In a root tip these appear as the zone of cell formation, the zone of elongation and the zone of maturation.\n\n" +
        "**Conditions for growth:** water, nutrients, optimum temperature (25 to 35 °C), oxygen, light, gravity and growth hormones.",
      table: {
        columns: ["Phase", "What happens", "Rate"],
        rows: [
          { cells: ["Cell division", "Mitosis in meristem", "Slow (lag)"] },
          { cells: ["Cell enlargement", "Vacuolation, water uptake", "Fastest (log)"] },
          { cells: ["Cell maturation", "Specialization", "Steady (stationary)"] },
        ],
      },
      pyqExampleId: "9e382152-6b06-4a32-a822-9f38c4693fca",
      selfCheckExample: {
        prompt: "In which phase does a cell first develop a large vacuole?",
        steps: ["Meristem cells are non-vacuolated.", "During enlargement the cell absorbs water and becomes vacuolated."],
        answer: "The phase of cell enlargement (elongation).",
      },
      practiceSet: [
        { prompt: "In which phase is the growth rate highest?", answer: "Cell enlargement (log phase)" },
        { prompt: "Name the three phases of growth.", answer: "Cell division, cell enlargement, cell maturation" },
      ],
      traps: [
        {
          title: "Division is the slow phase",
          body: "Cell **division** gives the **slow** lag phase; the fastest growth is during **enlargement**, when cells swell with water.",
        },
      ],
    },
  ],
};
