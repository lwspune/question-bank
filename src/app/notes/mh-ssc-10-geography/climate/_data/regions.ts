import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_CL_REGIONS_NOTE: SubtopicNote = {
  subtopicName: "Climatic Regions",
  title: "Climatic Regions: Comparing the Climates of India and Brazil",
  oneLineDefinition:
    "India has a monsoon climate with four seasons, cyclones and Himalayan cold; Brazil is hot near the equator and temperate in the south, wetted by trade winds, with opposite seasons and rare cyclones and snow.",
  whyItMatters:
    "Five questions, one from a board paper: compare the climate of Brazil and India (2022). The textbook adds the same comparison, opposite seasons, rare snowfall in Brazil, and the changes in India's climate from south to north. A comparison wins marks only when every point gives both countries.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssycl-compare",
      name: "India and Brazil side by side",
      intuition:
        "Both countries are big and mostly tropical, so both are hot for much of the year. What differs is the wind that brings the rain and which side of the equator each lies on.",
      definition:
        "**Alike:** both countries lie mostly in the **tropical** region (the Tropic of Cancer passes through the middle of India; the equator passes through northern Brazil), and both show a wide range of climate because of their **latitudinal extent**.\n\n" +
        "**Different:** India's climate is of the **monsoon** type and Brazil's rain comes from the **trade winds**; India faces **cyclones** often and Brazil rarely; India's mountains get **snow**, Brazil almost never; and since India is north of the equator and most of Brazil south of it, their **seasons come at opposite times**.\n\n" +
        "Write a comparison point by point, each line naming both countries, as in the table.",
      table: {
        columns: ["Point", "India", "Brazil"],
        rows: [
          { cells: ["Location", "Tropic of Cancer through the middle; tropical region", "Equator through the north; mostly in the tropical zone"] },
          { cells: ["Type of climate", "Monsoon type, hot throughout the year", "Hot near the equator, temperate near the Tropic of Capricorn"], pyqExampleId: "22eded4d-7fe1-4d6e-8f05-ad256b1c426c" },
          { cells: ["Rain-bearing winds", "South-West Monsoon, then the retreating winds from the north-east", "South-East and North-East Trade winds"] },
          { cells: ["Seasons", "Four seasons (IMD)", "Opposite in time to India's"], pyqExampleId: "c830b051-ca7b-43a0-b161-27584f139d79" },
          { cells: ["Cyclones", "Faced frequently", "Rarely visit the coast"] },
          { cells: ["Snowfall", "Himalayas; minus 40° Celsius in Jammu and Kashmir", "Only in exceptional years (1879, 1957, 1985)"] },
          { cells: ["Rain shadow", "Leeward side of the Ghats; parts of Gujarat and Rajasthan", "The Drought Quadrilateral beyond the escarpment"] },
        ],
      },
      pyqExampleId: "22eded4d-7fe1-4d6e-8f05-ad256b1c426c",
      selfCheckExample: {
        prompt: "Write one point of comparison between India and Brazil on cyclones.",
        steps: [
          "India faces natural disasters like cyclones frequently.",
          "Tropical cyclones rarely visit the coasts of Brazil, because the trade winds converge only weakly near its equatorial coast.",
        ],
        answer: "India faces cyclones frequently, while tropical cyclones rarely visit the coasts of Brazil.",
      },
      practiceSet: [
        { prompt: "Which line of latitude passes through the middle of India?", answer: "The Tropic of Cancer" },
        { prompt: "Name the rain shadow region of Brazil.", answer: "The Drought Quadrilateral" },
        { prompt: "Right or wrong: India and Brazil have the same seasons at the same time.", answer: "Wrong; their seasons come at opposite times" },
      ],
      traps: [
        {
          title: "Every point names both countries",
          body: "\"India has a monsoon climate\" alone is half a point. Write \"India has a monsoon climate, while Brazil's rain comes from the trade winds\". A one-sided compare loses half its marks.",
        },
        {
          title: "Four seasons in the book's names",
          body: "India's seasons are the hot weather season, the season of rainfall (Monsoon), the season of Retreating Monsoon and the cold weather season. Do not swap in \"autumn\": the book does not use it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssycl-south-north",
      name: "India's climate from south to north",
      intuition:
        "Walk India from its southern tip to the Himalayas: the sun gets less direct, the land climbs, and the rain-bearing winds meet one barrier after another. Each step changes the climate.",
      definition:
        "The diversity in India's climate is due to the **latitudinal location** and **altitude** of places.\n" +
        "- **Temperature:** the sunrays are perpendicular up to the Tropic of Cancer, so average temperatures are higher throughout the year, and they **increase towards the south**. In the far north, winter temperatures drop to **minus 40° Celsius** in Jammu and Kashmir and the Himalayas.\n" +
        "- **Rain in the south:** the Eastern and Western Ghats obstruct the moisture-laden winds, so it **rains more in the coastal areas** and less on the leeward side.\n" +
        "- **Rain in the north-west:** the winds blow **parallel to the Aravalis**, so rainfall is **low in parts of Gujarat and Rajasthan**.\n" +
        "- **Rain in the north:** the Himalayas cause **orographic** rainfall; they also block very cold winds from the north.",
      table: {
        columns: ["Going north through", "Temperature", "Rainfall"],
        rows: [
          { cells: ["Southern Peninsula and coasts", "Highest; temperatures increase towards the south", "More on the coasts because of the Ghats, less on the leeward side"], pyqExampleId: "d73064f9-fb3f-4a8e-854b-4718749a308c" },
          { cells: ["Gujarat and Rajasthan", "Very hot summers (Ganganagar 50° C in June)", "Low: winds blow parallel to the Aravalis"] },
          { cells: ["Northern plains to the Himalayas", "Cold winters, minus 40° Celsius in the mountains", "Orographic rain at the Himalayas"] },
        ],
      },
      pyqExampleId: "d73064f9-fb3f-4a8e-854b-4718749a308c",
      selfCheckExample: {
        prompt: "Name the two things the book gives as the cause of the diversity in India's climate.",
        steps: [
          "The book explains India's varied climate by where a place lies and how high it is.",
        ],
        answer: "The latitudinal location and the altitude of the place.",
      },
      practiceSet: [
        { prompt: "In which direction do temperatures increase in India?", answer: "Towards the south" },
        { prompt: "Which hills do the monsoon winds blow parallel to, leaving Gujarat and Rajasthan dry?", answer: "The Aravalis" },
        { prompt: "Why does it rain more on the coasts of the Peninsula?", answer: "The Eastern and Western Ghats obstruct the moisture-laden winds" },
      ],
      traps: [
        {
          title: "Temperature rises to the south, not the north",
          body: "Going north, India gets **colder** in winter, down to minus 40° Celsius in the Himalayas. The book says temperatures **increase towards the south**.",
        },
      ],
    },
  ],
};
