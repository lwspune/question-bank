import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_BC_LOSS_NOTE: SubtopicNote = {
  subtopicName: "Loss of Biodiversity",
  title: "The Evil Quartet and Extinction",
  oneLineDefinition:
    "Species are now lost 100 to 1,000 times faster than before humans; the four main causes, the Evil Quartet, are habitat loss, over-exploitation, alien species and co-extinction.",
  whyItMatters:
    "4 questions, all objective parts, set in each paper from 2024 to 2026. The board asked a true or false on the African catfish (2024), the forest called the lungs of the earth (2024), the blank 'need turned to greed leads to over-exploitation' (2025) and the term co-extinction (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbbc-quartet",
      name: "The four causes of biodiversity loss",
      intuition:
        "Most extinctions today have a human hand behind them: we take the home, take too much, bring in a stranger, and the loss of one species drags others down.",
      definition:
        "- The four main causes are called **'The Evil Quartet'**.\n" +
        "- **1. Habitat loss and fragmentation**, the **most important** cause. Tropical rain forests once covered **over 14 per cent** of the land surface and now cover **no more than 6 per cent**. The **Amazon rain forest**, so huge it is called the **'lungs of the planet'**, is cleared for **soya beans** and for **grassland for beef cattle**. Breaking a habitat into small pieces makes populations fall, worst among birds and mammals with **large territories** and among **migratory** animals. Pollution degrades habitats too.\n" +
        "- **2. Over-exploitation:** when **'need' turns to 'greed'**, natural resources are over-used. **Steller's sea cow** and the **passenger pigeon** were lost this way, and many marine fish are over-harvested today.\n" +
        "- **3. Alien species invasions:** an introduced species turns invasive and wipes out natives. The **Nile perch** in **Lake Victoria** led to the extinction of **more than 200 species of cichlid fish**. Invasive weeds: **carrot grass (Parthenium)**, **Lantana** and **water hyacinth (Eichhornia)**. The illegal **African catfish Clarias gariepinus**, brought in for **aquaculture**, threatens our **native catfishes**.\n" +
        "- **4. Co-extinctions** (next concept).",
      table: {
        columns: ["Cause", "Book's example"],
        rows: [
          {
            cells: ["Habitat loss and fragmentation", "Amazon rain forest, the lungs of the planet, cut for soya and cattle"],
            noteAmber: "Board 2024 asked which forest is called the lungs of the earth: the Amazon rain forest.",
            pyqExampleId: "cb3506f3-e109-4ff0-8f25-c1f7ea83a4d5",
          },
          { cells: ["Over-exploitation", "Steller's sea cow, passenger pigeon"] },
          {
            cells: ["Alien species invasion", "Nile perch in Lake Victoria; Parthenium, Lantana, water hyacinth; African catfish"],
            noteAmber: "Board 2024 set a true or false on Clarias gariepinus threatening native catfishes: true.",
            pyqExampleId: "74f6a629-310b-4e30-b927-56814fb44536",
          },
          { cells: ["Co-extinction", "Parasites of a lost host fish; a plant and its pollinator"] },
        ],
      },
      selfCheckExample: {
        prompt: "A water body is choked by water hyacinth, and its native fish begin to vanish. Which cause of biodiversity loss is at work, and give one other example of the same cause from the book.",
        steps: [
          "Water hyacinth (Eichhornia) is not native; it has spread and turned invasive.",
          "Loss of native species to an introduced one is alien species invasion.",
          "Another example: the Nile perch in Lake Victoria wiped out more than 200 cichlid species.",
        ],
        answer: "Alien species invasion; another example is the Nile perch in Lake Victoria",
      },
      practiceSet: [
        { prompt: "Which is the most important cause of extinction of animals and plants?", answer: "Habitat loss and fragmentation" },
        { prompt: "Tropical rain forests once covered more than 14 per cent of the land. How much do they cover now?", answer: "No more than 6 per cent" },
        { prompt: "Name two species that became extinct because of over-exploitation by humans.", answer: "Steller's sea cow and the passenger pigeon" },
      ],
      pyqExampleId: "96d2e073-8d9f-4a49-8bb4-bf957a5fa18e",
      traps: [
        {
          title: "Over-exploitation, not exploitation",
          body: "The blank after 'need turns to greed' is over-exploitation. Writing 'exploitation' or 'pollution' loses the mark.",
        },
        {
          title: "Clarias is an alien, and it is African",
          body: "Clarias gariepinus is the African catfish, an alien brought in for aquaculture. It threatens our native catfish; it is not itself native.",
        },
        {
          title: "Fragmentation hurts the big-range animals",
          body: "Splitting a forest harms mammals and birds that need large territories and migratory animals most. Do not write that it harms small insects most.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbbc-coextinction",
      name: "Co-extinction and the sixth extinction",
      intuition:
        "Some species cannot live without a partner. When the partner goes, they go with it.",
      definition:
        "- **Co-extinction:** when a species becomes extinct, the plants and animals tied to it **in an obligatory way** also become extinct.\n" +
        "- When a **host fish** species dies out, its **unique parasites** die with it. In a **coevolved plant and pollinator mutualism**, the loss of one leads to the loss of the other.\n" +
        "- The **IUCN Red List (2004)** records **784 extinctions** in the last **500 years**: 338 vertebrates, 359 invertebrates and 87 plants.\n" +
        "- Recent losses, with where each lived: Mauritius lost the **dodo**, Africa the **quagga**, Australia the **thylacine** and Russia **Steller's sea cow**; three tiger subspecies (**Bali, Javan, Caspian**) are gone too.\n" +
        "- More than **15,500** species face the threat of extinction; **amphibians** look the most vulnerable. Of the world's species, the threatened share is 32 per cent for amphibians, 31 for gymnosperms, 23 for mammals and 12 for birds.\n" +
        "- Fossils show **five mass extinctions** before this one. What sets the present **'Sixth Extinction'** apart is speed: species now vanish **100 to 1,000 times faster** than before humans, and we are the reason.\n" +
        "- Loss of biodiversity lowers **plant production**, weakens **resistance to drought** and other shocks, and makes processes such as water use and pest cycles **more variable**.\n" +
        "- **Rivet popper hypothesis (Paul Ehrlich):** species are the rivets of an aeroplane (the ecosystem). Losing a few may not matter at first, but each loss weakens it, and losing a **key species** (a rivet on the wing) is the most dangerous.",
      table: {
        columns: ["Fact", "Figure or example"],
        rows: [
          {
            cells: ["Co-extinction", "Loss of a species takes its obligate partners with it"],
            noteAmber: "Board 2026 asked for this term as a blank.",
          },
          { cells: ["Extinctions in 500 years (IUCN 2004)", "784: 338 vertebrates, 359 invertebrates, 87 plants"] },
          { cells: ["Present extinction rate", "100 to 1,000 times the pre-human rate"] },
          { cells: ["Species facing threat", "More than 15,500 worldwide"] },
          { cells: ["Recent extinctions", "Dodo, quagga, thylacine, Steller's sea cow, three tiger subspecies"] },
        ],
      },
      selfCheckExample: {
        prompt: "A certain orchid can be pollinated by only one species of moth, which has no other food plant. If the orchid is wiped out, what happens to the moth, and what is this called?",
        steps: [
          "The moth depends on the orchid in an obligatory way.",
          "When the orchid is lost, the moth loses its only food and dies out too.",
          "Extinction of a species along with the one it depends on is co-extinction.",
        ],
        answer: "The moth also becomes extinct; this is co-extinction",
      },
      practiceSet: [
        { prompt: "Name the three subspecies of tiger that have become extinct.", answer: "Bali, Javan and Caspian" },
        { prompt: "Which ecologist gave the rivet popper hypothesis?", answer: "Paul Ehrlich" },
        { prompt: "How many earlier mass extinctions has the earth had?", answer: "Five" },
      ],
      pyqExampleId: "35100ed6-fbff-4269-a067-5cf04ead1b5d",
      traps: [
        {
          title: "The sixth extinction differs in rate",
          body: "Mass extinctions happened before humans too. What makes the present one different is its speed, 100 to 1,000 times faster, and that humans cause it.",
        },
        {
          title: "The link must be obligatory",
          body: "Co-extinction is the loss of species bound to the lost one in an obligatory way, such as its own parasites. A species that merely shares a forest is not co-extinct.",
        },
      ],
    },
  ],
};
