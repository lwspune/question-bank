import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BC_LOSS_NOTE: SubtopicNote = {
  subtopicName: "Loss of Biodiversity",
  title: "Loss of Biodiversity: Extinction, the Evil Quartet and Invasive Species",
  oneLineDefinition:
    "How fast species are being lost, why each loss matters (the rivet popper idea), the four causes called the Evil Quartet, and the alien species that have turned invasive in India and abroad.",
  whyItMatters:
    "11 questions: one from 2025 and ten from 2026. Seven are on invasive species alone (which pair or group is invasive in India, which is NOT, the Terror of Bengal and its home, why African catfish harms local fish, how an exotic species spreads). The rest ask the extinction rate, the rivet popper hypothesis, the prime cause of loss and the fall in rain forest cover.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbc-extinction-rate",
      name: "The present extinction and why each species matters",
      intuition:
        "An aeroplane can lose a rivet or two and still fly. Keep pulling rivets, or pull the ones that hold a wing, and it falls apart. Species hold an ecosystem together the same way, and today they are being pulled out far faster than at any time before humans.",
      definition:
        "- Extinction is of three kinds: **natural**, **mass** and **man-made (anthropogenic)**. Earth has had **six mass extinctions**; the present loss is called the **seventh**.\n" +
        "- It runs **100 to 1000 times faster** than in prehuman times, and ecologists blame human interference. If the trend goes on, about **50%** of diversity may be lost.\n" +
        "- Loss of biodiversity lowers plant production, weakens resilience to disturbances such as floods and alters processes such as disease cycles.\n" +
        "- **Rivet popper hypothesis (Paul Ehrlich, Stanford):** the ecosystem is an aeroplane and species are its rivets. Early losses seem harmless, but losing key rivets (key species) soon threatens the whole. It explains the **significance of biodiversity**.\n" +
        "- **Productivity stability hypothesis (David Tilman):** a richer community shows less variation in biomass production over time.",
      table: {
        columns: ["Idea", "Who", "What it says"],
        rows: [
          {
            cells: ["Rivet popper hypothesis", "Paul Ehrlich", "Species are rivets; losing key species endangers the ecosystem"],
            noteAmber: "24 April 2026 Shift II: the hypothesis explains the significance of biodiversity, not the Evil Quartet or the species area relation.",
            pyqExampleId: "1a7d61b5-f8cf-4fa5-be73-7e18e7b960b2",
          },
          { cells: ["Productivity stability hypothesis", "David Tilman", "Richer communities have steadier biomass production"] },
          { cells: ["Seventh extinction", "Ecologists", "Now 100 to 1000 times faster than before humans"] },
        ],
      },
      pyqExampleId: "4577347d-8ece-42b3-b613-b3d9151b48e8",
      selfCheckExample: {
        prompt: "In Ehrlich's aeroplane, which does more harm: ten rivets popped from the seat frames, or one rivet popped from the joint of a wing? What does this say about species?",
        steps: [
          "Seat rivets are many and not key; losing a few barely shakes the plane.",
          "A wing joint rivet is a key rivet; losing it endangers the whole plane at once.",
          "In the ecosystem, key species are the wing rivets.",
        ],
        answer: "The single wing rivet. Losing a key species threatens an ecosystem far more than losing several minor ones.",
      },
      practiceSet: [
        { prompt: "Which number does the book give the present extinction?", answer: "The seventh" },
        { prompt: "In the rivet popper analogy, what stands for the ecosystem?", answer: "The aeroplane" },
        { prompt: "Name the three kinds of extinction.", answer: "Natural, mass and man-made (anthropogenic)" },
        { prompt: "Which hypothesis says that richer communities vary less in biomass production?", answer: "The productivity stability hypothesis of David Tilman" },
      ],
      traps: [
        {
          title: "100 to 1000, not 10 to 100",
          body: "The smaller range looks safer and catches the unsure. The book's figure is **100 to 1000 times** faster than prehuman times.",
        },
        {
          title: "Rivet popper is about importance",
          body: "Because it sits beside the causes of loss, students pick 'Evil Quartet'. Ehrlich's analogy explains **why biodiversity matters**, not what destroys it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-evil-quartet",
      name: "The Evil Quartet: four causes of loss",
      intuition:
        "Four things kill species in the book: take their home, take too many of them, bring in a stranger that outcompetes them, or lose the partner they cannot live without. Of the four, taking the home does the most damage.",
      definition:
        "- **Habitat loss and fragmentation** is the **prime cause**. Large habitats shrink and are degraded by pollution, which hits migratory birds and animals that need large territories. **Tropical rain forest cover fell from 14% to 6%.** The **Great Indian Bustard (Maldhok)**, a critically endangered grassland bird, was lost from Maharashtra in 2018 through habitat loss and hunting; it survives in Rajasthan and Gujarat.\n" +
        "- **Overexploitation:** humans take beyond their needs. The **dodo**, **Steller's sea cow** and **passenger pigeon** were lost this way.\n" +
        "- **Alien species invasion:** an introduced species harms or wipes out local ones (next concept).\n" +
        "- **Co-extinction:** when one partner of an obligatory pair dies out, so does the other, as with the parasites of an extinct host fish or a coevolved plant and its pollinator.",
      table: {
        columns: ["Cause", "Book example"],
        rows: [
          {
            cells: ["Habitat loss and fragmentation", "Rain forest cover 14% down to 6%; Great Indian Bustard lost from Maharashtra"],
            noteAmber: "25 April 2026 Shift I: rain forest cover fell from 14% to 6%.",
            pyqExampleId: "41c248a6-d735-4be5-9721-b6bff6e047b2",
          },
          { cells: ["Overexploitation", "Dodo, Steller's sea cow, passenger pigeon"] },
          { cells: ["Alien species invasion", "Nile perch in Lake Victoria; Parthenium, Lantana, water hyacinth in India"] },
          { cells: ["Co-extinction", "Parasites of an extinct host fish; a coevolved pollinator"] },
        ],
      },
      pyqExampleId: "d77f4060-924e-4172-b7d1-4ba39057d525",
      selfCheckExample: {
        prompt: "A fig species dies out, and the tiny wasp that pollinates only that fig disappears soon after. Which cause of the Evil Quartet is this?",
        steps: [
          "The wasp and the fig are tied to each other in an obligatory way.",
          "Loss of one partner taking the other with it is co-extinction.",
        ],
        answer: "Co-extinction.",
      },
      practiceSet: [
        { prompt: "What share of the land did tropical rain forests once cover, and what do they cover now?", answer: "About 14% once, about 6% now" },
        { prompt: "Give one animal lost through overexploitation.", answer: "Dodo (or Steller's sea cow, or passenger pigeon)" },
        { prompt: "Why is the Great Indian Bustard no longer found in Maharashtra?", answer: "Habitat loss and hunting caused its local extinction in 2018" },
        { prompt: "List the four causes of the Evil Quartet.", answer: "Habitat loss and fragmentation, overexploitation, alien species invasion and co-extinctions" },
      ],
      traps: [
        {
          title: "Overexploitation is real, but not the prime cause",
          body: "The dodo story is famous, so students pick **overexploitation** for 'the primary cause'. The book names **habitat loss and fragmentation** as the prime cause.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-invasive",
      name: "Alien and invasive species",
      intuition:
        "A newcomer that arrives without the enemies that kept it in check back home has nothing to stop it. It breeds, spreads and crowds out the locals. That is how a pretty pond plant became a nuisance across Indian lakes.",
      definition:
        "- A species brought into a new ecosystem, **accidentally or on purpose**, may harm the species already there and even cause their extinction. It is then called **invasive**. Ships' **ballast water** is one way they travel.\n" +
        "- The main reason for the harm is the **lack of a local predator**, so the exotic species **spreads rapidly**.\n" +
        "- **Invasive plants in India:** carrot grass (**Parthenium**), **Lantana** and water hyacinth (**Eichhornia crassipes**).\n" +
        "- **Water hyacinth** is a native of the **Amazon basin**, first brought to India for its purple flowers. It now covers whole water bodies and grows faster than it can be removed: the '**Terror of Bengal**'.\n" +
        "- **Nile perch**, a predator fish put into **Lake Victoria** (Africa), harmed about 200 local cichlid species.\n" +
        "- **African catfish (Clarias gariepinus)**, brought to India for aquaculture, has harmed endemic catfish varieties.",
      table: {
        columns: ["Species", "Origin or reason brought", "Harm"],
        rows: [
          {
            cells: ["Water hyacinth (Eichhornia crassipes)", "Native of the Amazon basin; brought for its purple flowers", "Chokes whole water bodies; called Terror of Bengal"],
            noteAmber: "24 April 2026 Shift I asked both its home (the Amazon basin) and its nickname (Terror of Bengal).",
            pyqExampleId: "3a89784d-95b6-4728-9bd3-7351f13db779",
          },
          {
            cells: ["Carrot grass (Parthenium) and Lantana", "Introduced plants in India", "Spread over land and crowd out native plants"],
            noteAmber: "23 April 2026 Shift II: Lantana, Parthenium and Eichhornia make the invasive group; neem, fig and mango do not.",
            pyqExampleId: "41eb96c6-08f7-467e-8b5d-8e70b402548d",
          },
          {
            cells: ["African catfish (Clarias gariepinus)", "Brought to India for aquaculture", "Harms endemic catfish"],
            noteAmber: "10 May 2026 Shift I: Lantana with Eichhornia is the Indian pair. African catfish is invasive in India, but its partner Nile perch was introduced in Africa.",
            pyqExampleId: "28eb5849-afef-4753-b609-9b20dce58027",
          },
          { cells: ["Nile perch", "Predator fish put into Lake Victoria, Africa", "About 200 local cichlid species harmed"] },
        ],
      },
      pyqExampleId: "c1ad011b-0227-44d7-9f60-e70aae5c1f7a",
      selfCheckExample: {
        prompt: "A snail from another continent reaches a lake in a ship's ballast water. Nothing in the lake eats it. Predict what happens to its numbers and give the reason.",
        steps: [
          "It is an exotic species in a new area.",
          "With no local predator, nothing keeps its numbers down.",
        ],
        answer: "It spreads rapidly, because it has no natural predator in the lake.",
      },
      practiceSet: [
        { prompt: "Why was water hyacinth first brought to India?", answer: "For its lovely purple flowers" },
        { prompt: "Of which region is water hyacinth a native?", answer: "The Amazon basin of South America" },
        { prompt: "Which lake lost many cichlid species after Nile perch was introduced?", answer: "Lake Victoria" },
        { prompt: "Name the three invasive plants of India given in the book.", answer: "Parthenium (carrot grass), Lantana and Eichhornia (water hyacinth)" },
      ],
      traps: [
        {
          title: "No predator, not size or speed",
          body: "'Is bigger', 'multiplies fast' and 'eats all the food' all sound like reasons. The book's reason for the harm done by African catfish, and by alien species in general, is the **lack of a local predator**.",
        },
        {
          title: "Rauwolfia is medicinal, not invasive",
          body: "In a 'NOT invasive' question, **Rauwolfia** (serpentina or vomitoria) is the medicinal plant among the weeds. Carrot grass, water hyacinth and Lantana are the invasive ones.",
        },
        {
          title: "Terror of Bengal is a plant",
          body: "A tiger option catches the student who hears 'terror'. The **Terror of Bengal** is **water hyacinth, Eichhornia crassipes**.",
        },
      ],
    },
  ],
};
