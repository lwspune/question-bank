import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_GE_ENVIRONMENT_NOTE: SubtopicNote = {
  subtopicName: "Natural and Human Environment",
  title: "Natural and Human Environment",
  oneLineDefinition:
    "Our environment is the natural world of land, water, air and life together with what people build; the papers test its four domains, the rocks and landforms of the land, natural vegetation, and how people live in regions such as the Amazon basin, the Ganga-Brahmaputra basin, the grasslands and Ladakh.",
  whyItMatters:
    "24 questions, all from Paper II, from all eight sittings: two from August 2023, twelve from the four 2024 sittings and ten from the three 2026 sittings. This is the biggest page of the chapter. The papers ask about the lithosphere and the other domains, what an ecosystem is, the three kinds of rock and the rock cycle, landforms made by rivers, waves and wind, types of forest and their trees, and life in the Amazon, the Ganga-Brahmaputra basin, the Prairies and Velds, and Ladakh, the cold desert (four of them on Ladakh alone).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xgeen-domains",
      name: "Environment, its domains and ecosystems",
      intuition:
        "Everything around you is your environment: the ground, the water, the air, every living thing, and the roads and buildings people have added.",
      definition:
        "- The **natural environment** is made of **biotic** (living: plants, animals) and **abiotic** (non-living: land, water, air) conditions on the Earth.\n" +
        "- The **human-made environment** is what people build: buildings, roads, bridges, parks, industries and monuments. The **human environment** is people themselves: the individual, family, community and their activities.\n" +
        "- The Earth has four **domains**. The **lithosphere** is the solid crust, the hard top layer of the Earth, made of **rocks and minerals** and covered by a **thin** layer of soil. Its surface is **irregular**, with mountains, plateaus, plains and valleys. It gives us forests, grasslands for grazing, land for farming and for settlements.\n" +
        "- The **hydrosphere** is all the water: oceans, rivers, lakes, ice and ground water. The **atmosphere** is the thin layer of air round the Earth. The **biosphere** is the narrow zone where land, water and air meet and life exists.\n" +
        "- An **ecosystem** is formed by the **interrelationship of living organisms with each other and with their surroundings**. A pond, a forest and a grassland are ecosystems.\n" +
        "- People change the environment to meet their needs, and a **balance** between the natural and human environment is necessary. **World Environment Day** is on **5 June**.",
      table: {
        columns: ["Domain or term", "What it is"],
        rows: [
          {
            cells: ["Lithosphere", "Rocks and minerals; solid hard crust; thin soil; gives forests, grazing land, farmland, land for settlements"],
            pyqExampleId: "9d97e064-b396-4832-af4d-b4193fea4be0",
            noteAmber: "Paper II, 15 December 2024: 'soft', 'thick layer of soil' and 'regular surface' are the wrong options.",
          },
          {
            cells: ["Hydrosphere, atmosphere, biosphere", "Sources of water; a thin layer of air; the plant and animal kingdom"],
            pyqExampleId: "af12c0e8-1107-4ff6-a3a3-2c3e827e1d5f",
            noteAmber: "Paper II, July 2024: a matching item on all four domains.",
          },
          {
            cells: ["Natural environment", "Biotic and abiotic conditions on the Earth"],
            pyqExampleId: "aeb244b6-e1c8-4ef3-bcfe-e4a8eb123836",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["World Environment Day", "5 June"],
            pyqExampleId: "b7737bf0-9127-4908-aadf-f477de895831",
            noteAmber: "Paper II, 14 December 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Class 7 group studies a village pond: fish, frogs, water plants, the water, the mud at the bottom and the sunlight that falls on it. Is the pond an ecosystem? Why?",
        steps: [
          "It has living things (fish, frogs, plants) and non-living surroundings (water, mud, sunlight).",
          "They depend on one another: the plants need sunlight and water, the fish eat and shelter among the plants.",
        ],
        answer: "Yes. Living things and their surroundings interact, which is what makes an ecosystem",
      },
      practiceSet: [
        { prompt: "Is a flyover part of the natural environment or the human-made environment?", answer: "The human-made environment" },
        { prompt: "Is the soil on the lithosphere a thick layer or a thin layer?", answer: "A thin layer" },
        { prompt: "Which domain is the zone where land, water and air meet to support life?", answer: "The biosphere" },
        { prompt: "Name the two kinds of condition that make up the natural environment.", answer: "Biotic (living) and abiotic (non-living)." },
      ],
      pyqExampleId: "2273e74e-1e8f-479f-937b-bfee91a0482d",
      traps: [
        {
          title: "An ecosystem is a relationship, not a list",
          body: "'All plants, animals and human beings' is only the living part, and 'lithosphere and biosphere' is only a pair of domains. An ecosystem is the interrelationship between organisms and their surroundings.",
        },
        {
          title: "Both true does not mean one explains the other",
          body: "'Humans modify the environment' and 'a balance is necessary' are both true, but the need for balance does not explain why humans modify it. Check the link before choosing 'R explains A'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgeen-landforms",
      name: "Rocks, earthquakes and landforms",
      intuition:
        "Running water, waves and wind are the Earth's sculptors: they wear rock away in one place and drop the pieces in another.",
      definition:
        "- The Earth has three layers: the thin **crust**, the **mantle** below it and the **core** at the centre.\n" +
        "- **Igneous rocks** form when molten **magma** cools and becomes solid (granite inside the Earth, basalt on the surface). They are called **primary rocks**.\n" +
        "- **Sedimentary rocks** form from layers of fragments **deposited by wind and water** and pressed together, such as sandstone.\n" +
        "- **Metamorphic rocks** form when igneous or sedimentary rocks change under **great heat and pressure** (clay into slate, limestone into marble).\n" +
        "- In the **rock cycle** one kind changes into another: igneous rock breaks into fragments that form sedimentary rock; sedimentary rock under heat and pressure becomes metamorphic; metamorphic rock melts into magma, which cools into igneous rock again.\n" +
        "- Some of the oldest rocks, formed about 300 million years after the Earth itself, are in **Western Australia**.\n" +
        "- An **earthquake** sends out three kinds of waves: **P waves** (longitudinal), **S waves** (transverse) and **L waves** (along the surface).\n" +
        "- A **waterfall** forms when a river tumbles at a steep angle over **very hard rock** or down a **steep valley side**.",
      table: {
        columns: ["Landform", "Made by", "Erosion or deposition"],
        rows: [
          {
            cells: ["Waterfall, meander, ox-bow lake", "River", "Erosion (the flood plain and delta are deposition)"],
          },
          {
            cells: ["Sea cave, sea arch, stack", "Sea waves", "Erosion (beaches are deposition)"],
            pyqExampleId: "b9addb36-eaf2-4ec6-859e-9ba8806f5b4f",
            noteAmber: "Paper II, August 2023: the answer is the work of waves.",
          },
          {
            cells: ["Mushroom rock", "Wind, wearing the lower part of a rock more than the top", "Erosion"],
            pyqExampleId: "345a345c-850c-46cd-83d1-c7e9d7c55c10",
            noteAmber: "Paper II, 1 March 2026.",
          },
          { cells: ["Sand dunes, loess", "Wind", "Deposition"] },
          { cells: ["Moraine", "Glacier", "Deposition"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Limestone deep below a mountain range is squeezed and heated for millions of years and turns into marble. Which kind of rock is marble, and what changed it?",
        steps: [
          "Limestone is a sedimentary rock.",
          "A rock that changes form under great heat and pressure becomes a metamorphic rock.",
        ],
        answer: "Marble is a metamorphic rock, formed by great heat and pressure",
      },
      practiceSet: [
        { prompt: "Which rocks are called primary rocks?", answer: "Igneous rocks" },
        { prompt: "Which earthquake waves travel along the Earth's surface?", answer: "L waves" },
        { prompt: "What does a metamorphic rock become when it melts deep inside the Earth?", answer: "Magma" },
        { prompt: "Are sand dunes made by wind erosion or wind deposition?", answer: "Wind deposition" },
      ],
      pyqExampleId: "a3b5b34f-569c-48c1-b588-19acb6bf2c9d",
      traps: [
        {
          title: "Magma cools into igneous rock",
          body: "In a rock-cycle sequence, magma is followed by igneous rock, never by metamorphic or sedimentary rock. The order sedimentary, metamorphic, magma is a correct part of the cycle.",
        },
        {
          title: "P is longitudinal, S is transverse",
          body: "The papers pair the letters with the wave types. P (primary) waves are longitudinal, S (secondary) waves are transverse, and L waves are surface waves.",
        },
        {
          title: "Hard rock makes the fall",
          body: "A waterfall needs very hard rock or a steep valley side. Soft rock and 'flowing between trees' are the distractors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgeen-vegetation",
      name: "Natural vegetation",
      intuition:
        "Rain and heat decide what grows. Plenty of both gives a dense green forest; less rain gives trees that drop their leaves, then grass, then thorny bushes.",
      definition:
        "- **Natural vegetation** grows on its own, without help from people. Its type depends mainly on **temperature and rainfall**.\n" +
        "- **Tropical evergreen (rain) forests** grow near the Equator, where it is hot and wet all year. With no dry season, the trees do not shed their leaves at one time.\n" +
        "- **Tropical deciduous (monsoon) forests** shed their leaves in the **dry season to conserve water**, an adaptation to the climate.\n" +
        "- **Coniferous forests** grow in higher latitudes and on high mountains, with tall softwood trees such as pine, fir and cedar (deodar).\n" +
        "- **Grasslands** grow where there is too little rain for forests: tropical grasslands (savanna) and temperate grasslands (Prairies, Velds, Steppes, Pampas, Downs).\n" +
        "- **Thorny bushes** grow in dry, desert-like regions, with thick, waxy or thorny leaves that lose little water. **Mangroves** grow along coasts and deltas in salty water.",
      table: {
        columns: ["Type", "Where", "Trees"],
        rows: [
          {
            cells: ["Tropical evergreen", "Near the Equator: heavy rain, high temperature", "Rosewood, ebony, mahogany"],
            pyqExampleId: "ebf87003-37cf-4842-9bee-a93123c241dc",
            noteAmber: "Paper II, August 2023: heavy rainfall and high temperature.",
          },
          { cells: ["Tropical deciduous", "Monsoon lands with a dry season", "Sal, teak, neem, shisham"] },
          { cells: ["Coniferous", "Higher latitudes and high mountains", "Pine, fir, cedar (deodar)"] },
          { cells: ["Thorny bushes", "Dry, desert-like regions", "Cactus and thorny scrub"] },
          {
            cells: ["Mangrove", "Coasts and deltas", "Sundari (the Sundarbans)"],
            pyqExampleId: "dd84791a-4ec6-4a40-8c93-0c8201f46def",
            noteAmber: "Paper II, 1 March 2026: only two of the four pairs were correct (mahogany and sundari).",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "On a school trip to a river delta near the sea, students see a forest whose trees stand in salty, muddy water that rises and falls with the tide. Which type of forest is it, and name a tree it is known for in India.",
        steps: [
          "Forests that grow along coasts and deltas in salty water are mangrove forests.",
          "The best-known mangrove forest of India is the Sundarbans, named after the sundari tree.",
        ],
        answer: "A mangrove forest; the sundari tree",
      },
      practiceSet: [
        { prompt: "Name two hardwood trees of the tropical evergreen forest.", answer: "Any two of: rosewood, ebony, mahogany." },
        { prompt: "Is deodar a tree of thorny bushes or of coniferous forests?", answer: "Coniferous forests" },
        { prompt: "In which kind of region do mangrove forests grow?", answer: "Along coasts and deltas, in salty water" },
        { prompt: "What decides the type of natural vegetation of a place?", answer: "Mainly temperature and rainfall" },
      ],
      pyqExampleId: "b0ce606c-672d-40dc-80b3-021ecded1457",
      traps: [
        {
          title: "Rosewood is evergreen, not deciduous",
          body: "Rosewood, ebony and mahogany belong to the tropical evergreen forest. Sal, teak, neem and shisham are the deciduous trees. Deodar belongs to coniferous forests.",
        },
        {
          title: "Shedding leaves is an adaptation",
          body: "Deciduous trees shed leaves BECAUSE the dry season is short of water. The Reason 'to conserve water' correctly explains the Assertion.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgeen-regions",
      name: "Life in different regions",
      intuition:
        "How people farm, travel and earn depends on the land and climate around them. Each region in the book is a case of people fitting their life to their place.",
      definition:
        "- **Amazon basin** (on the Equator, South America): hot and wet all year, dense rainforest. People practise **slash and burn** agriculture; the staple food is **cassava (manioc)**, not rice. Roads are few, so **aircraft and helicopters** are also used to reach places.\n" +
        "- **Ganga-Brahmaputra basin** (India and Bangladesh): **sub-tropical**, with a **monsoon climate** and **varied topography**: mountains, plains and the delta. Rice is the main crop; tropical deciduous trees grow on the plains and mangroves in the delta.\n" +
        "- **Prairies** (North America, Northern Hemisphere): temperate grasslands with **moderate rainfall**, called the **'Granaries of the World'** for their wheat.\n" +
        "- **Velds** (South Africa, Southern Hemisphere): rain comes mainly in summer, winters are dry and droughts can occur; the vegetation cover is **sparse**.\n" +
        "- **Ladakh**, a **cold desert** in the Great Himalayas: very high, so **extremely cold**; it lies in the **rain shadow** of the Himalayas, so rainfall is **very little**. It has **freezing winds and burning hot sunlight**. Several rivers flow through it, the Indus chief among them. It is known as **Little Tibet**, and its people share Tibet's Buddhism, food and language.\n" +
        "- **Tourism in Ladakh**: visits to the **gompas** (Buddhist monasteries), **treks** to meadows and glaciers, and **ceremonies and festivities**. It is rugged mountain country, not a flat plain.",
      table: {
        columns: ["Region", "Where", "What the papers test"],
        rows: [
          {
            cells: ["Amazon basin", "Equator, South America", "Hot and wet all year; slash and burn; cassava; aircraft and helicopters"],
            pyqExampleId: "575a3792-577e-49da-9f59-6fa40b38553b",
            noteAmber: "Paper II, July 2024: 'people mainly grow paddy' is the wrong statement.",
          },
          {
            cells: ["Ganga-Brahmaputra basin", "India and Bangladesh", "Sub-tropical, monsoon climate, varied topography"],
            pyqExampleId: "3c8ba668-cf1e-4869-9096-5703efbd05f9",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Prairies and Velds", "North America; South Africa", "Prairies moderate rain; Velds dry winters and sparse cover"],
            pyqExampleId: "5e22fe47-08cc-40d5-b114-09f1e0f128c6",
            noteAmber: "Paper II, 14 December 2024: the hemispheres were swapped in the wrong statement.",
          },
          {
            cells: ["Ladakh", "Great Himalayas, India", "Cold desert; rivers; little rain; freezing winds and hot sun"],
            pyqExampleId: "a44738f9-53d1-48ed-b688-9a766941fe34",
            noteAmber: "Paper II, July 2024: 'high rainfall' is the wrong statement.",
          },
          {
            cells: ["Little Tibet", "Ladakh", "Not Dharamshala, Bodh Gaya or Arunachal Pradesh"],
            pyqExampleId: "a10e72fb-1a41-4880-a1c4-dfd969dc83b3",
            noteAmber: "Paper II, 8 February 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A family in a village of the Amazon rainforest clears a patch of forest, burns the trees, grows crops for a few years and then moves to a new patch. What is this farming called, and which crop is their staple food?",
        steps: [
          "Clearing and burning a forest patch, farming it and then leaving it is slash and burn (shifting) cultivation.",
          "The staple food of the Amazon basin is cassava (manioc).",
        ],
        answer: "Slash and burn agriculture; cassava is the staple",
      },
      practiceSet: [
        { prompt: "Why does Ladakh get very little rain?", answer: "It lies in the rain shadow of the Himalayas." },
        { prompt: "Which grassland is called the 'Granaries of the World'?", answer: "The Prairies" },
        { prompt: "In which hemisphere are the Velds?", answer: "The Southern Hemisphere" },
        { prompt: "What kind of climate does the Ganga-Brahmaputra basin have?", answer: "A monsoon climate (sub-tropical)" },
      ],
      pyqExampleId: "aa7f02b5-a236-45da-ba43-d49644063f40",
      traps: [
        {
          title: "Ladakh is cold and dry, not rainy and flat",
          body: "'High rainfall' and 'a flat plain area' are the false statements about Ladakh. It is a high, rugged cold desert in a rain shadow.",
        },
        {
          title: "Prairies north, Velds south",
          body: "The Prairies are in North America (Northern Hemisphere) and the Velds in South Africa (Southern Hemisphere). A statement that swaps them is wrong.",
        },
        {
          title: "Amazon people do not mainly grow paddy",
          body: "Rice is the main crop of the Ganga-Brahmaputra basin. In the Amazon basin the staple is cassava.",
        },
      ],
    },
  ],
};
