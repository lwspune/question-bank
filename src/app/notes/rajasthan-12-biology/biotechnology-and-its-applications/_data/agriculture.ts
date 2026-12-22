import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_BA_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Biotechnological Applications in Agriculture",
  title: "Bt Crops and RNAi in Agriculture",
  oneLineDefinition:
    "Genetically modified crops protect themselves: Bt cotton carries a Bacillus thuringiensis gene for an insect-killing protein, and RNAi tobacco silences a root nematode's message.",
  whyItMatters:
    "5 questions, every one a short objective part. The board asked the name of the bollworm-resistant GM cotton (2020), which cry gene controls the corn borer (2023 MCQ), what Bt cotton is protected from (2025 MCQ), and in 2026 the nematode that attacks tobacco roots and the gene behind the bollworm protein.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbba-btcotton",
      name: "Bt cotton and how its toxin kills an insect",
      intuition:
        "The bacterium keeps its poison locked up as a harmless crystal. Only the insect's own gut unlocks it, so the bacterium is safe and the insect that eats it is not.",
      definition:
        "- A **genetically modified organism (GMO)** is any plant, bacterium, fungus or animal whose genes have been changed by deliberate manipulation.\n" +
        "- GM crops have been made to bear **cold, drought, salt and heat**, to need **fewer chemical pesticides**, to lose less **after harvest**, to use **minerals** better (so the soil does not tire early) and to be **more nutritious**, as in **golden rice**, which is rich in **vitamin A**.\n" +
        "- **Bt** stands for the bacterium **Bacillus thuringiensis**. Some of its strains make proteins that kill **lepidopterans** (tobacco budworm, armyworm), **coleopterans** (beetles) and **dipterans** (flies, mosquitoes).\n" +
        "- The toxin gene has been **cloned from the bacterium and expressed in crop plants**, so the plant itself fights the insect and no insecticide spray is needed: a **bio-pesticide**. Examples: **Bt cotton**, Bt corn, rice, tomato, potato and soyabean.\n" +
        "- **Why the bacterium is not harmed:** during one phase of growth it stores the protein as **crystals of an inactive protoxin**.\n" +
        "- Inside an insect the **alkaline pH of the gut** dissolves the crystals and turns the protoxin into the **active toxin**.\n" +
        "- The active toxin sticks to the **epithelial cells of the midgut** and makes **pores** in them. The cells **swell and burst (lysis)** and the insect dies.",
      table: {
        columns: ["Stage", "What happens"],
        rows: [
          {
            cells: ["Source of the gene", "Bacillus thuringiensis, a bacterium"],
            noteAmber: "Board 2020 asked for the name of the bollworm-resistant GM cotton: Bt cotton.",
            pyqExampleId: "8f5eca74-c9b3-4203-9f79-c046b3cc2e0f",
          },
          { cells: ["Inside the bacterium", "Protein stored as crystals of inactive protoxin"] },
          { cells: ["Inside the insect gut", "Alkaline pH dissolves the crystals and activates the toxin"] },
          { cells: ["At the midgut wall", "Toxin binds epithelial cells, makes pores, cells swell and burst"] },
          {
            cells: ["In the crop", "The plant expresses the gene and protects itself from the insect"],
            noteAmber: "Board 2025 asked which organism Bt cotton is protected from: an insect.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "An armyworm caterpillar swallows protein crystals made by Bacillus thuringiensis while feeding. Trace what happens until the caterpillar dies.",
        steps: [
          "The crystals hold the protein as an inactive protoxin, which is why the bacterium was safe.",
          "The caterpillar's gut is alkaline, so the crystals dissolve and the protoxin becomes the active toxin.",
          "The active toxin binds the epithelial cells lining the midgut and opens pores in them.",
          "The cells swell and burst, and the caterpillar dies.",
        ],
        answer: "Alkaline gut activates the protoxin, the toxin makes pores in midgut cells, the cells lyse and the caterpillar dies",
      },
      practiceSet: [
        { prompt: "Golden rice is rich in which vitamin?", answer: "Vitamin A" },
        { prompt: "Name the three insect groups that some strains of Bacillus thuringiensis can kill, with one example of each.", answer: "Lepidopterans (armyworm), coleopterans (beetles), dipterans (mosquitoes)" },
        { prompt: "Why is a Bt crop called a bio-pesticide?", answer: "The plant makes its own insect-killing protein from the Bt gene, so no insecticide has to be sprayed" },
      ],
      pyqExampleId: "bd898c0f-f2fb-4c30-8ab4-69167daf899b",
      traps: [
        {
          title: "The bacterium is the source, not the enemy",
          body: "Bt cotton is protected from insects such as the bollworm. Bacillus thuringiensis only gives the gene. Ticking 'bacteria' as the pest is the hurried choice.",
        },
        {
          title: "Alkaline, not acidic",
          body: "The insect gut is alkaline, and that alkaline pH is what dissolves the crystals and activates the toxin. Writing 'acidic' loses the mark.",
        },
        {
          title: "A GMO need not be a plant",
          body: "Bacteria, fungi and animals whose genes are altered are GMOs too. Do not define a GMO as 'a modified crop'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbba-crygenes",
      name: "Matching each cry gene to its pest",
      intuition:
        "Every Bt toxin works on one group of insects only, so the gene put into a crop is picked to fit the pest that crop suffers from.",
      definition:
        "- The Bt toxin is coded by genes of the **cry** family, and there are many of them.\n" +
        "- Most Bt toxins are **insect-group specific**, so the gene chosen **depends on the crop and the pest** to be controlled.\n" +
        "- **Cotton bollworm:** controlled by the proteins of **cryIAc** and **cryIIAb**.\n" +
        "- **Corn borer:** controlled by the protein of **cryIAb**.\n" +
        "- **Reading the name:** after cry comes a Roman numeral (I or II), a capital letter and a small letter. **cryIAb** and **cryIAc** differ only in the last letter, yet they act on different pests.",
      table: {
        columns: ["cry gene", "Pest its protein controls", "Crop protected"],
        rows: [
          { cells: ["cryIAc", "Cotton bollworm", "Cotton"] },
          { cells: ["cryIIAb", "Cotton bollworm", "Cotton"] },
          {
            cells: ["cryIAb", "Corn borer", "Corn (maize)"],
            noteAmber: "Board 2023 asked, as an MCQ, which cry gene controls the corn borer.",
            pyqExampleId: "4ab58867-f546-4b6c-9db7-b176ae34cf17",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A plant breeder wants one single Bt gene that will protect every crop from every pest. Why will this not work, and how is the right gene chosen?",
        steps: [
          "Most Bt toxins act only on one group of insects.",
          "So the gene must be matched to the crop and to the pest that attacks it.",
          "For example, cotton bollworms need one set of cry genes while the corn borer needs another.",
        ],
        answer: "Bt toxins are insect-group specific, so a cry gene is chosen to suit each crop and its targeted pest",
      },
      practiceSet: [
        { prompt: "From which bacterium were the cry genes isolated?", answer: "Bacillus thuringiensis" },
        { prompt: "What do the cry genes code for?", answer: "The Bt toxin, an insect-killing protein" },
        { prompt: "The protein of gene cryIAb controls which pest?", answer: "The corn borer" },
      ],
      pyqExampleId: "ced02b81-e5c7-436a-a95b-f6e9b2417b2a",
      traps: [
        {
          title: "One letter changes the pest",
          body: "cryIAb is for the corn borer; cryIAc (with cryIIAb) is for the cotton bollworm. Read the last letter before you tick.",
        },
        {
          title: "Cotton needs two genes",
          body: "For the cotton bollworm write both cryIAc and cryIIAb. Naming only one gives half an answer.",
        },
        {
          title: "Short option labels",
          body: "The Rajasthan paper may print an option as only the numeral and letters, such as 'I Ab' for cryIAb. Match the Roman numeral and both letters, not just the numeral.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbba-rnai",
      name: "RNA interference saves tobacco roots from a nematode",
      intuition:
        "If the plant keeps a matching double strand of the worm's own message ready, the worm's message is switched off as soon as it feeds.",
      definition:
        "- The nematode **Meloidogyne incognita** (the book prints Meloidegyne incognitia) attacks the **roots of tobacco** and cuts the yield badly.\n" +
        "- **RNA interference (RNAi)** happens naturally in **all eukaryotic organisms** as a **cellular defence**.\n" +
        "- In RNAi a **double-stranded RNA (dsRNA)** that matches a particular mRNA binds to it and **stops its translation**. The mRNA is said to be silenced.\n" +
        "- In nature the matching RNA can come from **viruses with RNA genomes** or from **transposons** that copy themselves through an RNA stage.\n" +
        "- **The strategy:** nematode-specific genes were put into tobacco with **Agrobacterium** as the vector, arranged so the plant made **both sense and anti-sense RNA**.\n" +
        "- These two RNAs are complementary, so they paired into **dsRNA**. The dsRNA set off RNAi and silenced a **specific mRNA of the nematode**.\n" +
        "- The nematode could not survive in this transgenic tobacco, so the plant was protected.",
      table: {
        columns: ["Part of the method", "In tobacco"],
        rows: [
          {
            cells: ["Pest", "Meloidogyne incognita, in the roots"],
            noteAmber: "Board 2026 asked which nematode infects tobacco roots and lowers the yield.",
          },
          { cells: ["Vector used", "Agrobacterium"] },
          { cells: ["RNAs made by the plant", "Sense and anti-sense RNA of nematode genes"] },
          { cells: ["Silencing molecule", "dsRNA formed when those two RNAs pair"] },
          { cells: ["What is silenced", "A specific mRNA of the nematode"] },
        ],
      },
      selfCheckExample: {
        prompt: "A transgenic tobacco line makes both sense and anti-sense RNA of a nematode gene. What forms in its cells, and why does a nematode feeding on its roots die?",
        steps: [
          "Sense and anti-sense RNA are complementary, so they pair into double-stranded RNA.",
          "The dsRNA starts RNA interference against the matching nematode mRNA.",
          "That mRNA is bound and cannot be translated, so the nematode cannot survive.",
        ],
        answer: "dsRNA forms, triggers RNAi, silences the nematode's mRNA, and the nematode dies",
      },
      practiceSet: [
        { prompt: "In which organisms does RNA interference take place naturally?", answer: "In all eukaryotic organisms, as a cellular defence" },
        { prompt: "What does a matching dsRNA do to an mRNA?", answer: "It binds the mRNA and prevents its translation" },
        { prompt: "Which bacterium served as the vector to carry nematode-specific genes into tobacco?", answer: "Agrobacterium" },
      ],
      pyqExampleId: "69f765be-da61-415f-a38c-40256f98b76b",
      traps: [
        {
          title: "A toxin is not RNAi",
          body: "Bt cotton kills insects with a protein toxin. RNAi tobacco protects itself by silencing the nematode's mRNA. Keep the two methods apart.",
        },
        {
          title: "Double-stranded RNA, not DNA",
          body: "The silencing molecule is dsRNA. Writing dsDNA, or saying replication is blocked, is wrong: translation is what stops.",
        },
        {
          title: "Name the nematode in full",
          body: "Write the genus and the species, Meloidogyne incognita, and say it infects the roots.",
        },
      ],
    },
  ],
};
