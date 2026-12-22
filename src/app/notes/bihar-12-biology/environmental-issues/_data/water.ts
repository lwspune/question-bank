import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EI_WATER_NOTE: SubtopicNote = {
  subtopicName: "Water Pollution and Its Control",
  title: "Water Pollution and Its Control",
  oneLineDefinition:
    "Sewage and industrial waste load water with organic matter, nutrients, germs and toxic chemicals, which raise the BOD, cause algal blooms and build up along food chains; ground water is also drawn faster than rain refills it.",
  whyItMatters:
    "2 Bihar Board questions, both from the 2025 paper: two harmful effects of sewage (a 2-mark answer) and a 5-mark long answer on ground water, its depletion and its remedies. Know BOD, algal blooms, eutrophication and biomagnification by name.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbei-sewage",
      name: "Sewage, BOD and algal blooms",
      intuition:
        "Sewage is food for microbes. A river full of feeding microbes runs short of oxygen, and its fish suffocate.",
      definition:
        "- India passed the **Water (Prevention and Control of Pollution) Act in 1974** to protect its water.\n" +
        "- **Domestic sewage** is about **99.9 per cent water**. The 0.1 per cent impurity holds suspended solids (sand, silt, clay), colloidal matter (faecal matter, bacteria, cloth and paper fibres) and dissolved matter (nitrate, ammonia, phosphate, sodium, calcium).\n" +
        "- **BOD (biochemical oxygen demand)** measures the biodegradable organic matter in water. More organic matter means microbes need more oxygen to break it down, so the BOD is higher.\n" +
        "- Where sewage enters a river, microbes decomposing it use up the **dissolved oxygen**. Dissolved oxygen falls sharply downstream, and **fish and other aquatic animals die**.\n" +
        "- The nutrients in sewage cause an **algal bloom**: too many free-floating algae, which colour the water, spoil its quality and kill fish. Some bloom algae are toxic to people and animals.\n" +
        "- **Water hyacinth (Eichhornia crassipes)**, the world's most troublesome aquatic weed, called the **'Terror of Bengal'**, also grows fast on these nutrients and chokes ponds and rivers.\n" +
        "- **Pathogens** in sewage spread **dysentery, typhoid, jaundice and cholera**.\n" +
        "- **Eutrophication** is the natural ageing of a lake as nutrients build up in it. Sewage and fertiliser run-off speed it up (**cultural or accelerated eutrophication**), and the lake fills with plants and finally becomes land.\n" +
        "- **Treatment that uses nature:** the town of **Arcata in California** treats its sewage by settling, filtering and chlorine, then passes it through **six connected marshes** where bacteria, algae, fungi and plants clean it further. **Ecological sanitation** (composting 'EcoSan' toilets, used in parts of Kerala and Sri Lanka) turns human waste into manure without using water.",
      table: {
        columns: ["What sewage carries", "Harm it does"],
        rows: [
          {
            cells: ["Organic matter", "Microbes use up the dissolved oxygen; the BOD rises and fish die"],
            noteAmber: "Board 2025 asked two harmful effects of sewage.",
          },
          { cells: ["Nitrates and phosphates", "Algal bloom, water hyacinth and eutrophication"] },
          { cells: ["Pathogens", "Dysentery, typhoid, jaundice and cholera"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Water is tested just above a town's sewage outlet and just below it. Which sample has the higher BOD, which has more dissolved oxygen, and why?",
        steps: [
          "Below the outlet the water carries sewage, which is rich in organic matter.",
          "Microbes decomposing that matter use up oxygen.",
          "So the BOD is higher and the dissolved oxygen lower below the outlet.",
        ],
        answer: "Below the outlet has the higher BOD; above the outlet has more dissolved oxygen",
      },
      practiceSet: [
        {
          prompt: "Why is water hyacinth called the 'Terror of Bengal'?",
          answer: "It grows fast on nutrient-rich water and chokes ponds and rivers; it is the world's most troublesome aquatic weed.",
        },
        {
          prompt: "What is cultural eutrophication?",
          answer: "The fast ageing of a lake caused by nutrients from sewage and fertiliser run-off.",
        },
        {
          prompt: "Name three diseases spread by the pathogens in sewage.",
          answer: "Any three of dysentery, typhoid, jaundice and cholera",
        },
      ],
      pyqExampleId: "772fb2e2-100f-4677-bd0a-7c54bde07335",
      traps: [
        {
          title: "High BOD means dirty water",
          body: "A high BOD means much organic matter and little dissolved oxygen left. Writing that a high BOD shows clean water loses the mark.",
        },
        {
          title: "Two effects means two points",
          body: "For 'two harmful effects', write two numbered points, each with its result: loss of dissolved oxygen that kills fish, and the spread of diseases such as cholera. One long sentence earns one mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbei-biomag",
      name: "Biomagnification of DDT and mercury",
      intuition:
        "Each animal eats many of the ones below it and keeps the poison it cannot get rid of, so the poison piles up at the top of the food chain.",
      definition:
        "- **Biomagnification** is the increase in the concentration of a toxic substance at each higher trophic level. It happens because the toxin **cannot be broken down or excreted**, so it passes up the food chain and collects.\n" +
        "- **Mercury** and **DDT** are the standard examples in water.\n" +
        "- The textbook's DDT chain: water 0.003 ppb, zooplankton 0.04 ppm, small fish 0.5 ppm, large fish 2 ppm, fish-eating birds 25 ppm.\n" +
        "- High DDT **disturbs calcium metabolism** in birds: egg shells become thin, eggs break too early, and bird numbers fall.",
      formula: {
        label: "Magnification factor",
        latex:
          "\\(\\text{Magnification factor} = \\dfrac{\\text{concentration in the organism}}{\\text{concentration in the water}}\\)",
        symbols: [
          { symbol: "\\(\\text{ppm}\\)", meaning: "parts per million" },
          { symbol: "\\(\\text{ppb}\\)", meaning: "parts per billion; 1 ppm is 1000 ppb" },
        ],
      },
      authoredExample: {
        prompt:
          "Mercury in a lake measures 0.002 ppm. A heron that eats the lake's fish carries 10 ppm of mercury. By what factor has the mercury been magnified?",
        steps: [
          "Given: concentration in the water = 0.002 ppm; concentration in the heron = 10 ppm.",
          "Formula: magnification factor = concentration in the organism divided by concentration in the water.",
          "Substitution: \\(\\dfrac{10}{0.002} = 5000\\).",
          "The mercury in the heron is 5000 times as concentrated as in the water.",
        ],
        answer: "5000 times",
      },
      selfCheckExample: {
        prompt:
          "In the textbook's DDT chain, small fish carry 0.5 ppm and fish-eating birds 25 ppm. How many times as concentrated is the DDT in the birds as in the small fish?",
        steps: [
          "Both values are in ppm, so divide directly.",
          "\\(\\dfrac{25}{0.5} = 50\\).",
        ],
        answer: "50 times",
      },
      practiceSet: [
        {
          prompt: "A pesticide measures 0.01 ppm in pond water and 4 ppm in a frog. Find the magnification factor.",
          answer: "\\(\\dfrac{4}{0.01} = 400\\)",
        },
        {
          prompt: "How does a high level of DDT harm fish-eating birds?",
          answer: "It disturbs calcium metabolism: egg shells become thin and break early, and bird numbers fall.",
        },
        {
          prompt: "Give the term for the rise in a toxin's concentration at each higher trophic level.",
          answer: "Biomagnification",
        },
      ],
      traps: [
        {
          title: "ppb is not ppm",
          body: "In the DDT chain the water value is in ppb (parts per billion) and the animals are in ppm (parts per million). Since 1 ppm is 1000 ppb, convert to one unit before you divide.",
        },
        {
          title: "Only a toxin the body keeps magnifies",
          body: "Biomagnification needs a substance that is not broken down or excreted, such as DDT or mercury. Do not give a nutrient such as nitrate as the example.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbei-groundwater",
      name: "Ground water: depletion and remedies",
      intuition:
        "Ground water is a savings account filled by the rain. Draw out more each year than the rain puts back, and the account runs dry.",
      definition:
        "- **Ground water** is rain and surface water that seeps down and is stored below the ground in the pores of soil and the cracks of rocks. A water-bearing layer of soil or rock is an **aquifer**, and the top of the soaked zone is the **water table**. It is drawn through wells, tube-wells and hand pumps.\n" +
        "- **Depletion** means the water table falls because water is drawn out faster than rain **recharges** it.\n" +
        "- **Causes:** heavy pumping for irrigation, industry and a growing population; deforestation and the covering of land with concrete and roads, so rain runs off instead of soaking in; water-hungry crops such as rice and sugarcane grown in dry areas; low or irregular rainfall.\n" +
        "- **Remedies:** **rain water harvesting** (collect roof water and fill recharge pits, ponds and check dams); afforestation and the protection of wetlands; **drip and sprinkler irrigation** and crops that need less water; controlled use of tube-wells and reuse of treated waste water.\n" +
        "- Ground water depletion is not a section of the older NCERT chapter. Bihar set it as a 5-mark answer in 2025, so learn the standard causes and remedies above.",
      table: {
        columns: ["Cause of depletion", "Remedy that answers it"],
        rows: [
          {
            cells: ["Over-pumping by tube-wells", "Controlled use of tube-wells; reuse of treated waste water"],
            noteAmber: "Board 2025 asked ground water, its depletion and its remedies (1 + 2 + 2 marks).",
          },
          { cells: ["Concrete and deforestation stop rain soaking in", "Rain water harvesting, recharge pits and afforestation"] },
          { cells: ["Flood irrigation of water-hungry crops", "Drip and sprinkler irrigation; crops that need less water"] },
          { cells: ["Low or irregular rainfall", "Ponds and check dams that hold each monsoon's water"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Explain how rooftop rain water harvesting raises the water level in a house's tube-well.",
        steps: [
          "Rain falling on the roof is led by pipes to a filter that removes leaves and dirt.",
          "The filtered water goes into a recharge pit or an old well.",
          "From there it seeps into the aquifer instead of running off into the drain.",
          "The aquifer is recharged, so the water table near the tube-well rises.",
        ],
        answer: "Roof water is filtered into a recharge pit, seeps into the aquifer and raises the water table",
      },
      practiceSet: [
        {
          prompt: "What is an aquifer?",
          answer: "A layer of soil or rock below the ground that holds water and lets it flow to wells.",
        },
        {
          prompt: "Why does covering a town with concrete lower its water table?",
          answer: "Rain runs off the concrete instead of soaking into the soil, so the ground water is not recharged.",
        },
        {
          prompt: "Name two irrigation methods that save ground water.",
          answer: "Drip irrigation and sprinkler irrigation",
        },
      ],
      pyqExampleId: "4f6480be-24b8-4476-992c-be2061dbf1eb",
      traps: [
        {
          title: "Split the answer the way the marks are split",
          body: "A (1 + 2 + 2) question wants a definition, then causes, then remedies, each under its own heading. Give at least two points in each 2-mark part.",
        },
        {
          title: "Depletion is about quantity",
          body: "Ground water depletion is a fall in the water table. Arsenic or fluoride in ground water is pollution, a matter of quality: do not mix the two in a depletion answer.",
        },
      ],
    },
  ],
};
