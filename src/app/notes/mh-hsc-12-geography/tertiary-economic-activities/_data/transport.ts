import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_TE_TRANSPORT_NOTE: SubtopicNote = {
  subtopicName: "Transportation and Communication",
  title: "Transportation, World Routes and Communication",
  oneLineDefinition:
    "The geographical factors behind land, water and air transport, the canals, railways, ports and airways asked on the world map, and the means of communication and satellites.",
  whyItMatters:
    "Thirty-nine questions, twenty-eight from board papers, the most in this chapter: a 2024 map-reading set on world routes, map marks of the Suez and Panama canals, airways, ports and railways every year, waterways against airways (2024, 2026) and notes on communication and satellites.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgte-transport-factors",
      name: "Transport and the factors behind it",
      intuition:
        "Roads and rails follow gentle land, ports follow sheltered coasts, and airports follow flat land and clear weather. Everything a country produces is useless until it moves.",
      definition:
        "**Transportation** carries passengers, freight and industrial products from place to place. It is a **basic tertiary activity**, and the development of **all economic activities** depends on it.\n\n" +
        "Means of transport use three media: **land, water and air**.\n\n" +
        "**Physical factors**: **relief, location and climate**.\n" +
        "- Rails, roads and pipelines are easier to build where relief is **not rugged**. Dense forests, hills and mountains hinder long routes, as in the forests and arid lands of Africa and South America.\n" +
        "- Coasts favour **ports and harbours**, especially **broken coastlines**, so not every coast makes a good port.\n" +
        "- Airways need a **favourable climate**, **advanced technology** and **plain land** for airports. Constant fog or smog and high peaks are obstacles.\n\n" +
        "Air transport is used more as technology develops, but **most trade still goes by ocean routes**.",
      table: {
        columns: ["Basis", "Waterways", "Airways"],
        rows: [
          { cells: ["Medium", "Seas, rivers, canals", "Air"] },
          { cells: ["Speed", "Slow", "Fastest"], pyqExampleId: "d0b73e6e-8bb6-40fc-bb1d-8137b8539d65" },
          { cells: ["Suited to", "Heavy, bulky, cheap goods", "Perishable, light, valuable goods and passengers"], pyqExampleId: "b3d13f2d-9fe2-4d98-833a-38fc18719403" },
          { cells: ["Cost", "Cheapest", "Costliest"] },
        ],
      },
      pyqExampleId: "bddc67c6-798e-4d5f-b545-d9cd54b4480b",
      selfCheckExample: {
        prompt: "Why is it hard to build long roads and railways across much of Africa and South America?",
        steps: ["Think of the land the routes would have to cross."],
        answer: "Dense forests and arid regions make construction of long-distance routes difficult.",
      },
      practiceSet: [
        { prompt: "Name the three major physical factors in the development of transport.", answer: "Relief, location and climate" },
        { prompt: "Are broken coastlines favourable or unfavourable for ports?", answer: "Favourable" },
        { prompt: "Name two obstacles to air transport.", answer: "Constant fog or smog, and high peaks" },
      ],
      traps: [
        {
          title: "Kochi is the natural port",
          body: "Of Kochi, JNPT, the Delhi cargo terminal and MIHAAN, only **Kochi** is a natural harbour; the last two are inland **air** cargo hubs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgte-routes-map",
      name: "Canals, railways, ports and airways",
      intuition:
        "Two canals cut weeks off ocean voyages, and a few long railways cross whole continents. These are the routes the map questions ask for.",
      definition:
        "**Canals** were built to avoid long ocean routes and changed sea transport **radically**.\n" +
        "- **Suez Canal** (Egypt): joins the Mediterranean and the Red Sea, linking **Asia with Europe and Africa**.\n" +
        "- **Panama Canal** (Central America): joins the **Atlantic and Pacific** oceans; it is called the **gateway to the Pacific**.\n" +
        "- Before Suez, ships went round the **Cape of Good Hope** at the southern tip of Africa.\n\n" +
        "**Railways**\n" +
        "- **Trans-Siberian**: Moscow to Vladivostok, connecting **Europe and Asia**.\n" +
        "- **Trans-Australian**: **Perth to Sydney**, across southern Australia.\n\n" +
        "**Ports and airports**: Mumbai and Kochi in India, Capetown in South Africa; international airports at Mumbai and Delhi, London in Europe, Johannesburg in Africa. Airways such as **London to New York** and **Mumbai to London**. **Antarctica** has no permanent means of transport.",
      table: {
        columns: ["Route", "Connects"],
        rows: [
          { cells: ["Suez Canal", "Mediterranean and Red Sea; Asia with Europe and Africa"], pyqExampleId: "8df3ca9a-ef59-4ccc-b482-5cef81a5ea30" },
          { cells: ["Panama Canal", "Atlantic and Pacific oceans"], pyqExampleId: "ad18937a-705c-422d-b257-32ade09c77df" },
          { cells: ["Trans-Siberian Railway", "Moscow and Vladivostok; Europe and Asia"], pyqExampleId: "8761d028-9794-478d-8057-8e9a5085cbee" },
          { cells: ["Trans-Australian Railway", "Perth and Sydney"], pyqExampleId: "69ac5287-b7c7-4d16-b617-ca4ea359b368" },
        ],
      },
      pyqExampleId: "77059f7d-84c3-4255-b6dd-4b1422c4b377",
      selfCheckExample: {
        prompt: "Which continent has no permanent means of transport, and why?",
        steps: ["Think of its ice cover and population."],
        answer: "Antarctica, because its permanent ice cover and lack of settlement leave no routes, ports or airports.",
      },
      practiceSet: [
        { prompt: "Which canal joins the Mediterranean Sea and the Red Sea?", answer: "The Suez Canal" },
        { prompt: "Name an international airport in Africa shown on the world map.", answer: "Johannesburg" },
        { prompt: "Name a major port of South Africa.", answer: "Capetown" },
      ],
      traps: [
        {
          title: "Trans-Siberian, not Trans-Australian",
          body: "The railway that **connects two continents** is the **Trans-Siberian** (Europe to Asia). The Trans-Australian stays within one continent.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgte-communication",
      name: "Means of communication and satellites",
      intuition:
        "From coloured smoke to satellite phones, communication carries information, not goods. In the information age, whoever has it leads.",
      definition:
        "Man communicates through pictures, symbols, signs, body language and speech. Tribal people once used **coloured smoke**; later came the horseman, postman, telegram, telephone, radio, TV, fax, pager, mobile, email and **satellite phones**.\n\n" +
        "**Classification** (Fig. 6.1): **postal services**, **telecommunication** (mobile, landline), **audio and visual** (films, radio, TV, print), **internet** and **satellite system**.\n\n" +
        "**Satellites** work day and night and give information on physical and human factors: daily **weather**, **cyclones**, movements of the earth, **mineral reserves**, and the **latitude and longitude** of a place. Means of communication are used for **regional development** on a large scale, and their scope is increasing day by day.",
      table: {
        columns: ["Class", "Means"],
        rows: [
          { cells: ["Postal services", "Letters, parcels"] },
          { cells: ["Telecommunication", "Mobile, landline"], pyqExampleId: "e7b35c39-ec4a-4cef-8e05-86db68353ba4" },
          { cells: ["Audio and visual", "Films, radio, TV, print"] },
          { cells: ["Internet and satellite", "Email, satellite system"], pyqExampleId: "69c9d46f-107f-45a5-875c-7eb53d32c8ce" },
        ],
      },
      pyqExampleId: "252c1a25-9d5b-4890-91ee-ee8ebdcea384",
      selfCheckExample: {
        prompt: "How do satellites help in finding mineral reserves and tracking cyclones?",
        steps: ["Satellites observe the whole earth continuously."],
        answer: "They watch the earth day and night and send information about its surface and atmosphere.",
      },
      practiceSet: [
        { prompt: "Name an early means of communication used by tribal people.", answer: "Coloured smoke" },
        { prompt: "Name two means of telecommunication.", answer: "Mobile and landline" },
        { prompt: "Give two kinds of information satellites provide.", answer: "Any two of daily weather, cyclones, movements of the earth, mineral reserves and latitude and longitude" },
      ],
      traps: [
        {
          title: "Communication carries information",
          body: "Transport moves **goods and people**; communication moves **information**. Keep the two apart in a note on means of communication.",
        },
      ],
    },
  ],
};
