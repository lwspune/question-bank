import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GCL_CLIMATE_NOTE: SubtopicNote = {
  subtopicName: "Air Pressure, Monsoon and Koeppen Climates",
  title: "Air Pressure, Monsoon and Koeppen Climates",
  oneLineDefinition:
    "How uneven heating sets air pressure, how pressure differences drive the planetary winds, the monsoon and cyclones, and how Koeppen's letter codes name the climate that results.",
  whyItMatters:
    "Seven questions in the bank: two from the May shifts and five from the June shifts, five EASY and two MODERATE. Three ask about pressure and winds, one about tropical cyclones and three about Koeppen climate types, and both MODERATE questions are Koeppen matches. Each needs one clear fact, and the wrong options are usually a real fact from the wrong belt or the wrong climate.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugclcl-pressure",
      name: "What controls air pressure, and the pressure belts",
      intuition:
        "Air has weight, and that weight pressing down is air pressure. Warm air spreads out and rises, so less of it presses on the ground: the pressure falls. Cold air shrinks and sinks, so the pressure rises. " +
        "Wind is just air sliding from where the pressure is high to where it is low, the way water runs downhill.",
      definition:
        "**What sets the pressure at a place:**\n" +
        "- **Height**: pressure falls as you go up, by about **1 mb for every 10 m** in the lower atmosphere. The average at sea level is about **1013 mb**.\n" +
        "- **Air temperature**: heated air expands and rises, giving **low pressure**; cooled air sinks, giving **high pressure**.\n" +
        "- **The Earth's rotation**: it pushes moving air aside and helps pile air up near 30° and draw it away near 60°.\n" +
        "- **Water vapour**: moist air is **lighter** than dry air, so humid air gives slightly lower pressure.\n" +
        "Lines on a map joining places of equal pressure are **isobars**.\n" +
        "**How wind moves:** wind blows from **high to low pressure**. The **Coriolis force** turns it to the **right in the Northern Hemisphere** and to the **left in the Southern Hemisphere**; it is **zero at the equator** and greatest at the poles.\n" +
        "**The planetary winds** blow out of the high belts into the low belts:\n" +
        "- **Trade winds**: from the subtropical highs to the equatorial low (north-east trades north of the equator, south-east trades south of it).\n" +
        "- **Westerlies**: from the subtropical highs towards the subpolar lows.\n" +
        "- **Polar easterlies**: from the polar highs towards the subpolar lows.",
      table: {
        columns: ["Belt", "Latitude", "Pressure", "What happens there"],
        rows: [
          { cells: ["Equatorial low (ITCZ, doldrums)", "Near the equator", "Low", "Strong heating makes air rise; the two trade winds meet and bring heavy rain"], pyqExampleId: "252fc476-b419-4a02-a9e0-c18afd299157" },
          { cells: ["Subtropical high (horse latitudes)", "About 30° north and south", "High", "Air that rose at the equator sinks; calm, dry and clear"] },
          { cells: ["Subpolar low", "About 60° north and south", "Low", "Westerlies and polar easterlies meet and the air rises"] },
          { cells: ["Polar high", "Near the poles", "High", "Very cold, heavy air sinks and spreads outwards"] },
        ],
      },
      pyqExampleId: "252fc476-b419-4a02-a9e0-c18afd299157",
      selfCheckExample: {
        prompt: "A sailing ship near 30° north finds calm air that is sinking and dry. Which pressure belt is the ship in, and which wind blows out of this belt towards the equator?",
        steps: [
          "Sinking air at about 30° is the mark of the subtropical high, the horse latitudes.",
          "Air flows out of a high towards a low. The low on the equator side is the equatorial low, and north of the equator the wind that blows there is the north-east trade wind.",
        ],
        answer: "The subtropical high; the north-east trade winds blow from it towards the equator.",
      },
      practiceSet: [
        { prompt: "Does wind blow from high pressure to low pressure, or from low pressure to high pressure?", answer: "From high pressure to low pressure" },
        { prompt: "In which direction does the Coriolis force turn winds in the Northern Hemisphere?", answer: "To the right" },
        { prompt: "Which planetary winds blow from the subtropical highs towards the subpolar lows?", answer: "The westerlies" },
        { prompt: "Is humid air lighter or heavier than dry air at the same temperature?", answer: "Lighter, so it gives lower pressure" },
        { prompt: "What are lines on a weather map that join places of equal air pressure called?", answer: "Isobars" },
      ],
      traps: [
        {
          title: "Hot air gives low pressure, not high",
          body: "Heated air **expands and rises**, so the pressure at the ground **falls**. That is why the hot equator has a **low** pressure belt and the cold poles have **high** pressure.",
        },
        {
          title: "Two belts are made by motion, not by heat",
          body: "The **equatorial low** and the **polar highs** come from temperature. The **subtropical highs** and the **subpolar lows** come mainly from the **Earth's rotation** and the way air rises and sinks, not from local heating.",
        },
        {
          title: "Only air conditions change air pressure",
          body: "The pressure across a map depends on **air temperature, the Earth's rotation and water vapour** (and on height). Properties of the sea or the land below, such as **ocean salinity**, do not change it.",
        },
        {
          title: "No Coriolis turn at the equator",
          body: "The Coriolis force is **zero at the equator** and **strongest at the poles**. It turns winds **right** in the north and **left** in the south.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugclcl-monsoon",
      name: "Land and sea heating, the monsoon and cyclones",
      intuition:
        "Put a pot of soil and a pot of water in the sun: the soil warms up quickly and cools quickly, while the water changes slowly. " +
        "On a coast that gap makes a breeze every day. Across a whole subcontinent and a season it makes the monsoon. And over a very warm sea, rising moist air can feed itself into a spinning storm.",
      definition:
        "**Differential heating:** land heats up and cools down **faster than water**. Warm land gets **low pressure**, the cooler sea keeps **higher pressure**, and wind blows from sea to land. When the land is colder the flow reverses.\n" +
        "- **Sea breeze** by day (sea to land) and **land breeze** by night (land to sea) are the daily, small version.\n" +
        "- **South-west monsoon** (summer): the hot land of north-west India forms a low, so moist winds blow in from the Indian Ocean and bring most of India's yearly rain. The **Himalayas** help by holding the moisture in and keeping out cold winds, but they do **not** create the pressure difference.\n" +
        "- **North-east monsoon** (winter): the cold land holds higher pressure and the winds blow out to sea. They are mostly dry, but after crossing the Bay of Bengal they bring winter rain to the **Tamil Nadu coast**.\n" +
        "**Tropical cyclones** are intense **low-pressure** storms over **warm tropical seas** with surface water above about **27 °C**. They draw their energy from the **latent heat** given off when water vapour condenses, they need the **Coriolis force** to start spinning, and they **weaken over land**, where the moisture supply stops. The calm centre is the **eye**. They spin **anticlockwise** in the Northern Hemisphere and clockwise in the Southern.\n" +
        "Local names: **cyclones** in the Indian Ocean, **hurricanes** in the Atlantic, **typhoons** in the western Pacific, **willy-willies** in north-western Australia.\n" +
        "**Temperate cyclones** form in the mid-latitudes where warm and cold air masses meet along **fronts**. Tropical cyclones have **no fronts**.",
      table: {
        columns: ["System", "Where and when", "What drives it", "Key fact"],
        rows: [
          { cells: ["Sea breeze", "Coasts, by day", "Land heats faster than the sea", "Blows from the sea to the land"] },
          { cells: ["Land breeze", "Coasts, at night", "Land cools faster than the sea", "Blows from the land to the sea"] },
          { cells: ["South-west monsoon", "India, June to September", "Low pressure over the hot land, higher pressure over the sea", "Brings most of India's rain"], pyqExampleId: "69cbe158-cab3-4e17-a4b6-b46b856bfd0d" },
          { cells: ["North-east monsoon", "India, winter", "Higher pressure over the cold land", "Mostly dry, but rains on the Tamil Nadu coast"] },
          { cells: ["Tropical cyclone", "Warm tropical seas above about 27 °C", "Latent heat of condensing water vapour", "No fronts; weakens after reaching land"], pyqExampleId: "1ac7660d-6fbf-44ce-aad7-ddd037a73481" },
          { cells: ["Temperate cyclone", "Mid-latitudes", "Warm and cold air masses meeting", "Built around warm and cold fronts"] },
        ],
      },
      pyqExampleId: "69cbe158-cab3-4e17-a4b6-b46b856bfd0d",
      selfCheckExample: {
        prompt: "In January the land of northern India is much colder than the Bay of Bengal. Over which is the air pressure higher, and in which direction does the wind blow between them?",
        steps: [
          "Cold air sinks, so the colder surface has the higher pressure: here the land.",
          "Wind runs from high to low pressure, so it blows from the land out to the sea. This is the north-east, or winter, monsoon.",
        ],
        answer: "Pressure is higher over the land, so the wind blows from the land towards the sea.",
      },
      practiceSet: [
        { prompt: "Which heats up faster in sunlight, land or water?", answer: "Land" },
        { prompt: "Which monsoon brings winter rain to the Tamil Nadu coast?", answer: "The north-east monsoon" },
        { prompt: "Above roughly what sea-surface temperature do tropical cyclones form?", answer: "About 27 °C" },
        { prompt: "What is a tropical cyclone called in the western Pacific Ocean?", answer: "A typhoon" },
        { prompt: "What is the calm, clear centre of a tropical cyclone called?", answer: "The eye" },
      ],
      traps: [
        {
          title: "The Himalayas shape the monsoon, they do not start it",
          body: "The pressure difference that starts the summer monsoon comes from **land heating faster than the sea**. The Himalayas only help: they trap the moist air and block cold winds from Central Asia.",
        },
        {
          title: "Fronts belong to temperate cyclones",
          body: "A **temperate cyclone** forms where warm and cold air meet along **fronts**. A **tropical cyclone** has **no fronts**: it grows from a low-pressure area over warm sea water.",
        },
        {
          title: "Land kills a tropical cyclone",
          body: "A tropical cyclone lives on moisture from a **warm sea**. Once it moves over **land**, or over cold water, its supply of latent heat stops and it **weakens**.",
        },
        {
          title: "Sea breeze by day, land breeze by night",
          body: "By **day** the land is hotter, so the breeze comes **from the sea**. At **night** the land is cooler, so the breeze blows **towards the sea**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrugclcl-codes",
      name: "Reading a Koeppen climate code letter by letter",
      intuition:
        "A Koeppen code is like a short address. The first capital letter tells you the big family of climates, the second tells you when the rain comes, and the third tells you how hot it gets. " +
        "Read the letters in order and you can describe a climate you have never studied.",
      definition:
        "Koeppen named climates by temperature and rainfall. Decode a code in this order:\n" +
        "1. **First letter, the group:**\n" +
        "- **A** tropical: the coldest month is **18 °C or warmer**.\n" +
        "- **B** dry: more water can evaporate than falls as rain.\n" +
        "- **C** warm temperate: the coldest month is between **−3 °C and 18 °C**.\n" +
        "- **D** cold snow forest: the coldest month is **−3 °C or colder**.\n" +
        "- **E** polar: the warmest month is **below 10 °C**.\n" +
        "- **H** highland: climate set by height.\n" +
        "2. **Second letter, the rain:** **f** no dry season, **m** monsoon (a short dry season), **w** dry winter, **s** dry summer. In the **B** group it is **S** steppe (semi-arid) or **W** desert. In the **E** group it is **T** tundra or **F** ice cap.\n" +
        "3. **Third letter, the heat:** **a** hot summer and **b** warm (milder) summer; in the B group **h** hot and **k** cold.\n" +
        "**Speed move:** decode the code in the question first, then strike out any option that the letters contradict. A climate with **f** cannot have a dry season, and a **C** climate cannot be a desert.",
      authoredExample: {
        prompt: "Without looking up any table, describe the climate whose Koeppen code is BWk.",
        steps: [
          "B: the dry group, where evaporation is greater than rainfall.",
          "W: inside the B group, W means desert, the drier of the two kinds (S would be steppe).",
          "k: in the B group, k means cold, so the yearly average temperature is low. A hot desert would be h.",
        ],
        answer: "A cold, mid-latitude desert: very little rain and a low yearly average temperature.",
      },
      pyqExampleId: "ee2b6966-84b1-4bba-9d01-861aec55a90c",
      selfCheckExample: {
        prompt: "A climate is coded Cs. Using only the letters, is its dry season in summer or in winter, and what is this climate called?",
        steps: [
          "C: warm temperate, with a mild coldest month.",
          "s: the dry season falls in summer, so the rain comes in winter.",
        ],
        answer: "The dry season is in summer; Cs is the Mediterranean climate.",
      },
      practiceSet: [
        { prompt: "In a Koeppen code, what does the second letter f mean?", answer: "No dry season (rain in every month)" },
        { prompt: "Which first letter does Koeppen give to the dry climates?", answer: "B" },
        { prompt: "As a second letter, what does w mean in a Koeppen code?", answer: "A dry winter" },
        { prompt: "In the Koeppen code BSh, what does the S stand for?", answer: "Steppe (semi-arid)" },
        { prompt: "Which first letter marks a highland climate in Koeppen's scheme?", answer: "H" },
      ],
      traps: [
        {
          title: "f means no dry season",
          body: "In a Koeppen code the letter **f** means rain falls in **every month**. A climate such as **Cfb** therefore has **no dry season**, summer or winter.",
        },
        {
          title: "s and w are opposite seasons",
          body: "**s** marks a **dry summer** (the Mediterranean, Cs). **w** marks a **dry winter** (the savanna, Aw). Mixing them up flips the rainy season.",
        },
        {
          title: "B is about dryness, not heat",
          body: "A **B** climate is dry because evaporation beats rainfall. It can be **hot** (BWh, BSh) or **cold** (BWk, BSk); the third letter says which.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugclcl-types",
      name: "Koeppen climate types and their vegetation",
      intuition:
        "Plants are the best thermometer and rain gauge. Thick evergreen forest needs heat and rain all year; tall grass with scattered trees needs heat with a long dry spell; mosses on frozen ground mean a summer too short and cold for trees. " +
        "Match the plants to the climate and most Koeppen questions answer themselves.",
      definition:
        "The climate types RRB pairs with vegetation or features, by group:\n" +
        "- **Tropical (A)**: **Af** rainforest with rain all year; **Am** monsoon with a short dry season; **Aw** wet and dry (savanna) with a dry winter.\n" +
        "- **Dry (B)**: **BWh** hot desert and **BSh** hot steppe in the low latitudes, about 15° to 30°.\n" +
        "- **Warm temperate (C)**: **Cs** Mediterranean on west coasts at about 30° to 40°; **Cfa** humid subtropical on the **east** side of continents; **Cfb** marine west coast on the **west** side, further from the equator.\n" +
        "- **Cold snow forest (D)**: **Df** humid continental, in the continental interiors of the Northern Hemisphere.\n" +
        "- **Polar (E)**: **ET** tundra, with **permafrost** (ground frozen below the surface all year) and low plants; **EF** ice cap, frozen all year.",
      table: {
        columns: ["Code", "Name", "Where", "Vegetation or feature"],
        rows: [
          { cells: ["Af", "Tropical wet", "Near the equator: Amazon and Congo basins", "Evergreen rainforest, no dry season"] },
          { cells: ["Am", "Tropical monsoon", "Indian subcontinent, northern Australia", "Heavy summer rain, short dry season"] },
          { cells: ["Aw", "Tropical wet and dry", "North and south of the Af belt", "Deciduous forest and tree-studded grassland (savanna), dry winter"], pyqExampleId: "42c57142-a434-46f7-9eee-0876733527a0" },
          { cells: ["BWh", "Subtropical desert", "About 15° to 30° latitude", "Hot, very little rain, sparse scrub"] },
          { cells: ["BSh", "Subtropical steppe", "Edges of the hot deserts", "Semi-arid, short grass"] },
          { cells: ["Cs", "Mediterranean", "West coasts, about 30° to 40°", "Hot dry summer, mild rainy winter"] },
          { cells: ["Cfa", "Humid subtropical", "East sides of continents, such as eastern China", "Rain all year, hot summer"] },
          { cells: ["Cfb", "Marine west coast", "West coasts poleward of Cs, such as north-west Europe", "Mild all year, small temperature range"] },
          { cells: ["Df", "Humid continental", "Northern interiors, about 40° to 70° north", "Severe winter, no dry season"] },
          { cells: ["ET", "Tundra", "Arctic coastal lands", "Permafrost, mosses and lichens, no true summer"], pyqExampleId: "85961443-a5af-4852-a9b2-5bd1d5646f5f" },
          { cells: ["EF", "Polar ice cap", "Interior Greenland and Antarctica", "Ice all year"] },
        ],
      },
      pyqExampleId: "85961443-a5af-4852-a9b2-5bd1d5646f5f",
      selfCheckExample: {
        prompt: "A climate on the eastern side of a continent, just outside the tropics, has rain in every month and hot summers. What is its Koeppen code and its name?",
        steps: [
          "Mild winters outside the tropics put it in the warm temperate group, C.",
          "Rain in every month gives f, and a hot summer gives a. The east side of a continent is where this type sits.",
        ],
        answer: "Cfa, the humid subtropical climate.",
      },
      practiceSet: [
        { prompt: "Which Koeppen climate type has a hot dry summer and a mild rainy winter?", answer: "The Mediterranean climate (Cs)" },
        { prompt: "Which Koeppen climate type covers the interior of Greenland and Antarctica?", answer: "The polar ice cap climate (EF)" },
        { prompt: "Which Koeppen code is the tropical wet climate with evergreen rainforest and no dry season?", answer: "Af" },
        { prompt: "Which Koeppen code is the low-latitude hot desert?", answer: "BWh" },
        { prompt: "On which side of a continent does the marine west coast climate (Cfb) lie?", answer: "The western side" },
      ],
      traps: [
        {
          title: "Permafrost is tundra, not ice cap",
          body: "**Tundra (ET)** has a short summer above freezing, enough for **mosses and lichens** over frozen subsoil (**permafrost**). The **ice cap (EF)** stays frozen all year and has almost no plants.",
        },
        {
          title: "West coast is Cfb, east side is Cfa",
          body: "The **marine west coast (Cfb)** lies on the **western** margins, such as north-west Europe. The **humid subtropical (Cfa)** lies on the **eastern** side, such as eastern China and the south-eastern United States.",
        },
        {
          title: "Savanna is Aw, not Af",
          body: "**Af** has rain all year and **evergreen rainforest**. **Aw** has a **dry winter**, so its plants are **deciduous forest and tall grass**: the savanna.",
        },
        {
          title: "Mediterranean rain falls in winter",
          body: "The **Mediterranean (Cs)** climate has its **dry season in summer** and gets its rain in the **mild winter**, the opposite of India's monsoon pattern.",
        },
      ],
    },
  ],
};
