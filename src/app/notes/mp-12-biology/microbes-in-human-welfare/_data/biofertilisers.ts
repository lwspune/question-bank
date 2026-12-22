import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MW_BIOFERTILISERS_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biofertilisers",
  title: "Microbes as Biofertilisers",
  oneLineDefinition:
    "Biofertilisers are organisms that enrich the nutrient quality of the soil: nitrogen-fixing bacteria and cyanobacteria add nitrogen, and mycorrhizal fungi bring phosphorus to the plant.",
  whyItMatters:
    "2 questions: a 2023 written answer on how microorganisms act as biofertilisers, and a 2024 one on why cyanobacteria are useful in paddy fields. Learn the three groups with a named example of each and what each adds to the soil.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmw-nitrofix",
      name: "Bacteria, fungi and cyanobacteria as biofertilisers",
      intuition:
        "Chemical fertiliser is bought in bags and washes into rivers. A biofertiliser is a living helper that keeps feeding the soil on its own: some pull nitrogen out of the air, others reach into the soil and hand phosphorus to the roots.",
      definition:
        "- Too much **chemical fertiliser** has polluted soil and water, so farmers are being pushed towards **organic farming**, which depends on **biofertilisers**.\n" +
        "- **Biofertilisers** are **organisms that enrich the nutrient quality of the soil**. The main sources are **bacteria, fungi and cyanobacteria**.\n" +
        "- **Symbiotic bacteria**: **Rhizobium** forms **root nodules on leguminous plants** and fixes **atmospheric nitrogen** into organic forms the plant can use as nutrient.\n" +
        "- **Free-living bacteria**: **Azospirillum** and **Azotobacter** fix atmospheric nitrogen while living free in the soil, raising its nitrogen content.\n" +
        "- **Fungi (mycorrhiza)**: many members of the genus **Glomus** form **mycorrhiza** with plant roots. The fungus **absorbs phosphorus** from the soil and **passes it to the plant**. Plants in this partnership also fight off **root-borne pathogens** better, put up with **salty soil and drought**, and grow better overall.\n" +
        "- **Cyanobacteria (blue-green algae)** are autotrophic microbes of water and land, many of which **fix atmospheric nitrogen**: **Anabaena, Nostoc, Oscillatoria**. **In paddy fields** they are an **important biofertiliser**. They also **add organic matter** to the soil and **increase its fertility**.\n" +
        "- In India many biofertilisers are now sold commercially, and farmers use them regularly to **replenish soil nutrients** and **reduce dependence on chemical fertilisers**.",
      table: {
        columns: ["Group", "Example", "What it gives the soil or plant"],
        rows: [
          { cells: ["Symbiotic bacteria", "Rhizobium (root nodules of legumes)", "Fixed nitrogen"] },
          { cells: ["Free-living bacteria", "Azotobacter, Azospirillum", "Fixed nitrogen in the soil"] },
          { cells: ["Mycorrhizal fungi", "Glomus", "Phosphorus passed to the roots"] },
          { cells: ["Cyanobacteria", "Anabaena, Nostoc, Oscillatoria", "Fixed nitrogen and organic matter, as in paddy fields"] },
        ],
      },
      selfCheckExample: {
        prompt: "Soyabean plants in one plot have pink root nodules, while wheat in the next plot has none. Which biofertiliser is helping the soyabean, and what does it supply?",
        steps: [
          "Soyabean is a legume, and root nodules on legumes are formed by Rhizobium.",
          "Rhizobium fixes atmospheric nitrogen into a form the plant can use.",
        ],
        answer: "Rhizobium, which supplies fixed nitrogen to the soyabean",
      },
      practiceSet: [
        { prompt: "Name two free-living nitrogen-fixing bacteria.", answer: "Azotobacter and Azospirillum" },
        { prompt: "Which nutrient does the fungus of a mycorrhiza pass to the plant?", answer: "Phosphorus" },
        { prompt: "Give two benefits, other than nutrients, of mycorrhiza to a plant.", answer: "Any two: resistance to root-borne pathogens, tolerance to salinity, tolerance to drought, better overall growth" },
      ],
      pyqExampleId: "c656db4c-2f1f-4458-9b05-0097b3926e3e",
      traps: [
        {
          title: "Mycorrhiza gives phosphorus, not nitrogen",
          body: "Glomus in a mycorrhiza absorbs phosphorus for the plant. The nitrogen fixers are Rhizobium, Azotobacter, Azospirillum and the cyanobacteria.",
        },
        {
          title: "Two reasons for paddy fields",
          body: "Cyanobacteria in paddy fields fix atmospheric nitrogen and also add organic matter to the soil. Give both points for full marks.",
        },
      ],
    },
  ],
};
