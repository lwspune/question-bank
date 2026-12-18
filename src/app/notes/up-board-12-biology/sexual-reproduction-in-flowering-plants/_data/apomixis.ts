import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_SR_APOMIXIS_NOTE: SubtopicNote = {
  subtopicName: "Apomixis and Polyembryony",
  title: "Apomixis and Polyembryony",
  oneLineDefinition:
    "Seeds without fertilisation: the two ways apomictic embryos form, polyembryony in Citrus and mango, the ploidy of an embryo from each cell of the ovule, and why apomixis matters to farmers who grow hybrids.",
  whyItMatters:
    "11 UP Board questions, in every year from 2023 to 2026. Polyembryony is asked six times and apomixis four times, as definitions, short notes and with examples. One 2023 question asks vegetative propagation with two examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbsr-apomixis",
      name: "Apomixis: seeds without fertilisation",
      intuition:
        "Apomixis is a plant cheating its own sexual system: it still makes a seed, but no male gamete is involved. The embryo comes from a cell with the mother's full set of chromosomes, so every seedling is a copy of the mother. That copying is exactly what a farmer growing a hybrid wants.",
      definition:
        "- **Apomixis** is a special mechanism to **produce seeds without fertilisation**, evolved in some species of **Asteraceae and grasses**. It is a form of **asexual reproduction that mimics sexual reproduction**.\n" +
        "- **Way 1**: in some species the **diploid egg cell is formed without reduction division** and develops into the embryo without fertilisation.\n" +
        "- **Way 2** (more often, as in many **Citrus and mango** varieties): some **nucellar cells** surrounding the embryo sac start dividing, protrude into the embryo sac and develop into embryos.\n" +
        "- Apomictic embryos are genetically identical to the parent: they are **clones**.\n" +
        "- **Why it matters**: hybrid seeds must be produced **every year**, because the progeny of hybrids **segregate** and lose the hybrid characters; and hybrid seed is **costly**. If hybrids are made into apomicts, there is **no segregation**, so farmers can keep using their own hybrid seed year after year.",
      table: {
        columns: ["Question", "Apomixis", "Parthenocarpy"],
        rows: [
          {
            cells: ["What forms without fertilisation", "A seed with an embryo", "A fruit, usually seedless"],
          },
          { cells: ["Example", "Some Asteraceae and grasses; Citrus, mango", "Banana"] },
          {
            cells: ["Use to farmers", "Hybrid characters kept without buying seed every year", "Seedless fruit"],
          },
          {
            cells: ["Genetic result", "Offspring identical to the parent", "Not about the offspring: the fruit has no seed"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why do plants raised from the seeds of a hybrid not keep the hybrid's characters, and how would apomixis help?",
        steps: [
          "Seeds of a hybrid come from sexual reproduction, so the characters segregate in the progeny.",
          "Apomictic seeds form without fertilisation, so there is no segregation and the hybrid characters are kept every generation.",
        ],
        answer: "Characters segregate in the progeny of hybrid seed; apomixis prevents segregation, so the hybrid seed can be reused",
      },
      practiceSet: [
        { prompt: "Apomixis is a form of which kind of reproduction, though it mimics sexual reproduction?", answer: "Asexual reproduction" },
        { prompt: "Describe the way of apomixis that involves the egg cell.", answer: "The diploid egg cell forms without reduction division and develops into the embryo without fertilisation" },
        { prompt: "Can apomictic embryos be called clones? Why?", answer: "Yes; they form without fertilisation, so they are genetically identical to the parent" },
        { prompt: "Give two reasons why farmers prefer apomictic seeds to hybrid seeds.", answer: "Hybrid seed is costly; hybrid seed must be bought every year because the progeny segregate, while apomictic seed keeps the hybrid characters" },
      ],
      pyqExampleId: "974c3fb7-f661-431a-8215-859475d218ad",
      traps: [
        {
          title: "\"Apomixis involves fertilisation\"",
          body: "Apomixis produces seeds without fertilisation. That is the whole point, and why the offspring are identical.",
        },
        {
          title: "Saying only \"hybrid seeds are costly\"",
          body: "Give both reasons: the cost, and that hybrid seed must be bought every year because the progeny segregate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbsr-polyembryony",
      name: "Polyembryony and the ploidy of apomictic embryos",
      intuition:
        "Squeeze an orange seed and several embryos of different sizes pop out. The extra embryos grow from nucellar cells around the embryo sac. To find an embryo's ploidy, ask what cell it grew from: parent tissue gives 2n, a cell of the embryo sac gives n.",
      definition:
        "- **Polyembryony** is the **occurrence of more than one embryo in a seed**. In many Citrus and mango varieties nucellar cells develop into embryos, so each ovule contains many embryos.\n" +
        "- An embryo that develops without fertilisation takes the **ploidy of the cell it develops from**.\n" +
        "- **Nucellus and integuments** are tissues of the parent sporophyte: embryos from them are **2n**.\n" +
        "- **Synergids and antipodals** are cells of the embryo sac (female gametophyte): embryos from them are **n**.\n" +
        "- An unreduced (diploid) egg cell gives a **2n** embryo.",
      table: {
        columns: ["Embryo develops from", "Belongs to", "Ploidy of the embryo"],
        rows: [
          {
            cells: ["Nucellus", "Parent sporophyte tissue", "2n"],
          },
          {
            cells: ["Integument", "Parent sporophyte tissue", "2n"],
          },
          { cells: ["Synergid", "Embryo sac (female gametophyte)", "n"] },
          {
            cells: ["Antipodal", "Embryo sac (female gametophyte)", "n"],
          },
          { cells: ["Egg formed without reduction division", "Embryo sac, but unreduced", "2n"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a seed, one embryo develops from an antipodal cell and another from the integument. Give the ploidy of each.",
        steps: [
          "An antipodal is a cell of the embryo sac, which is haploid: that embryo is n.",
          "The integument is tissue of the parent plant, which is diploid: that embryo is 2n.",
        ],
        answer: "From the antipodal: n; from the integument: 2n",
      },
      practiceSet: [
        { prompt: "Define polyembryony.", answer: "The occurrence of more than one embryo in a seed" },
        { prompt: "From which tissue of the ovule do the extra embryos arise in nucellar polyembryony?", answer: "The nucellus, the diploid tissue around the embryo sac" },
        { prompt: "What happens in nucellar polyembryony that makes each ovule contain many embryos?", answer: "Some nucellar cells around the embryo sac divide, protrude into the embryo sac and develop into embryos" },
      ],
      pyqExampleId: "058ed11c-013f-474d-8d43-bc87cf169736",
      traps: [
        {
          title: "Nucellar embryos are not haploid",
          body: "The nucellus is parent tissue, so a nucellar embryo is 2n. Only embryos from embryo sac cells such as synergids or antipodals are n.",
        },
        {
          title: "Polyembryony in mustard or groundnut",
          body: "NCERT's examples of polyembryony are Citrus and mango. Mustard and groundnut are not.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbsr-vegetative",
      name: "Vegetative propagation: new plants from roots, stems and leaves",
      intuition:
        "Many plants can grow a whole new plant from a piece of root, stem or leaf, with no seed at all. The new plants are exact copies of the parent, a clone. Farmers use this every day: potatoes are grown from pieces of tuber, sugarcane from stem cuttings.",
      definition:
        "- **Vegetative propagation** is asexual reproduction in which a new plant grows from a **vegetative part** (root, stem, leaf or bud) of the parent. The structures that give rise to new plants are **vegetative propagules**.\n" +
        "- Natural propagules: **runner, rhizome, sucker, tuber, offset and bulb**. In each, new plants arise from **nodes**, which carry buds.\n" +
        "- Examples: the **eyes** (nodes) of a **potato tuber**, the **rhizome** of ginger, the **buds on the leaf margin** of **Bryophyllum**, the **offset** of **water hyacinth** (the 'terror of Bengal', which spreads fast over water bodies), and the sucker of banana.\n" +
        "- Artificial methods used by gardeners: **cutting** (rose, sugarcane), **grafting** (mango) and **layering**.\n" +
        "- The offspring are **genetically identical** to the parent (a **clone**), so good traits are kept, and the plant multiplies quickly.",
      table: {
        columns: ["Propagule", "Example"],
        rows: [
          { cells: ["Tuber (eyes)", "Potato"] },
          { cells: ["Rhizome", "Ginger"] },
          { cells: ["Leaf buds", "Bryophyllum"] },
          { cells: ["Offset", "Water hyacinth"] },
          { cells: ["Sucker", "Banana"] },
          { cells: ["Stem cutting", "Rose, sugarcane"] },
        ],
      },
      selfCheckExample: {
        prompt: "A gardener plants a piece of Bryophyllum leaf and new plants appear along its edge. What kind of reproduction is this, and will the new plants differ from the parent?",
        steps: [
          "New plants arise from buds on the leaf margin, a vegetative part, with no seed: vegetative propagation.",
          "It is asexual, so the new plants are genetically identical to the parent.",
        ],
        answer: "Vegetative propagation; the new plants are clones of the parent",
      },
      practiceSet: [
        { prompt: "From which part of a potato tuber do new plants arise?", answer: "The eyes, which are nodes carrying buds" },
        { prompt: "Which aquatic weed is called the terror of Bengal, and how does it spread?", answer: "Water hyacinth; vegetatively, by offsets" },
        { prompt: "Name one artificial method of vegetative propagation.", answer: "Cutting, grafting or layering" },
      ],
      pyqExampleId: "be1ea2dd-41f9-4c6f-819f-7afd9eee87bb",
      traps: [
        {
          title: "Vegetative propagation is not apomixis",
          body: "Apomixis forms a seed without fertilisation. Vegetative propagation forms a new plant from a root, stem or leaf, with no seed at all.",
        },
        {
          title: "The eyes of a potato are nodes",
          body: "A potato tuber is a stem, and its eyes are nodes with buds. That is why a tuber, not a root, can grow new shoots.",
        },
      ],
    },
  ],
};
