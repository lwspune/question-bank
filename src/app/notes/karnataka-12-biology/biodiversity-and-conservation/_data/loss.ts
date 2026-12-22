import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BC_LOSS_NOTE: SubtopicNote = {
  subtopicName: "Loss of Biodiversity",
  title: "Loss of Biodiversity",
  oneLineDefinition:
    "Species are now vanishing 100 to 1,000 times faster than before humans, through four causes called the Evil Quartet: habitat loss and fragmentation, over-exploitation, alien species invasions and co-extinctions.",
  whyItMatters:
    "2 questions, both from board papers and both written answers: alien species invasion with two examples (2024, 3 marks) and a list of the Evil Quartet (2026, 2 marks). Learn the four causes in order and one example of each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabbc-quartet",
      name: "The Evil Quartet and the sixth extinction",
      intuition:
        "Earth has lost species in waves before, but this wave is far faster, and four human causes drive it.",
      definition:
        "- Over more than 3 billion years of life on earth there were **five mass extinctions**. The **'Sixth Extinction'** now in progress differs in its **rate**: species are being lost **100 to 1,000 times faster** than in pre-human times, and **human activities** are responsible.\n" +
        "- Loss of biodiversity in a region may lead to a **decline in plant production**, **lowered resistance** to disturbances such as drought, and **more variable** ecosystem processes such as plant productivity, water use, and pest and disease cycles.\n" +
        "- The four major causes are called **'The Evil Quartet'**:\n" +
        "- **1. Habitat loss and fragmentation**, the **most important cause**. Tropical rain forests once covered more than **14 per cent** of the earth's land surface and now cover no more than **6 per cent**. The Amazon, the 'lungs of the planet', is cleared for **soya beans** and for grasslands to raise **beef cattle**. When a large habitat is broken into small fragments, mammals and birds needing large territories and migratory animals decline.\n" +
        "- **2. Over-exploitation:** when 'need' turns to 'greed'. **Steller's sea cow** and the **passenger pigeon** were lost this way in the last 500 years, and many marine fish are now over-harvested.\n" +
        "- **3. Alien species invasions:** introduced species that turn invasive and wipe out native ones.\n" +
        "- **4. Co-extinctions:** species tied to a lost species in an obligatory way die out with it.",
      table: {
        columns: ["Cause", "NCERT's example"],
        rows: [
          { cells: ["Habitat loss and fragmentation", "Amazon rain forest cleared for soya beans and cattle grassland"] },
          { cells: ["Over-exploitation", "Steller's sea cow and passenger pigeon"] },
          { cells: ["Alien species invasions", "Nile perch in Lake Victoria"] },
          { cells: ["Co-extinctions", "A host fish and its unique parasites"] },
        ],
      },
      selfCheckExample: {
        prompt: "A fishing fleet catches a reef fish far faster than it can breed, until only a few are left. Name the cause of biodiversity loss and the phrase NCERT uses for the change in human behaviour behind it.",
        steps: [
          "Taking more of a species than it can replace is over-exploitation.",
          "NCERT describes it as 'need' turning to 'greed'.",
        ],
        answer: "Over-exploitation, when need turns to greed",
      },
      practiceSet: [
        { prompt: "Which of the four causes of biodiversity loss is the most important?", answer: "Habitat loss and fragmentation" },
        { prompt: "How does the sixth extinction differ from the five before it?", answer: "In its rate: 100 to 1,000 times faster than in pre-human times, because of human activities" },
        { prompt: "Which animals suffer most when a large forest is broken into small fragments?", answer: "Mammals and birds that need large territories, and animals with migratory habits" },
      ],
      pyqExampleId: "a2d62877-c3fe-43e4-a4ce-0ab0eba22e23",
      traps: [
        {
          title: "Four causes, and co-extinction is the one forgotten",
          body: "A 2-mark list needs all four: habitat loss and fragmentation, over-exploitation, alien species invasions and co-extinctions. Writing 'pollution' as a cause in place of one of them loses a mark: pollution is part of habitat degradation.",
        },
        {
          title: "The sixth extinction is about speed",
          body: "Mass extinctions happened before humans existed. What makes the present one different is its rate, and the fact that human activities cause it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabbc-alien",
      name: "Alien species invasions and co-extinctions",
      intuition:
        "A newcomer that meets no natural check can crowd out the natives; and a partner that cannot live alone dies when its partner dies.",
      definition:
        "- **Alien species invasion:** when species are brought into a new area, by accident or on purpose, **some of them turn invasive** and cause the **decline or extinction of indigenous (native) species**.\n" +
        "- The **Nile perch**, introduced into **Lake Victoria** in east Africa, led to the extinction of **more than 200 species of cichlid fish**.\n" +
        "- Invasive weeds in India: **carrot grass (Parthenium)**, **Lantana** and **water hyacinth (Eichhornia)** damage the environment and threaten native species.\n" +
        "- The illegal introduction of the **African catfish Clarias gariepinus** for aquaculture threatens the **native catfishes** of our rivers.\n" +
        "- **Co-extinction:** when a species becomes extinct, the plants and animals linked to it in an **obligatory** way die out too. When a host fish species is lost, its unique **parasites** are lost with it; in a coevolved **plant and pollinator mutualism**, the loss of one leads to the loss of the other.",
      table: {
        columns: ["Alien species", "Where", "Harm done"],
        rows: [
          { cells: ["Nile perch", "Lake Victoria, east Africa", "More than 200 cichlid fish species extinct"] },
          { cells: ["Parthenium, Lantana, water hyacinth", "India", "Invasive weeds threatening native plants"] },
          { cells: ["African catfish Clarias gariepinus", "Indian rivers", "Threat to native catfishes"] },
        ],
      },
      selfCheckExample: {
        prompt: "An ornamental plant brought from another continent escapes from gardens into Indian farmland, spreads fast and crowds out the local herbs. Is this an alien species invasion? Give the reason.",
        steps: [
          "The plant was introduced into a new area from outside.",
          "It turned invasive and is causing a decline of indigenous species, which is what an alien species invasion means.",
        ],
        answer: "Yes: an introduced species that turns invasive and causes decline of native species",
      },
      practiceSet: [
        { prompt: "What is co-extinction? Give the example NCERT gives with a fish.", answer: "When a species becomes extinct, species tied to it in an obligatory way also die out; when a host fish species is lost, its unique parasites are lost too" },
        { prompt: "For what purpose was the African catfish Clarias gariepinus brought into India?", answer: "For aquaculture, illegally" },
      ],
      pyqExampleId: "b1a56fec-bed9-40ab-8dc5-b9ec733c55c4",
      traps: [
        {
          title: "Not every introduced species is a problem",
          body: "Only the introduced species that turn invasive and harm native species count. In a 3-mark answer, say that the native species decline or go extinct.",
        },
        {
          title: "Give examples with their effect",
          body: "Writing 'Nile perch' alone is weak. Write 'Nile perch in Lake Victoria wiped out more than 200 cichlid species', and for India name Parthenium, Lantana or water hyacinth.",
        },
      ],
    },
  ],
};
