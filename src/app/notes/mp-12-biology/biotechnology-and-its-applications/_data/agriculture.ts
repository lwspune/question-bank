import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_BA_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Biotechnological Applications in Agriculture",
  title: "GM Crops, Golden Rice and Bt Toxin",
  oneLineDefinition:
    "Changing a crop's genes lets it resist stress and pests or carry more nutrients; Bt crops make an insect-killing protein copied from the bacterium Bacillus thuringiensis.",
  whyItMatters:
    "5 questions, one in every MP paper from 2023 to 2025. Two were objective parts: the maker of Bt poison (2023 MCQ) and the bacterium behind Bt toxin (2024, one word). Three were short written answers: what a cry gene is (2023), what golden rice is (2024) and two advantages of a GM organism (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbba-gmcrops",
      name: "What genetic modification gives a crop",
      intuition:
        "Breeding mixes whole sets of genes and waits for luck. Genetic modification picks the one gene that does the job and places it straight into the crop.",
      definition:
        "- A **Genetically Modified Organism (GMO)** is a plant, bacterium, fungus or animal whose genes have been **altered by manipulation**.\n" +
        "- GM crops have five gains the book lists: they bear **abiotic stress** better (cold, drought, salt, heat); they **cut the use of chemical pesticides** (pest-resistant crops); they **lower post-harvest losses**; they **use minerals more efficiently**, so the soil keeps its fertility longer; and they **raise the food value** of a crop.\n" +
        "- **Golden rice** is the book's example of better food value: a rice made **rich in vitamin A**.\n" +
        "- GM plants can also be tailor-made to give industries **starches, fuels and pharmaceuticals**.\n" +
        "- **RNA interference (RNAi)** gives another pest-resistant plant. The nematode **Meloidogyne incognita** attacks tobacco roots. Using **Agrobacterium** vectors, nematode genes were put into tobacco so that the plant made both **sense and anti-sense RNA**. The two paired into **double-stranded RNA**, which silenced the matching mRNA of the nematode, and the parasite could not survive in the transgenic root.",
      table: {
        columns: ["Gain from GM", "What it means for the farmer", "Example"],
        rows: [
          {
            cells: ["Tolerance of abiotic stress", "The crop survives cold, drought, salt or heat", "Crops grown on dry or salty land"],
            noteAmber: "Board 2025 asked for two advantages of a GM organism: any two gains from this table, each with its example, earn the marks.",
          },
          { cells: ["Pest resistance", "Fewer pesticide sprays are needed", "Bt cotton, RNAi tobacco"] },
          { cells: ["Fewer post-harvest losses", "Less of the crop is wasted after harvest", "Crops that store longer"] },
          { cells: ["Efficient use of minerals", "Soil fertility is not exhausted early", "Crops needing less fertiliser"] },
          {
            cells: ["Higher nutritional value", "The food itself becomes richer", "Golden rice, rich in vitamin A"],
            noteAmber: "Board 2024 asked what golden rice is.",
            pyqExampleId: "e6e05f0d-b392-42f4-bac1-d97e6d6eff0d",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Children in a rice-eating village suffer from night blindness. Which GM crop could help them, and which gain of genetic modification does it show?",
        steps: [
          "Night blindness comes from too little vitamin A in the diet.",
          "Golden rice is a GM rice enriched with vitamin A.",
          "So it shows the gain of enhanced nutritional value of food.",
        ],
        answer: "Golden rice; it shows the higher nutritional value that genetic modification can give a crop",
      },
      practiceSet: [
        { prompt: "Which nematode infects the roots of tobacco plants and was controlled by RNA interference?", answer: "Meloidogyne incognita" },
        { prompt: "Which bacterium was used as the vector to carry nematode genes into tobacco?", answer: "Agrobacterium" },
        { prompt: "Name the three products, other than food, that tailor-made GM plants can supply to industry.", answer: "Starches, fuels and pharmaceuticals" },
      ],
      pyqExampleId: "0ac73e55-b3b2-4a99-9503-96b03cbc4ea1",
      traps: [
        {
          title: "Give the advantage, then an example",
          body: "For 'two advantages of a GMO' write each gain in a line and name a crop for it, such as Bt cotton for fewer pesticides and golden rice for vitamin A. A bare word like 'better' or 'more yield' earns nothing.",
        },
        {
          title: "Golden rice carries vitamin A, not iron",
          body: "Golden rice is the vitamin A rich rice. Writing iron or protein is the usual slip in a one-line answer.",
        },
        {
          title: "RNAi silences, it does not kill directly",
          body: "In RNAi tobacco the double-stranded RNA stops the nematode's own mRNA from being used. No toxin is made, so do not mix it up with the Bt method.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbba-bttoxin",
      name: "Bt toxin and the cry genes",
      intuition:
        "Bacillus thuringiensis carries its insect poison in a locked form. The insect's gut holds the key, so only the pest is hurt.",
      definition:
        "- **Bt toxin** is made by the soil bacterium **Bacillus thuringiensis** (Bt for short).\n" +
        "- Some of its strains kill **lepidopterans** (tobacco budworm, armyworm), **coleopterans** (beetles) and **dipterans** (flies, mosquitoes).\n" +
        "- The bacterium forms **protein crystals** in one phase of growth. The protein sits there as an **inactive protoxin**, so the bacterium is safe.\n" +
        "- In the insect, the **alkaline pH of the gut** dissolves the crystals and makes the toxin **active**. The toxin binds the **midgut epithelial cells**, makes **pores**, the cells **swell and lyse**, and the insect dies.\n" +
        "- The toxin is coded by genes named **cry**. Most Bt toxins act on **one insect group only**, so the gene chosen depends on the **crop and its pest**.\n" +
        "- The proteins of **cryIAc** and **cryIIAb** control **cotton bollworms**; that of **cryIAb** controls the **corn borer**.\n" +
        "- The cloned gene is expressed in the crop, so the plant protects itself without insecticide: a **bio-pesticide**. Bt cotton, Bt corn, rice, tomato, potato and soyabean have been made.",
      table: {
        columns: ["Item", "Fact to write"],
        rows: [
          {
            cells: ["Source of Bt toxin", "Bacillus thuringiensis, a soil bacterium"],
            noteAmber: "Board 2023 (MCQ) and 2024 (one word) both asked for this bacterium.",
            pyqExampleId: "c7c169c7-af74-4a5b-ac33-a032c70a4ed0",
          },
          { cells: ["Form inside the bacterium", "Crystals of an inactive protoxin"] },
          { cells: ["What activates it", "The alkaline pH of the insect gut"] },
          { cells: ["Where it acts", "Midgut epithelial cells: pores, swelling, lysis"] },
          {
            cells: ["Gene name", "cry genes; cryIAc and cryIIAb for cotton bollworm, cryIAb for corn borer"],
            noteAmber: "Board 2023 asked what a cry gene is.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A corn borer larva feeds on the leaf of a Bt corn plant and dies two days later. Which gene did the plant carry, and how did the larva die?",
        steps: [
          "The protein that controls the corn borer is coded by the gene cryIAb.",
          "The larva swallowed the inactive protoxin made by the plant.",
          "The alkaline pH of its gut turned the protoxin into the active toxin.",
          "The toxin bound the midgut epithelial cells and made pores, so the cells swelled and burst.",
        ],
        answer: "cryIAb; the alkaline gut activated the toxin, which made pores in the midgut cells until they lysed",
      },
      practiceSet: [
        { prompt: "Name the two cry genes whose proteins control cotton bollworms.", answer: "cryIAc and cryIIAb" },
        { prompt: "Name one lepidopteran insect killed by a Bt toxin.", answer: "Tobacco budworm or armyworm" },
        { prompt: "Why is a Bt crop called a bio-pesticide?", answer: "The plant makes its own insect-killing protein, so no chemical insecticide has to be sprayed" },
      ],
      pyqExampleId: "a188c678-6168-4ba9-afea-5de6e2d7b2fc",
      traps: [
        {
          title: "Bacillus thuringiensis, not Bacillus notatum",
          body: "The MCQ offers look-alike names. Bt is Bacillus thuringiensis; spell thuringiensis in full in a one-word answer.",
        },
        {
          title: "Alkaline gut, not acidic",
          body: "The crystals dissolve in the alkaline pH of the insect gut. Writing 'acid in the stomach' loses the mark.",
        },
        {
          title: "Match the cry gene to its pest",
          body: "cryIAb is for corn borer; cryIAc and cryIIAb are for cotton bollworm. One letter changes the pest, so learn the pairs exactly.",
        },
      ],
    },
  ],
};
