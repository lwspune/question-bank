import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_OP_LIFEHISTORY_NOTE: SubtopicNote = {
  subtopicName: "Life History Variation",
  title: "Life History Variation",
  oneLineDefinition:
    "Each species evolves the way of breeding that gives it the most offspring in its habitat: once or many times in a lifetime, many small young or a few large ones.",
  whyItMatters:
    "One question, an MCQ in the 2024 paper, asked which organisms breed only once in their lifetime. Learn the book's two pairs of examples by name, because the MCQ options mix them up.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbop-breeding",
      name: "Breeding once or many times, many young or few",
      intuition:
        "A species can spend its whole life's effort on one great burst of breeding, or spread it over many seasons. It can make thousands of tiny young that mostly die, or a few big ones that are cared for. Each choice suits some habitats better than others.",
      definition:
        "- Populations evolve to make their **reproductive fitness** as high as possible. This is also called **Darwinian fitness**, a **high r value**, in the habitat they live in.\n" +
        "- Under a given set of selection pressures, organisms evolve towards the **most efficient reproductive strategy**.\n" +
        "- Some breed **only once** in a lifetime: **Pacific salmon fish** and **bamboo**. Others breed **many times**: **most birds and mammals**.\n" +
        "- Some produce a **large number of small offspring**: **oysters** and **pelagic fishes**. Others produce a **small number of large offspring**: **birds and mammals**.\n" +
        "- Ecologists think these life history traits evolved under the limits set by the **abiotic and biotic components** of the habitat.",
      table: {
        columns: ["Strategy", "Examples from the book"],
        rows: [
          { cells: ["Breed once in a lifetime", "Pacific salmon fish, bamboo"] },
          { cells: ["Breed many times in a lifetime", "Most birds and mammals"] },
          { cells: ["Many small offspring", "Oysters, pelagic fishes"] },
          { cells: ["Few large offspring", "Birds, mammals"] },
        ],
      },
      selfCheckExample: {
        prompt: "An oyster sheds a huge number of tiny eggs into the sea, while a pigeon lays two large eggs and sits on them. Which life history contrast do these two show?",
        steps: [
          "The oyster makes a very large number of small offspring.",
          "The pigeon, a bird, makes a small number of large offspring.",
        ],
        answer: "Many small offspring (oyster) against few large offspring (bird)",
      },
      practiceSet: [
        { prompt: "What is another name for reproductive fitness, and which value measures it?", answer: "Darwinian fitness, measured by a high r value" },
        { prompt: "Name two kinds of organisms that produce a large number of small offspring.", answer: "Oysters and pelagic fishes" },
      ],
      pyqExampleId: "832c093a-d136-4537-a7f2-9998312c6617",
      traps: [
        {
          title: "Fruiting every year is breeding many times",
          body: "Litchi and mango trees flower and fruit season after season, so they breed many times. Bamboo flowers once and then dies.",
        },
        {
          title: "Birds and mammals appear in two rows",
          body: "Birds and mammals breed many times AND have a few large offspring. Do not list them as breeding once.",
        },
      ],
    },
  ],
};
