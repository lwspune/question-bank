import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SS_LATTICES_NOTE: SubtopicNote = {
  subtopicName: "Crystal Lattices and Unit Cells",
  title: "Crystal Lattices, Unit Cells and the Seven Crystal Systems",
  oneLineDefinition:
    "What a crystal lattice and a unit cell are, the six parameters of a unit cell, the seven crystal systems, and the cubic structure of sodium chloride.",
  whyItMatters:
    "2 questions, both MCQs from the 2023 UP Board paper: the crystal system with a ≠ b ≠ c and all angles 90°, and the lattice of sodium chloride. Both come straight from the table of seven crystal systems and the NaCl structure.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcss-crystal-systems",
      name: "Unit cell parameters and the seven crystal systems",
      intuition:
        "A crystal is one small box of particles repeated in every direction. Describe the box and you describe the crystal: three edge lengths and three angles between the edges. Only seven different box shapes are possible, from the perfect cube to the box with no equal sides and no equal angles.",
      definition:
        "- **Crystal lattice:** a regular three-dimensional arrangement of points in space, each point standing for a particle.\n" +
        "- **Unit cell:** the smallest portion of the lattice which, repeated in different directions, gives the whole lattice.\n" +
        "- A unit cell is described by its edge lengths **a, b, c** and the angles **α** (between b and c), **β** (between a and c) and **γ** (between a and b).\n" +
        "- **Primitive** unit cells have particles at the corners only; **centred** ones have more at the body centre, face centres or end centres. There are 14 Bravais lattices in all.\n" +
        "- **Sodium chloride:** Cl⁻ ions form a face centred cubic (ccp) lattice and Na⁺ ions fill all the octahedral voids; each ion has six neighbours of the other kind (6:6 coordination).",
      table: {
        columns: ["Crystal system", "Edges", "Angles", "Example"],
        rows: [
          { cells: ["Cubic", "a = b = c", "α = β = γ = 90°", "NaCl, zinc blende, Cu"], pyqExampleId: "59c08132-fb67-462e-8c40-84bdb8e78607", noteAmber: "UP Board 2023 MCQ: the NaCl crystal is face centred cubic." },
          { cells: ["Tetragonal", "a = b ≠ c", "α = β = γ = 90°", "White tin, SnO₂, TiO₂"] },
          { cells: ["Orthorhombic", "a ≠ b ≠ c", "α = β = γ = 90°", "Rhombic sulphur, KNO₃, BaSO₄"], pyqExampleId: "15fcac64-ced1-4c41-86cc-25fed8dbc874", noteAmber: "UP Board 2023 MCQ." },
          { cells: ["Hexagonal", "a = b ≠ c", "α = β = 90°, γ = 120°", "Graphite, ZnO, CdS"] },
          { cells: ["Rhombohedral (trigonal)", "a = b = c", "α = β = γ ≠ 90°", "Calcite, cinnabar (HgS)"] },
          { cells: ["Monoclinic", "a ≠ b ≠ c", "α = γ = 90°, β ≠ 90°", "Monoclinic sulphur, Na₂SO₄·10H₂O"] },
          { cells: ["Triclinic", "a ≠ b ≠ c", "α ≠ β ≠ γ ≠ 90°", "K₂Cr₂O₇, CuSO₄·5H₂O, H₃BO₃"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the crystal system with a = b ≠ c and α = β = γ = 90°.", answer: "Tetragonal" },
        { prompt: "Which crystal system has the most general unit cell, with no equal edges and no equal angles?", answer: "Triclinic" },
        { prompt: "How many Na⁺ ions surround each Cl⁻ ion in sodium chloride?", answer: "Six (6:6 coordination)" },
      ],
      pyqExampleId: "15fcac64-ced1-4c41-86cc-25fed8dbc874",
      traps: [
        {
          title: "Orthorhombic and tetragonal",
          body: "Both have all angles 90°. Tetragonal has two equal edges (a = b ≠ c); orthorhombic has none equal.",
        },
        {
          title: "Hexagonal's odd angle",
          body: "In the hexagonal system γ is 120°, not 90°. In rhombohedral all three angles are equal but not 90°.",
        },
      ],
    },
  ],
};
