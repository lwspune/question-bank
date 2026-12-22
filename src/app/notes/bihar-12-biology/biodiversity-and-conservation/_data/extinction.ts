import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BC_EXTINCTION_NOTE: SubtopicNote = {
  subtopicName: "Loss of Biodiversity",
  title: "Loss of Biodiversity",
  oneLineDefinition:
    "Species now vanish 100 to 1,000 times faster than before humans, driven by the Evil Quartet: habitat loss and fragmentation, over-exploitation, alien species invasions and co-extinctions.",
  whyItMatters:
    "6 questions, all from Bihar Board papers: two in 2024, one in 2025 and three in 2026. The 2024 paper set a 5-mark answer on the causes of biodiversity loss, and 2026 asked what the Evil Quartet is; the MCQs ask for the cause behind a named extinction and the lungs of the planet, and 2025 asked the importance of the Red Data Book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbbc-quartet",
      name: "The Evil Quartet: four causes of loss",
      intuition:
        "Four human habits do almost all the damage: taking away homes, taking too much, bringing in outsiders, and pulling down the partners that species depend on.",
      definition:
        "- Today's fast rate of extinction comes mostly from **human activities**. Its four main causes go by the nickname **'The Evil Quartet'**.\n" +
        "- **Habitat loss and fragmentation**: the **most important** cause. Clearing, and also **pollution** that degrades a habitat, leave species nowhere to live.\n" +
        "- **Over-exploitation**: using a resource faster than it can recover, when need turns into greed.\n" +
        "- **Alien species invasions**: species brought in from elsewhere turn invasive and push out the native ones.\n" +
        "- **Co-extinctions**: when one species dies out, species tied to it in an obligatory way die with it.\n" +
        "- **Writing the 5-mark answer:** open with the name 'Evil Quartet', then four numbered headings, each with one line of meaning and one named example. Close by saying habitat loss is the most important.",
      table: {
        columns: ["Cause", "One example to write"],
        rows: [
          {
            cells: ["Habitat loss and fragmentation (most important)", "Tropical rain forests, including the Amazon, cleared for farms and cattle"],
            pyqExampleId: "25294ce0-4ce7-448d-8c45-303d91c9439a",
            noteAmber: "Board 2026 asked what 'the Evil Quartet' means: name all four causes for the 2 marks.",
          },
          { cells: ["Over-exploitation", "Steller's sea cow and the passenger pigeon"] },
          { cells: ["Alien species invasions", "Nile perch in Lake Victoria; Parthenium, Lantana, water hyacinth"] },
          { cells: ["Co-extinctions", "A host fish and the parasites that live only on it"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student writes the four causes of biodiversity loss as four bare names in a 5-mark answer. What is missing, and how should the answer be built?",
        steps: [
          "Four bare names answer only 'what is the Evil Quartet', a 2-mark question.",
          "A 5-mark answer needs each cause explained in a line with one named example, and a closing line that habitat loss is the most important.",
        ],
        answer: "The explanation and an example under each cause are missing; write four headings, each with a meaning and an example",
      },
      practiceSet: [
        { prompt: "Which cause of biodiversity loss is the most important?", answer: "Habitat loss and fragmentation" },
        { prompt: "Name the cause in each case: a canal splits a forest into small patches; a fish is netted until none is left.", answer: "Habitat fragmentation; over-exploitation" },
      ],
      pyqExampleId: "4ea0b1f4-b7f8-447e-be04-d7ee5e0b9d61",
      traps: [
        {
          title: "Name all four, not three",
          body: "A 'what is the Evil Quartet' answer needs all four causes. Co-extinction is the one most often left out.",
        },
        {
          title: "Pollution sits inside habitat loss",
          body: "Damage to a habitat by pollution is part of habitat loss and degradation. It is not a fifth cause in the quartet.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbc-greed",
      name: "Habitat loss and over-exploitation: the examples",
      intuition:
        "A home cut into pieces is as bad as a home taken away, and a well emptied faster than it fills will run dry.",
      definition:
        "- The worst habitat loss is in **tropical rain forests**. They once covered more than 14 per cent of the earth's land and now cover no more than 6 per cent.\n" +
        "- The **Amazon rain forest**, so vast it is called the **'lungs of the planet'**, holds perhaps millions of species. It is being cleared to grow **soya beans** and to make grassland for **beef cattle**.\n" +
        "- **Fragmentation** breaks a big habitat into small pieces. **Mammals and birds that need large territories**, and **migratory animals**, suffer most and their numbers fall.\n" +
        "- **Over-exploitation:** people have always taken food and shelter from nature, but greed drains it. **Steller's sea cow** and the **passenger pigeon** were wiped out this way within the last 500 years, and many sea fish are being over-harvested today.\n" +
        "- An **endangered** species, such as the giant panda, is at high risk but still alive; an **extinct** species has no living members left.",
      table: {
        columns: ["Example", "What it shows"],
        rows: [
          {
            cells: ["Amazon rain forest, the lungs of the planet", "Habitat loss: cleared for soya beans and cattle grassland"],
            pyqExampleId: "d6e0632b-f1fc-4424-9f88-68dc413ed62b",
            noteAmber: "Board 2026 asked which is called the lungs of the earth: the Amazon rain forest, not forests in general.",
          },
          { cells: ["A big forest cut into small patches", "Fragmentation: wide-ranging and migratory animals decline"] },
          { cells: ["Steller's sea cow (Russia)", "Over-exploitation: hunted to extinction"] },
          { cells: ["Passenger pigeon", "Over-exploitation: killed in huge numbers until none was left"] },
          { cells: ["Over-harvested sea fish", "Over-exploitation: some commercial species now at risk"] },
        ],
      },
      selfCheckExample: {
        prompt: "A coastal village keeps catching one kind of prawn faster than it can breed, until the catch fails. Which cause of biodiversity loss is this, and what phrase sums it up?",
        steps: [
          "Taking a resource faster than it can recover is over-exploitation.",
          "It happens when need turns into greed.",
        ],
        answer: "Over-exploitation, when need turns into greed",
      },
      practiceSet: [
        { prompt: "Which animals suffer most when a forest is broken into small fragments?", answer: "Mammals and birds that need large territories, and migratory animals" },
        { prompt: "For what two uses is the Amazon forest being cleared?", answer: "Growing soya beans, and grassland for raising beef cattle" },
      ],
      pyqExampleId: "3664bbc9-d1f2-4dc6-9503-b949a2464190",
      traps: [
        {
          title: "Endangered is not extinct",
          body: "The giant panda is endangered but still alive, so it can never be the answer to a question about a species already lost.",
        },
        {
          title: "Victims are not causes",
          body: "The Nile perch and the cichlid fish belong to the story of an alien invasion. Over-exploitation examples are species people hunted out, like Steller's sea cow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbc-invaders",
      name: "Alien species invasions and co-extinctions",
      intuition:
        "A newcomer with no natural enemies can take over a lake or a field, and a species that leans on one partner falls when that partner falls.",
      definition:
        "- An **alien species** is brought into a new place, on purpose or by accident. Some turn **invasive** and cause the **decline or extinction of native species**.\n" +
        "- The **Nile perch**, put into **Lake Victoria** in East Africa, finally wiped out a unique group of more than 200 species of **cichlid fish**.\n" +
        "- Invasive weeds in India: **carrot grass (Parthenium)**, **Lantana** and **water hyacinth (Eichhornia)**.\n" +
        "- The **African catfish Clarias gariepinus**, brought in illegally for fish farming, now threatens the native catfishes of our rivers.\n" +
        "- **Co-extinction:** species bound to another in an **obligatory** way die out with it. When a host fish is lost, the parasites found only on it are lost too; in a plant-pollinator pair that evolved together, losing one means losing the other.",
      table: {
        columns: ["Alien species", "Harm done"],
        rows: [
          { cells: ["Nile perch", "Wiped out the cichlid fish of Lake Victoria"] },
          { cells: ["Parthenium (carrot grass)", "Invasive weed crowding out native plants"] },
          { cells: ["Lantana", "Invasive weed of forests and wasteland"] },
          { cells: ["Water hyacinth (Eichhornia)", "Invasive weed choking ponds and lakes"] },
          { cells: ["African catfish Clarias gariepinus", "Threat to native catfishes in Indian rivers"] },
        ],
      },
      selfCheckExample: {
        prompt: "An island tree species dies out. A beetle that lays its eggs only in the bark of that tree disappears soon after. What is this kind of loss called, and why did the beetle go?",
        steps: [
          "The beetle depended on that one tree in an obligatory way.",
          "When a species dies out, species tied to it in an obligatory way die out too: co-extinction.",
        ],
        answer: "Co-extinction, because the beetle could breed only in that tree",
      },
      practiceSet: [
        { prompt: "Which fish, brought illegally into India for fish farming, threatens our native catfishes?", answer: "The African catfish Clarias gariepinus" },
        { prompt: "Which invasive weed is also called carrot grass?", answer: "Parthenium" },
      ],
      pyqExampleId: "f14994c8-fb3b-48de-a0d7-1a6fddfd1635",
      traps: [
        {
          title: "The perch was the invader, the cichlids the victims",
          body: "In Lake Victoria the Nile perch was the alien species; the cichlid fish were the native species it destroyed. The cause is alien species invasion, not co-extinction.",
        },
        {
          title: "Not every introduced species is a threat",
          body: "An introduced species counts as a cause of loss only when it turns invasive and harms native species.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbc-redlist",
      name: "The Red Data Book and the sixth extinction",
      intuition:
        "The Red Data Book is a register of species in danger, sorted by how close each is to the edge, so that the most urgent cases are saved first.",
      definition:
        "- The **IUCN** (International Union for Conservation of Nature) keeps the **Red List**, often called the **Red Data Book**: a record of species threatened with extinction.\n" +
        "- Each species is placed in a **category** by its risk: extinct, extinct in the wild, critically endangered, endangered, vulnerable, and lower-risk groups.\n" +
        "- **Why it matters:** it shows which species and habitats need protection first, helps governments plan conservation and make laws, and lets us follow the loss of biodiversity over the years.\n" +
        "- The **IUCN Red List (2004)** records **784 extinctions** in the last 500 years: 338 vertebrates, 359 invertebrates and 87 plants. Examples: the **dodo** (Mauritius), **quagga** (Africa), **thylacine** (Australia), **Steller's sea cow** (Russia) and three **tiger** subspecies (Bali, Javan, Caspian).\n" +
        "- More than **15,500 species** face extinction: 12 per cent of birds, 23 per cent of mammals, **32 per cent of amphibians** and 31 per cent of gymnosperms. Amphibians look the most vulnerable.\n" +
        "- Life has seen **five mass extinctions**. The **sixth**, going on now, differs in **rate**: **100 to 1,000 times faster** than before humans, and caused by us.",
      table: {
        columns: ["Red List category", "Meaning"],
        rows: [
          { cells: ["Extinct", "No living member left anywhere"] },
          { cells: ["Extinct in the wild", "Survives only in captivity, such as zoos"] },
          { cells: ["Critically endangered", "Extremely high risk of extinction in the wild"] },
          { cells: ["Endangered", "Very high risk of extinction in the wild"] },
          { cells: ["Vulnerable", "High risk of extinction in the wild"] },
        ],
      },
      selfCheckExample: {
        prompt: "A deer that once roamed northern forests now survives only in two zoos and a breeding centre. Which Red List category fits it?",
        steps: [
          "It still has living members, so it is not extinct.",
          "All of them live in captivity, none in the wild.",
        ],
        answer: "Extinct in the wild",
      },
      practiceSet: [
        { prompt: "How much faster are species dying out now than in pre-human times?", answer: "100 to 1,000 times faster" },
        { prompt: "Which group has the largest share of its species threatened: birds, mammals or amphibians?", answer: "Amphibians (32 per cent)" },
        { prompt: "Name the three tiger subspecies that have become extinct.", answer: "Bali, Javan and Caspian" },
      ],
      pyqExampleId: "2920f733-0660-45f2-a23a-83fb5df3af3d",
      traps: [
        {
          title: "Threatened, not only extinct",
          body: "The Red Data Book lists species at risk in graded categories, not just the ones already lost. Its use is to decide which to save first.",
        },
        {
          title: "The sixth extinction differs in speed",
          body: "Mass extinctions happened before humans existed. What sets the present one apart is its rate, 100 to 1,000 times faster, and that human activity drives it.",
        },
      ],
    },
  ],
};
