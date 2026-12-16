import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SJ_JUSTICE_NOTE: SubtopicNote = {
  subtopicName: "Diversity, Justice and Public Life",
  title: "Diversity, Justice and Public Life",
  oneLineDefinition:
    "India is diverse, and prejudice and stereotypes lead to discrimination; the Constitution keeps religion apart from the State, laws protect marginalised groups and women, and the government must provide public facilities for all.",
  whyItMatters:
    "All eight questions of the chapter are on this page. Two are on diversity and secularism (a match of prejudice, stereotype, discrimination and diversity, and the meaning of secularism), three on marginalised groups and the law (the Sachar Committee and the years of two Acts), and three on public facilities and markets.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9sjju-diversity",
      name: "Diversity, discrimination and secularism",
      intuition:
        "People differ in language, food, dress and faith, and that variety is diversity. Trouble starts when we judge others for being different, fix them into one picture, and then treat them unfairly.",
      definition:
        "- **Diversity**: differences in language, food, dress, customs and religion.\n" +
        "- **Prejudice**: judging other people **negatively** or seeing them as inferior.\n" +
        "- **Stereotype**: **fixing** a whole group of people **into one image**.\n" +
        "- **Discrimination**: acting on prejudice and treating people unfairly. It leads to **inequality**.\n" +
        "- **Secularism**: the **separation of religion from the State**. In India the State does not favour any religion, does not force any religion on people, and protects every person's freedom of religion.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Diversity", "Differences in language, food, dress and customs"] },
          { cells: ["Prejudice", "Judging people negatively"] },
          { cells: ["Stereotype", "Fixing people into one image"] },
          { cells: ["Discrimination", "Unfair treatment that leads to inequality"] },
          { cells: ["Secularism", "Keeping religion separate from the State"] },
        ],
      },
      selfCheckExample: {
        prompt: "Someone says that all people from one region are lazy. Is this a stereotype or diversity?",
        steps: ["Fixing a whole group of people into one image is a stereotype."],
        answer: "A stereotype",
      },
      practiceSet: [
        { prompt: "What is treating people unfairly because of prejudice called?", answer: "Discrimination" },
        { prompt: "What does the word diversity mean?", answer: "Differences in language, food, dress and customs" },
        { prompt: "What is judging other people negatively, or seeing them as inferior, called?", answer: "Prejudice" },
        { prompt: "Does a secular State force any religion on its people?", answer: "No" },
      ],
      pyqExampleId: "73a7d421-d3f0-4f2c-afce-5358096878c2",
      traps: [
        {
          title: "Prejudice is a thought, discrimination an act",
          body: "Prejudice is a negative judgement in the mind. Discrimination is acting on it, and it produces inequality.",
        },
        {
          title: "Secularism is not monotheism",
          body: "Monotheism is belief in one god. Secularism is keeping religion separate from the State.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9sjju-margin",
      name: "Marginalised groups and the law",
      intuition:
        "Some groups are pushed to the edge of society and lose out on schooling, jobs and respect. The Constitution and special laws try to protect them, often after long campaigns by the people themselves.",
      definition:
        "- To be **marginalised** is to be pushed to the edge of society. Adivasis, Dalits and Muslims are among the groups studied as marginalised.\n" +
        "- The **Justice Rajinder Sachar Committee** (set up in **2005**) studied the social, economic and educational condition of **Muslims** in India.\n" +
        "- The **Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act** was passed in **1989**.\n" +
        "- The **Employment of Manual Scavengers and Construction of Dry Latrines (Prohibition) Act** was passed in **1993**.\n" +
        "- The **Protection of Women from Domestic Violence Act** became law in **2005**, after years of campaigning by women's groups.",
      table: {
        columns: ["Law or committee", "Year"],
        rows: [
          { cells: ["SC and ST (Prevention of Atrocities) Act", "1989"] },
          { cells: ["Manual Scavengers and Dry Latrines (Prohibition) Act", "1993"] },
          { cells: ["Protection of Women from Domestic Violence Act", "2005"] },
          { cells: ["Sachar Committee on the condition of Muslims", "2005"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which year was the Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act passed?",
        steps: ["The Prevention of Atrocities Act came in 1989."],
        answer: "1989",
      },
      practiceSet: [
        { prompt: "In which year was the Sachar Committee set up?", answer: "2005" },
        { prompt: "Who campaigned for years before the law against domestic violence was passed?", answer: "Women's groups" },
        { prompt: "What does it mean for a group to be marginalised?", answer: "It is pushed to the edge of society" },
        { prompt: "Name a law passed in 1989 to protect Dalits and Adivasis.", answer: "The SC and ST (Prevention of Atrocities) Act" },
      ],
      pyqExampleId: "b4b305c9-1959-4562-a238-8d859b0e6be5",
      traps: [
        {
          title: "1989 and 1993 are different Acts",
          body: "The Prevention of Atrocities Act is from 1989. The Act against manual scavenging and dry latrines is from 1993.",
        },
        {
          title: "The Sachar Committee was about Muslims",
          body: "The Sachar Committee looked at the condition of the Muslim community, not Hindus, Sikhs or Parsis.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9sjju-public",
      name: "Public facilities and markets",
      intuition:
        "Clean water, health care and sanitation are needs of every person, rich or poor, so the government must make sure everyone gets them. Markets are different: they are where goods pass from maker to trader to buyer.",
      definition:
        "- **Public facilities** such as **water, health care, sanitation**, electricity, public transport and schools meet people's **basic needs**. They are for **everyone**, and providing them is the **government's responsibility**.\n" +
        "- The right to water is part of the **right to life** (Article 21).\n" +
        "- **Contaminated water** spreads diseases such as **jaundice**, diarrhoea, dysentery and cholera. **Malaria** and **dengue** are spread by **mosquitoes**.\n" +
        "- Kinds of market: **weekly markets**, neighbourhood shops, **shopping complexes and malls** (branded stores, many products under one roof, often entertainment), and **wholesale markets**, where **traders buy from traders** in large amounts.",
      table: {
        columns: ["Disease", "How it spreads"],
        rows: [
          { cells: ["Jaundice (hepatitis A)", "Contaminated water and food"] },
          { cells: ["Cholera, diarrhoea, dysentery", "Contaminated water"] },
          { cells: ["Malaria", "Mosquito bites"] },
          { cells: ["Dengue", "Mosquito bites"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which kind of market do traders buy goods in large amounts from other traders?",
        steps: ["Trade between traders in bulk happens in a wholesale market."],
        answer: "A wholesale market",
      },
      practiceSet: [
        { prompt: "Name two diseases spread by contaminated water.", answer: "Cholera and dysentery (or jaundice, diarrhoea)" },
        { prompt: "Is malaria spread by contaminated water or by mosquitoes?", answer: "By mosquitoes" },
        { prompt: "Under which Article is the right to water part of the right to life?", answer: "Article 21" },
        { prompt: "Name a market held once a week on a fixed day.", answer: "A weekly market" },
      ],
      pyqExampleId: "b97ff1ec-0f47-48e8-83fc-d5e1d1318854",
      traps: [
        {
          title: "Public facilities are for everyone",
          body: "Public facilities are not only for those who can pay. The government, not private companies, is responsible for providing them.",
        },
        {
          title: "Traders trade with traders in wholesale",
          body: "A shopping complex sells to shoppers. Buying and selling between traders happens in a wholesale market.",
        },
        {
          title: "Mosquitoes, not water, spread malaria",
          body: "Malaria and dengue spread through mosquito bites. Jaundice and cholera spread through dirty water.",
        },
      ],
    },
  ],
};
