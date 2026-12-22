import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_FW_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types and Distribution of Forests",
  title: "Types of Forests and Where They Grow",
  oneLineDefinition:
    "India's forests differ with rainfall, from tropical evergreen forests in the wettest areas to thorn forests in the driest and mangroves on tidal deltas, and the government sorts its forest land into reserved, protected and unclassed forests.",
  whyItMatters:
    "2 questions: a 2024 MCQ on where mangrove forests are mostly found, and a 2026 short answer on where evergreen forests grow in India. Learn each forest type with its rainfall and its regions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxfw-vegetation-types",
      name: "Forest types by rainfall",
      intuition:
        "Rainfall decides the forest. Where it rains almost all year, trees stay green and grow tall and dense. Where the dry season is long, trees shed their leaves. Where rain is scarce, only thorny bushes survive. And where the sea floods the river mouths twice a day, the mangroves stand in salty mud.",
      definition:
        "- **Tropical evergreen forests:** rainfall **above 200 cm** with a short dry season. Found in the **Western Ghats**, the **Andaman and Nicobar** and **Lakshadweep** islands, **upper Assam** and the **Tamil Nadu coast**. Trees: **ebony, mahogany, rosewood, rubber, cinchona**. They look green all year because trees shed leaves at different times.\n" +
        "- **Tropical deciduous (monsoon) forests:** rainfall **200 cm to 70 cm**; trees shed leaves in the dry season. Trees: **teak, sal, bamboo, shisham, sandalwood**.\n" +
        "- **Thorn forests and scrubs:** rainfall **less than 70 cm**, in the dry north-west (Rajasthan, Gujarat). Plants: **acacia, palm, euphorbia, cactus**.\n" +
        "- **Mangrove (tidal) forests:** on coasts and deltas flooded by tides: the deltas of the **Ganga, Mahanadi, Krishna, Godavari and Kaveri**. The largest is the **Sundarbans** in the Ganga-Brahmaputra delta of West Bengal, named after its **sundari** trees and home of the **Royal Bengal tiger**.\n" +
        "- **Montane forests:** on mountains, where the trees change with height.",
      table: {
        columns: ["Forest type", "Rainfall", "Where in India"],
        rows: [
          { cells: ["Tropical evergreen", "Above 200 cm", "Western Ghats, Andaman and Nicobar, Lakshadweep, upper Assam, Tamil Nadu coast"], noteAmber: "Board 2026 asked where evergreen forests are found.", pyqExampleId: "b32a09c2-6f07-4dc2-972c-66b9898af29c" },
          { cells: ["Tropical deciduous", "200 cm to 70 cm", "Jharkhand, Odisha, Chhattisgarh, and the plains of Bihar and Uttar Pradesh"] },
          { cells: ["Thorn and scrub", "Less than 70 cm", "Rajasthan, Gujarat and other dry parts of the north-west"] },
          { cells: ["Mangrove", "Tidal coasts and deltas", "Sundarbans (Ganga-Brahmaputra delta), Mahanadi, Godavari, Krishna and Kaveri deltas"], noteAmber: "Board 2024 asked where mangrove forests are mostly found: the Sundarbans.", pyqExampleId: "19b3c1a0-baad-4982-95c3-62307f23c71c" },
        ],
        caption: "For a \"where is it found\" answer, give the rainfall first, then three or four regions by name.",
      },
      selfCheckExample: {
        prompt: "A forest gets less than 70 cm of rain a year and has acacia and cactus. Name its type and one state where it grows.",
        steps: [
          "Very low rainfall with thorny plants means thorn forest and scrub.",
          "It grows in the dry north-west, for example in Rajasthan.",
        ],
        answer: "Thorn forest; Rajasthan (or Gujarat)",
      },
      practiceSet: [
        { prompt: "Which tree gives the Sundarbans its name?", answer: "The sundari tree" },
        { prompt: "Name two trees of the tropical evergreen forests.", answer: "Ebony and mahogany (or rosewood, rubber, cinchona)" },
        { prompt: "Name two trees of the monsoon (deciduous) forests.", answer: "Teak and sal (or bamboo, shisham, sandalwood)" },
      ],
      pyqExampleId: "b32a09c2-6f07-4dc2-972c-66b9898af29c",
      traps: [
        {
          title: "Evergreen forests in Rajasthan",
          body: "Evergreen forests need over 200 cm of rain. Rajasthan's low rainfall gives thorn forests and scrub.",
        },
        {
          title: "Mangroves in the north-eastern hills",
          body: "Mangroves grow only where tides reach, on coasts and deltas. The largest is the Sundarbans in West Bengal.",
        },
        {
          title: "Teak as an evergreen tree",
          body: "Teak and sal belong to the deciduous (monsoon) forests. Ebony, mahogany and rosewood are the evergreen trees.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxfw-forest-classes",
      name: "Reserved, protected and unclassed forests",
      intuition:
        "The Forest Department keeps its land under three levels of guard. The most tightly guarded is reserved forest, the next is protected forest, and the rest, owned by the government, people or communities, is unclassed.",
      definition:
        "- **Reserved forests:** **more than half** of the total forest land. They are the **most valuable** for conserving forests and wildlife.\n" +
        "- **Protected forests:** **almost one-third** of the forest area, protected from any further depletion.\n" +
        "- **Unclassed forests:** other forests and wastelands owned by the **government, private individuals and communities**. The north-eastern states and parts of Gujarat have many unclassed forests managed by local communities.\n" +
        "- Reserved and protected forests together are called **permanent forest estates**, kept for timber, other forest produce and protection.\n" +
        "- **Bihar**, Haryana, Punjab, Himachal Pradesh, Odisha and Rajasthan have most of their forest under **protected** forests.",
      authoredExample: {
        prompt: "What are permanent forest estates, and why are they kept?",
        steps: [
          "Reserved and protected forests together are called permanent forest estates.",
          "They are kept to produce timber and other forest produce, and to protect the land and its wildlife.",
        ],
        answer: "Reserved and protected forests, kept for timber, forest produce and protection",
      },
      selfCheckExample: {
        prompt: "Under which kind of forest does Bihar have most of its forest land?",
        steps: [
          "Bihar is in one group with Haryana, Punjab, Himachal Pradesh, Odisha and Rajasthan.",
          "These states have the bulk of their forest under protected forests.",
        ],
        answer: "Protected forests",
      },
      practiceSet: [
        { prompt: "Which forests are the most valuable for conservation?", answer: "Reserved forests" },
        { prompt: "About what share of India's forest area is protected forest?", answer: "Almost one-third" },
        { prompt: "Who owns unclassed forests?", answer: "The government, private individuals and communities" },
      ],
      traps: [
        {
          title: "Protected forests as the largest class",
          body: "Reserved forests are the largest, more than half of the forest land. Protected forests are about one-third.",
        },
        {
          title: "Unclassed forests owned only by the government",
          body: "Unclassed forests belong to the government, private individuals and communities alike.",
        },
      ],
    },
  ],
};
