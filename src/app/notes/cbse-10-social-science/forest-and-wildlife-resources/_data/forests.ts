import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_FW_FORESTS_NOTE: SubtopicNote = {
  subtopicName: "Types and Distribution of Forests",
  title: "Types and Distribution of Forests",
  oneLineDefinition:
    "Much of India's forest is managed by the government and classed as reserved, protected or unclassed.",
  whyItMatters:
    "7 questions. Board papers asked to tell reserved from protected forests in 2023, the order of the classes and the state with the most permanent forest in 2025, and the features of each class and that state again in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxfw-forest-classes",
      name: "Reserved, protected and unclassed forests",
      intuition:
        "Think of three levels of guard. The first is the most guarded and valuable, the second is also shielded, and the third is the leftover land of many owners.",
      definition:
        "The government, through the Forest Department and other departments, owns or manages much of the forest. Reserved and protected forests together are called **permanent forest estates**: they are kept for timber, other produce and protection.",
      table: {
        columns: ["Point", "Reserved", "Protected", "Unclassed"],
        rows: [
          { cells: ["Share of forest land", "More than half", "Almost one-third", "The rest"] },
          {
            cells: ["Value or status", "Most valuable for conservation", "Protected from further depletion", "Other forests and wasteland"],
            noteAmber: "Board 2026 asked for two features of reserved, and separately of protected, forests.",
          },
          { cells: ["Owner", "Government", "Government", "Government, private persons and communities"] },
          { cells: ["Large shares in", "Jammu and Kashmir, Andhra Pradesh, Uttarakhand, Kerala, Tamil Nadu, West Bengal, Maharashtra", "Bihar, Haryana, Punjab, Himachal Pradesh, Odisha, Rajasthan", "All north-eastern states and parts of Gujarat"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which forests of the north-east are mostly managed by local communities?",
        steps: ["All north-eastern states have a very high share of unclassed forests managed by local communities."],
        answer: "Unclassed forests",
      },
      practiceSet: [
        { prompt: "What is the common name for reserved and protected forests together?", answer: "Permanent forest estates" },
        { prompt: "Which class covers the least share of forest land among reserved and protected?", answer: "Protected, with almost one-third against more than half for reserved" },
      ],
      pyqExampleId: "f47e884e-dd83-4a31-94c3-6e7e67f1dac9",
      traps: [
        {
          title: "Swapping the shares",
          body: "Reserved forests are more than half; protected forests are almost one-third.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfw-forest-states",
      name: "Where permanent forests are",
      intuition:
        "Central India is the green heart of the country. It holds the largest block of permanent forest.",
      definition:
        "- **Madhya Pradesh** has the largest area under permanent forests, which make up **75 per cent** of its total forest area.\n" +
        "- Permanent forests are kept for timber, other forest produce and protection.",
      formula: {
        label: "Madhya Pradesh",
        latex: "\\text{permanent forests} = 75\\% \\text{ of its forest area}",
      },
      authoredExample: {
        prompt: "What does it mean to say a state has permanent forests? Answer in two points.",
        steps: [
          "The state has reserved and protected forests.",
          "These are maintained for timber, other forest produce and protective reasons.",
        ],
        answer: "Its forests are reserved or protected and kept for produce and protection.",
      },
      selfCheckExample: {
        prompt: "Name a northern hill state with a large share of its forest under the protected class.",
        steps: ["The book lists Himachal Pradesh among states with a bulk of protected forests."],
        answer: "Himachal Pradesh",
      },
      practiceSet: [
        { prompt: "What share of Madhya Pradesh's forest area is permanent forest?", answer: "75 per cent" },
        { prompt: "Name one southern state with a large share of reserved forests.", answer: "Kerala (or Tamil Nadu, Andhra Pradesh)" },
      ],
      pyqExampleId: "8360c2cd-e86c-4778-9eb4-264a2e79bcbb",
      traps: [
        {
          title: "Largest forest against largest permanent forest",
          body: "The question of permanent forest is answered by Madhya Pradesh. Read the words in the question carefully.",
        },
      ],
    },
  ],
};
