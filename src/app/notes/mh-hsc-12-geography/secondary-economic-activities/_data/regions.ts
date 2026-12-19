import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_SE_REGIONS_NOTE: SubtopicNote = {
  subtopicName: "Major Industrial Regions of the World",
  title: "Major Industrial Regions of the World",
  oneLineDefinition:
    "Why industry gathers in a few pockets, what marks an industrial region, and the regions of each continent asked on the world map.",
  whyItMatters:
    "Thirty-nine questions, twenty from board papers, the most in this chapter: a map-reading set on world industrial regions (2025), map marks in South Africa, Venezuela, the USA, Japan and Australia, reasons for uneven distribution and for South America's limited growth, and the assertion on India's concentrated industry (2024, 2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgse-region-features",
      name: "Industrial regions and uneven distribution",
      intuition:
        "Industry needs many things at once. Only a few places have them all, so factories crowd there and leave most of the map empty.",
      definition:
        "Industries are **unevenly distributed** because the factors of location are **not the same everywhere**. Pockets with a high concentration of industries are **industrial regions**: areas where manufacturing is done on a large scale and employs a large share of the working population.\n\n" +
        "**Features of an industrial region**\n" +
        "- Agglomeration of industries.\n" +
        "- Dense population and a large labour force, with employment for many.\n" +
        "- Large banking and credit facilities.\n" +
        "- A large transport network and excellent communication.\n\n" +
        "On the world map, industry is concentrated in the **Northern Hemisphere**, roughly between **30°N and 60°N**, and along **coasts**, where ports give cheap transport. **Africa** has the least, apart from coastal areas and the south. **Central Australia** is a hot desert with little water and few people, so it has none.\n\n" +
        "In India, industry is concentrated in a few areas, and India is mainly agricultural; both are true, but the second does not explain the first.",
      table: {
        columns: ["Where", "Industry", "Reason"],
        rows: [
          { cells: ["Northern Hemisphere, 30°N to 60°N", "Concentrated", "Most location factors together"], pyqExampleId: "5c8dabad-66a1-4dcf-a1c0-15c4a7295809" },
          { cells: ["Coastal areas", "Higher concentration", "Ports and cheap water transport"], pyqExampleId: "8eb65154-b803-435a-8eae-3c24efe5ab64" },
          { cells: ["Interior Africa", "Little", "Few location factors"], pyqExampleId: "ea994568-f4c8-47d7-9e99-1b6209de3bb9" },
          { cells: ["South America", "Limited", "Forest and mountains, thin population, small market"], pyqExampleId: "30a8da47-c6af-4b58-aa0b-79c8665e2370" },
        ],
      },
      pyqExampleId: "05b3bfea-c144-48da-b454-07c73b77c1ca",
      selfCheckExample: {
        prompt: "Give two features of an industrial region.",
        steps: ["Think of what crowds into such a region besides factories."],
        answer: "Any two of agglomeration of industries, a dense population and labour force, large banking facilities, a large transport network and excellent communication.",
      },
      practiceSet: [
        { prompt: "In which hemisphere are industries mostly concentrated?", answer: "The Northern Hemisphere" },
        { prompt: "Are the factors of industrial location the same everywhere?", answer: "No, they differ from place to place" },
        { prompt: "Why is there no industry in central Australia?", answer: "It is a hot desert with little water, few people and poor transport" },
      ],
      traps: [
        {
          title: "True reason, wrong explanation",
          body: "India **is** agricultural and its industry **is** concentrated, but farming does not cause the concentration. Choose: both correct, R not the explanation of A.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgse-world-regions",
      name: "Industrial regions by continent",
      intuition:
        "Learn one or two named regions per continent and the single factor that made each.",
      definition:
        "- **North America**: the **north-east** of the USA and adjoining Canada: New England, New York, the Mid-Atlantic and Mid-Western regions, around the **Great Lakes** (cheap water transport, water, coal and iron ore).\n" +
        "- **Western Europe**: the **Ruhr** in Germany, with France, parts of Great Britain and Italy (coal and iron, the Rhine, ports).\n" +
        "- **European Russia**: the Moscow-Tula-Vladimir triangle, the Ural and Volga regions; in Siberia, the **Trans-Siberian Railway** made the region reachable.\n" +
        "- **China**: Manchuria, the North China Plain to Beijing, the Lower Yangtze with Shanghai.\n" +
        "- **Japan**: Tokyo-Kawasaki-Yokohama, Osaka-Kobe-Kyoto, Nagoya and Northern Kyushu. Its northernmost island has forest-based industries.\n" +
        "- **India**: Chota Nagpur plateau, Mumbai-Pune corridor, Delhi region, Coimbatore-Bengaluru, Ahmedabad-Vadodara.\n" +
        "- **South America**: Argentina, Brazil, Venezuela and Chile.\n" +
        "- **Africa**: **Witwatersrand** and **Kimberley** in the south (gold, diamonds), Congo, Ghana, Zambia.\n" +
        "- **Australia**: the east (Sydney, Melbourne, Adelaide) and **Perth** in the west; **New Zealand**: Auckland, Waikato, Canterbury.\n\n" +
        "India plans four **industrial corridors**: Delhi-Mumbai, Amritsar-Delhi-Kolkata, Chennai-Bengaluru and Bengaluru-Mumbai.",
      table: {
        columns: ["Continent", "Region to mark", "Key factor"],
        rows: [
          { cells: ["North America", "Great Lakes, north-east USA", "Coal, iron ore, water transport"], pyqExampleId: "a35c529f-36cb-4c93-82a2-b8cd4a9cca13" },
          { cells: ["Europe", "Ruhr, Germany", "Coal and iron, River Rhine"], pyqExampleId: "eed03c5e-d3ab-4399-9d47-3b983b9846d7" },
          { cells: ["Asia", "Osaka-Kobe-Kyoto, Japan", "Broken coast, ports, hydro power"], pyqExampleId: "ebbf8807-4646-47e6-a4ba-4806bb980bdd" },
          { cells: ["Africa", "Witwatersrand, Kimberley", "Gold and diamonds"], pyqExampleId: "c4f1cdd7-d081-46ad-8680-92c8a7c51b4d" },
          { cells: ["Australia", "Perth, Sydney", "Coast, ports, favourable climate"], pyqExampleId: "2a926c42-7a5a-4ee4-aa78-f8bc69fe0e82" },
        ],
      },
      pyqExampleId: "ce83a1c9-d669-4ec6-970c-7d3a6fa50ac0",
      selfCheckExample: {
        prompt: "How did the Trans-Siberian Railway help industry in Russia?",
        steps: ["Siberia is vast and has an inhospitable climate."],
        answer: "It made the region reachable, so its resources could be used and goods moved.",
      },
      practiceSet: [
        { prompt: "In which country is the Ruhr region?", answer: "Germany" },
        { prompt: "Name two industrial regions of India.", answer: "Any two of the Chota Nagpur plateau, Mumbai-Pune corridor, Delhi region, Coimbatore-Bengaluru and Ahmedabad-Vadodara" },
        { prompt: "Which industries suit the northernmost island of Japan?", answer: "Forest-based industries such as timber and paper" },
      ],
      traps: [
        {
          title: "Venezuela for northern South America",
          body: "The major industrial country in the **north** of South America is **Venezuela**; Argentina and Brazil are farther south.",
        },
      ],
    },
  ],
};
