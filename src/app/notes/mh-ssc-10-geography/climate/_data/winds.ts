import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_CL_WINDS_NOTE: SubtopicNote = {
  subtopicName: "Winds and Monsoon",
  title: "Winds and Monsoon: Trade Winds in Brazil, Monsoons in India",
  oneLineDefinition:
    "Brazil's rain comes from the South-East and North-East Trade winds and its coast rarely sees cyclones; India's rain comes from the monsoon winds, first from the Indian Ocean and then again from the north-east as they retreat.",
  whyItMatters:
    "Nine questions, four of them from board papers: the winds that bring Brazil its rain (2022), a short note on the retreating monsoon (2024), and two geographical reasons, India's rain from the North-East Monsoon winds (2020) and the rarity of cyclones in Brazil (2025). Learn each reason as a chain from fact to cause.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssycl-trade-winds",
      name: "The rain-bearing winds of Brazil",
      intuition:
        "Two countries, two kinds of wind. Brazil sits in the belt of the trade winds, which blow towards it from the Atlantic all year. India's rain comes from winds that change direction with the seasons: the monsoons.",
      definition:
        "- Brazil gets rainfall from the **South-East Trade winds** and the **North-East Trade winds**.\n" +
        "- The book's map of Brazil shows these major winds blowing **towards Brazil from the sea**.\n" +
        "- Where the highlands meet the coast, the **escarpments** obstruct these winds and cause **orographic** rainfall in the coastal region.\n" +
        "- India's climate, by contrast, is of the **monsoon** type: its rain comes from the monsoon winds.",
      table: {
        columns: ["Point", "Brazil", "India"],
        rows: [
          { cells: ["Rain-bearing winds", "South-East and North-East Trade winds", "Monsoon winds"], pyqExampleId: "6d38e6d1-445d-4b45-a830-721f2867bc25", noteAmber: "Board 2022 asked: Brazil gets rainfall from south-east and north-east ____ winds (Trade)." },
          { cells: ["Type of climate", "Hot near the equator, temperate near the Tropic of Capricorn", "Monsoon type"] },
          { cells: ["What blocks the winds", "The escarpments of the highlands", "The Eastern and Western Ghats and the Himalayas"] },
        ],
      },
      pyqExampleId: "6d38e6d1-445d-4b45-a830-721f2867bc25",
      selfCheckExample: {
        prompt: "Correct the sentence: \"India gets its rainfall from the South-East Trade winds.\"",
        steps: [
          "The trade winds are the rain-bearing winds of Brazil.",
          "India's climate is of the monsoon type.",
        ],
        answer: "India gets its rainfall from the monsoon winds; it is Brazil that gets rain from the South-East and North-East Trade winds.",
      },
      practiceSet: [
        { prompt: "What type of climate does India have?", answer: "Monsoon type" },
        { prompt: "What obstructs the winds from the sea on Brazil's coast?", answer: "The escarpments of the Brazilian highlands" },
        { prompt: "Name the rain-bearing winds of Brazil that blow from the north-east.", answer: "The North-East Trade winds" },
      ],
      traps: [
        {
          title: "Trade winds for Brazil, monsoons for India",
          body: "The book's exercise tests this both ways: \"Brazil gets a lot of rainfall because of the southwest monsoon winds\" is **Wrong**. Rewrite it with the **South-East and North-East Trade winds**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssycl-cyclones",
      name: "Why tropical cyclones rarely visit Brazil",
      intuition:
        "A cyclone needs winds that come together strongly. On Brazil's equatorial coast the air mostly rises straight up and the trade winds barely meet, so the storm never gets started.",
      definition:
        "Learn this reason as a chain, in the book's words:\n" +
        "- In the **coastal regions near the equator** in Brazil, **differences in temperature are negligible**.\n" +
        "- The winds **move in the vertical direction** in this region.\n" +
        "- The **convergence zone of the trade winds is weak** here.\n" +
        "- As a result, **cyclones are not formed**.\n" +
        "- That is why **tropical cyclones rarely visit the coasts of Brazil**.\n\n" +
        "**India is different:** India faces natural disasters like **erratic rainfall, droughts, cyclones and floods frequently**.",
      table: {
        columns: ["Step", "Brazil's equatorial coast"],
        rows: [
          { cells: ["Temperature", "Differences are negligible"] },
          { cells: ["Movement of winds", "Vertical"] },
          { cells: ["Convergence zone of the trade winds", "Weak"] },
          { cells: ["Result", "Cyclones are not formed; tropical cyclones rarely visit the coast"], pyqExampleId: "02c4c6fd-0c79-48a3-8460-5a8bc1adbc4d" },
        ],
      },
      pyqExampleId: "02c4c6fd-0c79-48a3-8460-5a8bc1adbc4d",
      selfCheckExample: {
        prompt: "Right or wrong: \"India faces tropical cyclones frequently.\" Give the book's support.",
        steps: [
          "The book lists the natural disasters India faces frequently.",
          "Cyclones are in that list, along with erratic rainfall, droughts and floods.",
        ],
        answer: "Right. India faces natural disasters like erratic rainfall, droughts, cyclones and floods frequently.",
      },
      practiceSet: [
        { prompt: "In which direction do the winds move near the equator on Brazil's coast?", answer: "In the vertical direction" },
        { prompt: "How strong is the convergence zone of the trade winds on Brazil's equatorial coast?", answer: "Weak" },
        { prompt: "Name four natural disasters India faces frequently.", answer: "Erratic rainfall, droughts, cyclones and floods" },
      ],
      traps: [
        {
          title: "The reason is the weak convergence",
          body: "Writing only \"Brazil is near the equator\" states a fact without the principle. Give the chain: negligible temperature difference, vertical winds, **weak convergence of the trade winds**, so no cyclones form.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssycl-monsoon",
      name: "The South-West and the retreating monsoon",
      intuition:
        "India's rain arrives in two journeys of the same winds. They come in from the Indian Ocean towards the Himalayas, then turn round and go back, and on the way back they wet some of the Peninsula a second time.",
      definition:
        "**The South-West Monsoon (coming in):**\n" +
        "- High summer temperatures create **low pressure** in the **Punjab plains** and the **Thar desert**; winds from the **high pressure** region in the **Indian Ocean** blow towards the mainland. These **moisture-laden** winds bring rain.\n" +
        "- The **Eastern and Western Ghats** obstruct them, so it **rains more in the coastal areas**; rainfall **reduces on the leeward side** of the hills.\n" +
        "- The winds blow **parallel to the Aravalis**, so rainfall is **low in parts of Gujarat and Rajasthan**.\n" +
        "- They move towards the Himalayas; their moisture-carrying capacity increases and the Himalayas cause **orographic** rainfall.\n\n" +
        "**The Retreating Monsoon (going back):**\n" +
        "- The winds **return from the Himalayan ranges** and their retreating journey starts.\n" +
        "- Blowing **from the north-east towards the Indian Ocean**, they bring rainfall again to **some parts of the Peninsula**.\n" +
        "- **Tamil Nadu** receives its **maximum rainfall** during the retreating monsoon season. On the book's graphs, **Chennai** gets most of its rain at the end of the year, while Delhi, Kolkata and Mumbai get theirs in the middle of the year.\n\n" +
        "**Four seasons** as per the Indian Meteorological Department: the hot weather season, the season of rainfall (Monsoon), the season of Retreating Monsoon and the cold weather season.",
      table: {
        columns: ["Season (IMD)", "What happens"],
        rows: [
          { cells: ["Hot weather season", "Low pressure builds over the Punjab plains and the Thar desert"] },
          { cells: ["Season of rainfall (Monsoon)", "Moisture-laden winds from the Indian Ocean bring rain; heavy on the coasts, low in Gujarat and Rajasthan"] },
          { cells: ["Season of Retreating Monsoon", "Winds from the north-east bring rain again to parts of the Peninsula; Tamil Nadu gets its maximum rain"], pyqExampleId: "da268fab-47ce-40a7-ad2c-b652219b4cac" },
          { cells: ["Cold weather season", "Temperatures drop to minus 40° Celsius in Jammu and Kashmir and parts of the Himalayas"] },
        ],
      },
      pyqExampleId: "da268fab-47ce-40a7-ad2c-b652219b4cac",
      selfCheckExample: {
        prompt: "Why do parts of Gujarat and Rajasthan get little rain from the monsoon winds?",
        steps: [
          "The monsoon winds blow parallel to the Aravalis.",
          "Nothing forces them to rise there, so they drop little rain.",
        ],
        answer: "Because the monsoon winds blow parallel to the Aravalis, so rainfall is low in parts of Gujarat and Rajasthan.",
      },
      practiceSet: [
        { prompt: "Which state of India receives its maximum rainfall in the retreating monsoon season?", answer: "Tamil Nadu" },
        { prompt: "Name the four seasons of India as per the Indian Meteorological Department.", answer: "The hot weather season, the season of rainfall (Monsoon), the season of Retreating Monsoon and the cold weather season" },
        { prompt: "Why does it rain less on the leeward side of the Ghats?", answer: "The Ghats obstruct the winds, so they drop their rain on the coastal side and rainfall reduces on the leeward side" },
      ],
      traps: [
        {
          title: "Same winds, coming back",
          body: "The North-East (retreating) monsoon is the **same** monsoon wind returning from the Himalayan ranges and blowing from the north-east towards the Indian Ocean. Say where it turns back and which part it wets (some parts of the Peninsula, Tamil Nadu most).",
        },
        {
          title: "Name all four seasons",
          body: "The IMD has **four** seasons, and the retreating monsoon is one of them. Writing \"summer, rainy, winter\" misses a season and the mark.",
        },
      ],
    },
  ],
};
