import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_HS_URBAN_LAND_NOTE: SubtopicNote = {
  subtopicName: "Urban Land Use",
  title: "Urban Land Use, Mixed Land Use and Urban Problems",
  oneLineDefinition:
    "The eight classes of urban land use, mixed land use, the problems of growing cities, and reading land use land cover maps that compare a city across two dates.",
  whyItMatters:
    "Sixteen questions, three from board papers: chains on urban land use (2024) and urban problems (2026), and a note on mixed land use (2025); the rest read the book's Ichalkaranji and Lonar maps.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscghs-urban-land-use",
      name: "Classes of urban land use and urban problems",
      intuition:
        "A city's land is shared among homes, factories, offices, parks, roads and shops. As it grows, the shares change and the pressure shows as slums and traffic.",
      definition:
        "**Land use in urban areas:**\n\n" +
        "1. **Residential:** land used for dwellings.\n" +
        "2. **Industrial:** land where manufacturing takes place.\n" +
        "3. **Institutional:** schools, universities, insurance offices, cantonments.\n" +
        "4. **Recreational:** parks, playgrounds, theatres.\n" +
        "5. **Transportation:** airports, stations, roads, railways, harbours.\n" +
        "6. **Commercial:** business centres, mixed with residential areas, clustering at the core as the **CBD (Central Business District)**.\n" +
        "7. **Plot layouts:** vacant land on the periphery, developed for building; it **encroaches on farmland** as population grows.\n" +
        "8. **Mixed land use:** residential, commercial and industrial uses **together**, with houses, shops, schools, clinics and open spaces in one place.\n\n" +
        "**Urban problems** fall under economic, social, cultural, environmental, infrastructural and administrative heads: **slums**, crime, traffic, pollution, shortage of housing and water.",
      table: {
        columns: ["Urban land use", "Example"],
        rows: [
          { cells: ["Residential", "Houses, apartments"] },
          { cells: ["Industrial", "Factories, industrial estates"], pyqExampleId: "4799c00a-927e-4bb0-ad27-44ec09679034" },
          { cells: ["Commercial", "Shops, malls, the CBD"] },
          { cells: ["Institutional", "Colleges, offices, cantonments"] },
          { cells: ["Mixed", "Houses, shops and clinics in one area"], pyqExampleId: "f5509a87-2abc-4830-9bcf-a45c74c9385e" },
        ],
      },
      pyqExampleId: "f5509a87-2abc-4830-9bcf-a45c74c9385e",
      selfCheckExample: {
        prompt: "Why is the growth of urban areas linked to land use?",
        steps: ["A city grows only by putting more land to new uses.", "Farmland on the fringe becomes plot layouts, homes and industries."],
        answer: "Urban growth means land changing from rural to urban uses.",
      },
      practiceSet: [
        { prompt: "What is the CBD?", answer: "The Central Business District, the cluster of commercial areas at a city's core" },
        { prompt: "Complete the chain: urban problem, increase in slums, ______.", answer: "Crime" },
        { prompt: "Where are plot layouts usually found?", answer: "On the periphery of urban areas" },
      ],
      traps: [
        {
          title: "Mixed means together in one place",
          body: "Mixed land use is **several uses in the same area** (homes, shops, clinics). A city that simply has many separate zones is not an example of it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscghs-lulc-maps",
      name: "Reading land use land cover maps",
      intuition:
        "Put the same city's map from two dates side by side. Colours that spread show what grew; colours that shrink show what was given up.",
      definition:
        "A **land use land cover (LULC) map** shows each class in its own colour, with an index. To compare two dates:\n\n" +
        "- read the **title, place and years** (Ichalkaranji, Kolhapur district: 2007 and 2017);\n" +
        "- list the **index colours**;\n" +
        "- find which classes **reduced** and which **increased**, and which replaced which.\n\n" +
        "In the book's Ichalkaranji maps, **wasteland scrub turned into industrial areas**, sparse built-up became **dense**, mining and quarries grew in rural parts, some recreation areas reduced, and land **along roads on the fringe urbanised**.",
      table: {
        columns: ["Change (Ichalkaranji, 2007 to 2017)", "Direction"],
        rows: [
          { cells: ["Wasteland scrub", "Reduced, became industrial area"] },
          { cells: ["Agriculture", "Reduced"], pyqExampleId: "077de519-e310-420f-bec6-8b38933af122" },
          { cells: ["Built-up residential", "Increased, sparse to dense"] },
          { cells: ["Mining and quarries", "Increased in rural parts"] },
          { cells: ["Land along fringe roads", "Urbanised"] },
        ],
      },
      pyqExampleId: "92a2664e-0bf7-4162-bbee-333a52e49c1b",
      selfCheckExample: {
        prompt: "On two LULC maps of a town, the pink built-up colour spreads over yellow farmland. What has happened?",
        steps: ["Pink (built-up) has increased.", "Yellow (agriculture) has reduced where the pink spread."],
        answer: "The town has grown over farmland: agricultural land became built-up land.",
      },
      practiceSet: [
        { prompt: "Which river flows through the book's Ichalkaranji map?", answer: "The Panchaganga" },
        { prompt: "Which two years do the Ichalkaranji maps show?", answer: "2007 and 2017" },
      ],
      traps: [
        {
          title: "Name the colour with the class",
          body: "When a map question asks which classes changed, give the **class and its colour** as printed in the index.",
        },
      ],
    },
  ],
};
