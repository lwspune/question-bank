import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_BC_LOSS_NOTE: SubtopicNote = {
  subtopicName: "Loss of Biodiversity",
  title: "Loss of Biodiversity",
  oneLineDefinition:
    "Species are being lost 100 to 1,000 times faster than before humans, mainly through the 'Evil Quartet': habitat loss and fragmentation, over-exploitation, alien species invasions and co-extinctions.",
  whyItMatters:
    "30 questions, 28 of them from board papers: eight in 2022, six in 2023, two in 2024, seven in 2025 and five in 2026. The board asks for the IUCN figures, how the sixth extinction differs, and examples of each of the four causes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbbc-extinctions",
      name: "Extinctions and the sixth extinction",
      intuition:
        "Mass extinctions have happened before, but never this fast, and never caused by one species.",
      definition:
        "- Human colonisation of tropical Pacific Islands is said to have led to the extinction of **more than 2,000 species of native birds**.\n" +
        "- The **IUCN Red List (2004)** documents the extinction of **784 species** in the last 500 years. Recent examples: the **dodo** (Mauritius), **quagga** (Africa), **thylacine** (Australia), **Steller's Sea Cow** (Russia) and three subspecies of **tiger** (Bali, Javan, Caspian). The last twenty years alone saw **27 species** disappear.\n" +
        "- Extinctions are not random: **amphibians** appear more vulnerable. More than **15,500 species** face the threat of extinction: **12 per cent** of birds, **23 per cent** of mammals, **32 per cent** of amphibians and **31 per cent** of gymnosperms.\n" +
        "- Over more than 3 billion years there were **five mass extinctions**. The **'Sixth Extinction'**, now in progress, differs in **rate**: **100 to 1,000 times faster** than in pre-human times, because of **human activities**. Nearly half of all species might be wiped out within 100 years.\n" +
        "- Loss of biodiversity in a region may lead to **decline in plant production**, **lowered resistance** to environmental perturbations such as drought, and **increased variability** in ecosystem processes such as plant productivity, water use, and pest and disease cycles.",
      table: {
        columns: ["IUCN Red List (2004), last 500 years", "Species extinct"],
        rows: [
          { cells: ["Vertebrates", "338"] },
          {
            cells: ["Invertebrates", "359"],
            pyqExampleId: "63b9cf6b-31f4-483e-8260-bc7b0e34837e",
            noteAmber: "Board 2023: the invertebrates among the 784 extinctions.",
          },
          { cells: ["Plants", "87"] },
          { cells: ["Total", "784"] },
        ],
      },
      selfCheckExample: {
        prompt: "A drought hits two grasslands: one has lost many of its species, the other has not. Which is likely to suffer more, and why?",
        steps: [
          "Loss of biodiversity lowers resistance to environmental perturbations such as drought.",
          "It also brings a decline in plant production and more variable ecosystem processes.",
        ],
        answer: "The grassland that lost species, as loss of biodiversity lowers resistance to drought",
      },
      practiceSet: [
        { prompt: "Which group faces the highest share of threatened species, per NCERT?", answer: "Amphibians (32 per cent)" },
        { prompt: "Name three of the tiger subspecies that have gone extinct.", answer: "Bali, Javan and Caspian" },
        { prompt: "How many mass extinctions came before the present one?", answer: "Five" },
      ],
      pyqExampleId: "b15ff1ec-e7f7-4ab3-844d-b2d4a2915bec",
      traps: [
        {
          title: "The difference is the rate",
          body: "Earlier mass extinctions happened before humans appeared; the sixth differs in its rate, far faster than in pre-human times, and human activities are responsible for that faster rate.",
        },
        {
          title: "Extinctions are not random",
          body: "Some groups, like amphibians, appear more vulnerable to extinction than others.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbc-habitat",
      name: "Habitat loss, fragmentation and over-exploitation",
      intuition:
        "Take away a species' home, or break it into pieces, or simply take too many of it, and it disappears.",
      definition:
        "- The accelerated extinctions are largely due to human activities. The four major causes are called **'The Evil Quartet'**: habitat loss and fragmentation, over-exploitation, alien species invasions and co-extinctions.\n" +
        "- **Habitat loss and fragmentation** is the **most important cause**. Tropical rain forests once covered **more than 14 per cent** of the earth's land surface and now cover **no more than 6 per cent**. The **Amazon** rain forest, the 'lungs of the planet', is being cleared for **soya beans** and for grasslands to raise **beef cattle**. Pollution also degrades habitats.\n" +
        "- When large habitats are broken into **small fragments**, **mammals and birds needing large territories** and **animals with migratory habits** are badly affected, and their populations decline.\n" +
        "- **Over-exploitation:** when 'need' turns to 'greed'. Many extinctions in the last 500 years, such as **Steller's sea cow** and the **passenger pigeon**, were due to over-exploitation. Many marine fish populations are now over-harvested.",
      table: {
        columns: ["Cause", "Example"],
        rows: [
          {
            cells: ["Habitat loss", "Amazon rain forest cleared for soya beans and beef cattle"],
            pyqExampleId: "832a16e3-3a15-4e00-8905-337335e85d43",
            noteAmber: "Board 2025: habitat loss in the tropical rain forest.",
          },
          {
            cells: ["Fragmentation", "Animals needing large territories, and migratory animals, decline"],
          },
          {
            cells: ["Over-exploitation", "Steller's sea cow, passenger pigeon; over-harvested marine fish"],
            pyqExampleId: "40fef2b0-f16d-4715-874a-833d10d8d918",
            noteAmber: "Board 2024 assertion-reason on over-exploitation and the loss of biodiversity.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A highway splits a large forest into four small patches. Which animals are hit hardest, and why?",
        steps: [
          "Fragmentation breaks a large habitat into small pieces.",
          "Mammals and birds that need large territories, and migratory animals, cannot meet their needs in small patches.",
        ],
        answer: "Mammals and birds needing large territories, and migratory animals",
      },
      practiceSet: [
        { prompt: "What is the 'Evil Quartet'?", answer: "Habitat loss and fragmentation, over-exploitation, alien species invasions and co-extinctions" },
        { prompt: "Which cause of biodiversity loss is the most important?", answer: "Habitat loss and fragmentation" },
      ],
      pyqExampleId: "1cbd7f59-cf58-4845-8323-4c4271423610",
      traps: [
        {
          title: "Pollution degrades habitats too",
          body: "Habitat loss is not only clearing: degradation of many habitats by pollution also threatens the survival of many species.",
        },
        {
          title: "Over-exploitation is greed, not need",
          body: "Humans have always used nature; over-exploitation is when need turns to greed, as with Steller's sea cow and the passenger pigeon.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbc-alien",
      name: "Alien species invasions and co-extinctions",
      intuition:
        "A newcomer with no enemies can wipe out the natives; and when one partner of a tight pair dies out, the other follows.",
      definition:
        "- **Alien species invasions:** alien species introduced, unintentionally or deliberately, may turn **invasive** and cause decline or extinction of **indigenous species**.\n" +
        "- The **Nile perch** introduced into **Lake Victoria** in east Africa led to the extinction of an ecologically unique assemblage of **more than 200 species of cichlid fish**.\n" +
        "- Invasive weeds such as **carrot grass (Parthenium)**, **Lantana** and **water hyacinth (Eicchornia)** damage the environment and threaten native species.\n" +
        "- The illegal introduction of the **African catfish Clarias gariepinus** for aquaculture threatens the **indigenous catfishes** in our rivers.\n" +
        "- **Co-extinctions:** when a species becomes extinct, plants and animals associated with it in an **obligatory** way also become extinct. When a **host fish** dies out, its unique assemblage of **parasites** does too; in a coevolved **plant-pollinator mutualism**, extinction of one leads to extinction of the other.",
      table: {
        columns: ["Invader or case", "Effect"],
        rows: [
          { cells: ["Parthenium, Lantana, water hyacinth", "Invasive weeds threatening native species"] },
          { cells: ["African catfish Clarias gariepinus", "Threat to indigenous catfishes in Indian rivers"] },
          {
            cells: ["Host fish and its parasites; plant and its pollinator", "Co-extinction: the associated species dies out too"],
            pyqExampleId: "cf14a54f-9e73-4b7f-a335-4c80e9067504",
            noteAmber: "Board 2022: co-extinction with two examples.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "An orchid can be pollinated only by one moth species. The moth is wiped out by a pesticide. What happens to the orchid, and what is this called?",
        steps: [
          "The orchid and moth are a coevolved plant-pollinator mutualism.",
          "Without its only pollinator the orchid cannot reproduce, so it dies out as well: co-extinction.",
        ],
        answer: "The orchid also becomes extinct: co-extinction",
      },
      practiceSet: [
        { prompt: "Name three invasive weeds NCERT gives.", answer: "Carrot grass (Parthenium), Lantana and water hyacinth (Eicchornia)" },
        { prompt: "Why was the African catfish brought into India?", answer: "Illegally, for aquaculture" },
      ],
      pyqExampleId: "49f78b3f-d192-458e-b345-039a79e80f34",
      traps: [
        {
          title: "Alien becomes a threat when it turns invasive",
          body: "An introduced species, brought in deliberately or by accident, counts as a cause of loss only when it turns invasive and causes decline or extinction of indigenous species.",
        },
        {
          title: "Co-extinction needs an obligatory link",
          body: "Only species tied to the lost one in an obligatory way, such as its unique parasites or its sole pollinator, die out with it.",
        },
      ],
    },
  ],
};
