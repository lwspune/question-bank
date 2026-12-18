import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_LE_STATES_NOTE: SubtopicNote = {
  subtopicName: "States and Administrative Divisions of Brazil",
  title: "States and Administrative Divisions of Brazil: Placing a State on the Map",
  oneLineDefinition:
    "Brazil is divided into states shown on figure 2.2, and to mark one on an outline map you place it by its neighbouring states, borders and coast.",
  whyItMatters:
    "Two questions, both from the board's 2025 papers: mark Parana and mark Maranhao on an outline map of Brazil. Board map questions on Brazil name a state almost every year, so learn each state by what surrounds it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyle-brazil-states",
      name: "Locating Brazil's states",
      intuition:
        "You find a house by the houses next to it. You find a state on an outline map the same way: by the states, countries and sea around it.",
      definition:
        "**Brazil's capital is Brasilia**, in the centre of the country. The states on figure 2.2 can be grouped by their position on the map:\n" +
        "- **North:** Roraima, Amapa, Amazonas, Para.\n" +
        "- **West:** Acre, Rondonia, Mato Grosso, Mato Grosso do Sul.\n" +
        "- **Centre:** Tocantins, Goias.\n" +
        "- **North-east:** Maranhao, Piaui, Ceara, Rio Grande do Norte, Paraiba, Pernambuco, Alagoas, Sergipe, Bahia.\n" +
        "- **South-east:** Minas Gerais, Espirito Santo, Rio de Janeiro, Sao Paulo.\n" +
        "- **South:** Parana, Santa Catarina, Rio Grande do Sul.\n\n" +
        "**To mark a state:** shade it, write its name on it and show the shading in the index.",
      table: {
        columns: ["State", "How to place it"],
        rows: [
          { cells: ["Parana", "In the south; Sao Paulo to the north, Santa Catarina to the south, Mato Grosso do Sul to the north-west, Paraguay and Argentina to the west, a short Atlantic coast on the east"], pyqExampleId: "bd052ef0-c050-40ec-935c-b4a17307626a", noteAmber: "Board 2025 asked to mark Parana." },
          { cells: ["Maranhao", "On the north-east coast; Para to the west, Piaui to the east, Tocantins to the south-west"], pyqExampleId: "fcafe399-65b8-44b8-b374-a40ad3dcb704", noteAmber: "Board 2025 asked to mark Maranhao." },
          { cells: ["Rio Grande do Sul", "The southernmost state, beside Uruguay and Argentina"] },
          { cells: ["Acre", "The far west, beside Peru and Bolivia"] },
          { cells: ["Amapa", "The far north, on the Atlantic, beside French Guiana"] },
        ],
      },
      pyqExampleId: "bd052ef0-c050-40ec-935c-b4a17307626a",
      selfCheckExample: {
        prompt: "Which state of Brazil lies between Parana and Rio Grande do Sul?",
        steps: [
          "Parana is in the south, and Rio Grande do Sul is the southernmost state.",
          "On figure 2.2 the state between them, on the coast, is Santa Catarina.",
        ],
        answer: "Santa Catarina.",
      },
      practiceSet: [
        { prompt: "Name the capital of Brazil.", answer: "Brasilia" },
        { prompt: "Which state of Brazil lies to the north of Parana?", answer: "Sao Paulo" },
        { prompt: "Name two states in the north-east of Brazil.", answer: "Any two: Maranhao, Piaui, Ceara, Rio Grande do Norte, Paraiba, Pernambuco, Alagoas, Sergipe, Bahia" },
      ],
      traps: [
        {
          title: "Shade, name and index",
          body: "A state marked without its name, or without the shading shown in the index, loses the mark. All three parts are needed.",
        },
      ],
    },
  ],
};
