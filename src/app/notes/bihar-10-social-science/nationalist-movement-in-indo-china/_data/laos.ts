import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_NM_LAOS_NOTE: SubtopicNote = {
  subtopicName: "Laos and Cambodia",
  title: "Laos and Cambodia",
  oneLineDefinition:
    "Laos and Cambodia, the other two lands of French Indo-China, won independence from France in the 1950s and then went through coups and civil wars in which communist movements came to power in 1975.",
  whyItMatters:
    "1 question. A 2026 MCQ asked where Captain Kong Le formed a military government. Learn each leader and movement with its country.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxnm-laos",
      name: "Leaders and movements of Laos and Cambodia",
      intuition:
        "Vietnam's war spilled over into its two neighbours. In each, a king or prince, an army officer and a communist movement struggled for power. Pin each name to its country and the MCQ is a matching task.",
      definition:
        "- **Laos:** after independence from France, power was fought over by royalist and communist groups. In **1960 Captain Kong Le** seized power in a military coup. The communist **Pathet Lao** took power in **1975**.\n" +
        "- **Cambodia:** it won independence from France in **1953** under **Norodom Sihanouk**. The communist **Khmer Rouge**, led by **Pol Pot**, took power in **1975**.\n" +
        "- In both countries the war in Vietnam drew in outside powers.",
      table: {
        columns: ["Name", "Country", "Who or what"],
        rows: [
          {
            cells: ["Captain Kong Le", "Laos", "Army officer who seized power in a coup in 1960"],
            noteAmber: "Board 2026 asked where Kong Le formed a military government.",
          },
          { cells: ["Pathet Lao", "Laos", "Communist movement that took power in 1975"] },
          { cells: ["Norodom Sihanouk", "Cambodia", "Ruler under whom Cambodia won independence in 1953"] },
          { cells: ["Khmer Rouge", "Cambodia", "Communist movement led by Pol Pot, in power from 1975"] },
        ],
      },
      pyqExampleId: "04d252f1-49a0-4a8a-84ee-26e43a4d9043",
      practiceSet: [
        { prompt: "Under whose leadership did Cambodia win independence from France?", answer: "Norodom Sihanouk" },
        { prompt: "What was the communist movement of Laos called?", answer: "The Pathet Lao" },
        { prompt: "Who led the Khmer Rouge in Cambodia?", answer: "Pol Pot" },
      ],
      traps: [
        {
          title: "Kong Le in Cambodia or Vietnam",
          body: "Kong Le's coup was in Laos. Cambodia's leading figure of the time was Prince Sihanouk, and Vietnam's were Ho Chi Minh in the North and Ngo Dinh Diem in the South.",
        },
        {
          title: "Sihanouk in Vietnam",
          body: "Norodom Sihanouk belongs to Cambodia. In an MCQ on South Vietnam, his name is a distractor.",
        },
      ],
    },
  ],
};
