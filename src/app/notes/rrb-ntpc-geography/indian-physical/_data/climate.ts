import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GIP_CLIMATE_NOTE: SubtopicNote = {
  subtopicName: "Climate, Soils and Vegetation of India",
  title: "Monsoon, Soils and Forests",
  oneLineDefinition:
    "How the monsoon arrives and retreats through India's four seasons, the local showers and winds of the hot season, the main soil types and where they lie, and the forest belts that follow the rainfall.",
  whyItMatters:
    "Nine questions in the bank: five on the monsoon and the seasons, two on soils and two on forests. Each is a pairing of a season, soil or forest with its months, its region or its cause.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgipcl-monsoon",
      name: "The monsoon and the four seasons",
      intuition:
        "In summer the land of north India gets far hotter than the sea, so a deep low-pressure area forms over it and pulls in moist winds from the south-west. In autumn the land cools, the low fades, and the winds turn round to blow from the north-east. That swing is the monsoon.",
      definition:
        "- **Cold weather season**: December to February. The **Himalaya** blocks the bitterly cold winds from **Central Asia and Siberia**, close to the Arctic. **Western disturbances** from the **Mediterranean** region bring winter rain to the north-west.\n" +
        "- **Hot weather season**: March to May. By the end of May the **high temperature** of the north-western plains deepens the low-pressure area called the **monsoon trough**.\n" +
        "- **Advancing (south-west) monsoon**: **June to September**. The winds reach Kerala around the start of June and spread over the country in two branches, from the Arabian Sea and the Bay of Bengal.\n" +
        "- **Retreating monsoon**: **October and November**. As the land cools the winds reverse and blow from the **north-east**, so this is the **north-east monsoon**. It brings much of the year's rain to the **Tamil Nadu coast**, which stays fairly dry in the south-west monsoon.",
      table: {
        columns: ["Local weather", "Season", "Where", "Why it matters"],
        rows: [
          { cells: ["Mango showers", "Hot season, before the monsoon", "Kerala and coastal Karnataka", "Help mangoes ripen early"], pyqExampleId: "c6ee8323-129d-44d1-a362-ce3a5bc628b2" },
          { cells: ["Blossom showers", "Hot season", "Kerala and nearby coffee areas", "Coffee plants flower"] },
          { cells: ["Nor'westers (Kalbaisakhi)", "Hot season, evening storms", "West Bengal and Assam", "Useful for tea, jute and rice"] },
          { cells: ["Loo", "Hot season, by day", "Northern plains", "Hot, dry wind"] },
          { cells: ["Western disturbances", "Cold season", "North-west India", "Winter rain for rabi crops"], pyqExampleId: "4799fe48-f332-4d34-98f8-08396f0fa919" },
        ],
      },
      pyqExampleId: "113eb5a7-a44b-4e0e-be2c-d8e43197b973",
      selfCheckExample: {
        prompt: "It is the last week of May and the plains of Punjab and Rajasthan are at their hottest. What does this heat do to the pressure over the region, and what does that lead to in June?",
        steps: [
          "Strong heating makes the air rise, so the low-pressure area over the north-west deepens. This is the monsoon trough.",
          "The deep low draws in moist winds from the south-west, so the south-west monsoon sets in during June.",
        ],
        answer: "The heat deepens the low pressure (the monsoon trough), which pulls in the south-west monsoon winds in June.",
      },
      practiceSet: [
        { prompt: "In which months does the south-west monsoon season run?", answer: "June to September" },
        { prompt: "Which mountain range shields India from the cold winds of Central Asia?", answer: "The Himalaya" },
        { prompt: "From which region do the western disturbances come?", answer: "The Mediterranean region" },
        { prompt: "What are the evening storms of West Bengal in the hot season called?", answer: "Nor'westers, or Kalbaisakhi" },
        { prompt: "What is the hot, dry afternoon wind of the northern plains in summer called?", answer: "Loo" },
        { prompt: "Which coast of India gets much of its rain in October and November rather than in the south-west monsoon?", answer: "The Tamil Nadu coast" },
      ],
      traps: [
        {
          title: "The south-west monsoon starts in June, not May",
          body: "May is the end of the hot season, when the trough deepens. The south-west monsoon season itself is **June to September**.",
        },
        {
          title: "Western disturbances are not the cold winds",
          body: "The cold winds the Himalaya blocks come from **Central Asia and Siberia**. The **western disturbances** are storms from the **Mediterranean** that bring winter rain.",
        },
        {
          title: "Mango showers fall in the south",
          body: "The pre-monsoon storms of **West Bengal and Assam** are the Nor'westers. **Mango showers** are those of **Kerala and coastal Karnataka**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgipcl-soils",
      name: "The main soil types",
      intuition:
        "A soil takes its character from the rock or river that made it and from the rain that falls on it. River silt gives the alluvial plains, old lava gives the black cotton soil of the Deccan, and heavy rain that washes the minerals away gives laterite.",
      definition:
        "- **Alluvial soil**: laid down by rivers in the **northern plains** and the **coastal deltas**. A mix of **sand, silt and clay**, very **fertile**, usually **rich in potash** and poor in nitrogen.\n" +
        "- **Black soil (regur)**: formed from the **lava rocks of the Deccan**, mainly in **Maharashtra, Madhya Pradesh and Gujarat**. Clayey, it **holds moisture** for a long time and cracks when dry. Best known for **cotton**.\n" +
        "- **Red and yellow soil**: on old crystalline rocks in the east and south of the plateau. Red from **iron**; yellow when the iron is hydrated.\n" +
        "- **Laterite soil**: where **high temperature and heavy rain** wash out the minerals (leaching), as in Kerala and Karnataka hills. Suits **cashew, tea and coffee** with manure.\n" +
        "- **Arid soil**: sandy and often salty, in **Rajasthan**.\n" +
        "- **Sorting move**: a Deccan clue points to black or red soil; a northern-plain or delta clue points to alluvial soil.",
      table: {
        columns: ["Soil", "Made by", "Main region", "Known for"],
        rows: [
          { cells: ["Alluvial", "River silt", "Northern plains, deltas", "Very fertile, rich in potash"] },
          { cells: ["Black (regur)", "Deccan lava rock", "Maharashtra, Madhya Pradesh, Gujarat", "Holds moisture; cotton"] },
          { cells: ["Red and yellow", "Old crystalline rock", "Eastern and southern plateau", "Red colour from iron"] },
          { cells: ["Laterite", "Leaching under heavy rain", "Kerala and Karnataka hills", "Cashew, tea, coffee"] },
          { cells: ["Arid", "Dry climate, wind", "Rajasthan", "Sandy, often salty"] },
        ],
      },
      pyqExampleId: "1331c2d4-cb3a-4fb8-83d7-94e5c261a957",
      selfCheckExample: {
        prompt: "A soil is clayey, stays damp long after the rains, and cracks wide open in the dry months. Name it and the crop it is best known for.",
        steps: [
          "Holding moisture and cracking when dry are the marks of black soil, or regur.",
          "Black soil is the cotton soil of the Deccan.",
        ],
        answer: "Black soil (regur), known for cotton.",
      },
      practiceSet: [
        { prompt: "From which rock is the black soil of the Deccan formed?", answer: "Lava rock" },
        { prompt: "What gives red soil its colour?", answer: "Iron in the soil" },
        { prompt: "Which soil forms where high temperature and heavy rain wash out the minerals?", answer: "Laterite soil" },
        { prompt: "Which soil type covers the northern plains of India?", answer: "Alluvial soil" },
        { prompt: "What is the other name of black soil?", answer: "Regur" },
      ],
      traps: [
        {
          title: "Alluvial soil is not a Deccan soil",
          body: "The Deccan Plateau is the home of **black and red** soils. Alluvial soil lies in the **northern plains** and the **deltas**, so \"found mainly in the Deccan\" is the one claim about it that is false.",
        },
        {
          title: "Laterite comes from leaching, not from lava",
          body: "Black soil comes from lava. **Laterite** forms where heavy rain and heat wash minerals out of the soil, which is why it is poor until manure is added.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgipcl-forests",
      name: "Forest types and rainfall",
      intuition:
        "Across most of India the temperature changes much less than the rainfall, so it is mainly the rain that decides what grows. As the yearly rainfall falls, the forest thins in steps, from dense evergreen jungle to dry thorn scrub.",
      definition:
        "- **Rainfall** is the main factor behind the spread of natural vegetation in India.\n" +
        "- **Tropical evergreen forests**: rainfall **over 200 cm**. Trees shed leaves at different times, so there is **no fixed season of leaf fall** and the forest stays green all year. Found on the **Western Ghats**, the north-east hills and the Andaman and Nicobar Islands. Ebony, mahogany, rosewood.\n" +
        "- **Moist deciduous forests**: about **100 to 200 cm**. Teak, sal, bamboo, sandalwood. Trees shed their leaves in the dry season.\n" +
        "- **Dry deciduous forests**: about **70 to 100 cm**. Teak, peepal, neem.\n" +
        "- **Thorn forests and scrub**: **under 70 cm**, as in Rajasthan and Gujarat. Acacia, cactus, euphorbia.\n" +
        "- **Montane forests** change with height in the mountains, from broadleaf trees lower down to pine and deodar higher up. **Mangroves** grow in tidal deltas such as the Sundarbans.",
      table: {
        columns: ["Forest", "Yearly rainfall", "Leaves", "Example trees"],
        rows: [
          { cells: ["Tropical evergreen", "Over 200 cm", "Shed at no fixed season", "Ebony, mahogany, rosewood"] },
          { cells: ["Moist deciduous", "100 to 200 cm", "Shed in the dry season", "Teak, sal, bamboo"] },
          { cells: ["Dry deciduous", "70 to 100 cm", "Shed in the dry season", "Teak, peepal, neem"] },
          { cells: ["Thorn and scrub", "Under 70 cm", "Small and thick, to save water", "Acacia, cactus, euphorbia"] },
          { cells: ["Mangrove (tidal)", "Set by the tides, not the rain", "Evergreen", "Sundari"] },
        ],
      },
      pyqExampleId: "034328bb-9da9-413c-b141-567b155ccd21",
      selfCheckExample: {
        prompt: "A district gets about 60 cm of rain a year. Which forest type would you expect there, and name one plant of it.",
        steps: [
          "60 cm is under 70 cm, the limit for thorn forests and scrub.",
          "Acacia, cactus and euphorbia grow in thorn forests.",
        ],
        answer: "Thorn forest and scrub, for example acacia.",
      },
      practiceSet: [
        { prompt: "Which factor most decides the spread of natural vegetation in India?", answer: "Rainfall" },
        { prompt: "Above how much yearly rainfall do tropical evergreen forests grow?", answer: "Over 200 cm" },
        { prompt: "Name two trees of the moist deciduous forests.", answer: "Teak and sal (also bamboo, sandalwood)" },
        { prompt: "Which forest type grows where rainfall is under 70 cm?", answer: "Thorn forests and scrub" },
        { prompt: "In which kind of area do mangrove forests grow?", answer: "Tidal deltas and coasts, such as the Sundarbans" },
      ],
      traps: [
        {
          title: "Soil is not a climatic factor",
          body: "A question asking for the **climatic** factor behind India's vegetation wants **rainfall**. Soil quality matters, but it is not part of climate.",
        },
        {
          title: "Evergreen does not mean the trees never shed leaves",
          body: "Tropical evergreen trees do shed leaves, only **at different times**, so the forest is never bare. Deciduous trees shed theirs together in the dry season.",
        },
      ],
    },
  ],
};
