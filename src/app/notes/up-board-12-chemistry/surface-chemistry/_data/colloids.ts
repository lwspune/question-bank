import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SC_COLLOIDS_NOTE: SubtopicNote = {
  subtopicName: "Colloids",
  title: "True Solutions, Colloids and Suspensions",
  oneLineDefinition:
    "How a colloid sits between a true solution and a suspension by particle size, and the properties that tell the three apart.",
  whyItMatters:
    "1 question, from the 2023 UP Board paper: differentiate a true solution from a suspension. A table of particle size, appearance, filtration and settling answers it, and the same table places a colloid between them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcsc-three-systems",
      name: "True solution, colloid and suspension",
      intuition:
        "Salt in water breaks down to single ions: too small to see, scatter light or settle. Sand in water stays as grains big enough to see and to sink. Between them lie particles a few nanometres to a micrometre across, too small to settle or to be seen but large enough to scatter light: the colloids.",
      definition:
        "- **True solution:** particle size below 1 nm; homogeneous, transparent; passes through filter paper and parchment; never settles.\n" +
        "- **Colloid:** particle size from 1 nm to 1000 nm; looks homogeneous but is heterogeneous; passes through filter paper but not parchment; does not settle; scatters light.\n" +
        "- **Suspension:** particle size above 1000 nm; heterogeneous, opaque; does not pass even through filter paper; settles on standing; particles visible.\n" +
        "- A colloid has two parts: the **dispersed phase** (the particles) and the **dispersion medium** (in which they are spread).",
      table: {
        columns: ["Property", "True solution", "Colloid", "Suspension"],
        rows: [
          { cells: ["Particle size", "Below 1 nm", "1 nm to 1000 nm", "Above 1000 nm"], pyqExampleId: "b59d425c-503c-47ca-9220-bac87d45845b", noteAmber: "UP Board 2023 asked true solution against suspension." },
          { cells: ["Nature", "Homogeneous", "Heterogeneous, looks homogeneous", "Heterogeneous"] },
          { cells: ["Filter paper", "Passes", "Passes", "Does not pass"] },
          { cells: ["Parchment membrane", "Passes", "Does not pass", "Does not pass"] },
          { cells: ["Settling", "Never", "Does not settle", "Settles on standing"] },
          { cells: ["Light", "No scattering", "Scatters (Tyndall effect)", "Opaque"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the range of particle size in a colloid?", answer: "1 nm to 1000 nm" },
        { prompt: "Which of the three passes through filter paper but not through parchment?", answer: "A colloid" },
        { prompt: "Name the two phases of a colloid.", answer: "The dispersed phase and the dispersion medium" },
      ],
      pyqExampleId: "b59d425c-503c-47ca-9220-bac87d45845b",
      traps: [
        {
          title: "Size without units",
          body: "Write the limits with units: below 1 nm, 1 to 1000 nm, above 1000 nm. A bare \"1 to 1000\" earns nothing.",
        },
        {
          title: "Colloids are homogeneous",
          body: "A colloid looks homogeneous but is heterogeneous: it has a dispersed phase and a medium.",
        },
      ],
    },
  ],
};
