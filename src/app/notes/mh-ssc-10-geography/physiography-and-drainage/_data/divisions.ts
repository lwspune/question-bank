import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_PD_DIVISIONS_NOTE: SubtopicNote = {
  subtopicName: "Physiographic Divisions",
  title: "Physiographic Divisions: Five Units in Each Country",
  oneLineDefinition:
    "India has five physiographic divisions (the Himalayas, the North Indian Plains, the Peninsula, the Coastal Plains and the Island groups), and Brazil has five (the Highlands, the Great Escarpment, the Coastal region, the Plains and the Island groups).",
  whyItMatters:
    "Six questions, two of them from board papers: Brazil is covered mainly by highlands (2022) and marking the Pantanal on Brazil (2020). The exercise adds the difference between the physiography of the two countries, a note on the Great Escarpment and the order of Brazil's units from north-west to south-east.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssypd-divisions",
      name: "The five divisions of India and of Brazil",
      intuition:
        "India's relief has extremes: the world's young, high Himalayas and wide, flat plains. Brazil has neither: it is mostly old, worn highland, with plains only in two places.",
      definition:
        "**India (figure 3.1)** is divided into five major physiographic divisions:\n" +
        "- The Himalayas\n" +
        "- The North Indian Plains\n" +
        "- The Peninsula\n" +
        "- Coastal Plains\n" +
        "- Island groups\n\n" +
        "**Brazil (figure 3.2):** a **large part of Brazil is occupied by highlands, plateaus and small mountains**. There are **no very high and long extending mountains**. Except for the **northern Amazon basin** and the **upper parts of the Paraguay basin in the south-west**, there are **no wide plains**, and even the coastal plains are restricted in expanse. Its divisions are:\n" +
        "- The Highlands\n" +
        "- The Great Escarpment\n" +
        "- The Coastal region\n" +
        "- The Plains\n" +
        "- The Island groups\n\n" +
        "**To differentiate the two:** compare mountains (the young Himalayas against no high mountains), plains (vast North Indian Plains against two small areas), plateaus (the Peninsula against the Brazilian Highlands), coasts (about 7500 km against about 7400 km) and the unit only Brazil has, the Great Escarpment.",
      table: {
        columns: ["Feature", "India", "Brazil"],
        rows: [
          { cells: ["High mountains", "The Himalayas, young fold mountains", "None very high or long"] },
          { cells: ["Plains", "The vast North Indian Plains", "Only the Amazon basin and the Paraguay and Parana source region"] },
          { cells: ["Plateau", "The Peninsula, with many plateaus and hill ranges", "The Brazilian Highlands, covering most of the country"], pyqExampleId: "789b97af-117c-44f3-b27f-0392d8e4cc49", noteAmber: "Board 2022: Brazil is covered mainly by highlands." },
          { cells: ["Coastline", "About 7500 km", "About 7400 km"] },
          { cells: ["A unit of its own", "None like the escarpment", "The Great Escarpment"], pyqExampleId: "2418209c-cb55-4d4e-888b-714f4294da25" },
        ],
      },
      pyqExampleId: "789b97af-117c-44f3-b27f-0392d8e4cc49",
      selfCheckExample: {
        prompt: "Name the five physiographic divisions of India.",
        steps: ["Start from the north: the Himalayas, then the North Indian Plains.", "Then the Peninsula, the Coastal Plains and the Island groups."],
        answer: "The Himalayas, the North Indian Plains, the Peninsula, the Coastal Plains, the Island groups.",
      },
      practiceSet: [
        { prompt: "Right or wrong: Brazil has very high and long extending mountains.", answer: "Wrong. Brazil has no very high and long extending mountains." },
        { prompt: "Name the two areas of Brazil that have wide plains.", answer: "The northern Amazon basin and the upper Paraguay basin in the south-west" },
        { prompt: "Name the five physiographic divisions of Brazil.", answer: "The Highlands, the Great Escarpment, the Coastal region, the Plains, the Island groups" },
      ],
      traps: [
        {
          title: "Brazil has five divisions too",
          body: "Do not drop the **Island groups** from Brazil's list. The book gives five for each country: for Brazil, the Highlands, the Great Escarpment, the Coastal region, the Plains and the Island groups.",
        },
        {
          title: "Highlands, not mountains",
          body: "Brazil is covered mainly by **highlands** (plateaus). Choosing \"mountainous region\" is wrong: the book says Brazil has no very high and long mountains.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypd-brazil-map",
      name: "Reading Brazil's physical map",
      intuition:
        "Walk across figure 3.2 from the north-west to the south-east and the land rises and falls like a wave: highland, the low Amazon basin, then the big highland again, ending in a steep drop to the sea.",
      definition:
        "**From north-west to south-east** on figure 3.2: the **Guyana Highlands**, then the **Amazon river basin** (lying between the two highlands), then the **Brazilian Highlands**.\n\n" +
        "- **Guyana Highlands:** the main part is in Venezuela; in Brazil they cover **Roraima, Para and Amapa** in the north.\n" +
        "- **Amazon basin:** the largest plain land of Brazil, between the Guyana and Brazilian Highlands.\n" +
        "- **Brazilian Highlands** (also the Brazilian Shield or Brazilian Plateau): an extensive plateau over the south.\n" +
        "- **Great Escarpment:** the steep eastern edge of the Highlands. It occupies a very small area, but its slope and its effect on climate make it a separate region. Its altitude is **790 m**; it is very steep from **Sao Paulo to Porto Alegre**. It blocks the **South-east Trade winds**, so the north-eastern part of the highlands is a **rain-shadow area**, and the region north of it is the **'Drought Quadrilateral'**.\n" +
        "- **Pantanal:** one of the largest wetlands in the world, a region of **swamps and marshes** to the **south-west of the highlands**, in north-western **Mato Grosso do Sul**, extending into Argentina.\n\n" +
        "To mark the Pantanal, shade the swampy patch along the upper Paraguay river in the south-west, near the border with Bolivia, name it and show it in the index.",
      table: {
        columns: ["Unit", "Where on figure 3.2"],
        rows: [
          { cells: ["Guyana Highlands", "The far north, on the border with Venezuela"] },
          { cells: ["Amazon river basin", "The north, between the two highlands"], pyqExampleId: "e6577baf-6d3b-4b95-96bd-8c04135fb35b" },
          { cells: ["Brazilian Highlands", "The centre, south and east"] },
          { cells: ["Great Escarpment", "The eastern edge of the Highlands, along the south-east coast"], pyqExampleId: "7e59b070-8f28-4e23-a931-fbc99906448f" },
          { cells: ["Pantanal", "The south-west of the Highlands, along the upper Paraguay river"], pyqExampleId: "906008f3-4b71-42b0-8fa2-cea7f085ae1c", noteAmber: "Board 2020 asked to mark the Pantanal." },
        ],
      },
      pyqExampleId: "906008f3-4b71-42b0-8fa2-cea7f085ae1c",
      selfCheckExample: {
        prompt: "Why is the Great Escarpment treated as a separate physiographic region, though it covers a very small area?",
        steps: [
          "Its slope is very steep.",
          "It blocks the South-east Trade winds, creating a rain-shadow area in the north-eastern part of the highlands.",
        ],
        answer: "Because of the nature of its slope and the effect it has on the climate.",
      },
      practiceSet: [
        { prompt: "What is the dry region to the north of the rain-shadow area of the Brazilian Highlands called?", answer: "The Drought Quadrilateral" },
        { prompt: "Between which two cities is the Great Escarpment very steep?", answer: "Sao Paulo and Porto Alegre" },
        { prompt: "In which states of Brazil do the Guyana Highlands lie?", answer: "Roraima, Para and Amapa" },
      ],
      traps: [
        {
          title: "Pantanal is low wetland",
          body: "The Pantanal is a region of **swamps and marshes**, not a plateau. Place it in the **south-west**, along the Paraguay river, not in the Amazon basin.",
        },
      ],
    },
  ],
};
