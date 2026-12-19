import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PO_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification of Polymers",
  title: "Classifying Polymers: Source, Structure and Forces",
  oneLineDefinition:
    "Polymers are macromolecules built from many repeating monomer units; they are classed by source (natural, semi-synthetic, synthetic), by structure (linear, branched, cross-linked) and by forces (elastomers, fibres, thermoplastics, thermosetting plastics such as bakelite).",
  whyItMatters:
    "4 questions: one from 2023, one from 2024 and two from 2025. Short answers ask what macromolecules are (2025) and an example of a synthetic and a condensation polymer (2024). The thermosetting plastic is an MCQ in both 2023 and 2025, bakelite each time.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpo-source",
      name: "Macromolecules and classification by source",
      intuition:
        "A polymer is a long chain made by linking the same small unit again and again, like beads on a string. Nature makes some of these chains, chemists make others, and a few are natural chains that chemists have modified.",
      definition:
        "- **Macromolecules:** very large molecules, molecular mass about 10³ to 10⁷ u. **Polymers** are macromolecules made of many repeating **monomer** units.\n" +
        "- **Natural:** starch, cellulose, proteins, nucleic acids, natural rubber.\n" +
        "- **Semi-synthetic:** made from natural polymers: cellulose acetate (rayon), cellulose nitrate.\n" +
        "- **Synthetic:** made in the laboratory: polythene, PVC, nylon, Teflon, terylene, Buna-S.\n" +
        "- By structure: **linear** (HDPE, PVC), **branched** (LDPE), **cross-linked** (bakelite, melamine).",
      table: {
        columns: ["Class", "Examples"],
        rows: [
          { cells: ["Natural", "Starch, cellulose, proteins, natural rubber"] },
          { cells: ["Semi-synthetic", "Rayon (cellulose acetate)"] },
          { cells: ["Synthetic", "Polythene, PVC, nylon, terylene"] },
        ],
      },
      practiceSet: [
        { prompt: "Is rayon natural, semi-synthetic or synthetic?", answer: "Semi-synthetic" },
        { prompt: "Name a natural polymer that is a protein.", answer: "Silk (or wool, or any protein)" },
        { prompt: "What is the small repeating unit of a polymer called?", answer: "A monomer" },
      ],
      pyqExampleId: "200ec6ee-7fac-4268-bbb7-4cda3ed4db3a",
      traps: [
        {
          title: "Every macromolecule as synthetic",
          body: "Starch, cellulose, proteins and DNA are natural macromolecules. Synthetic ones are only one class.",
        },
        {
          title: "Rayon as natural",
          body: "Rayon is cellulose that has been chemically treated: a SEMI-synthetic polymer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcpo-forces",
      name: "Thermoplastics and thermosetting plastics",
      intuition:
        "A thermoplastic is made of separate chains that slide apart when warm, so it softens and can be remoulded. A thermosetting plastic forms bonds between its chains as it sets, locking it into one rigid network that never softens again.",
      definition:
        "- **Elastomers:** weakest forces, stretch and spring back: natural rubber, Buna-S, neoprene.\n" +
        "- **Fibres:** strong forces (H-bonds), high tensile strength: nylon-6,6, terylene.\n" +
        "- **Thermoplastics:** linear or slightly branched; soften on heating and harden on cooling, again and again: polythene, PVC, polystyrene, PVA.\n" +
        "- **Thermosetting plastics:** heavily **cross-linked** on heating; cannot be softened again: **bakelite**, urea-formaldehyde, melamine.",
      table: {
        columns: ["Type", "Forces", "Examples"],
        rows: [
          { cells: ["Elastomer", "Weakest", "Natural rubber, neoprene"] },
          { cells: ["Fibre", "Strong (H-bonds)", "Nylon-6,6, terylene"] },
          { cells: ["Thermoplastic", "Intermediate", "Polythene, PVC"] },
          { cells: ["Thermosetting", "Cross-links", "Bakelite, melamine"] },
        ],
      },
      practiceSet: [
        { prompt: "Can PVC be remoulded on heating?", answer: "Yes: it is a thermoplastic" },
        { prompt: "Why can bakelite not be softened again after setting?", answer: "It is heavily cross-linked" },
        { prompt: "What kind of polymer is neoprene by its forces?", answer: "An elastomer" },
      ],
      pyqExampleId: "a19d2f72-d53e-4417-86b4-a352e07c4d2b",
      traps: [
        {
          title: "Nylon or PVC as thermosetting",
          body: "Nylon is a fibre and PVC a thermoplastic. Bakelite is the standard thermosetting plastic.",
        },
        {
          title: "Thermosets soften when hot",
          body: "It is THERMOplastics that soften on heating. Thermosetting plastics set permanently.",
        },
      ],
    },
  ],
};
