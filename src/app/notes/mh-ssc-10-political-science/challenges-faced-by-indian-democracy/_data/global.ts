import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_CD_GLOBAL_NOTE: SubtopicNote = {
  subtopicName: "Challenges before Democracy at the Global Level",
  title: "Challenges before Democracy at the Global Level: Making Democracy Deep Rooted",
  oneLineDefinition:
    "Every nation claims to be democratic, but few protect people's rights; the major challenge before all democratic nations is to deepen the roots of democracy so that it becomes a way of life.",
  whyItMatters:
    "Two questions, one of them from the 2024 board paper: the fill in the blank on the major challenge faced by all democratic nations in the world. The answer is deepening the roots of democracy, and the same item is in the textbook exercise.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspcd-global",
      name: "Democracy at the global level and deepening its roots",
      intuition:
        "Holding elections is like planting a tree. The tree only survives a storm if its roots go deep, and for democracy the roots are values practised by everyone, every day.",
      definition:
        "**Democracy is a continuous living process.** Mere adoption of democracy does not bring it into practice.\n\n" +
        "**At the global level:**\n" +
        "- Today **every nation claims to be democratic**, but **very few** have a democracy that protects the **rights and freedom** of people and gives priority to their **welfare**.\n" +
        "- Many democracies face the challenge of **military take over**.\n" +
        "- The **spread of democratic values** at the global level and the **adoption of true democracy by all nations** is a major challenge.\n" +
        "- Democratic values are **very weak** even in nations where democracy appears deep-rooted.\n\n" +
        "**Political form and way of life:** in nations like India, democracy appears as **voting, elections, governmental structure and judiciary**. This is only the **political form** of democracy. To become a **way of life**, it must be practised in **every aspect of social life**. Measures needed for real cultivation of democracy: **inclusion of all social components**, **autonomy to social institutions**, **empowerment of citizens** and **protection of human values**.\n\n" +
        "**Deepening the roots:** another challenge before democratic nations is to ensure that **democracy becomes deep rooted**. **Freedom, equality, fraternity and justice, peace, development and humanitarianism** should be practised at all levels of society. Mass support for this can be gathered **only through democratic means**.",
      table: {
        columns: ["Challenge", "What the book says"],
        rows: [
          { cells: ["True democracy", "Every nation claims to be democratic, but very few protect people's rights and freedom"] },
          { cells: ["Military take over", "Many democracies face this challenge"] },
          { cells: ["Spreading democratic values", "Adoption of true democracy by all nations"] },
          { cells: ["Deepening the roots of democracy", "Freedom, equality, fraternity, justice, peace, development and humanitarianism at all levels of society"], pyqExampleId: "4d307b0e-065b-4025-8480-04fdbf0f3bd8", noteAmber: "Board 2024 asked this as a fill in the blank." },
          { cells: ["Political form only", "Voting, elections, governmental structure and judiciary are not enough; democracy must become a way of life"] },
        ],
      },
      pyqExampleId: "4d307b0e-065b-4025-8480-04fdbf0f3bd8",
      selfCheckExample: {
        prompt: "A country holds regular elections, but its citizens' rights and freedom are not protected. Has democracy become a way of life there?",
        steps: [
          "Voting and elections are only the political form of democracy.",
          "Democracy becomes a way of life only when it is practised in every aspect of social life and protects people's rights and freedom.",
        ],
        answer: "No. It has only the political form of democracy, not democracy as a way of life.",
      },
      practiceSet: [
        { prompt: "Which challenge from the armed forces do many democracies face?", answer: "Military take over" },
        { prompt: "Name the values that should be practised at all levels of society for democracy to be deep rooted.", answer: "Freedom, equality, fraternity and justice, peace, development and humanitarianism" },
        { prompt: "Through what means alone can mass support for deep-rooted democracy be gathered?", answer: "Democratic means" },
        { prompt: "Name two measures needed for the real cultivation of democracy.", answer: "Any two: inclusion of all social components, autonomy to social institutions, empowerment of citizens, protection of human values" },
      ],
      traps: [
        {
          title: "Global challenge, not India's challenges",
          body: "Religious conflicts, Naxal activities and importance to muscle power are challenges the book discusses for **Indian** democracy. The challenge faced by **all** democratic nations is **deepening the roots of democracy**.",
        },
        {
          title: "Elections alone are not democracy",
          body: "Voting, elections, government and courts are only the **political form**. If asked why democracy is weak even where it looks deep-rooted, say it has not become a **way of life** in every aspect of social life.",
        },
      ],
    },
  ],
};
