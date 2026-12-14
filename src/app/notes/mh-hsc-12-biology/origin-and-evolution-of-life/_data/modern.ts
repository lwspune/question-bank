import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OE_MODERN_NOTE: SubtopicNote = {
  subtopicName: "Modern Synthetic Theory of Evolution",
  title: "Modern Synthetic Theory: Genetic Variation, Natural Selection and Isolation",
  oneLineDefinition:
    "The modern theory that joins genetics with Darwin: gene pool and gene frequency, the causes of genetic variation, natural selection shown by industrial melanism, and isolating mechanisms.",
  whyItMatters:
    "Nine questions, five from the board: reproductive isolation, causes of variation, industrial melanism, gene flow and chromosomal aberrations (all 2024), and the term gene pool (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscboe-genetic-variation",
      name: "Gene pool and the causes of genetic variation",
      intuition:
        "Think of a population's genes as one big pool. Evolution is any lasting change in what is in the pool, and new variety enters it by mutation, reshuffling, migration and chance.",
      definition:
        "The **modern synthetic theory** joins genetics, ecology, palaeontology and more; contributors include Fisher, Haldane, Dobzhansky, Huxley, Mayr, Sewall Wright and **Stebbins**, who named five key factors: gene mutation, chromosomal mutation, recombination, natural selection and reproductive isolation.\n\n" +
        "- **Gene pool:** the total genetic information encoded in the sum total of genes in a **Mendelian population**.\n" +
        "- **Gene frequency:** the proportion of an allele to all alleles at that locus in the gene pool.\n" +
        "- **Population:** a group of interbreeding individuals of a species in an area. **Speciation:** formation of a new species.\n\n" +
        "**Genetic variation** (change in genes and gene frequencies) is caused by:\n" +
        "- **Gene (point) mutation:** a sudden, permanent, heritable change in a gene.\n" +
        "- **Genetic recombination:** crossing over in meiosis and random fusion of gametes.\n" +
        "- **Gene flow:** movement of genes into or out of a population by migration, pollen or DNA (transformation).\n" +
        "- **Genetic drift:** random change in allele frequency by chance, strongest in small populations.\n" +
        "- **Chromosomal aberrations:** changes in chromosome number or structure (deletion, duplication, inversion, translocation).",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Gene pool", "All the genes of a Mendelian population"], pyqExampleId: "209872d5-1624-47b6-8f73-07153b5f43c5" },
          { cells: ["Gene flow", "Movement of genes into or out of a population"], pyqExampleId: "8b5a8144-297e-4fa8-a463-2ffafc9f5648" },
          { cells: ["Chromosomal aberration", "Change in chromosome number or structure"] },
          { cells: ["Genetic drift", "Random change in allele frequency"] },
          { cells: ["Gene frequency", "Share of one allele at a locus"], pyqExampleId: "531b6966-28de-480f-b481-7e2b9e9735c4" },
        ],
      },
      pyqExampleId: "5972f7e5-b9f6-40e9-a20a-e3ec759605d6",
      selfCheckExample: {
        prompt: "Pollen from a farm's blue-flowered plants reaches a wild white-flowered population. Which cause of variation is this?",
        steps: ["Pollen carries genes from one population into another.", "Movement of genes between populations is gene flow."],
        answer: "Gene flow.",
      },
      practiceSet: [
        { prompt: "What is a gene pool?", answer: "The total genetic information in the sum total of genes of a Mendelian population" },
        { prompt: "Name four causes of genetic variation.", answer: "Any four: gene mutation, recombination, gene flow, genetic drift, chromosomal aberrations" },
        { prompt: "What is crossing over?", answer: "Exchange of genetic material between non-sister chromatids of homologous chromosomes" },
      ],
      traps: [
        {
          title: "Individuals do not evolve; populations do",
          body: "Evolution is a change in the **gene pool of a population**. An individual only passes on its variation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscboe-natural-selection",
      name: "Natural selection and industrial melanism",
      intuition:
        "Soot blackened the trees, so pale moths stood out and dark moths hid. Birds ate what they could see, and in a few decades the dark moths took over.",
      definition:
        "**Natural selection** is the process by which better adapted individuals with useful variations are selected by nature and leave more offspring (**differential reproduction**), changing gene frequency over generations.\n\n" +
        "**Industrial melanism** (Great Britain) is the best example:\n" +
        "- The peppered moth *Biston betularia* has a white-winged form and a black-winged form (the book writes the black form as *Biston carbonaria*; it is the *carbonaria* form of the same species).\n" +
        "- Before industrialization (1845), the white moths were camouflaged on lichen-covered trees; the black moths were seen and eaten by birds.\n" +
        "- Industrial **soot** killed the lichens and blackened the bark.\n" +
        "- Now the **black moths** were camouflaged and increased, while white moths were eaten.\n" +
        "- So a change in environment changed which trait was favoured: a case of **directional** selection.",
      table: {
        columns: ["Period", "Tree bark", "Moth that increased"],
        rows: [
          { cells: ["Before industrialization", "Pale, lichen covered", "White-winged form"] },
          { cells: ["After industrialization", "Black with soot", "Black-winged (*carbonaria*) form"], pyqExampleId: "3e8e8406-133d-4bbd-827d-961a8e0274ea" },
        ],
      },
      pyqExampleId: "6dc89e5e-dabd-4c4e-ae5c-651acee205eb",
      selfCheckExample: {
        prompt: "Pollution laws clean the air and lichens grow back. Which moth would you expect to increase again?",
        steps: ["Pale bark returns.", "White moths are camouflaged again and black moths are easily seen."],
        answer: "The white-winged moths.",
      },
      practiceSet: [
        { prompt: "Industrial melanism is an example of ...", answer: "Natural selection" },
        { prompt: "Which moth was more common before industrialization?", answer: "The white-winged *Biston betularia*" },
      ],
      traps: [
        {
          title: "The moths did not turn black",
          body: "No moth changed colour. Black moths already existed; the **environment changed**, and selection by birds changed their **numbers**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscboe-isolation",
      name: "Isolation and isolating mechanisms",
      intuition:
        "Two groups that cannot breed together drift apart. The barrier can be a mountain, or a difference in timing, habits, body parts, or a hybrid that cannot breed.",
      definition:
        "**Isolation** is the separation of a species' population into smaller units that cannot interbreed; the barrier to gene flow is an **isolating mechanism**.\n\n" +
        "**Geographical (physical) isolation:** rivers, oceans, mountains or glaciers divide a population; each part develops its own gene pool (Darwin's finches).\n\n" +
        "**Reproductive isolation:** caused by changes in genetic material, gene pool and genital organs.\n" +
        "- **Pre-mating (pre-zygotic):** **habitat (ecological)** isolation; **seasonal (temporal)** isolation, mature at different times; **ethological** isolation, different mating behaviour; **mechanical** isolation, different reproductive organs.\n" +
        "- **Post-mating:** **gamete mortality** (gametes die before fertilization); **zygote mortality**; **hybrid sterility**, e.g. the **mule**, the sterile hybrid of a horse and a donkey.",
      table: {
        columns: ["Type", "Examples"],
        rows: [
          { cells: ["Pre-mating", "Habitat, seasonal, ethological, mechanical isolation"], pyqExampleId: "7a611a90-61f7-4914-b800-b5c6fcf8cd6e" },
          { cells: ["Post-mating", "Gamete mortality, zygote mortality, hybrid sterility"] },
          { cells: ["Geographical", "River, mountain, ocean barriers"] },
        ],
      },
      pyqExampleId: "03dc2159-094b-42ed-a838-8e76424081ca",
      selfCheckExample: {
        prompt: "A horse and a donkey mate and produce a healthy but sterile mule. Which isolating mechanism keeps the two species separate?",
        steps: ["Mating and fertilization both happen.", "The barrier acts after mating, on the hybrid's fertility."],
        answer: "Post-mating isolation by hybrid sterility.",
      },
      practiceSet: [
        { prompt: "What is reproductive isolation?", answer: "Isolation that prevents interbreeding between populations" },
        { prompt: "Name two pre-mating isolating mechanisms.", answer: "Any two: habitat, seasonal, ethological, mechanical isolation" },
      ],
      traps: [
        {
          title: "Pre-mating stops mating itself",
          body: "**Pre-mating** mechanisms stop mating itself (habitat, season, behaviour, organs). **Post-mating** mechanisms act **after** mating: the gametes die, the zygote dies, or the hybrid is sterile.",
        },
      ],
    },
  ],
};
