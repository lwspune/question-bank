import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_EO_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Agriculture and Allied Occupations",
  title: "Agriculture and Allied Occupations: Farming and Fishing in Brazil and India",
  oneLineDefinition:
    "Brazil grows coffee, soyabean, cocoa, rubber and sugarcane on a large commercial scale, while India's agriculture is mainly subsistence; both countries have long coasts and important fisheries.",
  whyItMatters:
    "Nine questions, eight of them from board papers: Brazil's crops (an odd man out and the coffee region on the map, 2020), India's type of agriculture (2022) and its spices (2024), why fishing matters to India (2022 and 2024), agriculture and mining of Brazil in detail (2025) and fishing on Brazil's south-eastern coast (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyeo-agriculture",
      name: "Agriculture in Brazil and India",
      intuition:
        "Brazil farms to sell to the world: coffee and soyabean leave its ports by the shipload. Most Indian farmers grow food first for their own families.",
      definition:
        "**Brazil:**\n" +
        "- Agriculture is the main occupation of people in the **highlands and coastal areas**; a favourable climate and topography allow a variety of crops.\n" +
        "- **Rice and maize** are the main cereal crops; maize is largely grown in the **central part**.\n" +
        "- **Commercial crops:** coffee, cocoa, rubber, soyabean and sugarcane, on a large scale. Brazil is the **largest exporter of coffee and soyabean** in the world. The major coffee states are **Minas Gerais and Sao Paulo**.\n" +
        "- **Fruits:** bananas, pineapples, oranges and other citrus fruits.\n" +
        "- **Cattle, sheep and goats** are reared in the **Savannah grasslands in the south**, so meat and dairy products are produced on a large scale.\n" +
        "- Brazil has been the largest producer of coffee for the last 150 years. The plant belongs originally to **Ethiopia**; French settlers brought it to the state of **Para** in the early 18th century. Coffee farms are called **fazendas**.\n\n" +
        "**India:**\n" +
        "- Unlike Brazil, India's agriculture **contributes more to GDP** and engages a larger share of the population. Around **60%** of India's land is under cultivation.\n" +
        "- Level plains, rich soils, a high percentage of cultivable land, a wide variety of climate and a long growing season give agriculture a strong base.\n" +
        "- Indian agriculture is **mainly subsistence type**.\n" +
        "- **Food crops:** rice, wheat, maize, sorghum and millets. **Plantations:** tea, coffee, rubber. **Cash crops:** sugarcane, cotton, jute. India also produces a variety of fruits and vegetables, and exports **spices**.",
      table: {
        columns: ["Point", "Brazil", "India"],
        rows: [
          { cells: ["Main cereals or food crops", "Rice and maize", "Rice, wheat, maize, sorghum (jowar) and millets"], pyqExampleId: "9f3163b6-031c-4028-9a82-fe8b3bc4cb5a", noteAmber: "Board 2020: jowar was the odd man out among Brazil's crops." },
          { cells: ["Commercial or cash crops", "Coffee, cocoa, rubber, soyabean, sugarcane", "Sugarcane, cotton, jute; plantations of tea, coffee, rubber"] },
          { cells: ["Coffee region", "Minas Gerais and Sao Paulo, in the south-east", "Plantations"], pyqExampleId: "b36e4fe4-ab97-45fc-9568-c9718d3d58ed", noteAmber: "Board 2020 asked to mark Brazil's coffee region on the map." },
          { cells: ["Type of agriculture", "Commercial, on a large scale", "Mainly subsistence"], pyqExampleId: "76579e41-9fa9-4d0a-8e2a-001c1156d583", noteAmber: "Board 2022 asked the type of agriculture mainly practised in India." },
          { cells: ["Famous export", "Largest exporter of coffee and soyabean", "Spices, tea, mangoes, coffee"], pyqExampleId: "d6c3c050-441b-49ed-b838-3a6c27187f55", noteAmber: "Board 2024: India is famous for spices." },
          { cells: ["Mining (asked with agriculture)", "East rich in iron ore, manganese, nickel, copper, bauxite, tungsten, diamonds; limited in the interior", "Chhota Nagpur plateau, a storehouse of minerals"], pyqExampleId: "bf9ab210-2b48-485f-9d52-f99569948776", noteAmber: "Board 2025 asked agriculture and mining of Brazil in detail." },
        ],
      },
      pyqExampleId: "9f3163b6-031c-4028-9a82-fe8b3bc4cb5a",
      selfCheckExample: {
        prompt: "Name the two major coffee-growing states of Brazil and the name given to coffee farms there.",
        steps: [
          "The book names Minas Gerais and Sao Paulo as the major coffee states.",
          "Coffee farms in Brazil are called fazendas.",
        ],
        answer: "Minas Gerais and Sao Paulo; fazendas.",
      },
      practiceSet: [
        { prompt: "Name the main cereal crops of Brazil.", answer: "Rice and maize" },
        { prompt: "Where are cattle, sheep and goats reared in Brazil?", answer: "In the Savannah grasslands in the south" },
        { prompt: "About how much of India's land is under cultivation?", answer: "Around 60 per cent" },
        { prompt: "From which country does the coffee plant originally come?", answer: "Ethiopia" },
      ],
      traps: [
        {
          title: "Jowar is an Indian crop here",
          body: "Sorghum (jowar) and millets are among **India's** food crops in the book. Brazil's crops are rice, maize, coffee, cocoa, rubber, soyabean and sugarcane.",
        },
        {
          title: "Subsistence, not commercial",
          body: "Indian agriculture is **mainly subsistence type**; Brazil's coffee and soyabean are grown on a large commercial scale. A one-sentence answer for India is simply \"subsistence agriculture\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyeo-fishing",
      name: "Fishing in Brazil and India",
      intuition:
        "Where a warm ocean current meets a cold one, the sea fills with fish. That meeting point off south-east Brazil is why Brazil's fishing gathers there.",
      definition:
        "**Brazil:**\n" +
        "- A sea coast of around **7,400 km** and excellent fishing grounds off the **South Atlantic coast**.\n" +
        "- The meeting of the **warm Brazil current** and the **cold Falkland current** off the coast of **south-east Brazil** makes it a good fishing ground.\n" +
        "- Traditionally small groups of fishermen used primitive techniques; now **large vessels** are used.\n" +
        "- Catch: **swordfish, shrimp, lobsters and sardines**.\n" +
        "- The fish resources of the **Amazon River** are not exploited much; inland fishing is on a small scale.\n\n" +
        "**India:**\n" +
        "- Fishing plays an important role in India's economy. India is one of the **largest producers of fish**, both marine and inland.\n" +
        "- Fisheries help in **augmenting food supply, generating employment, raising nutritional level and earning foreign exchange**.\n" +
        "- Fish is an important part of the diet in the coastal areas of Kerala, West Bengal, Orissa, Andhra Pradesh, Tamil Nadu, Goa and Maharashtra.\n" +
        "- India has about **7,500 km** of coastline. **Marine fishing** gives about **40%** of the annual fish production; **inland fisheries** give about **60%**.\n" +
        "- West coast fish: sardines, mackerel, Bombay duck, prawns. East coast: horse mackerels, clupeids, silver bellies. Freshwater fishing is done in rivers, canals, irrigation channels, tanks, ponds and lakes.",
      table: {
        columns: ["Point", "Brazil", "India"],
        rows: [
          { cells: ["Coastline", "Around 7,400 km", "About 7,500 km"] },
          { cells: ["Main fishing area", "Off the south-east coast, where the warm Brazil and cold Falkland currents meet", "Coastal waters from Kachchh and the Malabar coast in the west to the Coromandel coast in the east"], pyqExampleId: "7c074554-beaf-4d07-9f66-571e6c8e7da4", noteAmber: "Board 2026: fishing is concentrated on Brazil's south-eastern coast (right)." },
          { cells: ["Inland fishing", "Small; Amazon fish resources not exploited much", "About 60% of total fish production"], pyqExampleId: "6494fc06-d2fd-4ac2-a1d4-df1a08c895b6", noteAmber: "The book's exercise asks the similarities and differences." },
          { cells: ["Main fish", "Swordfish, shrimp, lobsters, sardines", "Sardines, mackerel, Bombay duck, prawns (west); horse mackerels, clupeids, silver bellies (east)"] },
          { cells: ["Importance", "Large vessels now used on excellent grounds", "Food supply, employment, nutrition, foreign exchange"], pyqExampleId: "ed0b2e19-fb3d-46b7-adcc-ac1ebd251f73", noteAmber: "Board 2022 and 2024 asked why fishing plays an important role in India's economy." },
        ],
      },
      pyqExampleId: "7c074554-beaf-4d07-9f66-571e6c8e7da4",
      selfCheckExample: {
        prompt: "Give four ways in which fisheries help India's economy.",
        steps: [
          "The book lists what fisheries do for India.",
          "They augment food supply, generate employment, raise the nutritional level and earn foreign exchange.",
        ],
        answer: "Augmenting food supply, generating employment, raising the nutritional level and earning foreign exchange.",
      },
      practiceSet: [
        { prompt: "What share of India's fish production comes from inland fisheries?", answer: "About 60 per cent" },
        { prompt: "Name two fish caught off the coast of Brazil.", answer: "Any two: swordfish, shrimp, lobsters, sardines" },
        { prompt: "Name two fish of India's eastern coast.", answer: "Any two: horse mackerels, clupeids, silver bellies" },
      ],
      traps: [
        {
          title: "Name both currents",
          body: "The reason for Brazil's south-eastern fishing ground is the **meeting** of the **warm Brazil current** and the **cold Falkland current**. Naming one current alone misses the point.",
        },
        {
          title: "Inland gives more in India",
          body: "In India inland fisheries give about **60%** of fish production and marine fishing about **40%**. In Brazil it is the other way: inland fishing is small.",
        },
      ],
    },
  ],
};
