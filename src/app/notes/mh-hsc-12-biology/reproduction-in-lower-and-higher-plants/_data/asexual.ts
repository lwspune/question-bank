import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_ASEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Asexual Reproduction",
  title: "Asexual and Vegetative Reproduction",
  oneLineDefinition:
    "Reproduction without the fusion of gametes: fragmentation, budding and spores in lower plants, and natural and artificial vegetative propagation in flowering plants.",
  whyItMatters:
    "1 question, set in the board paper of June 2026: give an account of cutting and grafting as methods of vegetative reproduction. The board also asked what grafting is inside a four-term question in March 2024 (filed on the Apomixis page), so learn each artificial method with its examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-asexual-methods",
      name: "Asexual and vegetative methods with examples",
      intuition:
        "In asexual reproduction one parent makes the young ones on its own, with no gametes and no fusion. So the young ones carry exactly the parent's genes. Lower plants do it with fragments, buds and spores. Flowering plants do it with a root, stem or leaf, and gardeners copy this on purpose to multiply a variety they like.",
      definition:
        "- **Asexual reproduction** does not involve the fusion of two compatible gametes. It produces **genetically identical** young ones from a **single** parent, which inherit the parent's genes. Such identical individuals are called **clones**.\n" +
        "- **Lower plants:** fragmentation (*Spirogyra*), budding (yeast, *Protosiphon*), motile flagellated **zoospores** (*Chlamydomonas*). Other methods: binary fission (*Chlorella*, diatoms, *Chlamydomonas*), conidia (*Penicillium*) and gemmae (*Marchantia*).\n" +
        "- **Vegetative reproduction:** plants reproduce through their vegetative parts (root, stem, leaf), so the new plants are genetically identical to the parent.\n" +
        "- **Natural vegetative propagation:** root (sweet potato, *Asparagus*, *Dahlia*), leaf (*Bryophyllum*, *Kalanchoe*, *Begonia*), stem (rhizome of turmeric, tuber of potato, bulb of onion).\n" +
        "- **Artificial methods** are used in agriculture and horticulture to multiply fresh stocks and desired varieties: **cutting**, **grafting** (and budding) and **tissue culture** (micropropagation).",
      table: {
        columns: ["Method", "What happens", "Example or use"],
        rows: [
          { cells: ["Fragmentation", "A multicellular body breaks into pieces and each piece grows into a new individual", "*Spirogyra*"] },
          { cells: ["Budding (lower plants)", "One or more outgrowths (buds) form, usually in favourable conditions, separate and grow into new individuals", "Yeast, *Protosiphon*"] },
          { cells: ["Spore formation", "Flagellated, motile zoospores form inside a zoosporangium and each grows into a new individual", "*Chlamydomonas*"] },
          { cells: ["Natural vegetative propagation", "A root, leaf or stem of the plant grows into a new plant", "Sweet potato (root), *Bryophyllum* (leaf), potato tuber and onion bulb (stem)"] },
          {
            cells: ["Cutting", "A small piece of a vegetative part with one or more buds grows into a new plant", "Stem: rose, *Bougainvillea*; leaf: *Sansevieria*; root: blackberry"],
          },
          {
            cells: ["Grafting", "A part of the stem with more than one bud (the scion) is joined onto a rooted plant (the stock) so that the two grow as one plant", "Apple, pear, rose"],
            noteAmber: "Board June 2026 asked cutting and grafting together; board March 2024 asked to explain grafting.",
          },
          { cells: ["Budding (bud grafting)", "Only one bud is joined on the stock", "Apple, pear, rose"] },
          { cells: ["Tissue culture", "A small amount of plant tissue is carefully grown to give many plantlets", "Micropropagation"] },
        ],
      },
      pyqExampleId: "572337f5-c308-45ad-9035-57af01027199",
      selfCheckExample: {
        prompt: "A gardener wants fifty plants exactly like one prized rose bush. Should he grow them from seed or by a vegetative method? Give the reason.",
        steps: [
          "Seeds come from sexual reproduction, which mixes genes, so the young plants differ from the parent.",
          "A vegetative method uses a part of the same plant and involves no fusion of gametes.",
          "So the new plants are clones: genetically identical to the prized bush.",
        ],
        answer: "A vegetative method (for example stem cutting or budding), because it gives plants genetically identical to the parent.",
      },
      practiceSet: [
        { prompt: "What are morphologically and genetically identical individuals produced by asexual reproduction called?", answer: "Clones" },
        { prompt: "Name the asexual method of reproduction in *Spirogyra*.", answer: "Fragmentation" },
        { prompt: "What kind of spores does *Chlamydomonas* form, and are they motile?", answer: "Zoospores, which are flagellated and motile" },
        { prompt: "Name one plant that propagates naturally by its leaves and one that propagates by a bulb.", answer: "*Bryophyllum* (leaf); onion (bulb)" },
        { prompt: "In which fungus does the book name conidia formation, and in which plant gemma formation?", answer: "Conidia in *Penicillium*; gemmae in *Marchantia*" },
      ],
      traps: [
        {
          title: "Name both partners in grafting",
          body: "A grafting answer must name the **scion** (the stem part with buds, on top) and the **stock** (the rooted plant, below). Swapping the two, or naming only one, loses the mark.",
        },
        {
          title: "Budding means two different things",
          body: "In yeast, **budding** is an outgrowth that separates as a new individual. In horticulture, **budding** is bud grafting: a single bud joined on a stock. Say which one you mean.",
        },
        {
          title: "One example for each kind of cutting",
          body: "Cutting has three kinds: stem (rose, *Bougainvillea*), leaf (*Sansevieria*) and root (blackberry). Writing one example for \"cutting\" as a whole is an incomplete answer.",
        },
      ],
    },
  ],
};
