import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_OF_NATIONALISATION_NOTE: SubtopicNote = {
  subtopicName: "Nationalisation of Banks",
  title: "Nationalisation of Banks",
  oneLineDefinition:
    "Nationalisation of banks means the government taking over the ownership and control of privately owned banks, so that credit reaches farmers, small industries and the poor.",
  whyItMatters:
    "1 question. The 2026 paper asked, as a short answer, what is meant by nationalisation of banks. Give the meaning, the two rounds with their years, and the aim.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxof-nationalise",
      name: "Meaning, rounds and aims of bank nationalisation",
      intuition:
        "Before nationalisation, the large banks were in private hands and lent mostly to big business in towns. When the government became the owner, it could tell banks to open branches in villages and lend to farmers.",
      definition:
        "- **Meaning:** the government takes over the ownership and control of privately owned banks.\n" +
        "- In **1969**, fourteen large commercial banks were nationalised; in **1980**, six more.\n" +
        "**Aims:**\n" +
        "- Take bank credit to agriculture, small industries and weaker sections.\n" +
        "- Open bank branches in villages and backward areas.\n" +
        "- End the control of banks by a few business houses.\n" +
        "- Use the savings of the people for national plans.",
      formula: {
        label: "A short answer on nationalisation",
        latex: "\\text{meaning} + \\text{years and number of banks} + \\text{aim}",
      },
      authoredExample: {
        prompt: "Give two aims of the nationalisation of banks in India.",
        steps: [
          "To take bank credit to sectors that had been left out: agriculture, small industries and weaker sections.",
          "To spread bank branches into villages and backward areas, and end the control of a few business houses.",
        ],
        answer: "Credit for agriculture, small industry and the weaker sections, and banking spread to rural and backward areas.",
      },
      selfCheckExample: {
        prompt: "Who owns a nationalised bank?",
        steps: ["Nationalisation transfers ownership from private owners to the government."],
        answer: "The government.",
      },
      practiceSet: [
        { prompt: "How many banks were nationalised in the second round of 1980?", answer: "Six" },
        { prompt: "In which year were fourteen large commercial banks nationalised?", answer: "1969" },
      ],
      pyqExampleId: "034d0889-3fe4-4661-8e09-4b746539092a",
      traps: [
        {
          title: "Nationalisation as opening a new bank",
          body: "Nationalisation is taking over banks that already exist from private owners. It does not mean the government starting a fresh bank.",
        },
        {
          title: "One round only",
          body: "There were two rounds: fourteen banks in 1969 and six more in 1980. Give both for full marks.",
        },
      ],
    },
  ],
};
