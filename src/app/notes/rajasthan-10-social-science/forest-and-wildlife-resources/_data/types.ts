import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_FW_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types and Distribution of Forests",
  title: "Reserved, Protected and Unclassed Forests and Where They Are",
  oneLineDefinition:
    "The Forest Department sorts India's forests into reserved, protected and unclassed forests, and each state keeps a different mix of them; Rajasthan keeps most of its forest as protected forest.",
  whyItMatters:
    "1 question: a 2026 fill in the blank on what share of the total forest area is protected forest. The exact share of each type, and which states lead in each, are the facts to learn.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxfw-forest-kinds",
      name: "The three kinds of forest and the states that lead in each",
      intuition:
        "Forests are hard to manage, so the government puts them in groups by how strictly they are guarded. Think of three boxes: one locked tight, one guarded, and one left more open. Different states fill the boxes in different ways.",
      definition:
        "- In India most forest and wildlife is **owned or managed by the government** through the **Forest Department** or other departments.\n" +
        "- **Reserved forests:** **more than half** of all forest land. They are thought the **most valuable** for conserving forests and wildlife.\n" +
        "- **Protected forests:** almost **one-third** of the total forest area, as declared by the Forest Department. This land is **protected from any further depletion**.\n" +
        "- **Unclassed forests:** the other forests and **wastelands**, owned by the government, private people and communities.\n" +
        "- Reserved and protected forests together are the **permanent forest estates**, kept for timber, other forest produce and protection.\n" +
        "- **Madhya Pradesh** has the largest area under permanent forests (**75 per cent** of its own forest area).\n" +
        "- **Rajasthan**, with Bihar, Haryana, Punjab, Himachal Pradesh and Odisha, has **most of its forest under protected forests**.",
      table: {
        columns: ["Kind of forest", "Share of forest land", "States that lead"],
        rows: [
          { cells: ["Reserved forests", "More than half", "Jammu and Kashmir, Andhra Pradesh, Uttarakhand, Kerala, Tamil Nadu, West Bengal, Maharashtra"] },
          {
            cells: ["Protected forests", "Almost one-third", "Rajasthan, Bihar, Haryana, Punjab, Himachal Pradesh, Odisha"],
            noteAmber: "Board 2026 fill in the blank asked this share.",
          },
          { cells: ["Unclassed forests", "The rest, with wastelands", "North-eastern states and parts of Gujarat, managed by local communities"] },
        ],
      },
      selfCheckExample: {
        prompt: "What are permanent forest estates, and for what are they kept?",
        steps: [
          "The permanent forest estates are the reserved forests and the protected forests taken together.",
          "The government keeps them to produce timber and other forest goods, and to protect the land.",
        ],
        answer: "Reserved plus protected forests, kept for timber, forest produce and protection",
      },
      practiceSet: [
        { prompt: "Under which kind of forest does Rajasthan keep most of its forest?", answer: "Protected forests" },
        { prompt: "Which kind of forest covers more than half of India's forest land?", answer: "Reserved forests" },
        { prompt: "Who manages the unclassed forests of the north-eastern states?", answer: "Local communities" },
        { prompt: "Which state has the largest area under permanent forests?", answer: "Madhya Pradesh" },
      ],
      pyqExampleId: "88deb389-6a67-46dc-a90e-1deace4b88ae",
      traps: [
        {
          title: "Mixing up the two big shares",
          body: "Reserved forests are MORE THAN HALF of the forest land, and they are the most valuable for conservation. The smaller share belongs to protected forests. Do not swap them in a blank.",
        },
        {
          title: "Unclassed means unowned",
          body: "Unclassed forests are not ownerless. They belong to the government, private people and communities.",
        },
        {
          title: "Madhya Pradesh's figure for all India",
          body: "The 75 per cent is Madhya Pradesh's own share of permanent forest in its forest area, not a share of India's forests.",
        },
      ],
    },
  ],
};
