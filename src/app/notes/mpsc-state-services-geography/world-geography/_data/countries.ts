import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_WG_COUNTRIES_NOTE: SubtopicNote = {
  subtopicName: "Continents, Countries and Cities",
  title: "Continents, Countries and Cities",
  oneLineDefinition:
    "Facts about the continents, the largest and smallest countries, the most crowded countries, nicknames of countries, and cities with their rivers.",
  whyItMatters:
    "Nine questions in the bank, six of them on continents and countries. Several ask for an order by area or density, so learn the order, not just the top.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscswgco-countries",
      name: "Continents and countries",
      intuition:
        "Size and crowding run on different scales: the biggest countries are not the densest, and the densest are tiny.",
      definition:
        "- **Africa** is the land of a thousand languages. **Europe** is the only continent without a desert.\n" +
        "- **Vatican City** is the smallest country, under 1 sq km, but its population (about 800) is over 500.\n" +
        "- Area, smallest first: **Argentina, India, Brazil, China, Russia**.\n" +
        "- Density in 2012, highest first: **Monaco, Singapore, Bahrain, Malta, Bangladesh, Mauritius**.\n" +
        "- Nicknames: **Scotland**, Land of Cakes; **Netherlands**, Land of Canals; **Finland**, Land of a Thousand Lakes; **Thailand**, Land of White Elephants.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Land of a thousand languages", "Africa"], pyqExampleId: "ecc84c19-a37f-49ac-9521-8c8203984da5" },
          { cells: ["Only continent without a desert", "Europe"], pyqExampleId: "6e1adfd3-6273-428a-9e5f-25617cd5986a" },
          { cells: ["Vatican: under 1 sq km; under 500 people", "Only the first true"], pyqExampleId: "2304d5fc-8f41-49c7-88c7-6acbbede6fef" },
          { cells: ["Area, smallest first", "Argentina, India, Brazil, China, Russia"], pyqExampleId: "2891a9ec-36d3-4c7e-9472-a344846b8446" },
          { cells: ["Density 2012, highest first", "Monaco, Singapore, Bahrain, Malta, Bangladesh, Mauritius"], pyqExampleId: "53ff3af3-248d-468f-bc6a-e25d5fadacb8" },
          { cells: ["Land of Cakes; Land of Canals", "Scotland; Netherlands"], pyqExampleId: "6c48d0b9-8600-4a89-973d-5e6b05709abd" },
          { cells: ["Thousand Lakes; White Elephants", "Finland; Thailand"], pyqExampleId: "6c48d0b9-8600-4a89-973d-5e6b05709abd" },
        ],
      },
      pyqExampleId: "2891a9ec-36d3-4c7e-9472-a344846b8446",
      selfCheckExample: {
        prompt: "Which is larger, India or Brazil?",
        steps: ["India covers about 3.3 million sq km.", "Brazil covers about 8.5 million sq km."],
        answer: "Brazil.",
      },
      practiceSet: [
        { prompt: "Which continent has no desert?", answer: "Europe" },
        { prompt: "Which country is the Land of a Thousand Lakes?", answer: "Finland" },
      ],
      traps: [
        {
          title: "More than 500 people",
          body: "Vatican City is tiny, but about 800 people live there. Only the area statement is true.",
        },
        {
          title: "Bangladesh is not the densest",
          body: "Most options start with Bangladesh. The small states **Monaco, Singapore, Bahrain and Malta** are all denser.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscswgco-cities",
      name: "Cities and a disaster",
      intuition:
        "City questions give a river or a set of clues; one is a date question about the deadliest cyclone of the century.",
      definition:
        "- **Paris** on the Seine, **Geneva** on the Rhone, **Bonn** on the Rhine, **Kyiv** on the Dnieper.\n" +
        "- **Dar es Salaam** is Tanzania's old capital, main business city, transport centre and a natural port; **Dodoma** is the present capital.\n" +
        "- The cyclone that killed about **3 lakh** people in East Pakistan, now Bangladesh, struck in **1970**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Paris; Geneva", "Seine; Rhone"], pyqExampleId: "b253ff1f-0b45-4059-a88f-09eac01cff25" },
          { cells: ["Bonn; Kyiv", "Rhine; Dnieper"], pyqExampleId: "b253ff1f-0b45-4059-a88f-09eac01cff25" },
          { cells: ["Old capital and port of Tanzania", "Dar es Salaam"], pyqExampleId: "73c56be7-0efd-40ac-aa63-3855eb62aa43" },
          { cells: ["Year of the East Pakistan cyclone", "1970"], pyqExampleId: "9ee5ac9a-07ea-4032-8d9c-1a27bf3de799" },
        ],
      },
      pyqExampleId: "b253ff1f-0b45-4059-a88f-09eac01cff25",
      selfCheckExample: {
        prompt: "On which river does Kyiv stand?",
        steps: ["Kyiv is the capital of Ukraine.", "The great river through it is the Dnieper."],
        answer: "The Dnieper.",
      },
      practiceSet: [
        { prompt: "What is Tanzania's present capital?", answer: "Dodoma" },
        { prompt: "On which river is Geneva?", answer: "The Rhone" },
      ],
      traps: [
        {
          title: "Dodoma is the new capital",
          body: "The clue says **old** capital and natural port. That is **Dar es Salaam**; Dodoma is inland.",
        },
        {
          title: "Bonn is the Rhine, Kyiv the Dnieper",
          body: "Option B swaps them. **Bonn** stands on the **Rhine**.",
        },
      ],
    },
  ],
};
