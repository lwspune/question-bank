import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EF_BREEDING_NOTE: SubtopicNote = {
  subtopicName: "Plant Breeding",
  title: "Plant Breeding: Hybridization, Green Revolution and Mutation Breeding",
  oneLineDefinition:
    "Purposeful improvement of crop heredity: the steps of hybridization, the Green Revolution varieties of wheat, rice, sugarcane and millets, mutation breeding, and breeding for disease and pest resistance.",
  whyItMatters:
    "Two board questions: the North and South Indian sugarcanes with the Coimbatore centre (2025) and matching crops to hybrid varieties (2026). The exercise asks the steps of plant breeding and mutation breeding with examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbef-hybridization",
      name: "Hybridization and the Green Revolution varieties",
      intuition:
        "Hybridization is matchmaking for plants: take one parent that yields well and another that resists disease, make each pure, cross them by hand, and keep the offspring that inherit the best of both.",
      definition:
        "**Plant breeding** is the purposeful manipulation of the heredity of crops to produce new, superior varieties. Its methods include introduction, selection, hybridization, mutation breeding, polyploidy breeding, tissue culture and rDNA technology. **Hybridization** is the chief method; it combines desirable characters of two or more varieties and exploits **hybrid vigour**.\n\n" +
        "Steps of hybridization:\n" +
        "- **Collection of variability:** collect wild species and relatives with desired traits; all the diverse alleles of a crop make its **germplasm collection**.\n" +
        "- **Evaluation and selection of parents:** healthy parents with complementary features, **selfed for 3 to 4 generations** to make them pure (homozygous).\n" +
        "- **Cross hybridization:** collect pollen from the male parent, remove the stamens of the female parent (**emasculation**), dust the pollen on it, then **bag and tag** the flower.\n" +
        "- **Selection and testing of superior recombinants:** keep F1 hybrids better than both parents and self them until uniform.\n" +
        "- **Testing, release and commercialisation:** test in the field for at least three generations in different agroclimatic zones, then release to farmers.\n\n" +
        "Green Revolution (record production since 1961):\n" +
        "- **Norman Borlaug** (Nobel 1970) is the Father of the Green Revolution; **M. S. Swaminathan** the Father of the Green Revolution in India.\n" +
        "- Wheat: semi-dwarf **Sonalika** and **Kalyan Sona**. Rice: from IR-8 and Taichung Native-1, then **Jaya, Padma, Ratna**.\n" +
        "- Sugarcane: *Saccharum barberi* (**North India**) was crossed with *S. officinarum* (**South India**, thick stem, high sugar) to give high-sugar varieties **CO-419, 421, 453**, developed at **Coimbatore** (Tamil Nadu).\n" +
        "- Millets: hybrid maize **Ganga-3**, jowar **CO-12**, bajra **Niphad**, all high yielding and resistant to water stress.",
      table: {
        columns: ["Crop", "Variety"],
        rows: [
          { cells: ["Wheat", "Sonalika, Kalyan Sona"] },
          {
            cells: ["Rice", "Jaya, Padma, Ratna"],
            pyqExampleId: "d8335631-5efd-4920-9143-a91b8e630b36",
          },
          { cells: ["Sugarcane", "CO-419, CO-421, CO-453 (Coimbatore)"] },
          { cells: ["Maize", "Ganga-3"] },
          { cells: ["Jowar", "CO-12"] },
          { cells: ["Bajra", "Niphad"] },
        ],
      },
      pyqExampleId: "1a1833b1-3f3b-4da2-96ea-fe00e15fcc81",
      selfCheckExample: {
        prompt: "Why are the selected parents selfed for three to four generations before crossing?",
        steps: [
          "Selfing removes variation within each parent line.",
          "Pure lines make the cross predictable and its result repeatable.",
        ],
        answer: "To make them pure (homozygous, true breeding), so only pure lines are used in hybridization.",
      },
      practiceSet: [
        { prompt: "What is emasculation?", answer: "Removal of the stamens from the flowers of the female parent before cross pollination" },
        { prompt: "What is a germplasm collection?", answer: "The entire collection of plants having all the diverse alleles for all genes of a crop" },
        { prompt: "Name the sugarcane species native to North India.", answer: "Saccharum barberi" },
        { prompt: "Who is called the Father of the Green Revolution in India?", answer: "Dr. M. S. Swaminathan" },
        { prompt: "Name the hybrid jowar variety developed in India.", answer: "CO-12" },
      ],
      traps: [
        {
          title: "Barberi is North, officinarum is South",
          body: "*S. barberi* is native to **North** India; *S. officinarum* to **South** India, with the thicker stem and higher sugar. The cross was made at **Coimbatore**.",
        },
        {
          title: "Bag and tag after crossing",
          body: "The steps run: emasculate, dust the pollen, then **bag and tag** the female flower so no stray pollen reaches it. Missing the bagging step loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbef-mutation-resistance",
      name: "Mutation breeding and breeding for resistance",
      intuition:
        "Instead of waiting for nature to change a gene, the breeder hurries it along with radiation or chemicals, then sifts through thousands of treated seedlings for the rare useful change.",
      definition:
        "**Mutation** is a sudden heritable change in the genotype. It occurs naturally and can be **induced**.\n" +
        "- **Physical mutagens:** high temperature, **X rays**, **UV rays**; seeds or seedlings are irradiated with **cobalt-60**.\n" +
        "- **Chemical mutagens:** **nitrous acid**, **EMS** (ethyl methyl sulphonate), **mustard gas**, **colchicine**.\n" +
        "- Treated seedlings are screened for disease or pest resistance and high yield. **M. S. Swaminathan** pioneered mutation breeding in India.\n\n" +
        "Breeding for **disease resistance** develops an inherent ability in the plant to stop the pathogen (brown rust of wheat, red rot of sugarcane, late blight of potato).\n\n" +
        "Breeding for **insect pest resistance:**\n" +
        "- Morphological: **hairy leaves** in cotton (against jassids) and wheat (against cereal leaf beetle); **solid stem** in wheat against stem borers; **nectar-less, smooth-leaved cotton** against bollworms.\n" +
        "- Biochemical: high aspartic acid and low nitrogen and sugar in **maize** resist stem borers.",
      table: {
        columns: ["Mutant variety", "Crop", "Feature"],
        rows: [
          { cells: ["Jagannath", "Rice", "Improved variety"] },
          { cells: ["NP 836", "Wheat", "Rust resistant"] },
          { cells: ["Indore-2", "Cotton", "Resistant to bollworm"] },
          { cells: ["Regina-II", "Cabbage", "Resistant to bacterial rot"] },
        ],
      },
      pyqExampleId: "f6516c81-3131-45c5-b5a3-e5e01e4a45a9",
      selfCheckExample: {
        prompt: "How do hairy leaves protect cotton?",
        steps: ["The hairs make it hard for sucking insects to settle and feed on the leaf."],
        answer: "Hairy leaves give cotton resistance against jassids.",
      },
      practiceSet: [
        { prompt: "Name two chemical mutagens.", answer: "Any two of: nitrous acid, EMS, mustard gas, colchicine" },
        { prompt: "Which radioactive source is used to irradiate seeds?", answer: "Cobalt-60" },
        { prompt: "Name a rust-resistant mutant variety of wheat.", answer: "NP 836" },
        { prompt: "Which character of maize gives resistance to stem borers?", answer: "High aspartic acid and low nitrogen and sugar content" },
      ],
      traps: [
        {
          title: "Give examples with their crop",
          body: "\"Mutation breeding with examples\" needs the mutant variety, its crop and its gain (NP 836 wheat, rust resistant), plus the mutagens used.",
        },
      ],
    },
  ],
};
