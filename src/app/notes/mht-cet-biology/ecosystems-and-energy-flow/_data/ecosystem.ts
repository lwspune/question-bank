import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EE_ECOSYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem",
  title: "Ecosystem: Structure, Functions, Productivity and Decomposition",
  oneLineDefinition:
    "The four functions every ecosystem performs, stratification and zonation as its structure, gross and net primary productivity, and the five steps of decomposition with the earthworm and the soil microbes that run them.",
  whyItMatters:
    "9 questions, all EASY: one from a 2025 shift and the rest from 2026. Decomposition leads with four of them: the steps in sequence (23 April Shift II), a match of leaching, catabolism, humification and mineralisation (22 April Shift I), mineralisation by name (23 April Shift I) and the earthworm as a detritivore (26 April Shift I). Two ask which processes are functions of an ecosystem and which is structure, two ask for net primary productivity as the biomass left for heterotrophs, and one asks what tundra, coniferous forest and grassland are.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeeec-structure",
      name: "Structure and the four functions of an ecosystem",
      intuition:
        "Think of an ecosystem as a factory with a floor plan and a job. The floor plan is where things sit: which plants are tall, which are low, which live near the water's edge. The job is what keeps it running: making food, breaking down the dead, passing nutrients round and moving energy along. The CET asks you to sort a list into these two piles.",
      definition:
        "What an ecosystem is:\n" +
        "- An **ecosystem** is a self regulating, self sustaining structural and functional unit of nature made of **biotic** and **abiotic** components. **Tansley (1935)** gave the term.\n" +
        "- It can be a small pond or the whole biosphere. Land types are forest, grassland and desert; water types are lakes, wetlands, rivers, seas, oceans and estuaries.\n" +
        "- **Natural** ecosystems need no human input. **Artificial** ones (a farm, a fish tank, a fish rearing pond) need a constant input of energy or materials.\n\n" +
        "Structure (spatial pattern):\n" +
        "- The list of plant and animal species present is the **species composition**.\n" +
        "- **Stratification** is the vertical layering of species, as in a forest (emergent layer, canopy, understorey, shrub layer) or the open sea (epipelagic, mesopelagic, bathypelagic, benthic).\n" +
        "- **Zonation** is the horizontal banding of species, sharpest where land meets water, as the inter-tidal, littoral and sub-littoral zones of a beach or lake edge.\n\n" +
        "Function:\n" +
        "- Four processes link the components into an **ecosystem unit**: **productivity**, **decomposition**, **nutrient cycling** and **energy flow**. Every ecosystem must perform all four to sustain itself.\n\n" +
        "Biome:\n" +
        "- A **biome** is a large regional land unit set by one climatic zone, with its major vegetation and the animals that go with it. **Arctic tundra, coniferous forest and grassland** are biomes.",
      table: {
        columns: ["Item", "Structure or function", "What it is"],
        rows: [
          { cells: ["Productivity", "Function", "The rate at which biomass is generated"] },
          { cells: ["Decomposition", "Function", "Breaking dead organic matter into inorganic substances"] },
          { cells: ["Nutrient cycling", "Function", "Storage and movement of nutrients, which producers use again"] },
          { cells: ["Energy flow", "Function", "One way passage of energy from producers to consumers, ending as heat"] },
          {
            cells: ["Stratification", "Structure", "Vertical layers of species"],
            noteAmber: "2025 (9 April Shift II) listed stratification among the functions and asked which one does not belong.",
            pyqExampleId: "71e7d6fb-b21c-4e81-be45-9cd6ad82dc88",
          },
          { cells: ["Zonation", "Structure", "Horizontal bands of species"] },
        ],
      },
      pyqExampleId: "10e88656-3fc4-4048-87ff-dba9c9f46f6f",
      selfCheckExample: {
        prompt: "From this list pick the items that describe how a pond is built, not how it works: zonation along its edge, decomposition of fallen leaves, energy passing from algae to fish, layers of plants from the surface to the bottom.",
        steps: [
          "How a pond is built means its structure, which is its spatial pattern.",
          "Zonation is horizontal banding and layering from surface to bottom is vertical stratification: both are structure.",
          "Decomposition and energy flow are two of the four functions.",
        ],
        answer: "Zonation along the edge and the layers from surface to bottom.",
      },
      practiceSet: [
        { prompt: "Who coined the term ecosystem, and in which year?", answer: "Tansley, in 1935" },
        { prompt: "Name the four functional aspects of an ecosystem.", answer: "Productivity, decomposition, nutrient cycling and energy flow" },
        { prompt: "Is a fish tank a natural or an artificial ecosystem, and why?", answer: "Artificial, because it needs a constant input of energy or materials from people" },
        { prompt: "Where is zonation seen most clearly?", answer: "At the junction of land and water, such as the edge of a large lake or a beach" },
      ],
      traps: [
        {
          title: "A spatial pattern is not a function",
          body: "Stratification, zonation and any **spatial pattern** are **structure**. A question that lists them with productivity or energy flow wants them left out of the functions.",
        },
        {
          title: "A biome is bigger than a community",
          body: "Tundra, coniferous forest and grassland are each a **biome**: a whole climatic region with its vegetation and animals. A **community** is all the populations of one area; a **population** is one species.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbeeec-productivity",
      name: "Gross and net primary productivity",
      intuition:
        "A plant is like a worker who earns a salary and spends part of it on his own food. What it earns through photosynthesis is gross primary productivity. What it spends on its own respiration is gone. Only the savings, the net primary productivity, can be eaten by animals and decomposers.",
      definition:
        "Productivity:\n" +
        "- **Productivity** is the rate of generation of biomass, given as mass per unit surface (or volume) per unit time, such as **g/m²/day**. The mass may be dry matter or carbon.\n" +
        "- A steady input of **solar energy** is the basic need for any ecosystem to run.\n\n" +
        "Kinds:\n" +
        "- **Gross primary productivity (GPP)**: the rate of production of organic matter during photosynthesis.\n" +
        "- **Net primary productivity (NPP)**: GPP minus the respiratory losses (R) of the plants. It is the biomass **available for consumption by heterotrophs** (herbivores, carnivores and decomposers).\n" +
        "- **Secondary productivity**: the rate of formation of new organic matter by **consumers**, that is, the rate at which consumers assimilate food energy.\n" +
        "- Primary productivity depends on the plant species, environmental factors, nutrients available and the photosynthetic capacity of the plants, so it differs from one ecosystem to another.",
      formula: {
        label: "Net primary productivity",
        latex: "\\text{NPP} = \\text{GPP} - R",
        symbols: [
          { symbol: "\\(\\text{GPP}\\)", meaning: "organic matter made in photosynthesis per unit area per unit time" },
          { symbol: "\\(R\\)", meaning: "the share the producers burn in their own respiration" },
          { symbol: "\\(\\text{NPP}\\)", meaning: "what is left for herbivores, carnivores and decomposers" },
        ],
      },
      authoredExample: {
        prompt: "The algae of a pond make 45 g of organic matter per square metre each day and use 18 g of it in respiration. Find the gross and net primary productivity.",
        steps: [
          "Everything made in photosynthesis is GPP, so GPP = 45 g/m²/day.",
          "The algae lose R = 18 g/m²/day to their own respiration.",
          "\\(\\text{NPP} = \\text{GPP} - R = 45 - 18 = 27\\)",
        ],
        answer: "GPP is 45 g/m²/day and NPP is 27 g/m²/day, the amount the pond's consumers can use.",
      },
      pyqExampleId: "f382fd35-e6ed-48e2-b6a4-42cdbe30bda8",
      selfCheckExample: {
        prompt: "A wheat field has a net primary productivity of 900 g/m² a year, and its plants lose 600 g/m² a year in respiration. What is its gross primary productivity?",
        steps: [
          "\\(\\text{NPP} = \\text{GPP} - R\\), so \\(\\text{GPP} = \\text{NPP} + R\\).",
          "\\(\\text{GPP} = 900 + 600 = 1500\\)",
        ],
        answer: "1500 g/m² a year.",
      },
      practiceSet: [
        { prompt: "Define secondary productivity.", answer: "The rate of formation of new organic matter by consumers" },
        { prompt: "In what unit is productivity expressed?", answer: "Mass per unit surface or volume per unit time, such as g/m²/day" },
        { prompt: "A meadow has GPP 50 g/m²/day and its grasses respire 20 g/m²/day. What is its NPP?", answer: "30 g/m²/day" },
        { prompt: "Name the three groups of heterotrophs that draw on NPP.", answer: "Herbivores, carnivores and decomposers" },
      ],
      traps: [
        {
          title: "Consumers never get the GPP",
          body: "The plants respire before any animal eats, so the biomass **available to heterotrophs** is the **NPP**. Gross primary productivity is the option a hurried student picks.",
        },
        {
          title: "Primary is plants, secondary is consumers",
          body: "**Secondary productivity** is new organic matter made by **consumers**. When the stem speaks of producers and their respiration losses, the answer is **net primary** productivity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeeec-decomposition",
      name: "Decomposition and its five steps",
      intuition:
        "Picture a dead leaf on wet soil. An earthworm chews it to bits. Rain carries the soluble part down into the soil. Bacteria and fungi digest the rest with enzymes. What survives builds up as dark, spongy humus, and in time even humus is broken down to the minerals roots can take up.",
      definition:
        "What decomposition is:\n" +
        "- **Decomposition** is the breakdown of complex organic matter by **decomposers** into inorganic substances: **carbon dioxide, water and nutrients**.\n" +
        "- Its raw material is **detritus**: dead remains of plants and animals, fecal matter included.\n" +
        "- A **detritivore** such as the **earthworm** feeds on detritus and breaks it into fragments.\n" +
        "- The steps are **fragmentation, leaching, catabolism, humification and mineralisation**, and all of them act on the detritus at the same time.\n\n" +
        "Humus:\n" +
        "- **Humus** is a partly decomposed, **dark coloured, amorphous, colloidal** substance. It resists microbes and decomposes **very slowly**.\n" +
        "- It changes soil texture, raises the **water holding capacity** of soil and, being colloidal, acts as a **reservoir of nutrients**.\n\n" +
        "Conditions:\n" +
        "- Decomposition needs **oxygen**; **temperature** and **soil moisture** are the main factors.\n" +
        "- A **warm, moist** soil speeds it up; **low temperature** and **anaerobic** conditions hold it back.",
      table: {
        columns: ["Step", "Done by", "Result"],
        rows: [
          {
            cells: ["1. Fragmentation", "Detritivores such as the earthworm", "Detritus broken into small particles"],
            noteAmber: "26 April Shift I asked which animal is a detritivore: earthworm, against frog, snake and leech.",
            pyqExampleId: "fa169dce-bd9b-4259-a346-ff6b21146c49",
          },
          { cells: ["2. Leaching", "Water", "Soluble inorganic nutrients percolate down into the soil and settle as unavailable salts"] },
          {
            cells: ["3. Catabolism", "Bacterial and fungal enzymes", "Detritus degraded into simpler inorganic substances"],
            pyqExampleId: "a67019dd-6d8d-42f0-929a-a80a5cfba082",
          },
          { cells: ["4. Humification", "Soil microbes", "Dark colloidal humus accumulates"] },
          {
            cells: ["5. Mineralisation", "Some soil microbes", "Humus degraded and inorganic nutrients released"],
            pyqExampleId: "d3a574ea-adf9-4370-9870-1366f080103f",
          },
        ],
      },
      pyqExampleId: "6e98cf3b-87d5-45e1-8767-41def0bf324b",
      selfCheckExample: {
        prompt: "A garden soil is dark, spongy and holds water well, yet it gives up its nutrients only slowly. Which step of decomposition built this material, and which step will free its nutrients?",
        steps: [
          "Dark, colloidal material that holds water and resists microbes is humus.",
          "Humus is built up by humification.",
          "Breaking humus down to release inorganic nutrients is mineralisation.",
        ],
        answer: "Humification built it; mineralisation will release its nutrients.",
      },
      practiceSet: [
        { prompt: "What is detritus?", answer: "Dead remains of plants and animals, including fecal matter" },
        { prompt: "Name the inorganic end products of decomposition.", answer: "Carbon dioxide, water and nutrients" },
        { prompt: "Which two conditions slow decomposition down?", answer: "Low temperature and anaerobic conditions" },
        { prompt: "Why is humus called a reservoir of nutrients?", answer: "It is colloidal, so it holds nutrients and lets them out slowly" },
      ],
      traps: [
        {
          title: "Humification builds, mineralisation breaks",
          body: "**Humification** makes humus pile up. **Mineralisation** degrades humus and **releases** inorganic nutrients. A stem about releasing nutrients from humus wants mineralisation, not humification.",
        },
        {
          title: "Leaching is water, catabolism is enzymes",
          body: "**Leaching** is water carrying soluble nutrients down into the soil. **Catabolism** is the enzymatic degradation of detritus by bacteria and fungi. Match questions swap these two.",
        },
        {
          title: "A leech is not a detritivore",
          body: "A leech sucks blood from a living host. The **earthworm** eats detritus, so it is the detritivore among frog, snake and leech.",
        },
      ],
    },
  ],
};
