import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BC_LOSS_NOTE: SubtopicNote = {
  subtopicName: "Loss of Biodiversity",
  title: "Loss of Biodiversity: The Evil Quartet and IUCN Categories",
  oneLineDefinition:
    "Extinction and its types, the four major causes of biodiversity loss (the Evil Quartet), and the IUCN Red List categories from Extinct to Data Deficient.",
  whyItMatters:
    "Five questions, four from the board: three causes of loss (2024), co-extinction of a host fish's parasites (2026), the endangered category (2026) and picking the invasive plant (2026). The exercise asks what EW means.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbc-evil-quartet",
      name: "Extinction and the Evil Quartet",
      intuition:
        "Species are lost in four main ways: their home is destroyed, they are taken faster than they breed, a newcomer out-competes or eats them, or a partner they depend on dies out and takes them along.",
      definition:
        "Extinction:\n" +
        "- Three types: **natural**, **mass** and **man-made (anthropogenic)** extinction.\n" +
        "- Six mass extinctions are known; the current loss is called the **7th extinction**, running **100 to 1000 times faster** than in prehuman times. At this rate about 50% of diversity may be lost.\n\n" +
        "The four major causes, **the Evil Quartet**:\n" +
        "- **Habitat loss and fragmentation**, the prime cause. It threatens migratory birds and animals needing large territories. Tropical rain forest cover has fallen from **14% to 6%**.\n" +
        "- **Over-exploitation:** humans take beyond their needs. The **dodo**, **Steller's sea cow** and **passenger pigeon** were lost this way.\n" +
        "- **Alien species invasion:** an introduced species harms local ones, chiefly for lack of a local predator. Invasive plants: carrot grass (*Parthenium*), *Lantana*, water hyacinth (*Eichhornia*). The **Nile perch** in Lake Victoria wiped out about 200 cichlid species; the **African catfish** *Clarias gariepinus* harms India's native catfish.\n" +
        "- **Co-extinction:** when two species are bound together obligatorily, losing one loses the other: a **host fish** and its unique **parasites**, or a coevolved plant and its pollinator.",
      table: {
        columns: ["Cause", "Example"],
        rows: [
          { cells: ["Habitat loss and fragmentation", "Rain forest cover from 14% to 6%; Great Indian Bustard lost from Maharashtra (2018)"] },
          { cells: ["Over-exploitation", "Dodo, Steller's sea cow, passenger pigeon"] },
          {
            cells: ["Alien species invasion", "Parthenium, Lantana, Eichhornia; Nile perch in Lake Victoria"],
            pyqExampleId: "b309b3d3-d80e-4cfb-997c-471297de09df",
          },
          {
            cells: ["Co-extinction", "A host fish and its unique parasites"],
            pyqExampleId: "478432a9-0674-40ec-a807-08db6c10326f",
          },
        ],
      },
      pyqExampleId: "788d9512-235e-44ec-a2de-b53607ffe94d",
      selfCheckExample: {
        prompt: "Why do introduced species so often become invasive?",
        steps: [
          "In their new home nothing has evolved to eat or check them.",
          "So they spread freely and crowd out or eat local species.",
        ],
        answer: "Mainly because there is no local predator to control them.",
      },
      practiceSet: [
        { prompt: "Name the four causes of the Evil Quartet.", answer: "Habitat loss and fragmentation, over-exploitation, alien species invasion, co-extinction" },
        { prompt: "Which is the prime cause of biodiversity loss?", answer: "Habitat loss and fragmentation" },
        { prompt: "Name two animals that became extinct through over-exploitation.", answer: "Any two of: dodo, Steller's sea cow, passenger pigeon" },
        { prompt: "Name the invasive plant among Gloriosa, Michelia, Sansevieria and Parthenium.", answer: "Parthenium (carrot grass)" },
      ],
      traps: [
        {
          title: "Parasites dying with their host is co-extinction",
          body: "When extinction of a host fish ends its unique parasites, the cause is **co-extinction**, not habitat loss or over-exploitation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbc-iucn",
      name: "IUCN Red List categories",
      intuition:
        "The Red List is a ladder of risk. At the top a species is gone; one step down it lives only in zoos; below that come the shrinking groups of endangered and vulnerable species, and at the bottom the ones still common.",
      definition:
        "- The **IUCN** (International Union for Conservation of Nature and Natural Resources) keeps the **Red Data Book (Red List)**, recording the conservation status of species.\n" +
        "- It uses five criteria: the rate of population decline, the geographic range, whether the population is already small, whether it is very small or restricted, and a quantitative analysis of the chance of extinction in the wild.\n" +
        "- A species totally eliminated from Earth is **extinct** (dinosaurs); one whose numbers are dwindling is **endangered**.",
      table: {
        columns: ["Category", "Meaning"],
        rows: [
          { cells: ["Extinct (EX)", "The last individual has died or is not recorded"] },
          {
            cells: ["Extinct in the Wild (EW)", "Members survive only in captivity"],
            pyqExampleId: "80767573-7807-43c8-ba9f-42e3e12c33ca",
          },
          { cells: ["Critically Endangered (CR)", "Extremely high risk, very few survivors (about 50)"] },
          { cells: ["Endangered (EN)", "Very high risk: population fell 50 to more than 70% in 10 years or three generations"] },
          { cells: ["Vulnerable (VU)", "Population fell 30 to more than 50% in 10 years or three generations"] },
          { cells: ["Near Threatened (NT)", "Close to becoming threatened"] },
          { cells: ["Least Concern (LC)", "Pervasive and abundant"] },
          { cells: ["Data Deficient (DD)", "Not enough data to assess"] },
        ],
      },
      pyqExampleId: "72a31a46-1e41-4e50-bf91-05e3c1e85fcd",
      selfCheckExample: {
        prompt: "A species' numbers fell by 40% over the last 10 years. Which IUCN category fits?",
        steps: [
          "Vulnerable covers a decline of 30 to more than 50%.",
          "Endangered starts at a decline of 50%.",
        ],
        answer: "Vulnerable (VU).",
      },
      practiceSet: [
        { prompt: "What is the Red Data Book?", answer: "The IUCN Red List, which records the conservation status of plant and animal species" },
        { prompt: "Define endangered species.", answer: "A species at very high risk of extinction after a rapid population decline of 50 to more than 70% over the previous 10 years or three generations" },
        { prompt: "What does EW stand for?", answer: "Extinct in the Wild: the species survives only in captivity" },
        { prompt: "Give an example of a critically endangered bird of India.", answer: "The Great Indian Bustard (Maldhok)" },
      ],
      traps: [
        {
          title: "Endangered and vulnerable differ by the size of the fall",
          body: "**Endangered:** a fall of **50 to more than 70%**. **Vulnerable:** a fall of **30 to more than 50%**. Both over 10 years or three generations.",
        },
      ],
    },
  ],
};
