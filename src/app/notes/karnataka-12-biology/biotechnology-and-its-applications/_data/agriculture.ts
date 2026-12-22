import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BA_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Biotechnological Applications in Agriculture",
  title: "Biotechnology in Agriculture",
  oneLineDefinition:
    "Plants regenerated from explants, somatic hybrids from fused protoplasts, and genetically modified crops such as Bt cotton and RNAi tobacco give more food with fewer chemical pesticides.",
  whyItMatters:
    "4 questions, the most in this chapter. The 3-mark question on the uses of genetically modified plants came in 2024 and again in 2025, almost word for word. Both 2026 sittings put a 1-mark MCQ here: the cry gene whose protein controls the corn borer (Exam 1) and the name for plants grown from fused protoplasts (Exam 2).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabba-protoplast",
      name: "Tissue culture, somaclones and somatic hybrids",
      intuition:
        "A single plant cell still carries the instructions for the whole plant. Feed it the right medium and it rebuilds the plant; strip the walls off two cells and fuse them, and you get a plant that is part of each parent.",
      definition:
        "- Breeding alone could not raise crops fast enough, so **tissue culture** came in. In the **1950s** scientists found that a whole plant can be regenerated from an **explant**: any part of a plant taken out and grown in a test tube, under **sterile conditions**, on a special nutrient medium.\n" +
        "- The power of a cell or explant to give rise to a **whole plant** is **totipotency**.\n" +
        "- The medium supplies a **carbon source (sucrose)**, inorganic salts, vitamins, amino acids and growth regulators such as **auxins and cytokinins**.\n" +
        "- **Micropropagation:** raising thousands of plants by tissue culture in a very short time. All of them are genetically the same as the parent plant, so they are called **somaclones**. Tomato, banana and apple are produced this way on a commercial scale.\n" +
        "- **Healthy plants from sick ones:** the **meristem (apical and axillary)** of a virus-infected plant is free of the virus, so it is cut out and grown in vitro. Banana, sugarcane and potato meristems have been cultured.\n" +
        "- **Somatic hybridisation:** the cell walls of single plant cells are digested away, leaving **naked protoplasts** bounded only by the plasma membrane. Protoplasts of two different varieties, each with a useful trait, are **fused**, and the hybrid protoplast is grown into a new plant, a **somatic hybrid**.\n" +
        "- Fusing a tomato protoplast with a potato protoplast gave the **pomato**. It did not combine all the wanted traits, so it was not useful commercially.",
      table: {
        columns: ["Method", "Start from", "What you get"],
        rows: [
          {
            cells: ["Micropropagation", "Explants of one parent plant", "Thousands of identical plants (somaclones) quickly"],
          },
          {
            cells: ["Meristem culture", "Apical or axillary meristem of an infected plant", "Virus-free plants"],
          },
          {
            cells: ["Somatic hybridisation", "Protoplasts of two different plants, fused", "A somatic hybrid, such as the pomato"],
            noteAmber: "Board 2026 (Exam 2) asked the name of a plant made by fusing protoplasts of two plants.",
            pyqExampleId: "61dcc5c8-2fa8-436c-a031-7c4f6a29819f",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A sugarcane field is infected by a virus, yet the grower wants clean plants of the same variety. Which part of an infected plant should be cultured, and why does it work?",
        steps: [
          "Even in a virus-infected plant, the apical and axillary meristems are free of the virus.",
          "The meristem is removed and grown in vitro on a nutrient medium.",
          "Totipotency lets the meristem cells regenerate whole plants, which carry no virus.",
        ],
        answer: "The apical or axillary meristem: it is free of virus, and grown in vitro it gives healthy plants",
      },
      practiceSet: [
        { prompt: "Name the carbon source added to a plant tissue culture medium.", answer: "Sucrose" },
        { prompt: "What are plants raised by micropropagation from one parent called, and why?", answer: "Somaclones, because each is genetically identical to the parent plant" },
        { prompt: "What surrounds a naked protoplast once its cell wall is digested?", answer: "Only the plasma membrane" },
      ],
      pyqExampleId: "61dcc5c8-2fa8-436c-a031-7c4f6a29819f",
      traps: [
        {
          title: "Somaclone or somatic hybrid",
          body: "The MCQ lists both. A somaclone is an identical copy raised from one parent by tissue culture; a somatic hybrid comes from fusing protoplasts of two different plants. Fusion of two plants means somatic hybrid.",
        },
        {
          title: "A somatic hybrid is not a transgenic plant",
          body: "Somatic hybridisation fuses whole protoplasts. No single foreign gene is cut and inserted with a vector, so 'transgenic plant' and 'GM plant' are the wrong options for it.",
        },
        {
          title: "Totipotency is about the whole plant",
          body: "Totipotency is the capacity of a cell or explant to form a whole plant, not just a root or a shoot.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabba-gmcrops",
      name: "Genetically modified plants and their uses",
      intuition:
        "The Green Revolution leaned on fertilisers and pesticides that many farmers cannot afford. Changing a gene inside the crop puts the protection and the nutrition into the seed itself.",
      definition:
        "- NCERT names three ways to raise food production: **agro-chemical based agriculture**, **organic agriculture** and **genetically engineered crop-based agriculture**.\n" +
        "- The **Green Revolution** tripled the food supply but not enough for the growing population. The rise came partly from improved varieties and **mainly from better management and agrochemicals**, which are often too costly for farmers in the developing world.\n" +
        "- **Genetically Modified Organisms (GMO):** plants, bacteria, fungi and animals whose genes have been altered by manipulation.\n" +
        "- **Uses of GM plants (learn all five, the board asks for three):**\n" +
        "- **Tolerance to abiotic stresses:** cold, drought, salt and heat.\n" +
        "- **Less reliance on chemical pesticides:** pest-resistant crops such as Bt cotton.\n" +
        "- **Lower post-harvest losses.**\n" +
        "- **Better use of minerals** by the plant, so the soil's fertility is not exhausted early.\n" +
        "- **Higher nutritional value of food:** golden rice, which is rich in **vitamin A**.\n" +
        "- Beyond these, GM is used to make **tailor-made plants** that supply industry with alternative resources: **starches, fuels and pharmaceuticals**.",
      table: {
        columns: ["Use of GM plants", "Write it with"],
        rows: [
          { cells: ["Tolerance to abiotic stresses", "The four stresses: cold, drought, salt, heat"] },
          { cells: ["Less use of chemical pesticides", "An example: Bt cotton"] },
          { cells: ["Fewer post-harvest losses", "Less of the crop wasted after harvest"] },
          { cells: ["Efficient mineral use", "The reason: soil fertility lasts longer"] },
          { cells: ["Enhanced nutritional value", "An example: golden rice, rich in vitamin A"] },
        ],
      },
      selfCheckExample: {
        prompt: "A coastal village has salty soil, and children there lack vitamin A in their diet. Which two benefits of genetic modification answer these two problems?",
        steps: [
          "GM crops can be made tolerant to abiotic stresses, and salt is one of them.",
          "GM can enhance the nutritional value of food: golden rice is enriched with vitamin A.",
        ],
        answer: "Tolerance to abiotic stress (salt), and enhanced nutritional value such as vitamin A rich golden rice",
      },
      practiceSet: [
        { prompt: "Define a genetically modified organism.", answer: "A plant, bacterium, fungus or animal whose genes have been altered by manipulation" },
        { prompt: "Name the three options NCERT gives for increasing food production.", answer: "Agro-chemical based agriculture, organic agriculture and genetically engineered crop-based agriculture" },
        { prompt: "Name three alternative resources that tailor-made GM plants can supply to industry.", answer: "Starches, fuels and pharmaceuticals" },
      ],
      pyqExampleId: "da066fee-4c42-4a6d-827b-cbf7ab846c60",
      traps: [
        {
          title: "Three uses means three different uses",
          body: "Cold tolerance, drought tolerance and salt tolerance are one use (tolerance to abiotic stresses), not three. Give three separate uses, each with its example, for the full 3 marks.",
        },
        {
          title: "Golden rice is for nutrition",
          body: "Golden rice is the example of enhanced nutritional value (vitamin A). It is not a pest-resistant or a drought-tolerant variety.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabba-pestfree",
      name: "Pest-resistant plants: Bt toxin, cry genes and RNAi",
      intuition:
        "Two tricks keep pests off without a spray. Bt crops make a toxin that only an insect's gut switches on; RNAi tobacco makes a double-stranded RNA that shuts down a gene of the nematode feeding on it.",
      definition:
        "- **Bt toxin** comes from the bacterium **Bacillus thuringiensis** (Bt). Its gene has been cloned and expressed in plants, so the plant resists insects with **no insecticide**: in effect a **bio-pesticide**. Bt cotton, Bt corn, rice, tomato, potato and soyabean are examples.\n" +
        "- Some strains make proteins that kill **lepidopterans** (tobacco budworm, armyworm), **coleopterans** (beetles) and **dipterans** (flies, mosquitoes).\n" +
        "- The bacterium forms **protein crystals** in one phase of its growth. The toxin sits in them as an **inactive protoxin**, so the bacterium itself is not harmed.\n" +
        "- In the insect, the **alkaline pH of the gut** dissolves the crystals and turns the protoxin into the **active toxin**. The toxin binds to the **midgut epithelial cells** and makes **pores**, so the cells swell and burst (lysis) and the insect dies.\n" +
        "- The toxin is coded by **cry genes**. Most Bt toxins are **insect-group specific**, so the gene is chosen to suit the crop and its pest:\n" +
        "- **cryIAc and cryIIAb:** proteins that control **cotton bollworms**.\n" +
        "- **cryIAb:** protein that controls the **corn borer**.\n" +
        "- **RNA interference (RNAi):** the nematode **Meloidogyne incognita** (NCERT prints Meloidegyne incognitia) attacks **tobacco roots** and cuts the yield. RNAi is a cellular defence found in all eukaryotes: a complementary **double-stranded RNA (dsRNA)** binds a specific mRNA and stops its translation (silencing).\n" +
        "- Nematode-specific genes were put into tobacco with an **Agrobacterium vector**, so the plant made both **sense and anti-sense RNA**. These paired into dsRNA, which silenced the nematode's mRNA, and the parasite could not survive in the transgenic plant.",
      table: {
        columns: ["Gene or method", "Pest it controls", "Crop"],
        rows: [
          { cells: ["cryIAc", "Cotton bollworm", "Cotton"] },
          { cells: ["cryIIAb", "Cotton bollworm", "Cotton"] },
          {
            cells: ["cryIAb", "Corn borer", "Corn"],
            noteAmber: "Board 2026 (Exam 1) asked which cry gene's protein controls corn borers.",
            pyqExampleId: "2b809661-3f4c-4f86-bd23-36f7f608f396",
          },
          { cells: ["RNAi (dsRNA)", "Nematode Meloidogyne incognita", "Tobacco"] },
        ],
      },
      selfCheckExample: {
        prompt: "Bacillus thuringiensis keeps a deadly insecticidal protein inside its own cells. Explain why the bacterium survives but a bollworm that eats the protein dies.",
        steps: [
          "Inside the bacterium the toxin is stored in crystals as an inactive protoxin, so it does not harm the bacterium.",
          "In the bollworm's gut the pH is alkaline; this dissolves the crystals and converts the protoxin into the active toxin.",
          "The active toxin binds to the midgut epithelial cells and creates pores, so the cells swell and lyse and the insect dies.",
        ],
        answer: "The toxin is an inactive protoxin in the bacterium; only the alkaline insect gut activates it, and it then lyses the midgut cells",
      },
      practiceSet: [
        { prompt: "Name the vector used to introduce nematode-specific genes into tobacco.", answer: "Agrobacterium" },
        { prompt: "In RNAi, what does the double-stranded RNA do to the specific mRNA?", answer: "It binds to the mRNA and prevents its translation, silencing it" },
        { prompt: "Name the three insect groups that proteins of Bacillus thuringiensis strains can kill.", answer: "Lepidopterans, coleopterans and dipterans" },
      ],
      pyqExampleId: "2b809661-3f4c-4f86-bd23-36f7f608f396",
      traps: [
        {
          title: "One letter changes the pest",
          body: "cryIAb is for the corn borer; cryIAc (with cryIIAb) is for cotton bollworms. Read the last two letters before you tick, because the MCQ puts both side by side.",
        },
        {
          title: "Alkaline gut, not acidic",
          body: "The insect gut's alkaline pH activates the protoxin. Writing 'acidic pH' loses the mark.",
        },
        {
          title: "RNAi uses double-stranded RNA",
          body: "The silencing molecule is dsRNA made by pairing sense and anti-sense RNA. It silences a specific mRNA of the nematode, not a gene of the tobacco plant.",
        },
      ],
    },
  ],
};
