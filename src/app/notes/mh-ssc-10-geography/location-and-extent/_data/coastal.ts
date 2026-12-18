import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_LE_COASTAL_NOTE: SubtopicNote = {
  subtopicName: "Coastal States of Brazil",
  title: "Coastal States of Brazil: The States Along the Atlantic",
  oneLineDefinition:
    "Seventeen of Brazil's states touch the Atlantic Ocean, from Amapa in the north to Rio Grande do Sul in the south, while states such as Acre, Amazonas and Mato Grosso lie inland.",
  whyItMatters:
    "Two questions: the board's 2024 odd one out among coastal states of Brazil, where Acre was the answer, and the exercise item on which outline shows Brazil's coast. Read figure 2.2 along the coast once, north to south.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyle-coastal-states",
      name: "Coastal and inland states of Brazil",
      intuition:
        "Follow Brazil's coastline with your finger on figure 2.2 and name each state you pass. Any state your finger never touches is inland.",
      definition:
        "**Coastal states, north to south (figure 2.2):** Amapa, Para, Maranhao, Piaui, Ceara, Rio Grande do Norte, Paraiba, Pernambuco, Alagoas, Sergipe, Bahia, Espirito Santo, Rio de Janeiro, Sao Paulo, Parana, Santa Catarina, Rio Grande do Sul.\n\n" +
        "**Inland states:** Roraima, Amazonas, Acre, Rondonia, Mato Grosso, Mato Grosso do Sul, Goias, Tocantins, Minas Gerais. **Acre** lies in the far west, on the border with Peru and Bolivia.\n\n" +
        "**Shape of the coast:** the coastline runs along the north and the east, and **bulges out eastwards** around Rio Grande do Norte, Paraiba and Pernambuco before turning south-west. The easternmost point of Brazil, **Ponta do Seixas, is in Paraiba** (the book's chapter on transport and communication).",
      table: {
        columns: ["Part of the coast", "Coastal states"],
        rows: [
          { cells: ["North (North Atlantic)", "Amapa, Para, Maranhao, Piaui, Ceara, Rio Grande do Norte"] },
          { cells: ["East, the bulge", "Paraiba, Pernambuco, Alagoas, Sergipe"], pyqExampleId: "eb3a53cb-d0ae-4f78-86c6-4ed04cfeb6ed" },
          { cells: ["East and south-east", "Bahia, Espirito Santo, Rio de Janeiro, Sao Paulo"] },
          { cells: ["South", "Parana, Santa Catarina, Rio Grande do Sul"] },
          { cells: ["Not coastal (example)", "Acre, in the far west"], pyqExampleId: "6913fc99-6039-4022-81be-95ba86d00ecc", noteAmber: "Board 2024: odd one out among Rio de Janeiro, Paraiba, Amapa and Acre." },
        ],
      },
      pyqExampleId: "6913fc99-6039-4022-81be-95ba86d00ecc",
      selfCheckExample: {
        prompt: "Identify the odd one out: Bahia, Ceara, Goias, Santa Catarina.",
        steps: [
          "Bahia, Ceara and Santa Catarina all touch the Atlantic Ocean.",
          "Goias lies in the interior, with no coast.",
        ],
        answer: "Goias, an inland state.",
      },
      practiceSet: [
        { prompt: "Name the southernmost coastal state of Brazil.", answer: "Rio Grande do Sul" },
        { prompt: "Name two inland states of Brazil.", answer: "Any two: Roraima, Amazonas, Acre, Rondonia, Mato Grosso, Mato Grosso do Sul, Goias, Tocantins, Minas Gerais" },
      ],
      traps: [
        {
          title: "Amazonas has no coast",
          body: "The Amazon river reaches the sea, but the **state of Amazonas** is inland. The coastal states at the Amazon's mouth are **Para and Amapa**.",
        },
      ],
    },
  ],
};
