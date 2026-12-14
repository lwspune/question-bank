import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_LOWER_INVERTEBRATES_NOTE: SubtopicNote = {
  subtopicName: "Protozoa, Sponges, Cnidarians and Flatworms",
  title: "Protozoa, Sponges, Cnidarians and Flatworms",
  oneLineDefinition:
    "Amoeba and the ciliates, how sponges make gametes, Obelia, Aurelia and Hydra among the cnidarians, radial symmetry, and the flatworms with their levels of organisation.",
  whyItMatters:
    "Fourteen questions in the bank, five of them on cnidarians. Most ask for one feature, so learn the feature that names each group.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbili-protozoa-sponges",
      name: "Protozoa and sponges",
      intuition:
        "Protozoa are single cells that do everything; sponges are many cells with no true tissues, pumping water through pores.",
      definition:
        "- **Amoeba** is a protozoan: a **single cell** with no tissues, among the simplest animals, moving by **pseudopodia**. It is **not** pore-bearing.\n" +
        "- In **binary fission** one amoeba splits into two: **one parent**.\n" +
        "- **Ciliata** (such as *Paramecium*) have a **macronucleus and a micronucleus**.\n" +
        "- In **sponges** (Porifera) gametes form from **archaeocytes**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Why Amoeba is a protozoan", "Single cell, simplest, pseudopodia (not pore-bearing)"], pyqExampleId: "8543fc11-07f2-4ad0-b281-8cd341a920ba" },
          { cells: ["Parents in binary fission of Amoeba", "One"], pyqExampleId: "d9646d05-0339-41a2-9395-d97f0a3b9458" },
          { cells: ["Macronucleus and micronucleus", "Ciliata"], pyqExampleId: "6929e0f1-7b44-433d-ae42-d33f1d562e8b" },
          { cells: ["Cells that form gametes in sponges", "Archaeocytes"], pyqExampleId: "3365bdc6-78ef-4a53-8f26-3adab8212c66" },
        ],
      },
      pyqExampleId: "6929e0f1-7b44-433d-ae42-d33f1d562e8b",
      selfCheckExample: {
        prompt: "Which phylum is called pore-bearing: Protozoa or Porifera?",
        steps: ["Porifera means pore-bearer.", "Sponges carry many pores; Amoeba has none."],
        answer: "Porifera.",
      },
      practiceSet: [{ prompt: "Which protozoan class has two kinds of nucleus?", answer: "Ciliata" }],
      traps: [
        {
          title: "Pore-bearing is a sponge",
          body: "The statement that Amoeba is **pore-bearing** describes Porifera. Leave (d) out; the answer is a, b and c.",
        },
        {
          title: "Choanocytes move water",
          body: "Choanocytes line a sponge's canals and drive the water current. The gametes come from **archaeocytes**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbili-cnidarians",
      name: "Cnidarians and echinoderms",
      intuition:
        "Cnidarians are sea animals with stinging cells and two body forms, polyp and medusa; starfish and sea cucumbers belong to a different phylum.",
      definition:
        "- **Obelia**: marine, sedentary, colonial, polymorphic, with a **true alternation of generations**.\n" +
        "- **Aurelia** larvae in order: **planula, hydratuba, scyphistoma, ephyra**.\n" +
        "- The stinging cells of **Hydra** carry the poison **hypnotoxin**.\n" +
        "- In colonial cnidarians the **phyllozooid** is the zooid with a **protective cover**.\n" +
        "- Sea pen, blue coral and sea fan are cnidarians; the **sea cucumber** is an **echinoderm**. The **starfish** shows **radial symmetry**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Terms best for Obelia", "Marine, sedentary, colonial, polymorphic, true alternation of generations"], pyqExampleId: "1f130851-91d2-4e2f-b73e-778e9953b1f7" },
          { cells: ["Larval stages of Aurelia", "Planula, hydratuba, scyphistoma, ephyra"], pyqExampleId: "a7495d95-724c-48fb-bc47-83c1a5a7fe26" },
          { cells: ["Poison in Hydra's nematoblast", "Hypnotoxin"], pyqExampleId: "d32af05f-852f-478f-89f1-3bfa1192ab67" },
          { cells: ["Zooid with a protective cover", "Phyllozooid"], pyqExampleId: "b46033ef-3b75-4116-976b-1e166a228677" },
          { cells: ["Not a coelenterate", "Sea cucumber"], pyqExampleId: "0498c070-5ec3-4558-a5a9-e1026fa22fe7" },
          { cells: ["Animal with radial symmetry", "Starfish"], pyqExampleId: "4f97a613-e126-4380-8a6b-44c81446ed45" },
        ],
      },
      pyqExampleId: "a7495d95-724c-48fb-bc47-83c1a5a7fe26",
      selfCheckExample: {
        prompt: "In Aurelia, which stage frees the small ephyra larvae?",
        steps: ["The hydratuba grows into the scyphistoma.", "The scyphistoma divides across and frees ephyrae."],
        answer: "The scyphistoma.",
      },
      practiceSet: [
        { prompt: "What poison is in Hydra's stinging cells?", answer: "Hypnotoxin" },
        { prompt: "To which phylum does the sea cucumber belong?", answer: "Echinodermata" },
      ],
      traps: [
        {
          title: "Planula comes first",
          body: "The swimming **planula** is the first larva, and the **ephyra** comes last. Options that start with scyphistoma or hydratuba are out of order.",
        },
        {
          title: "Sea cucumber is not a cnidarian",
          body: "Sea pen, coral and sea fan all sting. The **sea cucumber** is an **echinoderm**, like the starfish.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbili-flatworms",
      name: "Flatworms",
      intuition:
        "Flatworms are the first animals with organs and three germ layers, but they have no body cavity.",
      definition:
        "- **Platyhelminthes**: flatworms, **triploblastic** and **acoelomate**, at the **organ level** of organisation.\n" +
        "- Porifera are at the cellular level and Coelenterata at the tissue level.\n" +
        "- The **tapeworm** has **no digestive system**; it absorbs food through its skin.\n" +
        "- *Fasciola hepatica* is the **liver fluke**; *Taenia solium* the **tapeworm**; *Ancylostoma* the **hookworm**; *Nereis* the **ragworm**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Platyhelminthes are", "Flatworms, triploblastic, acoelomate"], pyqExampleId: "234f8128-39ad-4730-bf60-0251666bbe56" },
          { cells: ["Phylum with organ-level organisation", "Platyhelminthes"], pyqExampleId: "712f92b6-b543-4dd4-884b-46ef846ec377" },
          { cells: ["Animal with no digestive system", "Tapeworm"], pyqExampleId: "84c18e3e-1151-41f2-9636-c58d104328b7" },
          { cells: ["Correct common names", "Fasciola liver fluke; Nereis ragworm"], pyqExampleId: "cddaff64-b196-4c49-aaa2-3d9151039301" },
        ],
      },
      pyqExampleId: "234f8128-39ad-4730-bf60-0251666bbe56",
      selfCheckExample: {
        prompt: "Which worm is Ancylostoma duodenale?",
        steps: ["Taenia is the tapeworm.", "Ancylostoma is the hookworm."],
        answer: "The hookworm.",
      },
      practiceSet: [{ prompt: "Which phylum first shows the organ level?", answer: "Platyhelminthes" }],
      traps: [
        {
          title: "Tapeworm and hookworm swapped",
          body: "The statements call *Taenia* a hookworm and *Ancylostoma* a tapeworm. Both are swapped; only (b) and (d) are right.",
        },
        {
          title: "Triploblastic but acoelomate",
          body: "Flatworms have **three** germ layers but **no** body cavity. Diploblastic or coelomate options are wrong.",
        },
      ],
    },
  ],
};
