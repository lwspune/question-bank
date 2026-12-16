import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L2_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Reproduction",
  title: "Asexual and Sexual Reproduction, the Flower and Pollination",
  oneLineDefinition:
    "Asexual reproduction makes a new organism from one parent without gametes, by fission, budding, fragmentation, regeneration, vegetative propagation or spores; sexual reproduction joins a male and a female gamete, and in plants it happens in the flower through pollination and double fertilization.",
  whyItMatters:
    "39 questions, thirty of them from board papers, the most of any page in this chapter. The board asked something from this page in every year from 2016 to 2026 that the bank holds: the method of reproduction in Amoeba, Hydra, Spirogyra, Planaria and Mucor, the methods for unicellular and multicellular organisms, a distinction between sexual and asexual reproduction (2022, 2024), the parts and whorls of a flower (five items in 2017, four in 2026), and pollination with its agents (2022).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l2-asexual",
      name: "Methods of asexual reproduction",
      intuition:
        "One parent, no gametes, no mixing of genes. The child is an exact genetic copy, so the method is fast, but nothing new is ever added. The board only wants to know which method, in which organism.",
      definition:
        "- **Asexual reproduction**: a new organism is formed by one organism of the same species **without gametes**. It is **uniparental** and occurs by **mitosis**.\n" +
        "- The new organism is **genetically exactly similar** to the parent. **Fast process** is the advantage; **no genetic recombination** is the drawback.\n" +
        "- **Unicellular organisms**: binary fission, multiple fission and budding (yeast).\n" +
        "- **Multicellular organisms**: fragmentation, regeneration, budding (Hydra), vegetative propagation and spore formation.",
      table: {
        columns: ["Method", "Organisms", "Examples in the book", "How it happens"],
        rows: [
          {
            cells: [
              "Binary fission",
              "Unicellular",
              "Amoeba (simple, any plane), Paramecium (transverse), Euglena (longitudinal); also bacteria",
              "The parent cell divides into two similar daughter cells, by mitosis or amitosis, when food is plentiful",
            ],
            noteAmber: "Board 2016: Amoeba needs only one parent cell for binary fission.",
            pyqExampleId: "d918864b-8549-4801-b08d-efdbcc53b5ba",
          },
          {
            cells: [
              "Multiple fission",
              "Unicellular",
              "Amoeba in a cyst",
              "In adverse conditions Amoeba rounds up inside a protective cover (cyst); its nucleus divides many times and many amoebulae are released when conditions are favourable",
            ],
          },
          {
            cells: [
              "Budding",
              "Unicellular",
              "Yeast, a unicellular fungus",
              "The nucleus divides by mitosis; one daughter nucleus enters a bulge (bud), which grows and separates as a new yeast cell",
            ],
          },
          {
            cells: [
              "Fragmentation",
              "Multicellular",
              "Spirogyra (alga), Sycon (sponge)",
              "The body breaks into many fragments and each fragment lives as a new organism",
            ],
            noteAmber: "Board 2020 MCQ: a body that breaks into fragments, each living on, shows fragmentation.",
            pyqExampleId: "a11da98f-ad2a-4e60-9a0a-beb50157a3b0",
          },
          {
            cells: [
              "Regeneration",
              "Multicellular",
              "Planaria; the wall lizard's tail is only limited regeneration",
              "Planaria breaks into two parts and each part regrows the rest of the body, giving two Planaria",
            ],
          },
          {
            cells: [
              "Budding",
              "Multicellular",
              "Hydra",
              "Regenerative cells of the body wall form an outgrowth (bud); the parent feeds it, and it separates once it can live on its own",
            ],
          },
          {
            cells: [
              "Vegetative propagation",
              "Multicellular (plants)",
              "Potato (eyes on the tuber), Bryophyllum (buds on the leaf margin), sugarcane and grasses (buds on nodes)",
              "A root, stem, leaf or bud grows into a new plant",
            ],
          },
          {
            cells: [
              "Spore formation",
              "Multicellular",
              "Mucor, a fungus with a filamentous body",
              "Sporangia burst and release spores, which germinate in a moist, warm place into a new fungal colony",
            ],
            noteAmber: "Board 2019: the Mucor figure shows asexual reproduction by spores.",
            pyqExampleId: "d97401bb-65b9-41bb-87e1-06965d69dec9",
          },
        ],
      },
      selfCheckExample: {
        prompt: "How does a young Hydra get its food before it separates from the parent?",
        steps: [
          "The bud forms on the parent's body wall.",
          "Its dermal layers and digestive cavity are continuous with those of the parent.",
        ],
        answer: "The parent Hydra supplies nutrition to the bud until it can lead an independent life",
      },
      practiceSet: [
        { prompt: "Which type of binary fission does Euglena show?", answer: "Longitudinal binary fission" },
        { prompt: "What is an Amoeba called when it is enclosed in a protective covering?", answer: "A cyst" },
        { prompt: "Which part of the potato tuber gives rise to new plants?", answer: "The eyes" },
        { prompt: "Where are the buds that give new Bryophyllum plants?", answer: "On the leaf margin" },
      ],
      pyqExampleId: "de2365c3-d43b-490d-8d05-efa4c471cec7",
      traps: [
        {
          title: "Spore formation under unicellular organisms",
          body: "The book lists three methods for unicellular organisms: binary fission, multiple fission and budding (yeast). Spore formation (Mucor) is a method of multicellular organisms (board 2025 asked the unicellular types).",
        },
        {
          title: "A wrong example for multiple fission",
          body: "The book's example is Amoeba, which forms a cyst in adverse conditions and releases many amoebulae. Quote that example.",
        },
        {
          title: "The wall lizard as the example of regeneration",
          body: "The lizard's tail shows only limited regeneration. Planaria, whose two halves each grow a whole body, is the example of regeneration.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l2-sexual",
      name: "Sexual reproduction and how it differs from asexual",
      intuition:
        "Two parents each give half their chromosomes in a gamete. The child gets a new mix of genes, so it looks like its parents in some ways and unlike them in others, and that variety helps a species survive change.",
      definition:
        "- **Sexual reproduction** always uses **two germ cells**: a male gamete and a female gamete. Two parents are involved.\n" +
        "- **Gamete formation**: gametes are formed by **meiosis**, which halves the chromosome number, so gametes are **haploid**.\n" +
        "- **Fertilization**: a haploid male gamete and a haploid female gamete unite to form a **diploid zygote**. The zygote divides by **mitosis** into an embryo, which grows into the new individual.\n" +
        "- The new individual has **recombined genes of both parents**, so it is similar to its parents in some characters and different in others.\n" +
        "- **Genetic variation** helps organisms adjust to a changing environment, so plants and animals can save themselves from becoming extinct.",
      table: {
        columns: ["Point", "Asexual reproduction", "Sexual reproduction"],
        rows: [
          { cells: ["Cells used", "Somatic cells", "Two germ cells (male and female gametes)"] },
          { cells: ["Parents", "One parent (uniparental)", "Male and female parent"] },
          { cells: ["Cell division", "Mitosis only", "Meiosis forms the gametes; mitosis divides the zygote"] },
          { cells: ["Fusion of gametes", "None", "Fertilization forms a zygote"] },
          { cells: ["New individual", "Genetically exactly similar to the parent", "Genetically different from the parents"] },
          { cells: ["Gain and loss", "Fast, but no genetic recombination", "Genetic variation that helps survival in a changing environment"] },
          {
            cells: ["Example", "Binary fission in Amoeba", "Gamete formation and fertilization in flowering plants and humans"],
            noteAmber: "Board 2023 MCQ: of fragmentation, regeneration, gamete formation and budding, only gamete formation belongs to sexual reproduction.",
            pyqExampleId: "95a4ae67-bfe0-4397-b3e4-7a06efae5fcd",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What would happen to the chromosome number of each new generation if gametes were diploid instead of haploid?",
        steps: [
          "Normally a haploid (n) male gamete and a haploid (n) female gamete make a diploid (2n) zygote.",
          "Two diploid gametes would make a zygote with 4n, double the parent's number.",
          "This doubling would repeat in every generation. Meiosis prevents it by halving the number.",
        ],
        answer: "The chromosome number would double in every generation",
      },
      practiceSet: [
        { prompt: "Name the two main processes of sexual reproduction.", answer: "Gamete formation and fertilization" },
        { prompt: "Is the zygote haploid or diploid?", answer: "Diploid" },
        { prompt: "Why does a child show some characters of each parent?", answer: "It carries recombined genes of both parents" },
        { prompt: "By which cell division does asexual reproduction occur?", answer: "Mitosis" },
      ],
      pyqExampleId: "6b958b4d-694d-449f-b81d-7eae1596f401",
      traps: [
        {
          title: "A distinction that covers one side only",
          body: "Each point carries marks only when it is written for both kinds of reproduction, side by side, on the same basis (parents, cells, division, offspring).",
        },
        {
          title: "Meiosis in asexual reproduction",
          body: "Asexual reproduction uses mitosis only. Meiosis appears in sexual reproduction, to form the haploid gametes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l2-flower",
      name: "The flower: whorls and parts",
      intuition:
        "Peel a flower from the outside in and you meet four rings. The outer two guard the bud; the inner two make the pollen and the ovules, and so do the reproducing.",
      definition:
        "- The **flower** is the **structural unit of sexual reproduction** in plants.\n" +
        "- It has **four whorls**, from outside to inside: **calyx, corolla, androecium, gynoecium**.\n" +
        "- **Androecium and gynoecium** are **essential whorls** because they perform reproduction. **Calyx and corolla** are **accessory whorls** because they protect the inner whorls.\n" +
        "- **Androecium** is the male whorl; its members are **stamens** (filament and anther). **Gynoecium** is the female whorl; its members are **carpels** (ovary, style, stigma).\n" +
        "- **Bisexual** flower: both essential whorls (Hibiscus). **Unisexual** flower: only one, a male or a female flower (Papaya).\n" +
        "- A flower with a stalk (**pedicel**) is **pedicellate**; one without a stalk is **sessile**.",
      table: {
        columns: ["Part", "Whorl or place", "What it is or does"],
        rows: [
          { cells: ["Sepals (calyx)", "Accessory whorl, outermost", "Green; protect the inner whorls"] },
          { cells: ["Petals (corolla)", "Accessory whorl", "Variously coloured; protect the inner whorls"] },
          {
            cells: ["Stamens (androecium)", "Essential whorl, male", "Each has a filament and an anther; the anther produces pollen grains"],
            noteAmber: "Board 2017: the male part of the flower is the stamen.",
            pyqExampleId: "c7707c92-3ffc-4f0e-81c8-0687545e09ab",
          },
          {
            cells: ["Carpels (gynoecium)", "Essential whorl, female, at the centre", "Ovary at the base with one or many ovules, a hollow style rising from it, and the stigma at its tip"],
            noteAmber: "Board 2017: the part made of stigma, style and ovary is the carpel (pistil).",
            pyqExampleId: "998e703a-5ebc-45bd-88cf-d3018aad641b",
          },
          { cells: ["Pedicel", "Stalk below the flower", "Supports the flower"] },
          {
            cells: ["Essential whorls", "Androecium and gynoecium", "Carry out reproduction"],
            noteAmber: "Board 2026: one type of whorl is the essential whorl.",
            pyqExampleId: "65a0a65d-753f-4994-8996-129ad3fcabfb",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A Hibiscus flower has both stamens and carpels. What kind of flower is it, and which flower in the book is the opposite kind?",
        steps: [
          "A flower with both essential whorls is bisexual.",
          "A flower with only one essential whorl is unisexual, as in Papaya.",
        ],
        answer: "Bisexual; Papaya has unisexual (male or female) flowers",
      },
      practiceSet: [
        { prompt: "What is a flower without a stalk called?", answer: "Sessile" },
        { prompt: "Name the swollen part at the base of each carpel.", answer: "The ovary" },
        { prompt: "Why are calyx and corolla called accessory whorls?", answer: "They protect the inner whorls and do not perform reproduction" },
        { prompt: "What are the members of the gynoecium called?", answer: "Carpels" },
      ],
      pyqExampleId: "42ccbc0b-c1b2-4dd9-bc42-c9841a271756",
      traps: [
        {
          title: "Receptacle for the base of the carpel",
          body: "The swollen lower part of the carpel is the ovary, which holds the ovules (board 2017).",
        },
        {
          title: "Swapping essential and accessory whorls",
          body: "Androecium and gynoecium are essential (they reproduce); calyx and corolla are accessory (they protect).",
        },
        {
          title: "A flower diagram without labels",
          body: "Board 2016 and 2022 asked for a labelled diagram. Marks go to the labels: sepal, petal, anther, filament, stigma, style, ovary and pedicel, each named clearly.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l2-pollination",
      name: "Pollination, double fertilization and the seed",
      intuition:
        "Pollen has to travel from the anther to the stigma first. Only then can a pollen tube grow down to the ovule, carrying two male gametes, and both of them get used.",
      definition:
        "- **Pollination**: transfer of pollen grains from the anther to the stigma. Agents: **abiotic** (wind, water) and **biotic** (insects and other animals).\n" +
        "- **Self-pollination**: one flower, or two flowers on the same plant. **Cross-pollination**: two flowers on two plants of the same species.\n" +
        "- Each ovule has an **embryo sac**, formed by **meiosis**, with a haploid **egg cell** and two haploid **polar nuclei**.\n" +
        "- On the sticky stigma the pollen germinates: a long **pollen tube** and **two male gametes** form. The tube reaches the embryo sac through the style and bursts.\n" +
        "- One male gamete + egg cell = **zygote** (fertilization). The second male gamete + two polar nuclei = **endosperm**. Two male nuclei take part, so this is **double fertilization**.\n" +
        "- After fertilization the **ovule becomes the seed** and the **ovary the fruit**. In germination the zygote grows on the food stored in the endosperm into a plantlet.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          {
            cells: ["Agents of pollination", "Wind and water (abiotic); insects and other animals (biotic)"],
            noteAmber: "Board 2022: give two agents of pollination.",
            pyqExampleId: "5d84e267-e03f-4515-b178-ba197a0021a4",
          },
          {
            cells: ["Pollen grains", "Produced in the anther of the stamen"],
            noteAmber: "Board 2017: pollen grains are produced in the anther.",
            pyqExampleId: "d7b4cfbf-7548-4990-b30b-b258a60a236a",
          },
          { cells: ["Pollen germination", "A pollen tube and two male gametes form on the sticky stigma"] },
          { cells: ["Fertilization", "One male gamete unites with the egg cell to form the zygote"] },
          { cells: ["Endosperm", "The second male gamete unites with the two polar nuclei"] },
          { cells: ["After fertilization", "Ovule becomes the seed; ovary becomes the fruit"] },
          { cells: ["Seed germination", "The zygote grows on the endosperm's stored food into a plantlet"] },
        ],
      },
      selfCheckExample: {
        prompt: "Pollen from one flower reaches the stigma of another flower on the same plant. Is this self-pollination or cross-pollination?",
        steps: [
          "Cross-pollination needs two flowers on two different plants of the same species.",
          "Two flowers on the same plant still count as self-pollination.",
        ],
        answer: "Self-pollination",
      },
      practiceSet: [
        { prompt: "Why is fertilization in flowering plants called double fertilization?", answer: "Two male gametes take part: one with the egg cell, one with the two polar nuclei" },
        { prompt: "What does the ovule become after fertilization?", answer: "The seed" },
        { prompt: "How do scientists pollinate flowers while developing new high yielding varieties?", answer: "With a brush" },
        { prompt: "By which division is the embryo sac formed in the ovule?", answer: "Meiosis" },
      ],
      pyqExampleId: "75141cd8-88ce-40b7-8ce3-2839cccbb537",
      traps: [
        {
          title: "Pollination and fertilization mixed up",
          body: "Pollination moves pollen from anther to stigma. Fertilization is the union of a male gamete with the egg cell inside the embryo sac, which happens later.",
        },
        {
          title: "Endosperm from the egg cell",
          body: "The egg cell gives the zygote. The endosperm comes from the second male gamete joining the two polar nuclei.",
        },
      ],
    },
  ],
};
