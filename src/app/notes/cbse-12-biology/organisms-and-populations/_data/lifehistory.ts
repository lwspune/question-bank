import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_OP_LIFEHISTORY_NOTE: SubtopicNote = {
  subtopicName: "Life History Variation",
  title: "Life History Variation",
  oneLineDefinition:
    "Populations evolve the reproductive strategy that maximises their reproductive (Darwinian) fitness in their habitat: breeding once or many times, and making many small or a few large offspring.",
  whyItMatters:
    "One question, an assertion-reason item from the 2026 board paper. The section is short: know what Darwinian fitness is and the examples of each breeding pattern.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbop-lifehistory",
      name: "Reproductive strategies",
      intuition:
        "There is more than one way to leave the most descendants, and each habitat favours its own.",
      definition:
        "- Populations evolve to maximise their **reproductive fitness**, also called **Darwinian fitness** (a high r value), in the habitat in which they live.\n" +
        "- Under a particular set of selection pressures, organisms evolve towards the **most efficient reproductive strategy**.\n" +
        "- Some organisms **breed only once** in their lifetime (Pacific salmon fish, bamboo); others **breed many times** (most birds and mammals).\n" +
        "- Some produce a **large number of small-sized offspring** (oysters, pelagic fishes); others a **small number of large-sized offspring** (birds, mammals).\n" +
        "- Ecologists suggest that life history traits have evolved in relation to the constraints imposed by the **abiotic and biotic components** of the habitat.",
      table: {
        columns: ["Strategy", "Examples NCERT gives"],
        rows: [
          { cells: ["Breed only once in a lifetime", "Pacific salmon fish, bamboo"] },
          { cells: ["Breed many times in a lifetime", "Most birds and mammals"] },
          { cells: ["Many small-sized offspring", "Oysters, pelagic fishes"] },
          { cells: ["A few large-sized offspring", "Birds, mammals"] },
        ],
      },
      selfCheckExample: {
        prompt: "An oyster releases a huge number of tiny eggs, while an elephant raises one large calf at a time. In which life-history trait do they differ, and how?",
        steps: [
          "The number and size of offspring is one of the life-history traits of a population.",
          "Oysters produce a large number of small offspring; mammals such as the elephant produce a small number of large offspring.",
        ],
        answer: "Number and size of offspring: many small ones for the oyster, a few large ones for the elephant",
      },
      practiceSet: [
        { prompt: "What is another name for reproductive fitness?", answer: "Darwinian fitness (a high r value)" },
        { prompt: "Name two organisms that breed only once in their lifetime.", answer: "Pacific salmon fish and bamboo" },
      ],
      pyqExampleId: "930a0de9-516d-4de7-a4e0-3fbee2b6fd4f",
      traps: [
        {
          title: "Birds and mammals are on two lists",
          body: "Birds and mammals both breed many times and produce a small number of large offspring.",
        },
      ],
    },
  ],
};
