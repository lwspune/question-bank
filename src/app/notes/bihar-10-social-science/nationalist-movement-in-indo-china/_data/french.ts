import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_NM_FRENCH_NOTE: SubtopicNote = {
  subtopicName: "French Colonialism in Indo-China",
  title: "French Colonialism in Indo-China",
  oneLineDefinition:
    "Indo-China (today's Vietnam, Laos and Cambodia) became a French colony in the late nineteenth century; France came for trade and raw materials and ruled through its own education and culture.",
  whyItMatters:
    "2 questions. A 2025 written answer asked the first aim of France in colonising Indo-China, and a 2024 MCQ asked where the Tonkin Free School was set up.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxnm-aims",
      name: "Why France took Indo-China",
      intuition:
        "Britain already held India and Burma and traded with China. France wanted its own foothold in Asia, close to China's huge market, and a land that could feed French industry with rice and rubber.",
      definition:
        "- **Indo-China** is the region between India and China: today's **Vietnam, Laos and Cambodia**.\n" +
        "- French troops landed in Vietnam in **1858**, and **French Indo-China** was later formed as one colony.\n" +
        "**Aims of France:**\n" +
        "- **Trade:** a base close to China for trade with China and its markets.\n" +
        "- **Rivalry with Britain**, which already had colonies in Asia.\n" +
        "- **Raw materials** such as rice and rubber, and markets for French goods.\n" +
        "- **Missionaries** wished to spread Christianity, and France spoke of a mission to civilise the people.\n" +
        "**What French rule did:** it took land, raised taxes, used forced labour on rubber plantations and built canals in the Mekong delta to grow rice for export.",
      formula: {
        label: "An aims answer",
        latex: "\\text{Trade} + \\text{Rivalry} + \\text{Raw materials and markets} + \\text{Religion}",
      },
      authoredExample: {
        prompt: "How did the French exploit the people of Vietnam? Write three points.",
        steps: [
          "Peasants lost land to French settlers and big landlords, and had to pay heavy taxes.",
          "Workers were made to labour on rubber plantations under harsh conditions.",
          "Rice from the Mekong delta was grown for export, so the profits went to the French, not to the farmers.",
        ],
        answer: "Loss of land and heavy taxes, forced labour on plantations, and rice grown for French profit.",
      },
      selfCheckExample: {
        prompt: "Name the three present-day countries that made up French Indo-China.",
        steps: ["The region lies between India and China, east of Thailand."],
        answer: "Vietnam, Laos and Cambodia.",
      },
      practiceSet: [
        { prompt: "In which year did French troops land in Vietnam?", answer: "1858" },
        { prompt: "Which European power was France's main rival for colonies in Asia?", answer: "Britain" },
      ],
      pyqExampleId: "a8ca31ff-9252-47a4-801c-4996d5c7cbe9",
      traps: [
        {
          title: "Religion as the first aim",
          body: "Missionaries came too, but the first aim of France was commercial: a base for trade with China and its markets. Put trade first in the answer.",
        },
        {
          title: "Indo-China means India and China",
          body: "Indo-China is the land between India and China, not the two countries. It was made up of Vietnam, Laos and Cambodia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxnm-school",
      name: "French education and the Tonkin Free School",
      intuition:
        "The French wanted Vietnamese clerks who could read French, but not leaders who would question them. Schools became a battlefield: some Vietnamese used Western learning to build their own nation.",
      definition:
        "- The French taught in **French** and spread French culture, and only a small elite got a good education. Most educated Vietnamese were kept out of good jobs.\n" +
        "- The **Tonkin Free School** was opened in **1907** in **Hanoi**, Vietnam, to give a Western-style education, with science and French.\n" +
        "- Students and nationalists turned schools into places of protest, and Western ideas of freedom spread among them.",
      table: {
        columns: ["Fact", "What to write"],
        rows: [
          {
            cells: ["Tonkin Free School", "Opened in Hanoi, Vietnam, in 1907, for Western-style education"],
            noteAmber: "Board 2024 asked where the Tonkin Free School was established.",
          },
          { cells: ["Language of French schools", "French, with French culture taught as superior"] },
          { cells: ["Effect on the Vietnamese", "An educated group learnt modern ideas of freedom and began to organise"] },
        ],
      },
      pyqExampleId: "ee254672-ade3-4184-b715-de5da59d42d4",
      practiceSet: [
        { prompt: "In which year was the Tonkin Free School opened?", answer: "1907" },
        { prompt: "In which language did French schools in Vietnam teach?", answer: "French" },
      ],
      traps: [
        {
          title: "Tonkin in France",
          body: "Tonkin is the northern part of Vietnam, and the school was opened in Hanoi, its chief city. It was not in France, Laos or Cambodia.",
        },
        {
          title: "Western education made the Vietnamese loyal",
          body: "For many it did the opposite. Educated Vietnamese learnt ideas of freedom and nationalism from it and turned them against French rule.",
        },
      ],
    },
  ],
};
