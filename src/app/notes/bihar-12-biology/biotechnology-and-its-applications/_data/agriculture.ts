import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BA_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Biotechnological Applications in Agriculture",
  title: "Biotechnology in Farming: Bt Crops and RNAi",
  oneLineDefinition:
    "A gene from Bacillus thuringiensis lets cotton make its own insect poison, and RNA interference lets tobacco silence a root nematode, so crops need fewer chemical pesticides.",
  whyItMatters:
    "7 questions, the most in this chapter: three in 2024, one in 2025 and three in 2026. Four are about the Bt toxin (which bacterium makes it, the gut pH that switches it on, what it does to gut cells, why it spares the bacterium) and three about RNA interference in tobacco, including a 2-mark \"What is RNA interference?\" in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbba-protoxin",
      name: "Bt toxin: harmless in the bacterium, deadly in the insect",
      intuition:
        "The bacterium keeps its poison locked. The key that unlocks it is the insect's own gut, so the bacterium itself is never hurt.",
      definition:
        "- Some strains of **Bacillus thuringiensis** make proteins that kill **lepidopterans** (tobacco budworm, armyworm), **coleopterans** (beetles) and **dipterans** (flies, mosquitoes).\n" +
        "- At one stage of its growth the bacterium builds **protein crystals**, and these crystals hold a toxic insecticidal protein.\n" +
        "- Inside the bacterium the protein is kept as an **inactive protoxin**. This is why the toxin does not kill the Bacillus.\n" +
        "- When an insect eats the crystals, the **alkaline pH of its gut** dissolves (solubilises) them and turns the protoxin into the **active toxin**.\n" +
        "- The active toxin **binds to the surface of the midgut epithelial cells** and **makes pores** in them. The cells **swell and burst (lyse)**, and the insect dies.\n" +
        "- Binding, swelling and bursting are three steps of one attack. When an MCQ lists them as separate options and also offers \"more than one of these\", that last option is the answer.",
      table: {
        columns: ["Where the toxin is", "What state it is in"],
        rows: [
          { cells: ["In the crystals inside the bacterium", "Inactive protoxin, so the bacterium is safe"] },
          { cells: ["In the alkaline gut of the insect", "Crystals dissolve and the protoxin becomes the active toxin"] },
          { cells: ["On the midgut epithelial cells", "The toxin binds, makes pores, and the cells swell and lyse"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a laboratory, Bt crystals are left in a dish of acidic solution with no insect present. Will they turn into the active toxin? Give the reason.",
        steps: [
          "The crystals dissolve and the protoxin becomes active because of the alkaline pH of the insect gut.",
          "An acidic dish does not give that alkaline condition, so the crystals stay as they were.",
        ],
        answer: "No. The protoxin is switched on only at an alkaline pH like that of the insect gut, so in acid it stays inactive",
      },
      practiceSet: [
        {
          prompt: "Bt proteins kill members of three insect groups. Name the groups and give one example from each.",
          answer: "Lepidopterans (tobacco budworm or armyworm), coleopterans (beetles) and dipterans (flies or mosquitoes)",
        },
        {
          prompt: "Which cells of an insect does the active Bt toxin attack?",
          answer: "The epithelial cells lining the midgut",
        },
        {
          prompt: "What makes the gut cells of an insect swell and burst after it eats Bt crystals?",
          answer: "Pores made in them by the active toxin bound to their surface",
        },
      ],
      pyqExampleId: "8ffd0bc0-385d-44be-a12f-3af2ca9a90de",
      traps: [
        {
          title: "Alkaline gut, not acidic",
          body: "A hurried student thinks of the human stomach and picks acidic pH. The Bt crystals dissolve in the alkaline pH of the insect gut.",
        },
        {
          title: "The bacterium is not immune",
          body: "Bacillus survives because its toxin is stored as an inactive protoxin. It has no enzyme that breaks the toxin and no special resistance to it.",
        },
        {
          title: "\"More than one\" when every step is true",
          body: "Binding to the midgut lining, swelling of the cells and their lysis all happen. Choosing only one of them leaves the answer half right and wins nothing on the OMR sheet.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbba-crygenes",
      name: "Cry genes and Bt crops",
      intuition:
        "Move the bacterium's toxin gene into the crop, and every leaf of the crop carries its own pesticide.",
      definition:
        "- The Bt toxin gene was cloned from the bacterium and expressed in plants. The plant now resists insects **without insecticide sprays**: in effect a **bio-pesticide**.\n" +
        "- The toxin is coded by genes named **cry**, and there are several of them. Their products are called **Cry proteins**.\n" +
        "- Most Bt toxins act on **one insect group only**, so the gene is chosen to suit both the **crop** and the **pest** it must kill.\n" +
        "- The proteins of **cryIAc and cryIIAb** control **cotton bollworms**. The protein of **cryIAb** controls the **corn borer**.\n" +
        "- Examples of such crops are Bt cotton, Bt corn, rice, tomato, potato and soyabean.\n" +
        "- Less use of chemical pesticides is one of the gains NCERT lists for GM crops. The others are tolerance to cold, drought, salt and heat, fewer losses after harvest, better use of minerals by the plant, and better food value, as in **golden rice**, which is rich in **Vitamin A**.",
      table: {
        columns: ["cry gene", "Pest its protein controls"],
        rows: [
          { cells: ["cryIAc", "Cotton bollworm"] },
          { cells: ["cryIIAb", "Cotton bollworm"] },
          { cells: ["cryIAb", "Corn borer"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A seed company wants a Bt maize that resists the corn borer. Which cry gene should it use, and why can it not pick any cry gene at random?",
        steps: [
          "The protein coded by cryIAb controls the corn borer.",
          "Most Bt toxins act on one insect group only, so the gene must match the pest.",
        ],
        answer: "cryIAb, because Bt toxins are insect-group specific",
      },
      practiceSet: [
        { prompt: "What is the gene that codes the Bt toxin called?", answer: "cry" },
        { prompt: "Which two cry genes protect cotton from bollworms?", answer: "cryIAc and cryIIAb" },
        {
          prompt: "Why does a farmer growing Bt cotton need fewer insecticide sprays?",
          answer: "The plant makes the Bt toxin in its own tissues, so pests that feed on it die",
        },
      ],
      pyqExampleId: "585edc47-44e4-4cac-b388-4242af725af6",
      traps: [
        {
          title: "Agrobacterium carries genes, Bacillus makes the toxin",
          body: "Agrobacterium was the vector that took nematode genes into tobacco. The insecticidal protein comes from Bacillus thuringiensis.",
        },
        {
          title: "cryIAb is not cryIAc",
          body: "cryIAc, with cryIIAb, guards cotton against bollworms. cryIAb guards corn against the corn borer. One letter changes the crop and the pest.",
        },
        {
          title: "Golden rice is about food value",
          body: "Golden rice is NCERT's example of better nutrition (Vitamin A). It is not a pest-resistant crop.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbba-rnai",
      name: "RNA interference in tobacco",
      intuition:
        "If the plant makes a double-stranded copy of a worm's message, that message is switched off inside the worm when it feeds.",
      definition:
        "- **RNA interference (RNAi)** takes place in **all eukaryotic organisms** as a means of **cellular defence**.\n" +
        "- A **double-stranded RNA (dsRNA)** that matches a particular mRNA binds to it and **stops its translation**. The mRNA is **silenced**.\n" +
        "- In nature this matching RNA can come from **viruses with RNA genomes** or from **transposons**, mobile genetic elements that copy themselves through an RNA intermediate.\n" +
        "- The nematode **Meloidogyne incognita** (a roundworm; NCERT prints it as Meloidegyne incognitia) attacks the **roots of tobacco** and cuts the yield sharply.\n" +
        "- Nematode-specific genes were put into tobacco with **Agrobacterium vectors**, arranged so that the plant made both **sense and anti-sense RNA**.\n" +
        "- The two strands are complementary, so they paired into **dsRNA**. This started RNAi and silenced a **specific mRNA of the nematode**. The worm could not survive in the transgenic plant, and the plant was protected.\n" +
        "- A 2-mark \"What is RNAi?\" answer has two parts: the definition (silencing of a specific mRNA by a complementary dsRNA that blocks its translation) and the tobacco example.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Gene transfer", "Agrobacterium carries nematode-specific genes into tobacco"] },
          { cells: ["Inside the plant cell", "Sense and anti-sense RNA are made and pair into dsRNA"] },
          { cells: ["Inside the feeding nematode", "Its matching mRNA is silenced, so it cannot survive"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A tobacco line made to resist Meloidogyne is attacked by a leaf-eating insect whose mRNAs do not match the dsRNA the plant makes. Will RNAi protect the plant from this insect? Give the reason.",
        steps: [
          "RNAi silences only an mRNA that is complementary to the dsRNA.",
          "The insect's mRNAs are not complementary to it, so nothing in the insect is silenced.",
        ],
        answer: "No. RNAi acts only on the specific mRNA that matches the dsRNA, so the insect is not affected",
      },
      practiceSet: [
        { prompt: "Which part of the tobacco plant does Meloidogyne incognita infect?", answer: "The roots" },
        {
          prompt: "Name two natural sources of the complementary RNA that can start RNA interference.",
          answer: "Viruses with RNA genomes and transposons",
        },
        {
          prompt: "Which two kinds of RNA did the transgenic tobacco make, so that dsRNA could form?",
          answer: "Sense RNA and anti-sense RNA",
        },
      ],
      pyqExampleId: "ba40dfd8-419a-45d8-a593-a9a1e1fccf60",
      traps: [
        {
          title: "Meloidogyne is a nematode",
          body: "The 2026 English print called it a tapeworm, but it is a nematode (a roundworm), as the Hindi print says. Write nematode in your answer.",
        },
        {
          title: "RNAi blocks translation",
          body: "The dsRNA binds the mRNA and stops it being translated. It does not cut the plant's DNA or stop DNA replication.",
        },
        {
          title: "Cry protein and RNAi are different defences",
          body: "Bt cotton kills insects with a Cry protein. Tobacco is guarded against the nematode by RNAi. Do not swap the two in an MCQ.",
        },
        {
          title: "A 2-mark answer needs the example",
          body: "A definition of RNAi alone may lose the second mark. Add the tobacco plant protected from Meloidogyne incognita.",
        },
      ],
    },
  ],
};
