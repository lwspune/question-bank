import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_NI_STRANDS_NOTE: SubtopicNote = {
  subtopicName: "Differing Strands within the Movement",
  title: "Differing Strands within the Movement",
  oneLineDefinition:
    "Peasants, tribal people and workers joined the struggle in the 1920s, each with their own idea of swaraj, and the left groups such as the Communist Party of India grew out of the workers' and peasants' movements.",
  whyItMatters:
    "1 question: the 2024 paper asked, as an MCQ, where the Communist Party of India was set up. Learn the founding place and year, and who joined the movement with which hope.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxni-peasants-workers",
      name: "Peasants, tribals, workers and the left",
      intuition:
        "The word swaraj meant something different to each group. A tenant in Awadh heard 'no more unpaid labour'. A hill man in Andhra heard 'the forest is ours again'. A tea-garden worker in Assam heard 'you may go home'. Some workers and young leaders then looked to socialism, and the left parties began.",
      definition:
        "- **Awadh peasants:** led by **Baba Ramchandra**, a sanyasi who had once been an indentured labourer in Fiji. They fought talukdars and landlords who took very high rents and forced **begar** (unpaid labour). They wanted lower revenue, an end to begar and a boycott of cruel landlords.\n" +
        "- **Tribal people of the Gudem Hills (Andhra):** the forests they used were closed to them and they were forced into begar on roads. **Alluri Sitarama Raju** led a guerrilla revolt in the early 1920s; he was arrested in May 1924.\n" +
        "- **Assam plantation workers:** the **Inland Emigration Act of 1859** stopped them leaving the tea gardens without permission. Hearing of Non-Cooperation, thousands left and headed home.\n" +
        "- **Bardoli (1928):** **Vallabhbhai Patel** led the peasants of this Gujarat taluka against higher land revenue, and won.\n" +
        "- **Workers and the left:** the **All India Trade Union Congress** was formed in 1920 with **Lala Lajpat Rai** as its first president. The **Communist Party of India** was first formed at **Tashkent in 1920** by **M. N. Roy** and others; a conference at **Kanpur in 1925** organised it inside India.",
      table: {
        columns: ["Group or body", "Leader", "What swaraj or the aim meant"],
        rows: [
          { cells: ["Awadh peasants", "Baba Ramchandra", "Lower rents, no begar"] },
          { cells: ["Gudem Hills tribals", "Alluri Sitarama Raju", "Their forest rights back"] },
          { cells: ["Assam tea workers", "No single leader", "Freedom to leave the gardens and go home"] },
          { cells: ["Communist Party of India (Tashkent, 1920)", "M. N. Roy", "A socialist path for workers and peasants"], pyqExampleId: "c102d22e-7756-4082-945e-4ebdaa6a50f5", noteAmber: "Board 2024 asked where the party was set up: Tashkent, not Kanpur or Delhi." },
        ],
      },
      selfCheckExample: {
        prompt: "What did freedom mean to the plantation workers of Assam?",
        steps: [
          "A law of 1859 kept them inside the tea gardens; they could leave only with permission, which was rarely given.",
          "So freedom meant moving freely in and out and keeping a link with their home villages.",
        ],
        answer: "The right to leave the tea gardens and return to their villages",
      },
      practiceSet: [
        { prompt: "What is begar?", answer: "Labour that villagers were forced to do without any payment" },
        { prompt: "Who led the Bardoli Satyagraha of 1928?", answer: "Vallabhbhai Patel" },
        { prompt: "Who was the first president of the All India Trade Union Congress?", answer: "Lala Lajpat Rai" },
      ],
      pyqExampleId: "c102d22e-7756-4082-945e-4ebdaa6a50f5",
      traps: [
        {
          title: "Kanpur as the founding place of the CPI",
          body: "The party was first formed at Tashkent in 1920. Kanpur (1925) is where a conference organised it inside India.",
        },
        {
          title: "Alluri Sitarama Raju as a Gandhian satyagrahi",
          body: "Raju admired Gandhiji but led an armed guerrilla revolt, a form of struggle the Congress could not approve.",
        },
      ],
    },
  ],
};
