import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MW_BIOFERTILISERS_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biofertilisers",
  title: "Microbes as Biofertilisers",
  oneLineDefinition:
    "Biofertilisers are living organisms that enrich the soil: Rhizobium in legume root nodules, free-living Azospirillum and Azotobacter, nitrogen-fixing cyanobacteria in paddy fields, the Azolla fern with its Anabaena, and Glomus fungi of mycorrhiza that supply phosphorus.",
  whyItMatters:
    "4 questions on this page, from the 2025 and 2026 papers. Three are one-mark MCQs: the nitrogen fixer set among green algae (2025), the best biofertiliser among four ferns (2025) and the cyanobacteria that fix nitrogen (2026). The fourth, in 2025, was a 2-mark short answer on what mycorrhiza is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmw-nfixers",
      name: "Nitrogen fixers in soil and paddy water",
      intuition:
        "Most of the air is nitrogen gas, yet plants cannot use it. A few microbes can turn it into compounds plants take up: some live inside root nodules, some live alone in the soil, and some float in flooded rice fields making their own food.",
      definition:
        "- Overuse of **chemical fertilisers** has added to pollution, so there is pressure to move to **organic farming**, the use of **biofertilisers**.\n" +
        "- **Biofertilisers** are organisms that **enrich the nutrient quality of the soil**. Their main sources are **bacteria, fungi and cyanobacteria**.\n" +
        "- **Rhizobium** lives in the **root nodules of leguminous plants** (a symbiotic association) and fixes atmospheric nitrogen into organic forms the plant uses.\n" +
        "- **Azospirillum** and **Azotobacter** fix nitrogen while **free-living in the soil**.\n" +
        "- **Cyanobacteria** (blue-green algae) are **autotrophic** microbes of water and land, and many fix nitrogen, for example **Anabaena, Nostoc and Oscillatoria**. They are an important biofertiliser in **paddy fields** and also **add organic matter** to the soil.\n" +
        "- In Nostoc and Anabaena, nitrogen is fixed in specialised cells called **heterocysts** (Class 11, Biological Classification).\n" +
        "- **Ulva, Ulothrix and Spirogyra** are **green algae**, not cyanobacteria, and do not fix nitrogen.",
      table: {
        columns: ["Group", "Examples", "Where it fixes nitrogen"],
        rows: [
          { cells: ["Symbiotic bacteria", "Rhizobium", "Root nodules of legumes"] },
          { cells: ["Free-living bacteria", "Azospirillum, Azotobacter", "In the soil"] },
          {
            cells: ["Cyanobacteria", "Anabaena, Nostoc, Oscillatoria", "Water and land, above all paddy fields"],
            noteAmber: "Board 2025 set Anabaena among three green algae: Ulva, Ulothrix and Spirogyra.",
            pyqExampleId: "2250f49d-4dc8-4ef9-8dbf-64c2efc04455",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Soil from a field of pulses is richer in nitrogen than soil from a field of wheat. Which microbe explains this, and where does it live?",
        steps: [
          "Pulses are leguminous plants, and their roots carry nodules.",
          "Rhizobium in those nodules fixes atmospheric nitrogen into organic forms, enriching the soil.",
        ],
        answer: "Rhizobium, living in the root nodules of the legume",
      },
      practiceSet: [
        {
          prompt: "Name two bacteria that fix nitrogen while living free in the soil.",
          answer: "Azospirillum and Azotobacter",
        },
        { prompt: "In the fields of which crop are cyanobacteria an important biofertiliser?", answer: "Rice (paddy)" },
        {
          prompt: "Is Spirogyra a nitrogen-fixing biofertiliser?",
          answer: "No. It is a green alga; the nitrogen fixers among blue-green forms are cyanobacteria",
        },
      ],
      pyqExampleId: "30f50adb-423f-4744-9fbf-ed5c976d8e40",
      traps: [
        {
          title: "All three are nitrogen fixers",
          body: "Anabaena, Nostoc and Oscillatoria are all nitrogen-fixing cyanobacteria. Do not stop at the first name you recognise when the options offer all of them.",
        },
        {
          title: "Rhizobium is not free-living",
          body: "Rhizobium fixes nitrogen in the root nodules of legumes. The free-living fixers are Azospirillum and Azotobacter.",
        },
        {
          title: "Blue-green algae are bacteria",
          body: "Cyanobacteria are prokaryotes. Green algae such as Spirogyra, Ulva and Ulothrix are not, and they cannot fix nitrogen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmw-azolla",
      name: "Azolla, the fern partner of Anabaena",
      intuition:
        "Azolla is a tiny floating fern. Inside its leaves live colonies of a cyanobacterium that fix nitrogen, so a green carpet of Azolla on a rice field works as a living fertiliser.",
      definition:
        "- **Azolla** is a small **aquatic fern** (a pteridophyte) that floats on water.\n" +
        "- Its leaves hold the nitrogen-fixing cyanobacterium **Anabaena azollae** in a **symbiotic** partnership.\n" +
        "- Grown in **paddy fields**, it adds **fixed nitrogen** and, as it decays, **organic matter** to the soil, so it is widely used as a biofertiliser for rice.\n" +
        "- **Marsilea, Pteridium and Salvinia** are also ferns, but they carry no nitrogen-fixing partner and are not used as biofertilisers.\n" +
        "- The present NCERT chapter does not name Azolla. Bihar Board asked it in 2025, so learn it as a short fact with its partner.",
      table: {
        columns: ["Fern", "Nitrogen-fixing partner", "Biofertiliser?"],
        rows: [
          { cells: ["Azolla", "Anabaena azollae, in its leaves", "Yes, in paddy fields"] },
          { cells: ["Salvinia", "None", "No"] },
          { cells: ["Marsilea", "None", "No"] },
          { cells: ["Pteridium", "None", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does a farmer who lets Azolla spread over a flooded rice field need less urea?",
        steps: [
          "Anabaena azollae living in Azolla's leaves fixes atmospheric nitrogen.",
          "That fixed nitrogen, and the organic matter of decaying Azolla, enrich the field, so less chemical fertiliser is needed.",
        ],
        answer: "Its partner Anabaena azollae fixes nitrogen, which enriches the field in place of urea",
      },
      practiceSet: [
        { prompt: "Name the cyanobacterium that lives in the leaves of Azolla.", answer: "Anabaena azollae" },
        { prompt: "To which plant group does Azolla belong?", answer: "Pteridophytes (ferns)" },
      ],
      pyqExampleId: "7fbad7f4-e0e6-4807-b578-07d6e532b9e4",
      traps: [
        {
          title: "The fern does not fix nitrogen itself",
          body: "Azolla is a fern. The nitrogen is fixed by its cyanobacterial partner, Anabaena azollae, living in its leaves.",
        },
        {
          title: "Salvinia floats too, but does not help",
          body: "Salvinia is another floating water fern with no nitrogen-fixing partner. Only Azolla is the biofertiliser.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmw-glomus",
      name: "Mycorrhiza",
      intuition:
        "The fungal threads spread far beyond the root and act like extra root hairs. They gather phosphorus for the plant, and the plant pays them with the food it makes.",
      definition:
        "- **Mycorrhiza** is a **symbiotic association** between a **fungus** and the **roots of a plant**. Many members of the genus **Glomus** form it.\n" +
        "- The fungal partner **absorbs phosphorus** from the soil and **passes it to the plant**; in return the fungus gets **food** from the plant.\n" +
        "- Plants with mycorrhiza also show **resistance to root-borne pathogens**, **tolerance to salinity and drought**, and an overall **increase in growth and development**.\n" +
        "- A 2-mark answer: one line defining it with **Glomus** as the example, one line on **phosphorus** and the other gains.",
      table: {
        columns: ["Partner", "Gives", "Gets"],
        rows: [
          { cells: ["Fungus (Glomus)", "Phosphorus absorbed from the soil", "Food made by the plant"] },
          {
            cells: ["Plant root", "Food it makes", "Phosphorus, resistance to root pathogens, tolerance of salt and drought"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Two pots of maize seedlings get the same water, but one has Glomus added to its soil. When a fungal root disease strikes, the Glomus pot survives better. Why, and what other gain would its plants show?",
        steps: [
          "Glomus forms mycorrhiza with the roots, and such plants resist root-borne pathogens.",
          "The fungus also absorbs phosphorus from the soil and passes it to the plant, so growth improves.",
        ],
        answer: "Mycorrhiza gives resistance to root-borne pathogens; the plants also get more phosphorus and grow better",
      },
      practiceSet: [
        {
          prompt: "Which mineral element is mycorrhiza best known for supplying to plants?",
          answer: "Phosphorus",
        },
        { prompt: "What does the fungus get from the plant in a mycorrhiza?", answer: "Food made by the plant" },
        { prompt: "Name a genus of fungi that forms mycorrhiza.", answer: "Glomus" },
      ],
      pyqExampleId: "ff8dec0d-1148-4642-be7d-eec7e58e9f3c",
      traps: [
        {
          title: "Phosphorus, not nitrogen",
          body: "Glomus gathers phosphorus for the plant. It does not fix atmospheric nitrogen.",
        },
        {
          title: "Name both partners",
          body: "Mycorrhiza is an association of a fungus with plant roots. A definition naming only the fungus or only the root loses the mark.",
        },
      ],
    },
  ],
};
