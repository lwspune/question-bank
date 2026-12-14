import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EE_ECOSYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem",
  title: "Ecosystem: Structure, Productivity and Decomposition",
  oneLineDefinition:
    "What an ecosystem is, stratification and zonation, how productivity is measured (GPP, NPP and secondary productivity), and the five steps by which decomposers turn detritus back into nutrients.",
  whyItMatters:
    "Six questions, four of them from the board papers: leaching, humification and mineralisation with humus (2024), decomposition and its steps in order (2025), the same three steps again and the saprotrophs (2026). Decomposition is the most asked topic of the whole chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "hscbee-productivity",
      name: "Ecosystem structure and productivity",
      intuition:
        "An ecosystem is a working unit of living things and their surroundings, as small as a pond or as big as the biosphere. Its plants build food from sunlight; that rate of building is productivity. Plants burn part of what they make to stay alive, so what is left for animals is always less than what was made.",
      definition:
        "Structure:\n" +
        "- An **ecosystem** is a self-regulating and self-sustaining structural and functional unit of nature, with **biotic** and **abiotic** components. **Tansley (1935)** coined the term.\n" +
        "- **Stratification:** the **vertical** distribution of species at different levels, as trees, shrubs, then herbs and grasses in a forest.\n" +
        "- **Zonation:** the **horizontal** distribution of species, clearest at the edge of a lake or beach (inter-tidal, littoral, sub-littoral zones).\n" +
        "- Four functional aspects keep an ecosystem going: **productivity**, **decomposition**, **nutrient cycling** and **energy flow**.\n\n" +
        "Productivity:\n" +
        "- **Productivity** is the rate of generation of biomass, in units of mass per unit area (or volume) per unit time, such as **g/m²/day**.\n" +
        "- **Gross primary productivity (GPP):** the rate of production of organic matter during photosynthesis.\n" +
        "- **Net primary productivity (NPP):** GPP minus the plants' own respiratory loss (R). NPP is the biomass available to herbivores, carnivores and decomposers.\n" +
        "- **Secondary productivity:** the rate of formation of new organic matter by **consumers**.\n" +
        "- Primary productivity depends on the **plant species**, the **environmental factors**, the **availability of nutrients** and the **photosynthetic capacity** of the plants.\n" +
        "- The annual NPP of the biosphere is about **170 billion tons** (dry weight), of which the oceans give only **55 billion tons**.",
      formula: {
        label: "Net primary productivity",
        latex: "\\text{NPP} = \\text{GPP} - R",
        symbols: [
          { symbol: "\\(\\text{GPP}\\)", meaning: "gross primary productivity, all organic matter made in photosynthesis" },
          { symbol: "\\(R\\)", meaning: "the part the plants use up in their own respiration" },
          { symbol: "\\(\\text{NPP}\\)", meaning: "net primary productivity, what is left for consumers" },
        ],
      },
      authoredExample: {
        prompt: "A grassland makes 2000 g/m² of organic matter in a year, and its grasses use 800 g/m² of it in respiration. What is its net primary productivity?",
        steps: [
          "GPP = 2000 g/m² per year and R = 800 g/m² per year.",
          "\\(\\text{NPP} = \\text{GPP} - R = 2000 - 800 = 1200\\)",
        ],
        answer: "1200 g/m² per year is available to the consumers.",
      },
      pyqExampleId: "5746b1c6-4d3d-4596-bb3c-9d9207ef0e24",
      selfCheckExample: {
        prompt: "Is the biomass available to a grasshopper equal to the GPP or the NPP of the grass? Why?",
        steps: [
          "The grass makes organic matter at the rate GPP.",
          "It uses part of it for its own respiration before any animal eats.",
        ],
        answer: "The NPP, because the grass has already used part of the GPP in its own respiration.",
      },
      practiceSet: [
        { prompt: "Who coined the term ecosystem?", answer: "Tansley, in 1935" },
        { prompt: "What is the vertical distribution of species in a forest called?", answer: "Stratification" },
        { prompt: "Define secondary productivity.", answer: "The rate of formation of new organic matter by consumers" },
        { prompt: "Give the unit in which productivity is expressed.", answer: "Mass per unit area per unit time, such as g/m²/day" },
        { prompt: "Name four factors on which primary productivity depends.", answer: "The plant species, environmental factors, availability of nutrients and the photosynthetic capacity of the plants" },
      ],
      traps: [
        {
          title: "Stratification is vertical, zonation horizontal",
          body: "Layers of a forest from canopy to ground are **stratification**. Bands of life along a lake edge or beach are **zonation**.",
        },
        {
          title: "Productivity is a rate",
          body: "Write the unit with time in it: **g/m²/day**. Biomass without \"per unit time\" is standing crop, not productivity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbee-decomposition",
      name: "Decomposition",
      intuition:
        "A fallen leaf does not vanish; it is taken apart in stages. An earthworm chews it into bits, rain washes out what dissolves, microbes digest the rest, a dark spongy humus builds up, and finally the humus too is broken into the minerals plants take up again.",
      definition:
        "Decomposition:\n" +
        "- **Decomposition** is the breakdown of complex organic matter by **decomposers** into inorganic substances like **carbon dioxide, water and nutrients**.\n" +
        "- Its raw material is **detritus**: dead remains of plants and animals, including fecal matter.\n" +
        "- Decomposers, mainly **fungi and bacteria**, meet their energy and nutrient needs by degrading detritus; they are called **saprotrophs** (saprobes).\n\n" +
        "Conditions:\n" +
        "- Decomposition needs **oxygen**. **Temperature** and **soil moisture** are the most important factors.\n" +
        "- A **warm and moist** environment favours it; **low temperature** and **anaerobic** conditions slow it down.\n\n" +
        "Humus:\n" +
        "- **Humus** is a partially decomposed, **dark coloured, amorphous, colloidal** organic substance. It resists microbial action and decomposes **extremely slowly**.\n" +
        "- It improves soil texture, raises the **water holding capacity** of soil, and, being colloidal, is a **reservoir of nutrients**.\n\n" +
        "All the steps act on the detritus at the same time.",
      table: {
        columns: ["Step", "Done by", "What happens"],
        rows: [
          {
            cells: ["1. Fragmentation", "Detritivores such as the earthworm", "Detritus is broken into smaller particles"],
            pyqExampleId: "d95d58cd-e1ed-4918-b5df-b9192af9ece5",
          },
          {
            cells: ["2. Leaching", "Water", "Water-soluble inorganic nutrients percolate into the soil and are precipitated as unavailable salts"],
            pyqExampleId: "bab995ee-aa11-44db-8020-d9a74ab87e7f",
          },
          { cells: ["3. Catabolism", "Bacterial and fungal enzymes", "Detritus is degraded into simpler inorganic substances"] },
          { cells: ["4. Humification", "Microbes in the soil", "Humus, a dark colloidal substance, builds up"] },
          { cells: ["5. Mineralisation", "Some microbes", "Humus is degraded and inorganic nutrients are released"] },
        ],
      },
      pyqExampleId: "970b2fc5-783a-4870-9c26-4691bd54658b",
      selfCheckExample: {
        prompt: "Leaves fall at the same rate in a cold, waterlogged bog and in a warm, moist forest. Where does detritus build up, and why?",
        steps: [
          "Decomposition needs oxygen, warmth and moisture.",
          "A cold, waterlogged bog is low in temperature and oxygen.",
        ],
        answer: "In the bog: low temperature and anaerobic conditions slow decomposition, so detritus accumulates. In the warm, moist forest it decomposes fast.",
      },
      practiceSet: [
        { prompt: "What is detritus?", answer: "Dead remains of plants and animals, including fecal matter" },
        { prompt: "Which step of decomposition is done by earthworms?", answer: "Fragmentation" },
        { prompt: "What are the final products of decomposition?", answer: "Carbon dioxide, water and nutrients (inorganic substances)" },
        { prompt: "Why is humus a reservoir of nutrients?", answer: "It is colloidal, so it holds nutrients and releases them slowly by mineralisation" },
        { prompt: "Name the organisms that meet their energy needs by degrading detritus.", answer: "Saprotrophs (decomposers such as fungi and bacteria)" },
      ],
      traps: [
        {
          title: "Keep the order",
          body: "Fragmentation, leaching, catabolism, humification, mineralisation. The 2025 paper asked for the steps **in correct sequence**.",
        },
        {
          title: "Humification builds, mineralisation releases",
          body: "Humification makes **humus**; mineralisation breaks humus down to **release** inorganic nutrients. Do not swap them.",
        },
        {
          title: "Leaching makes salts unavailable",
          body: "In leaching the nutrients go down into the soil and are **precipitated as unavailable salts**. Writing \"nutrients are released for plants\" describes mineralisation instead.",
        },
      ],
    },
  ],
};
