import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_SM_WHY_NOTE: SubtopicNote = {
  subtopicName: "Why Movements Arise",
  title: "Why Movements Arise: Organised Activity on One Issue",
  oneLineDefinition:
    "A movement is organised, collective action by people who take up one particular issue, build public opinion on it and press political parties and the government to resolve it.",
  whyItMatters:
    "Five questions, three of them from board papers: why a movement needs a strong leadership (2022), a true or false that movements do not need a strong leadership (2024), and a true or false that movements are important in a democracy (2026). Both true or false items are also in the textbook exercise.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspsm-why-movements",
      name: "Why movements arise and why a democracy needs them",
      intuition:
        "A political party has to think about everything, from public cleanliness to space research. A movement does the opposite: it holds on to one issue and keeps pushing until the government acts on it.",
      definition:
        "**Why movements arise:**\n" +
        "- All the people in society **cannot participate in political parties** and contribute to social welfare.\n" +
        "- Some people **focus on a particular issue** and pursue it. They **organise people**, follow up the issue constantly, **build public opinion** about it and so **put pressure on political parties and the government** to resolve it.\n" +
        "- This type of organised activity is called a movement. **Organised activity is the essence of any movement.**\n\n" +
        "**Parties and movements are different:** political parties compete for political power and adopt a **comprehensive perspective**. From public cleanliness to space research, they consider all matters from a national perspective and need a programme for all sections of society, so they **cannot concentrate on just one issue**. A movement can.\n\n" +
        "**Why movements are important in a democracy:**\n" +
        "- Different **social problems come under discussion** through movements, and the government then has to pay attention to them.\n" +
        "- Leaders and activists give the government **necessary information** about those issues, which is very useful while **making policies**.\n" +
        "- Movements **increase the participation of people in public life**.\n" +
        "- Some movements oppose a particular decision or policy of the government. The **right to protest** is an important right in a democracy, but it must be used **patiently and responsibly**.\n" +
        "- Movements were suppressed during the British period; in a democratic system, the **existence of movements is an indicator of a healthy democracy**.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Who forms a movement", "People who focus on one particular issue, since all people cannot join political parties"] },
          { cells: ["What a movement does", "Organises people, builds public opinion and puts pressure on parties and the government"] },
          { cells: ["Essence of a movement", "Organised activity"] },
          { cells: ["Party compared with movement", "A party takes a comprehensive view of all issues; a movement concentrates on one issue"] },
          { cells: ["Use to the government", "Problems come under discussion, and activists give information useful for making policies"], pyqExampleId: "4da9c544-6a63-4c94-a752-88aa8308b158", noteAmber: "Board 2026 asked if movements are important in a democracy (True)." },
          { cells: ["Effect on people", "Movements increase the participation of people in public life"], pyqExampleId: "440f8f42-693c-46f8-9917-14a9a889bba1" },
          { cells: ["Right to protest", "An important right in a democracy, to be used patiently and responsibly"] },
        ],
      },
      pyqExampleId: "4da9c544-6a63-4c94-a752-88aa8308b158",
      selfCheckExample: {
        prompt: "Political parties also try to solve the problems of the common people. Why are movements still needed?",
        steps: [
          "A party adopts a comprehensive perspective and must have a programme for all sections of society, so it cannot concentrate on one issue.",
          "A movement takes up one particular issue, builds public opinion on it and presses the parties and the government to resolve it.",
        ],
        answer: "Because a movement keeps one issue in front of the government, which a party with a comprehensive programme cannot do.",
      },
      practiceSet: [
        { prompt: "What is the essence of any movement?", answer: "Organised activity" },
        { prompt: "How should the right to protest be used in a democracy?", answer: "Patiently and responsibly" },
        { prompt: "In a democratic system, the existence of movements is an indicator of what?", answer: "A healthy democratic system" },
        { prompt: "Give the book's range of matters that a political party must consider from a national perspective.", answer: "Everything from public cleanliness to space research" },
      ],
      traps: [
        {
          title: "A movement does not seek power",
          body: "Political parties **compete for political power**. A movement **puts pressure** on parties and the government to resolve one issue. Writing that a movement contests elections confuses the two.",
        },
        {
          title: "Give the reason, not just True",
          body: "For \"movements are important in a democracy\", the mark is in the reason: problems come under discussion, the government must pay attention, activists give information useful for policies, and people's participation in public life increases.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspsm-features",
      name: "What a movement is: its features",
      intuition:
        "Think of any movement you know, such as one against child marriage. It has people acting together, one clear aim, a leader, an organisation and public support. Take any one away and it fades.",
      definition:
        "**Features of a movement:**\n" +
        "- A movement is a **collective action**. People's **active participation** is expected.\n" +
        "- It is formed when people come together in the interest of a **particular issue**. For example, pollution can be a single issue for a movement.\n" +
        "- It has a **particular social objective** or a focussed problem. For example, the movement against corruption aims at ending corruption.\n" +
        "- It has a **leadership**. Leadership keeps the movement active. The **objectives, programme of action and strategy of agitation** are decided by its leaders. **A strong leadership makes a movement effective.**\n" +
        "- It has **organisations**. Without an organisation it is difficult to follow up the issues. For example, a farmers' organisation works for the farmers' movement.\n" +
        "- It needs **public support**. People should feel connected to the issue. Its **programme of action** helps it shape public opinion.\n\n" +
        "Movements are generally devoted to one issue but have an **ideology** behind them. Movements against child marriage and dowry believe in the values of **democracy, women empowerment and social equality**. Sometimes movements gradually get **transformed into political parties**.",
      table: {
        columns: ["Feature", "What it means"],
        rows: [
          { cells: ["Collective action", "People's active participation is expected"] },
          { cells: ["A particular issue", "People come together on one issue, such as pollution"] },
          { cells: ["A social objective", "A focussed aim, such as ending corruption"] },
          { cells: ["Leadership", "Keeps the movement active; decides objectives, programme of action and strategy of agitation; a strong leadership makes it effective"], pyqExampleId: "32b90709-badb-4f0b-970b-ebc4d13a5df9", noteAmber: "Board 2024 asked if movements do not need a strong leadership (False); Board 2022 asked why they need one." },
          { cells: ["Organisation", "Needed to follow up the issues, such as a farmers' organisation"] },
          { cells: ["Public support", "People must feel connected; the programme of action shapes public opinion"] },
          { cells: ["Ideology", "Movements against child marriage and dowry believe in democracy, women empowerment and social equality"] },
        ],
      },
      pyqExampleId: "32b90709-badb-4f0b-970b-ebc4d13a5df9",
      selfCheckExample: {
        prompt: "A group of citizens wants to stop the pollution of their river, but they have no organisation. Why will their movement find it hard to succeed?",
        steps: [
          "Movements need organisations.",
          "Without an organisation it becomes difficult to follow up the issue.",
        ],
        answer: "Without an organisation it is difficult to follow up the issue, so the movement cannot keep up the pressure.",
      },
      practiceSet: [
        { prompt: "Name the three things that the leaders of a movement decide.", answer: "Its objectives, its programme of action and its strategy of agitation" },
        { prompt: "Give the book's example of a movement with a particular social objective.", answer: "The movement against corruption, which aims at ending corruption" },
        { prompt: "Which values do the movements against child marriage and dowry believe in?", answer: "Democracy, women empowerment and social equality" },
        { prompt: "What helps a movement shape public opinion?", answer: "Its programme of action" },
      ],
      traps: [
        {
          title: "One issue, but not without an ideology",
          body: "A movement is devoted to **one issue**, yet it has an **ideology** behind it. Saying a single-issue movement has no values is wrong: the movement against dowry stands for women empowerment and social equality.",
        },
        {
          title: "State what leadership does",
          body: "For the leadership true or false (it is **False** that movements do not need one), write what leaders do: keep the movement **active** and decide its **objectives, programme of action and strategy of agitation**. Listing famous leaders' names does not give the reason.",
        },
      ],
    },
  ],
};
