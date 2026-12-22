import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HMO_GANDHI_NOTE: SubtopicNote = {
  subtopicName: "Gandhi and the Mass Movements",
  title: "Gandhi and the Mass Movements",
  oneLineDefinition:
    "Gandhi's movements from the local satyagrahas of 1917 and 1918 to Non-Cooperation, the Swaraj Party, Bardoli, the Salt March and the Gandhi-Irwin Pact, each with its year and its leader.",
  whyItMatters:
    "This page holds 8 questions and seven are EASY, but nearly all of them turn on a year. One asks you to spot the wrongly dated pair in a list of four, so the timeline in the first table is the thing to learn by heart.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhmoga-timeline",
      name: "From Champaran to Bardoli, 1917 to 1928",
      intuition:
        "Gandhi tried his method first on three local causes, then on the whole country. When the country's movement turned violent he stopped it, and others filled the gap until Bardoli showed that peasants could still win by satyagraha.",
      definition:
        "In time order:\n" +
        "- **Champaran (1917)**, Bihar: for the indigo farmers. **Ahmedabad mill strike** and **Kheda (1918)**, Gujarat: for mill workers and for peasants whose crops had failed.\n" +
        "- **Young India**: the English weekly Gandhi edited from **1919 to 1931** (his Gujarati paper was **Navajivan**, and later came **Harijan**).\n" +
        "- **Non-Cooperation Movement (1920 to 1922)**: withdrawn after a crowd burned the police station at **Chauri Chaura** (Gorakhpur) on **5 February 1922**, killing 22 policemen.\n" +
        "- **Swaraj Party (1923)**: the Congress-Khilafat Swarajya Party, formed by **C. R. Das** (president) and **Motilal Nehru** (secretary) to fight elections and enter the councils.\n" +
        "- **Bardoli Satyagraha (1928)**, Gujarat: a no-tax campaign against a revenue rise, led by **Vallabhbhai Patel**, whom the women of Bardoli named **Sardar**.",
      table: {
        columns: ["Year", "Event", "Leader"],
        rows: [
          { cells: ["1917", "Champaran Satyagraha, Bihar", "Gandhi"] },
          { cells: ["1918", "Kheda Satyagraha and Ahmedabad mill strike", "Gandhi (Patel at Kheda)"] },
          { cells: ["1920 to 1922", "Non-Cooperation, ended after Chauri Chaura", "Gandhi"], pyqExampleId: "074410db-7446-4764-bad0-a180b4166422" },
          { cells: ["1923", "Swaraj Party", "C. R. Das and Motilal Nehru"], pyqExampleId: "1fd820b8-6212-4dee-ad09-9e864b318df3" },
          { cells: ["1928", "Bardoli Satyagraha", "Vallabhbhai Patel"], pyqExampleId: "ac856b74-b830-48ad-bacc-57bd19cd235b" },
        ],
      },
      pyqExampleId: "f6caa21d-1ad4-47ed-973c-de273e4d47cb",
      selfCheckExample: {
        prompt: "Put these in order: Bardoli Satyagraha, Champaran Satyagraha, Chauri Chaura, formation of the Swaraj Party.",
        steps: ["Champaran 1917.", "Chauri Chaura 1922.", "Swaraj Party 1923.", "Bardoli 1928."],
        answer: "Champaran, Chauri Chaura, Swaraj Party, Bardoli.",
      },
      practiceSet: [
        { prompt: "For which farmers did Gandhi lead the Champaran Satyagraha?", answer: "The indigo farmers of Bihar" },
        { prompt: "Who was the secretary of the Swaraj Party when it was formed in 1923?", answer: "Motilal Nehru" },
        { prompt: "Which title did the women of Bardoli give Vallabhbhai Patel?", answer: "Sardar" },
        { prompt: "Which Gujarati paper did Gandhi publish besides Young India?", answer: "Navajivan" },
      ],
      traps: [
        {
          title: "Chauri Chaura ended Non-Cooperation, not Civil Disobedience",
          body: "Gandhi withdrew **Non-Cooperation** in **February 1922** after Chauri Chaura. Civil Disobedience began eight years later, in 1930.",
        },
        {
          title: "C. R. Das was the president, Motilal the secretary",
          body: "Both founded the Swaraj Party, so a question on who became its **president** wants **C. R. Das**. Hakim Ajmal Khan and M. A. Ansari were Congress leaders who stayed with Gandhi's line.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmoga-salt",
      name: "The Salt March and the Gandhi-Irwin Pact, 1930 to 1931",
      intuition:
        "Salt was taxed in every kitchen, so breaking the salt law was a protest anyone could join. Gandhi walked to the sea, and leaders in other provinces made their own salt marches. A year later a pact with the Viceroy paused the movement.",
      definition:
        "The facts:\n" +
        "- **Dandi March**: Gandhi left **Sabarmati Ashram** on **12 March 1930** with 78 followers and broke the salt law at **Dandi** on **6 April 1930**. This began the **Civil Disobedience Movement**.\n" +
        "- **Other salt marches**: **C. Rajagopalachari** marched from **Tiruchirappalli** to **Vedaranyam** in the Madras Presidency (April 1930). **Sarojini Naidu** led the raid on the **Dharasana** salt works in Gujarat.\n" +
        "- **Gandhi-Irwin Pact (5 March 1931)**: the Congress **suspended Civil Disobedience** and agreed to attend the **Second Round Table Conference** in London; the government agreed to free political prisoners not convicted of violence.",
      table: {
        columns: ["Event", "Date", "Person"],
        rows: [
          { cells: ["Dandi March begins, Sabarmati", "12 March 1930", "Gandhi"] },
          { cells: ["Salt law broken at Dandi", "6 April 1930", "Gandhi"], pyqExampleId: "5632a16d-b5a0-4a65-8654-f7c3de40720f" },
          { cells: ["Vedaranyam salt march", "April 1930", "C. Rajagopalachari"], pyqExampleId: "32d8b147-6d9d-4c43-a58a-484ee55eccd2" },
          { cells: ["Dharasana salt works raid", "May 1930", "Sarojini Naidu"] },
          { cells: ["Gandhi-Irwin Pact", "5 March 1931", "Gandhi and Lord Irwin"], pyqExampleId: "24cbb887-b45e-4f81-a3bf-a97305908da1" },
        ],
      },
      pyqExampleId: "24cbb887-b45e-4f81-a3bf-a97305908da1",
      selfCheckExample: {
        prompt: "From which ashram did Gandhi start the Dandi March, and how many followers walked with him from the start?",
        steps: ["He set out from Sabarmati Ashram, Ahmedabad, on 12 March 1930.", "He began with 78 followers."],
        answer: "Sabarmati Ashram; 78 followers.",
      },
      practiceSet: [
        { prompt: "Which leader made the salt march to Vedaranyam in 1930?", answer: "C. Rajagopalachari" },
        { prompt: "Who led the raid on the Dharasana salt works?", answer: "Sarojini Naidu" },
        { prompt: "Which conference did the Congress agree to attend under the Gandhi-Irwin Pact?", answer: "The Second Round Table Conference" },
      ],
      traps: [
        {
          title: "The pact is 1931, the march is 1930",
          body: "The Dandi March was in **1930**; the **Gandhi-Irwin Pact** that paused it was signed on **5 March 1931**. A pair that dates the pact 1929 or 1930 is wrong.",
        },
        {
          title: "Vedaranyam is the south's Dandi",
          body: "Kamaraj and Sarojini Naidu are put beside Rajagopalachari as distractors. The salt march in the **Madras Presidency** was **Rajagopalachari's**; Sarojini Naidu's was at **Dharasana**, in Gujarat.",
        },
      ],
    },
  ],
};
