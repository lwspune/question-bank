import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_DF_POSITION_NOTE: SubtopicNote = {
  subtopicName: "Position in the Periodic Table",
  title: "The d-Block in the Periodic Table: Four Transition Series",
  oneLineDefinition:
    "The d-block holds groups 3 to 12, in which the d orbitals fill; it forms four transition series, the first (3d) running from scandium (21) to zinc (30), and copper, silver and gold are the coinage metals.",
  whyItMatters:
    "3 questions, all MCQs: two from 2023 and one from 2025. They ask which metals are the coinage metals (2023), which element is in the first transition series (2023) and the atomic numbers of the 3d series (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcdf-series",
      name: "The four transition series",
      intuition:
        "Across each long period, after the s-block, ten elements fill the d orbitals of the shell below. Each such row of ten is a transition series, named after the d subshell being filled.",
      definition:
        "- **d-block:** groups 3 to 12, between the s-block and the p-block.\n" +
        "- **Transition element:** one with an incompletely filled d subshell in the atom or in a common ion. Zn, Cd and Hg (full d¹⁰ always) are not regarded as transition metals, though they sit in the d-block.\n" +
        "- **Coinage metals:** Cu, Ag and Au (group 11), long used for coins.",
      table: {
        columns: ["Series", "Subshell filled", "Elements", "Atomic numbers"],
        rows: [
          { cells: ["First", "3d", "Sc to Zn", "21 to 30"], noteAmber: "Board 2025 asked the atomic numbers of the 3d series." },
          { cells: ["Second", "4d", "Y to Cd", "39 to 48"] },
          { cells: ["Third", "5d", "La, Hf to Hg", "57, 72 to 80"] },
          { cells: ["Fourth", "6d", "Ac, Rf to Cn", "89, 104 to 112"] },
        ],
      },
      practiceSet: [
        { prompt: "Which metals are called coinage metals?", answer: "Copper, silver and gold" },
        { prompt: "To which transition series does cadmium belong?", answer: "The second (4d) series" },
        { prompt: "Name the first and last elements of the 3d series.", answer: "Scandium and zinc" },
      ],
      pyqExampleId: "766a8d44-6eb0-441f-8642-4854371f0ee9",
      traps: [
        {
          title: "3d series from 22",
          body: "The 3d series starts at SCANDIUM, Z = 21, and ends at zinc, Z = 30: ten elements.",
        },
        {
          title: "Fe, Co, Ni as coinage metals",
          body: "Coinage metals are Cu, Ag and Au of group 11. Fe, Co and Ni are the ferrous metals of the 3d series.",
        },
      ],
    },
  ],
};
