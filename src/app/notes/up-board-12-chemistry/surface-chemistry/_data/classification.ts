import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SC_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification of Colloids",
  title: "Classification of Colloids: Lyophilic, Lyophobic and Micelles",
  oneLineDefinition:
    "Lyophilic and lyophobic colloids and why the second coagulate easily; multimolecular, macromolecular and associated colloids; and how micelles let soap clean.",
  whyItMatters:
    "7 questions, all from the 2023 UP Board paper. Lyophilic against lyophobic colloids came five times: as a difference table, with examples, and with why lyophobic sols coagulate easily. The other two asked multimolecular against macromolecular colloids and how soap cleans by micelle formation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcsc-lyophilic",
      name: "Lyophilic and lyophobic colloids",
      intuition:
        "Some substances like their medium: starch or gum in water is surrounded by water molecules and forms a colloid just by stirring. Others do not: gold or arsenic sulphide has no liking for water, so its particles stay in colloid form only because they carry the same charge and repel each other. Take that charge away, with a little salt, and they clump and settle.",
      definition:
        "- **Lyophilic (solvent loving):** strong attraction between the dispersed phase and the medium. Formed by direct mixing; **reversible** (the dried residue goes back into colloid form on adding the medium); **stable**, not easily coagulated. Examples: starch, gum, gelatin, proteins in water.\n" +
        "- **Lyophobic (solvent hating):** little attraction between phase and medium. Made only by special methods; **irreversible**; **unstable**. Examples: sols of gold, As₂S₃, Fe(OH)₃.\n" +
        "- **Why lyophobic sols coagulate easily:** their stability comes only from the charge on the particles. A small amount of electrolyte neutralises that charge, and with no protective layer of solvent the particles come together and settle. Lyophilic sols are also protected by a layer of solvent.",
      table: {
        columns: ["Point", "Lyophilic colloid", "Lyophobic colloid"],
        rows: [
          { cells: ["Attraction for the medium", "Strong", "Little or none"] },
          { cells: ["Preparation", "Direct mixing", "Special methods only"] },
          { cells: ["Reversibility", "Reversible", "Irreversible"], pyqExampleId: "347615f8-fe63-472d-a6fc-658995f03842" },
          { cells: ["Stability", "Stable; not easily coagulated", "Unstable; coagulated by a little electrolyte"], pyqExampleId: "84be6b7b-7b9a-4756-b7da-0f2a01715d59" },
          { cells: ["Examples", "Starch, gum, gelatin", "Gold sol, As₂S₃ sol, Fe(OH)₃ sol"], pyqExampleId: "fa4ea22b-ed3c-4e8c-b03f-84b2c93f3bd0", noteAmber: "UP Board 2023 asked two examples of each." },
        ],
      },
      practiceSet: [
        { prompt: "Is gelatin in water a lyophilic or a lyophobic colloid?", answer: "Lyophilic" },
        { prompt: "Why is a lyophobic sol called irreversible?", answer: "Once its particles settle out, adding the medium again does not bring back the colloid" },
        { prompt: "Name two lyophobic sols.", answer: "Gold sol and arsenious sulphide sol (or ferric hydroxide sol)" },
      ],
      pyqExampleId: "e2ff503c-b5cc-407e-b6d5-db0441967fb7",
      traps: [
        {
          title: "Mixing up the stable one",
          body: "Lyophilic means solvent loving and is the stable, reversible one. Lyophobic is the unstable one that a pinch of salt coagulates.",
        },
        {
          title: "A difference table of three lines",
          body: "Board marks expect four or five points: attraction, preparation, reversibility, stability, examples.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcsc-multimolecular",
      name: "Multimolecular, macromolecular and associated colloids",
      intuition:
        "There are three ways to reach colloid size. Many small molecules can huddle together (sulphur sol). One molecule can be big enough by itself (starch, protein). Or soap-like molecules can float alone at low concentration and gather into balls, micelles, once there are enough of them.",
      definition:
        "- **Multimolecular colloid:** many small atoms or molecules (each under 1 nm) aggregate, held by van der Waals forces, into particles of colloid size. Usually lyophobic. Examples: gold sol, sulphur sol (S₈ molecules).\n" +
        "- **Macromolecular colloid:** single large molecules that are themselves of colloid size, their atoms joined by covalent bonds. Usually lyophilic. Examples: starch, cellulose, proteins, nylon.\n" +
        "- **Associated colloid (micelle):** a substance that is a strong electrolyte at low concentration but forms aggregates (micelles) above the **critical micelle concentration (CMC)** and above the **Kraft temperature**. Examples: soaps and detergents.\n" +
        "- **Cleansing action of soap:** a soap anion RCOO⁻ has a long hydrophobic hydrocarbon tail and a hydrophilic COO⁻ head. The tails dissolve in a drop of oil or grease while the heads stay in the water, so the drop is wrapped in a micelle with negative charges outside. The charged micelles repel each other, stay emulsified, and are washed away.",
      table: {
        columns: ["Point", "Multimolecular", "Macromolecular", "Associated"],
        rows: [
          { cells: ["Particle", "Aggregate of many small molecules", "One large molecule", "Micelle of many ions, above the CMC"], pyqExampleId: "3011e5f6-b8ea-4806-bf71-f54e4dda927b", noteAmber: "UP Board 2023 asked multimolecular against macromolecular." },
          { cells: ["Forces inside", "Van der Waals", "Covalent bonds", "Hydrophobic tails together, heads outside"] },
          { cells: ["Usual type", "Lyophobic", "Lyophilic", "Depends on concentration"] },
          { cells: ["Examples", "Gold sol, sulphur sol", "Starch, proteins, cellulose", "Soap, detergents"] },
        ],
      },
      practiceSet: [
        { prompt: "Is a sulphur sol multimolecular or macromolecular?", answer: "Multimolecular: S₈ molecules aggregate" },
        { prompt: "What is the critical micelle concentration?", answer: "The concentration above which micelles form" },
        { prompt: "Which part of a soap anion dissolves in grease?", answer: "The long hydrocarbon tail" },
      ],
      pyqExampleId: "3aaa37e4-b8ab-40cf-abc2-78817673011a",
      traps: [
        {
          title: "Micelles at any concentration",
          body: "Soap forms micelles only above the critical micelle concentration and above the Kraft temperature; below them it behaves as an ordinary electrolyte.",
        },
        {
          title: "The head in the oil",
          body: "The hydrocarbon tail goes into the grease and the ionic COO⁻ head points into the water. Drawn the other way, the cleaning cannot work.",
        },
      ],
    },
  ],
};
