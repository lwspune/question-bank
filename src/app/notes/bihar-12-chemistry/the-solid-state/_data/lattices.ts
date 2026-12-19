import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SS_LATTICES_NOTE: SubtopicNote = {
  subtopicName: "Crystal Lattices and Unit Cells",
  title: "Crystal Lattices, Unit Cells and Bravais Lattices",
  oneLineDefinition:
    "A crystal lattice is the regular array of points in space; its smallest repeating part is the unit cell; there are 7 crystal systems and 14 Bravais lattices; NaCl is face centred cubic.",
  whyItMatters:
    "3 questions, all MCQs: one each from 2023, 2024 and 2025. They ask the number of crystal systems (2023), the structure of NaCl (2024) and the number of Bravais lattices (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcss-lattices",
      name: "Crystal systems and the NaCl lattice",
      intuition:
        "A unit cell is fixed by three edge lengths and three angles. Different equalities between them give the seven crystal systems; putting extra points at the body or face centres turns those seven into fourteen lattices.",
      definition:
        "- **Unit cell:** smallest part of the lattice that repeats in three dimensions; described by edges a, b, c and angles α, β, γ.\n" +
        "- **7 crystal systems:** cubic, tetragonal, orthorhombic, monoclinic, hexagonal, rhombohedral, triclinic.\n" +
        "- **14 Bravais lattices:** the 7 systems with primitive, body-centred, face-centred or end-centred cells.\n" +
        "- **Cubic:** a = b = c, all angles 90°; primitive, bcc and fcc.\n" +
        "- **NaCl:** Cl⁻ in an fcc lattice, Na⁺ in all the octahedral voids; coordination number 6:6. CsCl is body centred, coordination 8:8.",
      table: {
        columns: ["Crystal system", "Edges", "Angles"],
        rows: [
          { cells: ["Cubic", "a = b = c", "All 90°"] },
          { cells: ["Tetragonal", "a = b ≠ c", "All 90°"] },
          { cells: ["Orthorhombic", "a ≠ b ≠ c", "All 90°"] },
          { cells: ["Hexagonal", "a = b ≠ c", "90°, 90°, 120°"] },
          { cells: ["Triclinic", "a ≠ b ≠ c", "All different, none 90°"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the coordination number of each ion in NaCl?", answer: "6" },
        { prompt: "In which crystal system are all three edges equal and all angles 90°?", answer: "Cubic" },
        { prompt: "What is the coordination number in CsCl?", answer: "8 : 8" },
      ],
      pyqExampleId: "56b6cbd0-7c77-4154-b0f3-666e4c5713ac",
      traps: [
        {
          title: "Mixing up 7 and 14",
          body: "There are 7 crystal SYSTEMS but 14 Bravais LATTICES. Read which one the question asks for.",
        },
        {
          title: "NaCl as body centred",
          body: "NaCl is face centred cubic (6:6). CsCl is the body-centred one (8:8).",
        },
      ],
    },
  ],
};
