import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_NI_STRANDS_NOTE: SubtopicNote = {
  subtopicName: "Differing Strands within the Movement",
  title: "Differing Strands within the Movement",
  oneLineDefinition:
    "Townspeople, Awadh peasants, tribals of the Gudem Hills and Assam plantation workers all answered the call of swaraj, but each meant something different by it.",
  whyItMatters:
    "This page has 19 questions, 18 from board papers of 2022 to 2026, most set as three-mark or five-mark answers. Plantation workers' idea of swaraj, the economic effects of Non-Cooperation, why it slowed in the cities and the peasant and tribal struggles come up again and again.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxni-towns",
      name: "The movement in the towns",
      intuition:
        "Townspeople started it: they left schools, courts and offices and burnt foreign cloth. But they could not stay away for ever, because Indian substitutes were costly or missing.",
      definition:
        "- **Middle classes:** students left government schools and colleges, teachers and headmasters resigned, lawyers gave up practice.\n" +
        "- **Councils:** boycotted in most provinces except **Madras**, where the **Justice Party** (non-Brahmans) saw entry as a way to gain power.\n" +
        "- **Economy:** boycott of foreign goods, picketing of liquor shops, bonfires of foreign cloth. Foreign cloth imports **halved between 1921 and 1922**, from **Rs 102 crore to Rs 57 crore**; merchants refused foreign trade; Indian mills and handlooms produced more.\n" +
        "- **Slowdown:** **khadi** cost more than mill cloth; Indian institutions to replace British ones were slow to come up, so students and lawyers went back.",
      formula: {
        label: "Rise and slowdown in towns",
        latex: "\\text{boycott} \\rightarrow \\text{dramatic economic effect} \\rightarrow \\text{costly khadi and few alternatives} \\rightarrow \\text{slowdown}",
      },
      authoredExample: {
        prompt: "Why could poor people not keep up the boycott of mill cloth, and why did the boycott of British institutions also weaken?",
        steps: [
          "Khadi was often more expensive than mass-produced mill cloth.",
          "The poor could not afford it for long.",
          "Indian institutions had to be set up in place of British ones.",
          "These were slow to come up.",
          "Students, teachers and lawyers trickled back to government schools and courts.",
        ],
        answer: "Khadi was too costly and Indian alternatives were slow to come, so people drifted back.",
      },
      selfCheckExample: {
        prompt: "What is picketing?",
        steps: ["It is a protest in which people block the entrance to a shop, factory or office."],
        answer: "Blocking the entrance of a shop, factory or office as a protest",
      },
      practiceSet: [
        { prompt: "Which province did not boycott the council elections?", answer: "Madras" },
        { prompt: "What did people do with foreign cloth?", answer: "They burnt it in huge bonfires" },
        { prompt: "What does boycott mean?", answer: "Refusing to deal with people, take part in activities or buy and use things, as a form of protest" },
      ],
      pyqExampleId: "e44b461b-5c60-456e-a54c-8a9af1d36644",
      traps: [
        {
          title: "Imports said to have doubled",
          body: "Imports of foreign cloth halved, from Rs 102 crore to Rs 57 crore.",
        },
        {
          title: "Effects and reasons for slowing mixed",
          body: "Keep the boycott's effects apart from the reasons it slowed: cost of khadi and lack of alternative institutions.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxni-awadh",
      name: "Peasants of Awadh and the countryside",
      intuition:
        "Peasants had their own quarrel: landlords who took too much. When the national movement reached the villages, they used the name of Gandhiji for demands he had not made.",
      definition:
        "- Leader: **Baba Ramchandra**, a sanyasi who had been to **Fiji** as an indentured labourer.\n" +
        "- Against **talukdars and landlords**: very high rents and cesses, **begar** (unpaid forced labour), no security of tenure with frequent eviction.\n" +
        "- Demands: lower revenue, end of begar, **social boycott** of landlords. Panchayats held **nai-dhobi bandhs** (no barbers or washermen for landlords).\n" +
        "- **Jawaharlal Nehru** toured the villages; the **Oudh Kisan Sabha** was set up in **October 1920**, with over **300 branches** in a month.\n" +
        "- The Congress was unhappy when, in 1921, houses of talukdars and merchants were attacked, bazaars looted and grain hoards taken. Local leaders said Gandhiji had declared no taxes and land for the poor.\n" +
        "- In **1928** **Vallabhbhai Patel** led the successful **Bardoli Satyagraha** in Gujarat against higher land revenue.",
      formula: {
        label: "A rural struggle joins the movement",
        latex: "\\text{grievances} \\rightarrow \\text{Kisan Sabha} \\rightarrow \\text{Congress integrates} \\rightarrow \\text{violent forms} \\rightarrow \\text{Congress unhappy}",
      },
      authoredExample: {
        prompt: "What was the Bardoli Satyagraha and how did it end?",
        steps: [
          "It was a peasant movement in Bardoli, a taluka in Gujarat.",
          "It took place in 1928.",
          "Peasants opposed an enhancement of land revenue.",
          "Vallabhbhai Patel led it.",
          "It was widely publicised, won much sympathy across India and succeeded.",
        ],
        answer: "A successful 1928 struggle in Bardoli, led by Patel, against higher land revenue.",
      },
      selfCheckExample: {
        prompt: "What was a nai-dhobi bandh?",
        steps: ["It was organised by panchayats.", "It denied landlords the services of barbers and washermen."],
        answer: "A social boycott that denied landlords barbers and washermen",
      },
      practiceSet: [
        { prompt: "Who headed the Oudh Kisan Sabha along with Baba Ramchandra?", answer: "Jawaharlal Nehru" },
        { prompt: "What is begar?", answer: "Labour that villagers were forced to give without payment" },
        { prompt: "What was done to deny landlords the services of barbers and washermen?", answer: "Panchayats organised nai-dhobi bandhs" },
      ],
      pyqExampleId: "50d1059f-5aa9-4167-9bba-68a6516fca50",
      traps: [
        {
          title: "Peasants' actions said to be backed by the Congress",
          body: "The Congress was unhappy with the looting and attacks, even though it tried to bring the Awadh struggle into the movement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxni-tribals",
      name: "The Gudem Hills and Alluri Sitaram Raju",
      intuition:
        "Forest laws took away what hill people had always used. Their leader praised Gandhiji but believed force, not non-violence, would free India.",
      definition:
        "- A **militant guerrilla movement** spread in the **Gudem Hills of Andhra Pradesh** in the early 1920s; the Congress could not approve such methods.\n" +
        "- Cause: closed forests (no grazing, fuelwood or fruit), loss of traditional rights, and forced **begar** to build roads.\n" +
        "- Tribals linked their fight to an all-India agitation by chanting Gandhiji's name and raising slogans for **Swatantra Bharat**.",
      table: {
        columns: ["About Alluri Sitaram Raju", "Detail"],
        rows: [
          {
            cells: ["Claimed powers", "Astrological predictions, healing, surviving bullets; followers saw him as an incarnation of God"],
            pyqExampleId: "e3e8d9c3-ad61-4a65-8f7c-998153699fcb",
            noteAmber: "Board 2025 asked how tribal peasants understood swaraj.",
          },
          { cells: ["Link with Gandhiji", "Inspired by Non-Cooperation; asked people to wear khadi and give up drinking"] },
          { cells: ["Method", "Force: attacks on police stations, attempts to kill British officials, guerrilla war"] },
          { cells: ["End", "Captured and executed in 1924; became a folk hero"] },
        ],
      },
      practiceSet: [
        { prompt: "Why was begar resented in the Gudem Hills?", answer: "The government forced hill people to give unpaid labour for road building" },
        { prompt: "What two habits did Raju ask people to adopt and give up?", answer: "Adopt khadi, give up drinking" },
      ],
      pyqExampleId: "e3e8d9c3-ad61-4a65-8f7c-998153699fcb",
      traps: [
        {
          title: "Raju called a follower of non-violence",
          body: "He praised Gandhiji but held that only force could free India.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxni-plantations",
      name: "Swaraj for Assam plantation workers",
      intuition:
        "For a worker shut inside a tea garden, freedom was simple: to walk out and go home. That is what swaraj meant to them.",
      definition:
        "- Under the **Inland Emigration Act of 1859**, workers could not leave the tea gardens without permission, which was rarely given.\n" +
        "- They understood freedom as the right to move freely **in and out** of the enclosed space and keep a link with their **home village**.\n" +
        "- Their vision was not set by the Congress programme: swaraj meant an end to all suffering.\n" +
        "- Acting in Gandhiji's name, they still joined a movement larger than their locality.",
      table: {
        columns: ["Stage", "What happened"],
        rows: [
          {
            cells: ["Heard of Non-Cooperation", "Thousands defied authorities and left the plantations"],
            pyqExampleId: "6bcd4cf8-d80a-4201-82d6-d9c1ee9e25ac",
            noteAmber: "Board 2022 to 2025 asked the plantation workers' notion of swaraj.",
          },
          { cells: ["Belief", "Gandhi Raj was coming and everyone would get land in their villages"] },
          { cells: ["On the way", "Stuck because of a railway and steamer strike"] },
          { cells: ["End", "Caught by the police and badly beaten; they never reached home"] },
        ],
      },
      practiceSet: [
        { prompt: "Which law restricted the tea garden workers of Assam?", answer: "The Inland Emigration Act of 1859" },
        { prompt: "Which strike left the workers stranded?", answer: "A railway and steamer strike" },
        { prompt: "What did the workers think they would get under Gandhi Raj?", answer: "Land in their own villages" },
      ],
      pyqExampleId: "6bcd4cf8-d80a-4201-82d6-d9c1ee9e25ac",
      traps: [
        {
          title: "Answer about wages",
          body: "The board wants freedom to move, the Act of 1859, leaving for home and the failed journey, not wage demands.",
        },
      ],
    },
  ],
};
