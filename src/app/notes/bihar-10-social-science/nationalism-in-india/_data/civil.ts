import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_NI_CIVIL_NOTE: SubtopicNote = {
  subtopicName: "Towards Civil Disobedience",
  title: "Towards Civil Disobedience",
  oneLineDefinition:
    "An all-British Simon Commission, the Lahore demand for Purna Swaraj and the salt march to Dandi in 1930 began Civil Disobedience; the Gandhi-Irwin Pact and the Poona Pact followed.",
  whyItMatters:
    "6 questions: two in 2024, one in 2025 and three in 2026. Five are MCQs: the movement the Dandi March began (asked in both 2024 and 2025), the number of members of the Simon Commission, another name for the Gandhi-Irwin Pact and the body Khan Abdul Ghaffar Khan founded. One is a written answer (2024): between whom and why the Poona Pact was signed.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxni-salt-march",
      name: "From the Simon Commission to the Dandi March",
      intuition:
        "The British sent a team to decide India's future with not one Indian in it. That insult united every party. The Congress then asked for full freedom, and Gandhiji needed one thing that every Indian, rich or poor, could fight over. He picked salt.",
      definition:
        "- **Simon Commission:** set up in **1927** under **Sir John Simon** to study India's constitution. It had **seven members, all British**, and no Indian. When it arrived in **1928** it was met with the slogan **'Go back Simon'**. Lala Lajpat Rai was beaten by the police at a protest and died of his injuries.\n" +
        "- **Lahore Congress, December 1929:** under **Jawaharlal Nehru** it set **Purna Swaraj** (complete independence) as its goal; **26 January 1930** was to be kept as Independence Day.\n" +
        "- **Eleven demands:** on **31 January 1930** Gandhiji wrote to Viceroy **Irwin**. The most stirring was to **abolish the salt tax**, because salt was used by rich and poor alike.\n" +
        "- **Dandi March:** with **78 volunteers** Gandhiji walked over 240 miles from **Sabarmati** to **Dandi** on the Gujarat coast, from **12 March to 6 April 1930**, and broke the salt law by making salt from sea water. This began the **Civil Disobedience Movement**.\n" +
        "- **Non-Cooperation vs Civil Disobedience:** in the first, people only refused to cooperate; in the second, they were asked to **break colonial laws** too.",
      table: {
        columns: ["Event", "When", "What to remember"],
        rows: [
          { cells: ["Simon Commission arrives", "1928", "Seven British members, no Indian; 'Go back Simon'"], pyqExampleId: "0456b77b-57ed-4228-a2bd-6864ac682ad0", noteAmber: "Board 2026 asked how many members it had." },
          { cells: ["Lahore session", "December 1929", "Purna Swaraj, under Jawaharlal Nehru"] },
          { cells: ["Dandi March", "12 March to 6 April 1930", "Salt law broken; Civil Disobedience begins"], pyqExampleId: "f9ddab6c-226f-4fec-915f-70584c15c9de", noteAmber: "Board 2024 and 2025 both asked which movement the Dandi March began." },
        ],
      },
      selfCheckExample: {
        prompt: "Why did Gandhiji choose salt as the issue for a national movement?",
        steps: [
          "Salt was eaten by the rich and the poor alike; it was one of the most essential items of food.",
          "The tax on salt and the government's monopoly over making it showed British rule at its most oppressive.",
        ],
        answer: "Because every Indian used salt, so a tax on it hurt everyone and could unite the whole nation",
      },
      practiceSet: [
        { prompt: "Who presided over the Lahore Congress of December 1929?", answer: "Jawaharlal Nehru" },
        { prompt: "Why was the Simon Commission boycotted?", answer: "It did not have a single Indian member" },
        { prompt: "How did Civil Disobedience differ from Non-Cooperation?", answer: "People were asked not only to refuse cooperation but also to break colonial laws" },
      ],
      pyqExampleId: "5824f1ed-99ef-4839-ae62-89a462260aa3",
      traps: [
        {
          title: "Dandi March for Quit India",
          body: "The Dandi March of 1930 began Civil Disobedience. Quit India came in 1942, and Non-Cooperation in 1921.",
        },
        {
          title: "Indian members on the Simon Commission",
          body: "All seven members were British. That is exactly why every party, the Muslim League included, boycotted it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxni-pacts",
      name: "The Gandhi-Irwin Pact, the Poona Pact and the Khudai Khidmatgar",
      intuition:
        "A movement is not only marches. It also has talks that pause it, and quarrels inside it. Gandhiji paused the struggle to talk with Irwin, went to London, and then had to settle a deep dispute with Dr Ambedkar over how dalits should vote.",
      definition:
        "- **Khudai Khidmatgar** ('Servants of God'): founded by **Khan Abdul Ghaffar Khan**, the **Frontier Gandhi**, in the North-West Frontier Province in **1929**. When he was arrested in April 1930, crowds protested in the streets of Peshawar.\n" +
        "- **Gandhi-Irwin Pact, 5 March 1931:** signed in Delhi, so also called the **Delhi Pact**. Gandhiji agreed to attend the Round Table Conference in London; the government agreed to release political prisoners. Civil Disobedience was called off.\n" +
        "- **Second Round Table Conference, December 1931:** Gandhiji went, the talks broke down, and Civil Disobedience was started again in 1932.\n" +
        "- **Poona Pact, September 1932:** between **Gandhiji and Dr B. R. Ambedkar**. The British had granted **separate electorates** for dalits (the Communal Award); Gandhiji fasted unto death against it. Under the pact the **Depressed Classes** got **reserved seats** in the provincial and central councils, but chosen by the **general electorate**.",
      table: {
        columns: ["Agreement or body", "When", "Between or by whom", "Result"],
        rows: [
          { cells: ["Khudai Khidmatgar", "1929", "Khan Abdul Ghaffar Khan", "Non-violent movement in the North-West Frontier"], pyqExampleId: "dce87780-3cef-4017-8ed1-1f2797d3ecc5", noteAmber: "Board 2026 asked who founded it." },
          { cells: ["Gandhi-Irwin (Delhi) Pact", "5 March 1931", "Gandhiji and Lord Irwin", "Gandhiji to attend the Round Table Conference; prisoners released"] },
          { cells: ["Poona Pact", "September 1932", "Gandhiji and Dr B. R. Ambedkar", "Reserved seats for Depressed Classes, voted by the general electorate"], pyqExampleId: "823a349b-4166-4907-8ad6-4477c1075544", noteAmber: "Board 2024 asked between whom and why it was signed: name both men and give the cause and the result." },
        ],
      },
      selfCheckExample: {
        prompt: "Why did Gandhiji oppose separate electorates for dalits?",
        steps: [
          "Under separate electorates, only dalit voters would choose dalit members.",
          "Gandhiji believed this would slow down their integration into society.",
        ],
        answer: "He felt separate electorates would keep dalits apart and slow their integration into society",
      },
      practiceSet: [
        { prompt: "Who is called the Frontier Gandhi?", answer: "Khan Abdul Ghaffar Khan" },
        { prompt: "Which conference did Gandhiji agree to attend under the Gandhi-Irwin Pact?", answer: "The Round Table Conference in London" },
        { prompt: "Which association did Dr Ambedkar form for the dalits in 1930?", answer: "The Depressed Classes Association" },
      ],
      pyqExampleId: "5bad3688-4c01-491d-b9c0-4f706f159854",
      traps: [
        {
          title: "Poona Pact gave dalits separate electorates",
          body: "It did the opposite: it replaced separate electorates with reserved seats chosen by all voters together.",
        },
        {
          title: "Gandhi-Irwin Pact called the Lahore or London Agreement",
          body: "It was signed in Delhi, so it is the Delhi Pact. Lahore is the Purna Swaraj session; London is where the Round Table Conference met.",
        },
        {
          title: "Khudai Khidmatgar mixed with the Forward Bloc",
          body: "Ghaffar Khan founded the Khudai Khidmatgar. The Forward Bloc was formed by Subhas Chandra Bose.",
        },
      ],
    },
  ],
};
