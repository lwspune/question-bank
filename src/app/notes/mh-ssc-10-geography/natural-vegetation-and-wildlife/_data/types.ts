import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_NV_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Natural Vegetation",
  title: "Types of Natural Vegetation: Forests and Grasslands of Brazil and India",
  oneLineDefinition:
    "Rainfall decides vegetation: Brazil runs from equatorial evergreen forest in the Amazon to thorny Caatinga, savanna, the Pantanal and the Pampas, while India has evergreen, deciduous, thorny, coastal and Himalayan forests.",
  whyItMatters:
    "Thirty questions, twenty-one of them from board papers, the busiest page of the chapter. The board asks map marking on Brazil almost every year (the Pampas in 2020, 2024 and 2025, thorny shrubs or the Caatinga in 2020, 2024, 2025 and 2026), map reading on the forest and wildlife map (2022 and 2026), the name 'lungs of the world' (2025 and 2026), matching trees to forests (2025 and 2026), the odd one out among Brazil's forests (2020), and reasons on deciduous forests (2022, 2024) and Himalayan vegetation (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssynv-brazil-veg",
      name: "Brazil's vegetation and the lungs of the world",
      intuition:
        "Where rain falls all year, trees never need to rest, so the forest stays green and thick. Move away from the equator, the rain comes only in some months, and the forest thins into grass and thorny shrubs.",
      definition:
        "- In Brazil, rainfall varies due to **physiography**. In most parts of the **equatorial region** it **rains throughout the year**. Moving away from the equator, the **number of rainy days and the amount of rainfall reduce**, and this affects the life cycle of the vegetation.\n" +
        "- **Evergreen forests** are found where it rains throughout the year. Where rain falls only in certain seasons, the **density of vegetation reduces**: grasses, short shrubs and thorny vegetation are found instead.\n" +
        "- Brazil has the **largest number of vegetation species** in the world: evergreen, semi-evergreen, arid and others. Trees include **Pau Brasil, rubber, mahogany, rosewood** and a variety of **orchids**.\n" +
        "- The **evergreen rainforests** release a large amount of **oxygen**, which helps to reduce **carbon dioxide** levels. So they are rightly called the **'lungs of the world'**.\n\n" +
        "The book's north to south cross profile of Brazil shows **tropical forests** on the Guyana Highlands, **equatorial forests** in the Amazon Basin, **deciduous forests** further south and **temperate forests** near the southern end.",
      table: {
        columns: ["Point", "Fact from the book"],
        rows: [
          { cells: ["Where evergreen forests grow", "Where it rains throughout the year (the equatorial north)"] },
          { cells: ["Away from the equator", "Fewer rainy days, less rain, thinner vegetation: grasses, shrubs, thorny plants"] },
          { cells: ["Trees of Brazil", "Pau Brasil, rubber, mahogany, rosewood and orchids"] },
          { cells: ["Why 'lungs of the world'", "The evergreen rainforests release much oxygen and help reduce carbon dioxide"], pyqExampleId: "8534876b-dd76-480f-a928-a3786bb8480e", noteAmber: "Board 2025 asked what the evergreen rainforests of Brazil are called." },
          { cells: ["Forest type that releases much oxygen", "Evergreen rain forest"], pyqExampleId: "4ed574ea-9a7b-41f8-b02e-e757a3865684", noteAmber: "Board 2026 asked this as a fill in the blank." },
          { cells: ["Not found in Brazil", "Himalayan forests"], pyqExampleId: "4d7d0560-1d61-41a7-bc39-08610f2b0b7e", noteAmber: "Board 2020 asked the odd one out among Brazil's forest types." },
        ],
      },
      pyqExampleId: "4ed574ea-9a7b-41f8-b02e-e757a3865684",
      selfCheckExample: {
        prompt: "Why is the northern part of Brazil covered by dense forests?",
        steps: [
          "The equator passes through the north, and in most of the equatorial region it rains throughout the year.",
          "Evergreen forests are found where it rains throughout the year, so the forest there is dense.",
        ],
        answer: "Because it rains throughout the year in the equatorial north, which supports dense evergreen forests.",
      },
      practiceSet: [
        { prompt: "Name four trees found in Brazil.", answer: "Any four: Pau Brasil, rubber, mahogany, rosewood (and orchids)" },
        { prompt: "What happens to vegetation in Brazil where rain falls only in certain seasons?", answer: "Its density reduces; grasses, short shrubs and thorny vegetation grow instead of forests" },
        { prompt: "Which country has the largest number of vegetation species in the world?", answer: "Brazil" },
      ],
      traps: [
        {
          title: "Lungs of the world, with the reason",
          body: "Name the **evergreen rainforests** and give the reason: they release a large amount of **oxygen** and help reduce **carbon dioxide**. The name alone is half an answer in a reason item.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssynv-brazil-map",
      name: "The forest and wildlife map of Brazil",
      intuition:
        "The board hands you an outline of Brazil and asks you to place its grasslands and shrublands. Fix four places in your head and the question is easy: the Amazon in the north, the Caatinga in the north-east, the Pantanal in the south-west, the Pampas at the southern tip.",
      definition:
        "The book's map **'Brazil: Forest and Wildlife'** has six kinds of vegetation in its index: **Equatorial Forests, Tropical Grasslands, Swampy Lands, Hot Deciduous Forests, Thorny Shrubs** and **Temperate Grasslands**.\n" +
        "- **Equatorial forests** cover the **Amazon river basin** in the north and north-west.\n" +
        "- **Thorny shrubs**, labelled **Caatinga**, lie in the **north-east**, near the Sao Francisco river.\n" +
        "- **Tropical grasslands**, labelled **Savanna**, spread over central Brazil.\n" +
        "- **Swampy lands**, labelled **Pantanal**, lie in the south-west, along the Paraguay river.\n" +
        "- **Temperate grasslands**, labelled **Pampas**, lie in the **southernmost part** of Brazil.\n\n" +
        "**Marking on an outline map:** shade the region, write its name, and draw the same shading in the **index**. Describe it in words by its direction in Brazil and the river or ocean beside it.",
      table: {
        columns: ["Vegetation (map index)", "Name on the map", "Where in Brazil"],
        rows: [
          { cells: ["Equatorial Forests", "Amazon River Basin", "North and north-west"] },
          { cells: ["Thorny Shrubs", "Caatinga", "North-east, near the Sao Francisco river"] },
          { cells: ["Tropical Grasslands", "Savanna", "Central Brazil"] },
          { cells: ["Swampy Lands", "Pantanal", "South-west, along the Paraguay river"] },
          { cells: ["Temperate Grasslands", "Pampas", "Southernmost part"], pyqExampleId: "0e51880d-2f0c-413d-9256-795e9c94b388", noteAmber: "Board 2022 and 2026 asked to name it; 2020, 2024 and 2025 asked to mark it." },
        ],
      },
      pyqExampleId: "0e51880d-2f0c-413d-9256-795e9c94b388",
      selfCheckExample: {
        prompt: "On the book's vegetation map of Brazil, which vegetation covers the north-eastern part, and what is it called there?",
        steps: [
          "The north-east is shaded as thorny shrubs.",
          "The map labels that region Caatinga.",
        ],
        answer: "Thorny shrubs, labelled Caatinga.",
      },
      practiceSet: [
        { prompt: "Which vegetation covers the Amazon river basin?", answer: "Equatorial forests" },
        { prompt: "What are the swampy lands of south-western Brazil called on the map?", answer: "The Pantanal" },
        { prompt: "What does the label Savanna mark on the map?", answer: "Tropical grasslands of central Brazil" },
      ],
      traps: [
        {
          title: "Index or no marks",
          body: "A shaded region with no **index** entry earns little. Write the name on the map **and** draw its shading in the index.",
        },
        {
          title: "Pampas south, Caatinga north-east",
          body: "The **Pampas** are temperate grasslands at the **southern tip**; the **Caatinga** is the thorny shrub land of the **north-east**. Swapping them is the commonest map error.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssynv-india-types",
      name: "Forest types of India by rainfall",
      intuition:
        "In India the amount of rain sorts the forests. Lots of rain all year gives tall evergreen trees; a dry season makes trees drop their leaves; very little rain leaves only thorny shrubs; salty coasts grow mangroves.",
      definition:
        "- **Evergreen forests:** average rainfall **more than 2000 mm** with abundant sunlight. Leaves broad and green; trees have **hardwood, heavy and durable**. E.g. **mahogany, rosewood, rubber**; many creepers. **Highest biodiversity** is found here.\n" +
        "- **Deciduous forests:** rainfall **1000 mm to 2000 mm**. In dry seasons the trees **shed their leaves** so that water is not lost due to evaporation. E.g. **teak, bamboo, banyan, peepal**.\n" +
        "- **Thorny and shrub-type vegetation:** rainfall **less than 500 mm** and long dry summers. **Leaves are small**. E.g. **catechu, acacia, khejadi**, and cactus like **aloe vera and agave**.\n" +
        "- **Coastal vegetation:** in **swampy areas, estuaries and lagoons** near coasts, with **saline soils** and moist climate. Called **mangroves** or **Sunderbans** in India. The wood is **oily, light and durable**.\n" +
        "- **Himalayan forests:** three types by altitude (taught next).",
      table: {
        columns: ["Forest type", "Rainfall or setting", "Trees from the book"],
        rows: [
          { cells: ["Evergreen", "More than 2000 mm, abundant sunlight", "Mahogany, rosewood, rubber"], pyqExampleId: "ea88d710-d251-4000-a8bf-bcd4a12b0ddc", noteAmber: "Board 2026 asked to match evergreen forests (rubber)." },
          { cells: ["Deciduous", "1000 mm to 2000 mm", "Teak, bamboo, banyan, peepal"], pyqExampleId: "57c388ff-6990-498a-b2d5-ce27cb181110", noteAmber: "Board 2025 asked to match deciduous forests (teak)." },
          { cells: ["Thorny and shrub-type", "Less than 500 mm, long dry summers", "Catechu, acacia, khejadi, aloe vera, agave"] },
          { cells: ["Coastal (mangroves)", "Swamps, estuaries, lagoons with saline soil", "Sundar trees (Sunderbans)"] },
          { cells: ["Himalayan", "By altitude", "Pine, deodar, fir; sal at the foothills"] },
        ],
      },
      pyqExampleId: "ea88d710-d251-4000-a8bf-bcd4a12b0ddc",
      selfCheckExample: {
        prompt: "Why do the trees of India's deciduous forests shed their leaves?",
        steps: [
          "Deciduous forests grow where rainfall is 1000 mm to 2000 mm, with a dry season.",
          "In dry seasons the trees shed their leaves so that water is not lost due to evaporation.",
        ],
        answer: "So that water is not lost due to evaporation in the dry season.",
      },
      practiceSet: [
        { prompt: "Match: thorny and bush-type vegetation with one tree from teak, khejadi, pine.", answer: "Khejadi" },
        { prompt: "What kind of soil do coastal forests grow in?", answer: "Saline soil, in swampy areas, estuaries and lagoons" },
        { prompt: "Which forest type of India has the highest biodiversity?", answer: "Evergreen forests" },
        { prompt: "Describe the wood of mangrove trees.", answer: "Oily, light and durable" },
      ],
      traps: [
        {
          title: "Quote the rainfall in mm",
          body: "The book gives the limits in millimetres: evergreen above **2000 mm**, deciduous **1000 to 2000 mm**, thorny below **500 mm**. Use these figures in a reason.",
        },
        {
          title: "Orchids belong to Brazil's list",
          body: "In the book, **orchids** are named among Brazil's flora, while deodar and banyan are Indian trees. That is why orchid is the odd one out in the exercise on the flora of India.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssynv-himalayan",
      name: "Himalayan forests and altitude",
      intuition:
        "Climb a Himalayan slope and the forest changes as it gets colder: mixed trees at the bottom, cone-bearing trees in the middle, and near the top only plants that can flower in a short season.",
      definition:
        "In the Indian Himalayas, **three types of forests** are found according to the **altitude**:\n" +
        "- **Highest altitude:** **seasonally flowering trees**.\n" +
        "- **Medium altitude:** **coniferous trees** like **pine, deodar and fir**.\n" +
        "- **Foothills:** **mixed forests**, with both coniferous and deciduous trees. Here the proportion of **sal** trees is higher.\n\n" +
        "The book's forest map of India marks the snow-capped north-west as **cold desert**, and its wildlife section places snow leopards and yaks in the **snow-capped regions**. So at the highest altitudes, vegetation is scarce and only seasonally flowering plants grow.",
      table: {
        columns: ["Altitude in the Himalayas", "Vegetation"],
        rows: [
          { cells: ["Highest (snow-capped)", "Seasonally flowering trees; vegetation scarce"], pyqExampleId: "94850a2f-e6c0-4e9c-aa14-87b4ff5283fb" },
          { cells: ["Medium", "Coniferous trees: pine, deodar, fir"] },
          { cells: ["Foothills", "Mixed coniferous and deciduous forests, more sal"] },
        ],
      },
      pyqExampleId: "94850a2f-e6c0-4e9c-aa14-87b4ff5283fb",
      selfCheckExample: {
        prompt: "Which tree is found in a higher proportion in the mixed forests at the foothills of the Himalayas?",
        steps: [
          "The foothills carry mixed forests of coniferous and deciduous trees.",
          "The book says the proportion of sal trees is higher there.",
        ],
        answer: "Sal.",
      },
      practiceSet: [
        { prompt: "Name three coniferous trees of the medium altitudes of the Himalayas.", answer: "Pine, deodar and fir" },
        { prompt: "What kind of trees are found at the highest altitudes of the Himalayas?", answer: "Seasonally flowering trees" },
        { prompt: "On what basis are the three types of Himalayan forests separated?", answer: "Altitude" },
      ],
      traps: [
        {
          title: "Top, middle, bottom in the right order",
          body: "Seasonally flowering trees are at the **top**, conifers (pine, deodar, fir) in the **middle**, and mixed forests with sal at the **foothills**. Placing sal high up reverses the book.",
        },
      ],
    },
  ],
};
