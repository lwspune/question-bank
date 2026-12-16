import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_BA_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Biotechnological Applications in Agriculture",
  title: "Biotechnological Applications in Agriculture",
  oneLineDefinition:
    "Tissue culture, somatic hybrids and genetically modified crops such as Bt cotton and RNAi tobacco raise food production while cutting the use of chemical pesticides.",
  whyItMatters:
    "63 questions, 55 of them from board papers: thirteen in 2022, seven each in 2023 and 2024, seventeen in 2025 and eleven in 2026. The board asks most about Bt cotton, its cry genes and why the toxin spares the bacterium, then RNA interference in tobacco, micropropagation and the uses of GM crops.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbba-tissue",
      name: "Tissue culture, micropropagation and somatic hybrids",
      intuition:
        "Almost any plant cell, given the right medium, can grow back into a whole plant. That one fact gives thousands of identical plants, virus-free plants and even hybrids of two species.",
      definition:
        "- Traditional breeding could not keep pace with demand, so **tissue culture** was developed. In the 1950s scientists learnt that whole plants could be regenerated from **explants**: any part of a plant taken out and grown in a test tube, under **sterile conditions**, in special nutrient media.\n" +
        "- **Totipotency** is the capacity to generate a **whole plant** from any cell or explant.\n" +
        "- The nutrient medium must provide a **carbon source such as sucrose**, inorganic salts, vitamins, amino acids and growth regulators like **auxins and cytokinins**.\n" +
        "- **Micropropagation** is producing thousands of plants through tissue culture in a very short time. Each plant is genetically identical to the original plant: they are **somaclones**. Tomato, banana and apple have been produced this way on a commercial scale.\n" +
        "- **Virus-free plants:** even if a plant is infected with a virus, its **meristem (apical and axillary) is free of virus**. The meristem is removed and grown in vitro. Meristems of banana, sugarcane and potato have been cultured.\n" +
        "- **Somatic hybridisation:** single cells are isolated and their cell walls digested to give naked **protoplasts** (surrounded by plasma membranes). Protoplasts of two varieties, each with a desirable character, are fused, and the hybrid protoplast is grown into a new plant, a **somatic hybrid**.\n" +
        "- Tomato and potato protoplasts fused gave the **pomato**, which did not have all the desired characteristics for commercial use.",
      table: {
        columns: ["Technique", "What it gives"],
        rows: [
          {
            cells: ["Micropropagation", "Thousands of genetically identical plants (somaclones) in a short time"],
            pyqExampleId: "5095eafa-a1cf-4ebe-884f-cd889812a0a9",
            noteAmber: "Board 2026: two advantages of micropropagation.",
          },
          { cells: ["Meristem culture", "Healthy plants of banana, sugarcane and potato from infected plants"] },
          {
            cells: ["Somatic hybridisation", "A hybrid plant from fused protoplasts of two plants, such as the pomato"],
            pyqExampleId: "427c54a8-8a1c-49aa-bea1-ceb30c12f8eb",
            noteAmber: "Board 2026: the two plants whose protoplasts made the pomato.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A nursery wants ten thousand banana plants, all like one high-yielding plant, within a few months. Which method suits it, and why will the plants be alike?",
        steps: [
          "Tissue culture can raise thousands of plants from explants of one plant in a short time: this is micropropagation.",
          "Every plant comes from cells of the same parent, so all are genetically identical to it.",
        ],
        answer: "Micropropagation; the plants are somaclones, genetically identical to the parent plant",
      },
      practiceSet: [
        { prompt: "Name two growth regulators added to a tissue culture medium.", answer: "Auxins and cytokinins" },
        { prompt: "What is a protoplast?", answer: "A plant cell whose cell wall has been digested away, surrounded only by its plasma membrane" },
        { prompt: "What is totipotency?", answer: "The capacity to generate a whole plant from any cell or explant" },
      ],
      pyqExampleId: "2d426347-d991-4b1a-a604-fb2a638880b2",
      traps: [
        {
          title: "Totipotency means a whole plant",
          body: "Totipotency is the capacity of a cell to give a whole plant, not just a part of one.",
        },
        {
          title: "Only the meristem is free of virus",
          body: "In an infected plant it is the apical and axillary meristem that stays free of virus. Roots and stems are not.",
        },
        {
          title: "Somaclones are copies, somatic hybrids are not",
          body: "Micropropagation gives somaclones, identical to the parent. Somatic hybridisation fuses protoplasts of two plants and gives a new combination.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbba-gmo",
      name: "GM crops and their uses",
      intuition:
        "Instead of spraying more chemicals or waiting for breeding, change a gene in the crop itself.",
      definition:
        "- Three options can increase food production: **agro-chemical based agriculture**, **organic agriculture** and **genetically engineered crop-based agriculture**.\n" +
        "- The **Green Revolution** tripled the food supply, but it was still not enough for the growing population. Yields rose partly from improved varieties, but **mainly from better management and agrochemicals** (fertilisers and pesticides). For farmers in the developing world agrochemicals are often **too expensive**, and existing varieties cannot be pushed further by conventional breeding.\n" +
        "- **Genetically Modified Organisms (GMO):** plants, bacteria, fungi and animals whose genes have been altered by manipulation.\n" +
        "- Genetic modification has made crops **more tolerant to abiotic stresses** (cold, drought, salt, heat), **reduced reliance on chemical pesticides** (pest-resistant crops), helped **reduce post-harvest losses**, and **increased the efficiency of mineral usage** by plants, which prevents early exhaustion of soil fertility.\n" +
        "- It has **enhanced the nutritional value** of food, for example **golden rice**, which is **Vitamin A enriched rice**.\n" +
        "- GM is also used to make tailor-made plants that supply industries with **starches, fuels and pharmaceuticals**.",
      table: {
        columns: ["What GM has done", "Effect on the farm"],
        rows: [
          {
            cells: ["Tolerance to abiotic stress", "Crops survive cold, drought, salt and heat"],
            pyqExampleId: "0bb3bde8-9eef-47df-b9b1-263a24f07d9e",
            noteAmber: "Board 2025: three advantages of GM plants.",
          },
          {
            cells: ["Pest resistance", "Less reliance on chemical pesticides"],
            pyqExampleId: "e0ecc247-704f-4864-9cd6-1ca868bf6ae1",
            noteAmber: "Board 2025 MCQ asked which item is not a product of transgenic experiments.",
          },
          { cells: ["Lower post-harvest losses", "More of the harvest reaches the market"] },
          { cells: ["Better use of minerals", "Soil fertility is not exhausted early"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer in a dry district cannot afford pesticides, and every summer heat damages the crop. Name two GM traits that would help.",
        steps: [
          "Pest-resistant GM crops cut the need for chemical pesticides.",
          "GM crops tolerant to abiotic stresses such as drought and heat survive the summer.",
        ],
        answer: "Pest resistance and tolerance to abiotic stresses such as drought and heat",
      },
      practiceSet: [
        { prompt: "Name the three options for increasing food production.", answer: "Agro-chemical based agriculture, organic agriculture and genetically engineered crop-based agriculture" },
        { prompt: "What is a GMO?", answer: "A plant, bacterium, fungus or animal whose genes have been altered by manipulation" },
        { prompt: "Name two things tailor-made GM plants could supply to industry.", answer: "Any two of starches, fuels and pharmaceuticals" },
      ],
      pyqExampleId: "9fbbfd6b-efb0-447d-9436-9838ef7864a5",
      traps: [
        {
          title: "Green Revolution yields came mainly from management",
          body: "Improved varieties helped, but NCERT credits the rise mainly to better management practices and agrochemicals.",
        },
        {
          title: "GM crops cut pesticide use",
          body: "Pest-resistant crops reduce reliance on chemical pesticides; they do not need more of them.",
        },
        {
          title: "Golden rice is about Vitamin A",
          body: "Golden rice is the example of enhanced nutritional value: it is Vitamin A enriched rice, not a pest-resistant variety.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbba-bttoxin",
      name: "Why the Bt toxin spares the bacterium",
      intuition:
        "The bacterium stores the toxin switched off. Only the insect's own gut switches it on.",
      definition:
        "- **Bt toxin** is produced by the bacterium **Bacillus thuringiensis** (Bt for short). Its gene, cloned and expressed in plants, gives resistance to insects **without insecticides**: in effect a **bio-pesticide**. Examples are Bt cotton, Bt corn, rice, tomato, potato and soyabean.\n" +
        "- Some strains make proteins that kill **lepidopterans** (tobacco budworm, armyworm), **coleopterans** (beetles) and **dipterans** (flies, mosquitoes).\n" +
        "- B. thuringiensis forms **protein crystals** during a particular phase of its growth. The crystals contain a toxic insecticidal protein.\n" +
        "- In the bacterium the toxin exists as an **inactive protoxin**, so the bacterium is not killed.\n" +
        "- When an insect ingests it, the **alkaline pH of the insect's gut** solubilises the crystals and converts the protoxin into the **active toxin**.\n" +
        "- The active toxin **binds to the surface of midgut epithelial cells** and **creates pores**, causing the cells to swell and **lyse**, and the insect dies.",
      table: {
        columns: ["Insect group", "Examples NCERT gives"],
        rows: [
          {
            cells: ["Lepidopterans", "Tobacco budworm, armyworm"],
            pyqExampleId: "131d3284-a31f-4d77-9d10-a2c0880a63e8",
            noteAmber: "Board 2026 MCQ asked which groups Bt toxin genes in plants give resistance against.",
          },
          { cells: ["Coleopterans", "Beetles"] },
          { cells: ["Dipterans", "Flies, mosquitoes"] },
        ],
      },
      selfCheckExample: {
        prompt: "The active Bt toxin has reached the midgut of a caterpillar. Explain, step by step, how it kills the insect.",
        steps: [
          "The active toxin binds to the surface of the midgut epithelial cells.",
          "It creates pores in them, so the cells swell and lyse.",
          "With its gut lining destroyed, the insect dies.",
        ],
        answer: "It binds to midgut epithelial cells and creates pores, so the cells swell and lyse and the insect dies",
      },
      practiceSet: [
        { prompt: "Name the bacterium that makes Bt toxin.", answer: "Bacillus thuringiensis" },
        { prompt: "Name two lepidopteran pests NCERT gives as killed by Bt toxin.", answer: "Tobacco budworm and armyworm" },
        { prompt: "In what form is the Bt toxin stored inside the bacterium?", answer: "As an inactive protoxin, in protein crystals" },
      ],
      pyqExampleId: "c53ef4d3-24e5-4b27-b64b-c680fabebe59",
      traps: [
        {
          title: "The insect gut is alkaline",
          body: "The crystals are solubilised and the toxin activated by the alkaline pH of the insect gut, not an acidic one.",
        },
        {
          title: "Inactive, not immature or sealed in a sac",
          body: "The bacterium survives because its toxin is an inactive protoxin. It is not resistant to the toxin, and the toxin is not kept in a special sac.",
        },
        {
          title: "The target is the midgut lining",
          body: "The active toxin acts on midgut epithelial cells, making pores that lyse them. It does not act on the insect's nerves.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbba-cry",
      name: "Cry genes and Bt crops",
      intuition:
        "Each cry gene's toxin hits one group of insects, so the gene is picked to match the pest of that crop.",
      definition:
        "- Specific Bt toxin genes were isolated from **Bacillus thuringiensis** and incorporated into several crop plants such as **cotton**.\n" +
        "- The **choice of genes depends on the crop and the targeted pest**, as most Bt toxins are **insect-group specific**.\n" +
        "- The toxin is coded by a gene named **cry**, and there are a number of them.\n" +
        "- The proteins encoded by **cryIAc** and **cryIIAb** control the **cotton bollworms**.\n" +
        "- The protein encoded by **cryIAb** controls the **corn borer**.\n" +
        "- A Bt crop makes the toxin in its own tissues, so the pest dies on feeding and no insecticide spray is needed against it.",
      table: {
        columns: ["Step", "In Bt cotton"],
        rows: [
          {
            cells: ["Source of the gene", "Bacillus thuringiensis"],
            pyqExampleId: "a6514337-2355-47dc-aecf-68f434b60737",
            noteAmber: "Board 2024: the bacterium used to make bollworm-resistant cotton.",
          },
          { cells: ["Choice of gene", "Matched to the crop and the pest, as Bt toxins are insect-group specific"] },
          {
            cells: ["Result", "The plant makes its own toxin, so insecticide use falls"],
            pyqExampleId: "c00f271b-fc2c-48af-b1a6-231f0afbd721",
            noteAmber: "Board 2023: why farmers prefer Bt cotton.",
          },
          { cells: ["Other Bt crops", "Bt corn, rice, tomato, potato and soyabean"] },
        ],
      },
      selfCheckExample: {
        prompt: "Scientists plan a Bt crop against a beetle. Why can they not simply reuse the genes that protect cotton from bollworms?",
        steps: [
          "Most Bt toxins are insect-group specific.",
          "Bollworms are lepidopterans while beetles are coleopterans, so a gene whose toxin acts on the beetle must be chosen.",
        ],
        answer: "Bt toxins are insect-group specific, so the cry gene must be chosen for the targeted pest",
      },
      practiceSet: [
        { prompt: "What is the gene family coding Bt toxins called?", answer: "cry" },
        { prompt: "Name the two cry genes whose proteins control cotton bollworms.", answer: "cryIAc and cryIIAb" },
      ],
      pyqExampleId: "cd257664-47b8-4ae7-8d1a-d10a2e5241d5",
      traps: [
        {
          title: "cryIAb and cryIAc are different",
          body: "cryIAc (with cryIIAb) protects cotton from bollworms; cryIAb protects corn from the corn borer. One letter changes the pest.",
        },
        {
          title: "The gene goes into the plant",
          body: "In a Bt crop the cry gene is part of the plant's own DNA. The farmer does not need to spray the bacterium.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbba-rnai",
      name: "RNA interference against a nematode",
      intuition:
        "Make the plant produce a double-stranded copy of a nematode message, and the nematode's own message is silenced when it feeds.",
      definition:
        "- A nematode, **Meloidogyne incognita** (NCERT prints Meloidegyne incognitia), infects the **roots of tobacco** plants and greatly reduces yield.\n" +
        "- **RNA interference (RNAi)** takes place in all eukaryotic organisms as a method of **cellular defence**. A complementary **double-stranded RNA (dsRNA)** binds to a specific mRNA and **prevents its translation**: the mRNA is silenced.\n" +
        "- The complementary RNA may come from an infection by **viruses with RNA genomes**, or from mobile genetic elements (**transposons**) that replicate via an RNA intermediate.\n" +
        "- Using **Agrobacterium vectors**, nematode-specific genes were introduced into the host plant so that it produced both **sense and anti-sense RNA**.\n" +
        "- The two RNAs, being complementary, formed **dsRNA**, which started RNAi and silenced the **specific mRNA of the nematode**.\n" +
        "- The parasite could not survive in a transgenic host expressing the specific interfering RNA, so the plant was protected.",
      table: {
        columns: ["Part of the strategy", "In tobacco"],
        rows: [
          {
            cells: ["Pest", "Meloidogyne incognita, in the roots"],
            pyqExampleId: "53d24b69-7052-4bad-9474-2bfa2188a0c4",
            noteAmber: "Board 2024: the nematode's scientific name.",
          },
          {
            cells: ["Vector", "Agrobacterium"],
            pyqExampleId: "5c818bc0-c49b-489d-bbdf-00bc003d6730",
            noteAmber: "Board 2024: how Agrobacterium helped control the nematode.",
          },
          {
            cells: ["Silencing molecule", "dsRNA, from sense and anti-sense RNA pairing"],
            pyqExampleId: "05a2fa51-7504-417b-8dd2-869edbd3b5a9",
            noteAmber: "Board 2023: the molecule used to silence the gene.",
          },
          { cells: ["Natural sources of such RNA", "Viruses with RNA genomes, transposons"] },
        ],
      },
      selfCheckExample: {
        prompt: "A tobacco line is made to produce only the sense RNA of a nematode gene, with no anti-sense RNA. Would RNAi start? Why?",
        steps: [
          "RNAi is triggered by double-stranded RNA.",
          "Sense RNA alone stays single-stranded; it needs the complementary anti-sense RNA to pair with.",
        ],
        answer: "No: without anti-sense RNA no dsRNA forms, so RNAi is not triggered",
      },
      practiceSet: [
        { prompt: "Which part of the tobacco plant does the nematode infect?", answer: "The roots" },
        { prompt: "Name two natural sources of the complementary RNA used in RNAi.", answer: "Viruses with RNA genomes and transposons" },
        { prompt: "Which bacterium was used as the vector to put nematode-specific genes into tobacco?", answer: "Agrobacterium" },
      ],
      pyqExampleId: "24bfa0fe-dbd6-4afa-a4d9-8a26dbe3e693",
      traps: [
        {
          title: "The nematode's mRNA is silenced",
          body: "RNAi in transgenic tobacco silences a specific mRNA of the nematode, not a gene of the plant.",
        },
        {
          title: "dsRNA, not dsDNA",
          body: "The silencing molecule is double-stranded RNA. DNA polymerase and rDNA play no part in it.",
        },
        {
          title: "Translation is blocked",
          body: "dsRNA binds the mRNA and prevents its translation. It does not stop replication or transcription.",
        },
      ],
    },
  ],
};
