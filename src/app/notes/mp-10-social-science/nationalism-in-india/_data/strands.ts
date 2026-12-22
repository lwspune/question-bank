import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_NI_STRANDS_NOTE: SubtopicNote = {
  subtopicName: "Differing Strands within the Movement",
  title: "Differing Strands within the Non-Cooperation Movement",
  oneLineDefinition:
    "Town people, Awadh peasants, the tribal people of the Gudem Hills and the plantation workers of Assam all joined Non-Cooperation in 1921, but each group understood swaraj in its own way.",
  whyItMatters:
    "1 question: the 2024 paper asked, in one sentence, who Bhai Bhonsle was, a name the book does not carry. This page's people and places come up inside longer answers instead: the 2026 paper's 4-mark question offered short notes on Swaraj in the Plantations, the Chauri Chaura incident and the Bardoli Satyagraha.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxni-towns",
      name: "Non-Cooperation in the towns",
      intuition:
        "In the cities the movement began with a bang: students walked out, lawyers shut their offices and foreign cloth burned in bonfires. But a boycott only lasts if people have something to use instead, and the poor could not afford khadi for long.",
      definition:
        "- The movement began with **middle-class** people in the cities. Thousands of **students** left government schools and colleges, **headmasters and teachers resigned**, and **lawyers** gave up their practice.\n" +
        "- **Council elections** were boycotted in most provinces except **Madras**, where the **Justice Party**, the party of the non-Brahmans, felt entering the council was one way to gain some power.\n" +
        "- **Economic boycott:** foreign goods were boycotted, liquor shops **picketed** (people blocked their entrance) and foreign cloth burnt in huge bonfires.\n" +
        "- The **import of foreign cloth halved** between 1921 and 1922, its value falling from **Rs 102 crore to Rs 57 crore**. Indian mills and handlooms produced more.\n" +
        "- **Why it slowed down:** khadi was often costlier than mill cloth, so the poor could not buy it for long; and Indian schools and courts to replace the British ones were slow to come up, so students, teachers and lawyers drifted back.",
      formula: {
        label: "Frame for a towns answer",
        latex: "\\text{who joined} \\rightarrow \\text{what they gave up} \\rightarrow \\text{effect on trade} \\rightarrow \\text{why it slowed}",
      },
      authoredExample: {
        prompt: "Give two reasons why the Non-Cooperation Movement slowed down in the cities.",
        steps: [
          "Khadi cloth was often more expensive than mass-produced mill cloth, so poor people could not keep up the boycott for long.",
          "Boycotting British schools and courts needed Indian institutions to use in their place. These were slow to come up, so students, teachers and lawyers went back.",
        ],
        answer: "Khadi was costly for the poor, and Indian institutions to replace British ones were slow to come up",
      },
      selfCheckExample: {
        prompt: "By how many crore rupees did the value of imported foreign cloth fall between 1921 and 1922?",
        steps: [
          "The value fell from Rs 102 crore to Rs 57 crore.",
          "Fall = 102 minus 57 = Rs 45 crore.",
        ],
        answer: "Rs 45 crore (from Rs 102 crore to Rs 57 crore)",
      },
      practiceSet: [
        { prompt: "In which province did a party contest the council elections instead of boycotting them, and which party was it?", answer: "Madras; the Justice Party, the party of the non-Brahmans" },
        { prompt: "What is picketing?", answer: "A protest in which people block the entrance to a shop, factory or office" },
        { prompt: "How did the boycott of foreign cloth help Indian mills?", answer: "As people wore only Indian cloth, the production of Indian textile mills and handlooms went up" },
      ],
      traps: [
        {
          title: "Every province boycotted the elections",
          body: "Madras did not: the Justice Party took part in the council elections there.",
        },
        {
          title: "The movement slowed because people lost interest",
          body: "Give the book's two reasons: khadi cost more than mill cloth, and Indian institutions to replace British ones were slow to come up.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxni-countryside",
      name: "Peasants, tribals and plantation workers",
      intuition:
        "To a peasant in Awadh, swaraj meant no more unpaid labour for the landlord. To a tribal in the Gudem Hills it meant the forest open again. To a tea worker in Assam it meant the right to go home. Same word, very different dreams.",
      definition:
        "- **Awadh peasants** were led by **Baba Ramchandra**, a sanyasi who had been to Fiji as an indentured labourer. They fought talukdars and landlords who demanded very high rents and cesses and made them do **begar** (forced labour without pay). They demanded lower revenue, an end to begar and a social boycott of oppressive landlords; panchayats organised **nai-dhobi bandhs**. The **Oudh Kisan Sabha** was set up by October 1920, headed by Jawaharlal Nehru, Baba Ramchandra and others, with over 300 branches within a month.\n" +
        "- **Gudem Hills (Andhra Pradesh):** a militant guerrilla movement spread in the early 1920s. The government had closed forests to grazing and fuelwood and forced the hill people to do begar for road building. **Alluri Sitaram Raju** led them: he praised Gandhiji and asked people to wear khadi and give up drinking, but said India could be freed only by **force**. He was captured and executed in 1924.\n" +
        "- **Assam plantation workers:** for them freedom meant the right to move in and out of the tea gardens and keep a link with their village. The **Inland Emigration Act of 1859** did not let them leave without permission. Hearing of Non-Cooperation, thousands left for home, believing **Gandhi Raj** was coming. Stranded by a railway and steamer strike, they were caught and beaten by the police.\n" +
        "- **Bardoli Satyagraha (1928):** **Vallabhbhai Patel** led the peasants of Bardoli taluka, Gujarat, against an increase in land revenue. It succeeded.\n" +
        "- **Chauri Chaura (February 1922):** a peaceful demonstration in a bazaar in Gorakhpur turned into a violent clash with the police; hearing of it, Gandhiji halted Non-Cooperation.",
      formula: {
        label: "Frame for a short note on a group",
        latex: "\\text{group and place} + \\text{leader} + \\text{grievance} + \\text{what swaraj meant to them}",
      },
      authoredExample: {
        prompt: "How did the tribal people of the Gudem Hills understand swaraj? Write three points.",
        steps: [
          "The colonial government had closed large forests, so they could not graze cattle or collect fuelwood and fruits, and they were forced to do begar for road building.",
          "Their leader Alluri Sitaram Raju said he was inspired by Non-Cooperation, but he believed India could be freed only by force, not non-violence.",
          "The rebels attacked police stations and fought a guerrilla war for swaraj, a form of struggle the Congress could not approve.",
        ],
        answer: "For them swaraj meant getting back their forest rights, won by armed struggle under Alluri Sitaram Raju",
      },
      selfCheckExample: {
        prompt: "Who led the Awadh peasants, and name two of their demands.",
        steps: [
          "The leader was Baba Ramchandra, a sanyasi who had worked in Fiji as an indentured labourer.",
          "They demanded a reduction of revenue, the abolition of begar and a social boycott of oppressive landlords.",
        ],
        answer: "Baba Ramchandra; reduction of revenue and abolition of begar (also a social boycott of oppressive landlords)",
      },
      practiceSet: [
        { prompt: "What is begar?", answer: "Labour that villagers were forced to give without any payment" },
        { prompt: "Which law stopped Assam plantation workers from leaving the tea gardens?", answer: "The Inland Emigration Act of 1859" },
        { prompt: "Who led the Bardoli Satyagraha and against what?", answer: "Vallabhbhai Patel, against an increase in land revenue in Bardoli, Gujarat" },
      ],
      traps: [
        {
          title: "Alluri Sitaram Raju as a follower of non-violence",
          body: "Raju praised Gandhiji and the khadi programme, but he said India could be freed only by force. His rebels fought a guerrilla war.",
        },
        {
          title: "Plantation workers reaching home",
          body: "They never reached their villages: a railway and steamer strike left them stranded, and the police caught and beat them.",
        },
      ],
    },
  ],
};
