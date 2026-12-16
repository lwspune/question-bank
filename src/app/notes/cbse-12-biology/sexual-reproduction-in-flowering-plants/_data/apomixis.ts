import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_SR_APOMIXIS_NOTE: SubtopicNote = {
  subtopicName: "Apomixis and Polyembryony",
  title: "Apomixis and Polyembryony",
  oneLineDefinition:
    "Seeds without fertilisation: the two ways apomictic embryos form, polyembryony in Citrus and mango, the ploidy of an embryo from each cell of the ovule, and why apomixis matters to farmers who grow hybrids.",
  whyItMatters:
    "15 questions, and fourteen of them come from board papers in 2024, 2025 and 2026. The board asks where apomixis has evolved (Asteraceae and grasses), the two ways apomictic seeds develop, why farmers prefer apomictic seeds to hybrid seeds (asked in 2024 and 2026), how apomixis differs from parthenocarpy, which plant shows many embryos in one seed, and the ploidy of embryos formed from the nucellus, integuments, synergids or antipodals.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbsr-apomixis",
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
            pyqExampleId: "bd9661f9-8d72-47e1-9ff3-f84ac101c15b",
            noteAmber: "Board 2025 asked how apomixis differs from parthenocarpy.",
          },
          { cells: ["Example", "Some Asteraceae and grasses; Citrus, mango", "Banana"] },
          {
            cells: ["Use to farmers", "Hybrid characters kept without buying seed every year", "Seedless fruit"],
            pyqExampleId: "d54dd7dd-ed7f-487e-93fb-bccf25cdc447",
            noteAmber: "Board 2024 and 2026 asked for two reasons why farmers prefer apomictic seeds to hybrid seeds.",
          },
          {
            cells: ["Genetic result", "Offspring identical to the parent", "Not about the offspring: the fruit has no seed"],
            pyqExampleId: "0d51562c-5ced-4bab-9ec1-2d1fbe112a32",
            noteAmber: "Board 2026 assertion-reason on whether apomixis gives genetically identical offspring.",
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
      pyqExampleId: "0b7c6243-bef3-46b8-a161-e1f4b29db794",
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
      slug: "cbbsr-polyembryony",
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
            pyqExampleId: "0aae9216-6044-4df8-9435-3a477e05a2e4",
            noteAmber: "Board 2024 MCQ on the ploidy of embryos in a polyembryonic seed.",
          },
          {
            cells: ["Integument", "Parent sporophyte tissue", "2n"],
            pyqExampleId: "8c7292e1-5f60-48b6-a4a6-600558d2a788",
            noteAmber: "Board 2024 MCQ on the ploidy of embryos in a polyembryonic seed.",
          },
          { cells: ["Synergid", "Embryo sac (female gametophyte)", "n"] },
          {
            cells: ["Antipodal", "Embryo sac (female gametophyte)", "n"],
            pyqExampleId: "32cb9798-87eb-4266-b0a9-03af9cc4de08",
            noteAmber: "Board 2025 asked the ploidy of an embryo from a synergid and one from the nucellus.",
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
      pyqExampleId: "0de67255-bf89-4b0d-b0d2-125db3009371",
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
  ],
};
