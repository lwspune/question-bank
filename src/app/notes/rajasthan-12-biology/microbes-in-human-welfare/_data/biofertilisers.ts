import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MW_BIOFERTILISERS_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biofertilisers",
  title: "Microbes as Biofertilisers",
  oneLineDefinition:
    "Biofertilisers are organisms that enrich the soil: nitrogen-fixing bacteria such as Rhizobium, Azotobacter and Azospirillum, mycorrhizal fungi such as Glomus, and cyanobacteria such as Anabaena and Nostoc.",
  whyItMatters:
    "2 Rajasthan Board questions, both MCQs: pick the microbe used as a biofertiliser from a list (2023 and 2026). The wrong options were biocontrol agents and other useful microbes, so know which job each microbe does.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmw-nfixers",
      name: "Bacteria, fungi and cyanobacteria as biofertilisers",
      intuition:
        "Chemical fertilisers feed the crop but pollute. Some microbes add nitrogen or bring in phosphorus for the plant, so a farmer can let them do part of the feeding.",
      definition:
        "- Overuse of **chemical fertilisers** has added to pollution, so farmers are moving to **organic farming** and **biofertilisers**.\n" +
        "- **Biofertilisers** are **organisms that enrich the nutrient quality of the soil**. Their main sources are **bacteria, fungi and cyanobacteria**.\n" +
        "- **Rhizobium** forms **nodules on the roots of leguminous plants** in a **symbiotic** association and **fixes atmospheric nitrogen** into organic forms that the plant uses.\n" +
        "- **Azospirillum and Azotobacter** fix nitrogen while **free-living in the soil**.\n" +
        "- **Mycorrhiza** is a fungus living with a plant root; many are formed by members of the genus **Glomus**. The fungus **absorbs phosphorus** from the soil and passes it to the plant. Such plants also resist root-borne pathogens, tolerate salinity and drought, and grow better overall.\n" +
        "- **Cyanobacteria** are **autotrophic** microbes of water and land; many fix nitrogen, for example **Anabaena, Nostoc and Oscillatoria**. They are an important biofertiliser in **paddy fields**, and blue-green algae also add organic matter to the soil.",
      table: {
        columns: ["Biofertiliser", "Type", "How it helps"],
        rows: [
          { cells: ["Rhizobium", "Symbiotic bacterium (legume root nodules)", "Fixes atmospheric nitrogen"] },
          { cells: ["Azotobacter, Azospirillum", "Free-living soil bacteria", "Fix nitrogen and enrich the soil"] },
          { cells: ["Glomus (mycorrhiza)", "Fungus living with roots", "Absorbs phosphorus and passes it to the plant"] },
          { cells: ["Anabaena, Nostoc, Oscillatoria", "Cyanobacteria", "Fix nitrogen, mainly in paddy fields; add organic matter"] },
        ],
      },
      selfCheckExample: {
        prompt: "A wheat plant whose roots carry a Glomus fungus grows well in soil poor in phosphorus, while a plant without it does poorly. Explain.",
        steps: [
          "The Glomus fungus forms a mycorrhiza with the root.",
          "The fungus absorbs phosphorus from the soil and passes it on to the plant, so the plant gets enough even from poor soil.",
        ],
        answer: "The mycorrhizal fungus Glomus absorbs phosphorus from the soil and passes it to the plant",
      },
      practiceSet: [
        { prompt: "Name two bacteria that fix nitrogen while living free in the soil.", answer: "Azotobacter and Azospirillum" },
        { prompt: "What does the fungus in a mycorrhiza supply to the plant?", answer: "Phosphorus absorbed from the soil" },
        { prompt: "Name two nitrogen-fixing cyanobacteria.", answer: "Any two of Anabaena, Nostoc and Oscillatoria" },
      ],
      pyqExampleId: "410094f9-31c2-45d7-b994-8fb9a299e8b1",
      traps: [
        {
          title: "Symbiotic or free-living",
          body: "Rhizobium fixes nitrogen only in the root nodules of legumes. Azotobacter and Azospirillum do it free in the soil.",
        },
        {
          title: "Mycorrhiza brings phosphorus",
          body: "The mycorrhizal fungus supplies phosphorus, not nitrogen. Nitrogen fixing is the work of bacteria and cyanobacteria.",
        },
        {
          title: "A biocontrol agent is not a biofertiliser",
          body: "Trichoderma, Bacillus thuringiensis and baculoviruses control pests and diseases. They do not enrich the soil, so they are wrong answers when the question asks for a biofertiliser.",
        },
      ],
    },
  ],
};
