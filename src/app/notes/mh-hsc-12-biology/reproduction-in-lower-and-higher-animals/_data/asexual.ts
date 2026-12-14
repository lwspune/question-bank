import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_ASEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Asexual Reproduction in Animals",
  title: "Asexual Reproduction in Animals: Gemmules, Budding and Regeneration",
  oneLineDefinition:
    "Reproduction by a single parent without gametes: gemmule formation in sponges and budding in Hydra, and how it differs from sexual reproduction.",
  whyItMatters:
    "Three questions. The 2024 board paper asked asexual against sexual reproduction by cell division and genetic make-up; the exercise asks notes on budding in Hydra and on reproduction in sponges.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-asexual-methods",
      name: "Gemmule formation and budding",
      intuition:
        "Simple animals can copy themselves. A sponge packs a few cells into a tough capsule that waits out bad weather; a Hydra just grows a small new Hydra on its side.",
      definition:
        "**Asexual reproduction** is common in lower animals. It involves **no meiosis** and no gamete formation or fusion; a **single parent** forms the progeny. The offspring are genetically identical to the parent and are called **clones**.\n\n" +
        "**Gemmule formation** (sponges, e.g. *Spongilla*):\n" +
        "- A **gemmule** is an **internal bud** formed only in sponges.\n" +
        "- It is a mass of dormant cells, the **archaeocytes**, coated by a thick resistant layer secreted by **amoebocytes**.\n" +
        "- It forms to survive **unfavourable conditions**; when water and temperature become favourable it hatches into a new sponge.\n" +
        "- Sponges also reproduce **sexually**, by gametes.\n\n" +
        "**Budding** (*Hydra*, corals, some colonial ascidians):\n" +
        "- It occurs in **favourable conditions**.\n" +
        "- A small outgrowth, the **bud**, forms towards the basal end of the body.\n" +
        "- The bud grows tentacles and becomes a new individual, which detaches and lives independently.\n\n" +
        "**Regeneration** is the repair or regrowth of a lost or damaged part (*Hydra*, *Planaria*). It involves asexual processes but is distinct from reproduction; *Planaria* can also reproduce by **fragmentation**.",
      table: {
        columns: ["Method", "Animal", "When it occurs"],
        rows: [
          { cells: ["Gemmule formation (internal bud)", "Sponges (*Spongilla*)", "Unfavourable conditions"] },
          { cells: ["Budding (external bud)", "*Hydra*, corals", "Favourable conditions"], pyqExampleId: "d4cd9bad-9e1f-4305-b6bf-10e06f2543cb" },
          { cells: ["Fragmentation", "*Planaria*", "Body splits into two pieces"] },
        ],
      },
      pyqExampleId: "691ba274-d2bd-4792-b346-48ff87173195",
      selfCheckExample: {
        prompt: "Why is a gemmule called an internal bud, while the bud of Hydra is external?",
        steps: [
          "A gemmule is a mass of archaeocytes formed inside the sponge's body.",
          "A Hydra bud is an outgrowth on the surface of the body.",
        ],
        answer: "The gemmule forms inside the body; the Hydra bud grows out from the body surface.",
      },
      practiceSet: [
        { prompt: "Name the dormant cells of a gemmule.", answer: "Archaeocytes" },
        { prompt: "Which cells secrete the resistant coat of a gemmule?", answer: "Amoebocytes" },
        { prompt: "Where on the Hydra's body does the bud form?", answer: "Towards the basal end" },
        { prompt: "What are the offspring of asexual reproduction called?", answer: "Clones" },
      ],
      traps: [
        {
          title: "Gemmules for bad times, buds for good",
          body: "Gemmules form to overcome **unfavourable** conditions; budding normally occurs in **favourable** conditions. Swapping the two is a common slip.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-asexual-sexual",
      name: "Asexual and sexual reproduction compared",
      intuition:
        "Asexual reproduction photocopies one parent; sexual reproduction shuffles two parents' genes. The copy is fast and safe, the shuffle makes every child new.",
      definition:
        "**Sexual reproduction** (**amphimixis**) produces offspring by the formation and fusion of gametes; gamete formation involves **meiosis**. It has a **juvenile phase** (growth, no reproduction) and a **reproductive maturity phase**. Some animals are **seasonal breeders** (goat, sheep, donkey); humans and apes are **continuous breeders**.",
      table: {
        columns: ["Basis", "Asexual reproduction", "Sexual reproduction"],
        rows: [
          { cells: ["Parents", "One", "Usually two"] },
          { cells: ["Cell division", "Mitosis only; no meiosis", "Meiosis forms gametes, which fuse"] },
          { cells: ["Gametes", "Not formed", "Formed and fused"] },
          { cells: ["Genetic make-up", "Identical to the parent (clones)", "Different from the parents; variation"] },
        ],
      },
      pyqExampleId: "b1bf1c01-77de-42d1-9685-db1bf1f938a5",
      selfCheckExample: {
        prompt: "Twenty Hydra produced by budding from one parent are all alike. Explain with reference to cell division.",
        steps: [
          "Budding involves only mitosis.",
          "Mitosis copies the parent's chromosomes exactly, with no meiosis or fusion of gametes.",
        ],
        answer: "Budding uses mitosis alone, so every bud is a genetically identical clone of the parent.",
      },
      practiceSet: [
        { prompt: "What is amphimixis?", answer: "Sexual reproduction: offspring formed by the formation and fusion of gametes" },
        { prompt: "Name two seasonal breeders.", answer: "Any two: goat, sheep, donkey" },
        { prompt: "Which type of reproduction brings variation?", answer: "Sexual reproduction" },
      ],
      traps: [
        {
          title: "Regeneration is not reproduction",
          body: "A *Hydra* regrowing a lost part is **regeneration**. It is reproduction only when a new individual forms, as in budding or *Planaria* fragmentation.",
        },
      ],
    },
  ],
};
