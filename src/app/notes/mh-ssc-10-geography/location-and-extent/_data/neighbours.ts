import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_LE_NEIGHBOURS_NOTE: SubtopicNote = {
  subtopicName: "Neighbouring Countries and Boundaries",
  title: "Neighbouring Countries and Boundaries: Who Lies Around India and Brazil",
  oneLineDefinition:
    "India is bordered by Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh and Myanmar, with Sri Lanka across the sea; Brazil touches every South American country except Chile and Ecuador, and faces only the Atlantic Ocean.",
  whyItMatters:
    "Nine questions, six of them from board papers: the neighbour to the south of India and the sea to its west on a printed map (2025), marking Sikkim (2022) and the North Atlantic Ocean (2024), the ocean along Brazil's coast (2026) and the odd one out among states of Brazil, where Uruguay is a country (2026). Fill the book's two direction tables from the maps until you can do it without looking.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyle-india-neighbours",
      name: "India's neighbours and seas",
      intuition:
        "Stand at the centre of India and turn round: mountains and neighbours to the north, east and west, and water on three sides to the south.",
      definition:
        "Figure 2.1 (India, political) shows the countries and water bodies around India. The book asks you to fill a table by direction.\n\n" +
        "- **North:** China, Nepal and Bhutan.\n" +
        "- **North-west and west:** Afghanistan and Pakistan, and the **Arabian Sea** to the west of the peninsula.\n" +
        "- **East:** Bangladesh and Myanmar, and the **Bay of Bengal**.\n" +
        "- **South:** the **Indian Ocean**, with **Sri Lanka** across the sea.\n\n" +
        "**Sikkim** is a small state in the north-east, between Nepal on the west and Bhutan on the east, with China to the north and West Bengal to the south.",
      table: {
        columns: ["Direction", "Countries", "Water body"],
        rows: [
          { cells: ["North", "China, Nepal, Bhutan", "None"] },
          { cells: ["West and north-west", "Pakistan, Afghanistan", "Arabian Sea"], pyqExampleId: "87b71a55-a289-4e0e-885a-8612e4b9b9e7", noteAmber: "Board 2025 asked the sea to the west of India on a map." },
          { cells: ["East", "Bangladesh, Myanmar", "Bay of Bengal"] },
          { cells: ["South", "Sri Lanka (across the sea)", "Indian Ocean"], pyqExampleId: "733ad3ae-2f2e-4881-b1c4-92c348988d07", noteAmber: "Board 2025 asked the neighbour to the south of India." },
        ],
      },
      pyqExampleId: "733ad3ae-2f2e-4881-b1c4-92c348988d07",
      selfCheckExample: {
        prompt: "A student wrote that Pakistan is a neighbouring country to the south-east of India. Correct the sentence.",
        steps: [
          "On figure 2.1, Pakistan lies along India's western and north-western boundary.",
          "To the east lie Bangladesh and Myanmar, and to the south lies Sri Lanka across the sea.",
        ],
        answer: "Pakistan is a neighbouring country to the north-west of India.",
      },
      practiceSet: [
        { prompt: "Name the water body to the east of India.", answer: "The Bay of Bengal" },
        { prompt: "Name the two countries on India's eastern side.", answer: "Bangladesh and Myanmar" },
        { prompt: "Which state of India lies between Nepal and Bhutan?", answer: "Sikkim" },
      ],
      traps: [
        {
          title: "Sri Lanka is south, not east",
          body: "Sri Lanka lies to the **south** of India, across the sea. Bangladesh and Myanmar are the neighbours to the **east**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyle-brazil-neighbours",
      name: "Brazil's neighbours and ocean",
      intuition:
        "Brazil is so big that it touches almost every country of South America. Only the two on the far Pacific side, beyond the Andes, never meet it.",
      definition:
        "Figure 2.2 (Brazil, political) shows Brazil's neighbours and oceans.\n\n" +
        "- **North:** Venezuela, Guyana, Suriname and French Guiana, and the **North Atlantic Ocean**.\n" +
        "- **West:** Colombia (north-west), Peru and Bolivia.\n" +
        "- **South:** Paraguay, Argentina and Uruguay.\n" +
        "- **East:** the **South Atlantic Ocean**.\n\n" +
        "Brazil's whole coastline is on the **Atlantic Ocean**. It has **no coast on the Pacific Ocean**. **Chile and Ecuador** are the two South American countries that do **not** share a border with Brazil.\n\n" +
        "To mark the North Atlantic Ocean, write its name in the sea to the north and north-east of Brazil, above the Equator.",
      table: {
        columns: ["Direction", "Neighbours or ocean"],
        rows: [
          { cells: ["North", "Venezuela, Guyana, Suriname, French Guiana; North Atlantic Ocean"], pyqExampleId: "c430e195-f8aa-4b46-a2c3-2e963df9924f", noteAmber: "Board 2024 asked to mark the North Atlantic Ocean." },
          { cells: ["West", "Colombia, Peru, Bolivia"] },
          { cells: ["South", "Paraguay, Argentina, Uruguay"], pyqExampleId: "b6a4d78b-3d7a-4dca-a560-64cd8366f84a", noteAmber: "Board 2026: Uruguay was the odd one out among states of Brazil." },
          { cells: ["East", "South Atlantic Ocean"], pyqExampleId: "23a16b7a-e6c1-412f-b1b6-619bd415246d", noteAmber: "Board 2026 asked the ocean along Brazil's coast." },
          { cells: ["No border with Brazil", "Chile and Ecuador"], pyqExampleId: "4d33d9ba-b223-4543-b0a2-86e782954a42" },
        ],
      },
      pyqExampleId: "23a16b7a-e6c1-412f-b1b6-619bd415246d",
      selfCheckExample: {
        prompt: "Name the three countries on Brazil's southern border.",
        steps: [
          "Read figure 2.2 along the southern boundary from west to east.",
          "Paraguay, then Argentina, then Uruguay.",
        ],
        answer: "Paraguay, Argentina and Uruguay.",
      },
      practiceSet: [
        { prompt: "Which two South American countries do not share a border with Brazil?", answer: "Chile and Ecuador" },
        { prompt: "Name the ocean to the north of Brazil.", answer: "The North Atlantic Ocean" },
        { prompt: "Identify the odd one out: Venezuela, Peru, Bolivia, Bahia.", answer: "Bahia, a state of Brazil; the others are neighbouring countries" },
      ],
      traps: [
        {
          title: "No Pacific coast",
          body: "Brazil faces only the **Atlantic**: the North Atlantic on its northern coast and the South Atlantic on its eastern coast. Writing that it has a Pacific coastline is wrong.",
        },
        {
          title: "Country or state?",
          body: "Uruguay, Paraguay and Argentina are **countries** beside Brazil. Sao Paulo, Parana and Bahia are **states** of Brazil. Odd one out questions mix the two.",
        },
      ],
    },
  ],
};
