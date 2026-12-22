import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_FW_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types and Distribution of Forests",
  title: "Reserved, Protected and Unclassed Forests",
  oneLineDefinition:
    "India's forests are grouped into reserved forests (more than half the forest land), protected forests (almost one-third) and unclassed forests, and each kind is common in different states.",
  whyItMatters:
    "2 questions, both 3-mark answers from the 2023 paper: the types and distribution of forests (an OR choice), and the difference between reserved and protected forests.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxfw-forest-classes",
      name: "The three types of forest",
      intuition:
        "Most of India's forest land is owned or managed by the government through the Forest Department. To manage it, the land is sorted by how strictly it is guarded: the most strictly kept, the protected, and the rest.",
      definition:
        "- **Reserved forests:** more than **half** of the total forest land. They are the **most valuable** for the conservation of forest and wildlife.\n" +
        "- **Protected forests:** almost **one-third** of the total forest area, declared by the Forest Department. This land is **protected from any further depletion**.\n" +
        "- **Unclassed forests:** other forests and **wastelands** belonging to the government, private individuals and communities.\n" +
        "- Reserved and protected forests together are called **permanent forest estates**. They are kept for producing timber and other forest produce, and for protective reasons.",
      table: {
        columns: ["Point", "Reserved forests", "Protected forests", "Unclassed forests"],
        rows: [
          { cells: ["Share of forest land", "More than half", "Almost one-third", "The rest"] },
          { cells: ["Value", "Most valuable for conservation", "Protected from further depletion", "Forests and wastelands outside the two"] },
          { cells: ["Belongs to", "Government (Forest Department)", "Government (Forest Department)", "Government, private individuals and communities"] },
          { cells: ["Permanent forest estate", "Yes", "Yes", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which forests are called permanent forest estates, and why are they kept?",
        steps: [
          "Reserved and protected forests together are the permanent forest estates.",
          "They are kept for producing timber and other forest produce, and for protective reasons.",
        ],
        answer: "Reserved and protected forests, kept for timber, forest produce and protection",
      },
      practiceSet: [
        { prompt: "Which type of forest covers more than half of India's forest land?", answer: "Reserved forests" },
        { prompt: "Who owns or manages most of India's forest and wildlife resources?", answer: "The government, through the Forest Department" },
        { prompt: "To whom do unclassed forests belong?", answer: "To the government, private individuals and communities" },
      ],
      pyqExampleId: "4bfe6951-eeea-4177-bbde-4669455f6bb6",
      traps: [
        {
          title: "Swapping the shares",
          body: "Reserved forests are more than half of the forest land; protected forests are almost one-third. Writing them the other way round loses the mark.",
        },
        {
          title: "A one-sided difference",
          body: "In a \"difference between\" answer, give each point for BOTH forests, side by side. A table with two columns is the safest layout.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxfw-forest-distribution",
      name: "Where each type of forest is found",
      intuition:
        "The three types are not spread evenly. Some states keep most of their forest as reserved, some as protected, and in the north-east local communities manage most of it. Madhya Pradesh, your own state, leads in permanent forests.",
      definition:
        "- **Madhya Pradesh** has the **largest area under permanent forests**: they are **75 per cent of its total forest area**.\n" +
        "- **Large share of reserved forests:** Jammu and Kashmir, Andhra Pradesh, Uttarakhand, Kerala, Tamil Nadu, West Bengal and Maharashtra.\n" +
        "- **Most forest under protected forests:** Bihar, Haryana, Punjab, Himachal Pradesh, Odisha and Rajasthan.\n" +
        "- **Very high share of unclassed forests**, managed by local communities: all the north-eastern states and parts of Gujarat.",
      table: {
        columns: ["State or region", "Main type of forest"],
        rows: [
          { cells: ["Madhya Pradesh", "Largest area under permanent forests, 75 per cent of its own forest area"] },
          { cells: ["Jammu and Kashmir, Andhra Pradesh, Uttarakhand, Kerala, Tamil Nadu, West Bengal, Maharashtra", "Reserved forests"] },
          { cells: ["Bihar, Haryana, Punjab, Himachal Pradesh, Odisha, Rajasthan", "Protected forests"] },
          { cells: ["North-eastern states and parts of Gujarat", "Unclassed forests, managed by local communities"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name one state with a large share of reserved forests and one state with most of its forest under protected forests.",
        steps: [
          "Reserved: Kerala (or Uttarakhand, Tamil Nadu, Maharashtra).",
          "Protected: Rajasthan (or Punjab, Haryana, Odisha).",
        ],
        answer: "Reserved: Kerala. Protected: Rajasthan",
      },
      practiceSet: [
        { prompt: "Which state has the largest area under permanent forests?", answer: "Madhya Pradesh" },
        { prompt: "Where is the share of unclassed forests very high?", answer: "In all the north-eastern states and parts of Gujarat" },
        { prompt: "What share of Madhya Pradesh's forest area is permanent forest?", answer: "75 per cent" },
      ],
      pyqExampleId: "32a0e41c-4568-4b70-a82f-d234644e6db8",
      traps: [
        {
          title: "75 per cent of India's forests",
          body: "Permanent forests are 75 per cent of Madhya Pradesh's OWN forest area, not 75 per cent of all India's forests.",
        },
        {
          title: "Who runs unclassed forests",
          body: "In the north-east and parts of Gujarat, unclassed forests are managed by local communities, not by the Forest Department.",
        },
      ],
    },
  ],
};
