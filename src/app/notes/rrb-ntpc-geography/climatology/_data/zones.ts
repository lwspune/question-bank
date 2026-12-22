import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GCL_ZONES_NOTE: SubtopicNote = {
  subtopicName: "Climate Classification and Zones",
  title: "Climate, Heat Zones and Köppen Types",
  oneLineDefinition:
    "How climate differs from weather, the heat zones set by the tropics and the polar circles, how to read a Köppen climate code, and how El Niño and La Niña change India's monsoon.",
  whyItMatters:
    "Six questions in the bank: two on weather against climate, one on where the tropical belt lies, two on Köppen types (the savanna and the Mediterranean) and one on El Niño.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgclzo-weather",
      name: "Weather, climate and the heat zones",
      intuition:
        "Weather is what you see out of the window today. Climate is what you would expect if you had kept a diary of that weather for thirty years. A single wet day says little about a place; thirty years of days tell you its seasons.",
      definition:
        "- **Weather**: the state of the air at a place over a **short time** (hours or days): its temperature, pressure, wind, humidity, cloud and rain.\n" +
        "- **Climate**: the **average pattern** of that weather over a **long time**, usually **30 years or more**. It is climate that decides which seasons a place goes through.\n" +
        "- Latitude, height and distance from the sea are **controls** of climate. They shape it, but none of them is the climate itself.\n" +
        "- **Heat zones** are set by four lines: the **Tropic of Cancer** (about 23.5° N), the **Tropic of Capricorn** (about 23.5° S), the **Arctic Circle** (about 66.5° N) and the **Antarctic Circle** (about 66.5° S).\n" +
        "- The **torrid (tropical) zone** between the two tropics is the only zone where the noon Sun stands **directly overhead** on some day of the year, so it is the hottest.",
      table: {
        columns: ["Zone", "Latitudes", "Noon Sun", "Example"],
        rows: [
          { cells: ["Torrid (tropical)", "23.5° N to 23.5° S", "Overhead on at least one day a year", "Kerala, Sri Lanka, the Amazon basin"], pyqExampleId: "f53732e2-0377-48cd-b4c7-6f63d43128c4" },
          { cells: ["North temperate", "23.5° N to 66.5° N", "Never overhead; slanting rays", "Delhi, most of Europe"] },
          { cells: ["South temperate", "23.5° S to 66.5° S", "Never overhead; slanting rays", "Melbourne, the Argentine pampas"] },
          { cells: ["North frigid", "66.5° N to the North Pole", "Always low; months of daylight and of darkness", "The Arctic Ocean, northern Greenland"] },
          { cells: ["South frigid", "66.5° S to the South Pole", "Always low; months of daylight and of darkness", "Antarctica"] },
        ],
      },
      pyqExampleId: "8c046da7-aac1-4195-a2f1-6d310b48c7f9",
      selfCheckExample: {
        prompt: "A news report says: \"Chennai had 12 cm of rain on Tuesday.\" A textbook says: \"Chennai gets most of its rain in October and November.\" Which line is about weather and which is about climate?",
        steps: [
          "One day's rain is the state of the air over a short time, so the news report is about weather.",
          "Saying which months usually bring the rain describes the long-term pattern, so the textbook line is about climate.",
        ],
        answer: "The news report is weather; the textbook line is climate.",
      },
      practiceSet: [
        { prompt: "Over about how many years is weather averaged to describe a climate?", answer: "About 30 years or more" },
        { prompt: "Between which two lines of latitude does the torrid zone lie?", answer: "The Tropic of Cancer and the Tropic of Capricorn (about 23.5° N and 23.5° S)" },
        { prompt: "Which line marks the southern edge of the north frigid zone?", answer: "The Arctic Circle, about 66.5° N" },
        { prompt: "\"Thick fog covered Delhi this morning.\" Is this a statement about weather or about climate?", answer: "Weather" },
        { prompt: "In which heat zone is the noon Sun never overhead, yet the Sun still rises and sets every day of the year?", answer: "The temperate zones" },
      ],
      traps: [
        {
          title: "Weather is short, climate is long",
          body: "Do not swap them. **Weather** is hours or days; **climate** is the average over about **30 years**. An option calling weather long-term or permanent has them reversed.",
        },
        {
          title: "Latitude shapes climate but is not climate",
          body: "Latitude, height and the sea are **controls** of climate. When asked what decides the seasons a place has, the answer is its **climate**, the long-term average of its weather.",
        },
        {
          title: "The tropics end at 23.5°, not 30°",
          body: "The torrid zone stops at the **Tropics of Cancer and Capricorn, about 23.5°**. Near **30°** lie the subtropical high-pressure belts, which are a different thing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgclzo-types",
      name: "Köppen climate codes, El Niño and La Niña",
      intuition:
        "Wladimir Köppen sorted the world's climates by temperature and rainfall, and he wrote each one as a short code of letters. Once you know what each letter means, you can read a code you have never seen before.",
      definition:
        "- **First letter (the group)**: **A** tropical (every month warmer than 18 °C), **B** dry (more water evaporates than falls as rain), **C** warm temperate (mild winters), **D** cold, snowy winters, **E** polar (even the warmest month below 10 °C).\n" +
        "- **Second letter (the rain)**: **f** no dry season, **m** monsoon (very heavy rain in season, a short dry season), **w** dry winter, **s** dry summer. In the B group, **W** is desert and **S** is steppe (semi-arid).\n" +
        "- **Third letter**: **h** hot, **k** cold, used mainly with B.\n" +
        "- **Speed move**: decode the letters before reading the options. Tropical with a long dry season is **Aw**; tropical with no dry season is **Af**.\n" +
        "- **El Niño**: an unusual **warming** of the sea surface in the central and eastern equatorial **Pacific**, every few years. It usually **weakens** India's south-west monsoon and is often linked with drought.\n" +
        "- **La Niña**: the opposite, a **cooling** of the same waters. It often brings **good** monsoon rain to India.",
      table: {
        columns: ["Code", "Name", "Rain pattern", "Example region"],
        rows: [
          { cells: ["Af", "Tropical rainforest", "Rain in every month, no dry season", "Amazon and Congo basins"] },
          { cells: ["Am", "Tropical monsoon", "Very heavy rain in season, short dry season", "West coast of India south of Goa"] },
          { cells: ["Aw", "Tropical savanna (wet and dry)", "Wet summer, long and harsh dry season", "Most of peninsular India, East African grasslands"], pyqExampleId: "1b447c9e-be1e-41d3-990f-c5bc49a58416" },
          { cells: ["BWh", "Hot desert", "Very little rain in any month", "The Sahara, western Rajasthan"] },
          { cells: ["BSh", "Hot steppe (semi-arid)", "Little rain all year, a little more than a desert", "North-west Gujarat, parts of Rajasthan"] },
          { cells: ["Cs", "Mediterranean", "Hot, dry summer; mild, wet winter", "Lands round the Mediterranean Sea, California, central Chile"], pyqExampleId: "b30fc6b0-f8e3-4664-99be-79a5fcaef96f" },
          { cells: ["E", "Polar (tundra, ice cap)", "Little rain or snow; warmest month below 10 °C", "Northern Greenland, Antarctica"] },
        ],
      },
      pyqExampleId: "1b447c9e-be1e-41d3-990f-c5bc49a58416",
      selfCheckExample: {
        prompt: "A place's Köppen code is Am. Read both letters and say what its year is like.",
        steps: [
          "A is the tropical group, so every month is warmer than 18 °C.",
          "m means monsoon: very heavy rain in the wet season and only a short dry season.",
        ],
        answer: "A hot tropical place with very heavy seasonal rain and a short dry season (tropical monsoon).",
      },
      practiceSet: [
        { prompt: "In a Köppen code, what does the letter f mean, as in Af?", answer: "No dry season" },
        { prompt: "Which first letter stands for the dry climates in Köppen's scheme?", answer: "B" },
        { prompt: "Which climate type has dry summers and rainy winters?", answer: "The Mediterranean climate (Cs)" },
        { prompt: "What does the Köppen code BWh stand for?", answer: "A hot desert" },
        { prompt: "What is the unusual warming of the central and eastern equatorial Pacific called?", answer: "El Niño" },
        { prompt: "Which event, a cooling of the equatorial Pacific, often brings good monsoon rain to India?", answer: "La Niña" },
      ],
      traps: [
        {
          title: "The w in Aw means a dry winter",
          body: "Lower-case **w** marks a **dry winter**, so Aw is the savanna with a long dry season. **f** means no dry season and **m** a short one.",
        },
        {
          title: "Mediterranean rain falls in winter",
          body: "The Mediterranean climate has **hot, dry summers** and **mild, wet winters**. That is why it suits grapes, olives and citrus, which ripen in the dry sun.",
        },
        {
          title: "El Niño weakens the monsoon",
          body: "**El Niño** (warming) usually means **less** rain for India; **La Niña** (cooling) usually means more. Look-alike names built on \"Nina\" or \"Nino\" that are neither of these two are not real, so strike them first.",
        },
        {
          title: "A steppe is not a desert",
          body: "In the B group, **S** (steppe) gets a little more rain than **W** (desert). BSh is semi-arid grassland; BWh is true desert.",
        },
      ],
    },
  ],
};
