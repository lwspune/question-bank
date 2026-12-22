import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_RE_UPRISINGS_NOTE: SubtopicNote = {
  subtopicName: "The Age of Revolutions: 1830-1848",
  title: "The Age of Revolutions: 1830-1848",
  oneLineDefinition:
    "From 1815 to 1848 Metternich held Europe to the old order, while revolts broke out in Naples, Greece and France, until the revolutions of 1848 swept Louis Philippe and Metternich himself away.",
  whyItMatters:
    "7 questions, the biggest page of the chapter. MCQs asked which land is the cradle of European civilisation and which country Louis Philippe ruled (2024), the year of the Naples revolution (2025), and whose rule the July Revolution of 1830 set up and who was Austria's Chancellor (2026). Short answers asked who followed the golden middle policy (2025) and what the Metternich era means (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxre-metternich-age",
      name: "Metternich and the Metternich era",
      intuition:
        "For about thirty years one man in Vienna acted like a headmaster for all of Europe. Any talk of freedom or a nation was treated as a fire to be stamped out. That is why the years 1815 to 1848 carry his name.",
      definition:
        "- **Duke Metternich** was the **Chancellor of Austria**. He hosted the Congress of Vienna in 1815.\n" +
        "- The **Metternich era** is the period from **1815 to 1848**, when his ideas ruled European politics.\n" +
        "- He stood for **conservatism**: keep the kings, the Church and the old social order, and crush liberal and national movements.\n" +
        "- His tools were **censorship** of the press, police spies and the use of armies to put down revolts.\n" +
        "- He feared France most of all. He said, \"When France sneezes, the rest of Europe catches cold.\"\n" +
        "- The era ended with the **revolutions of 1848**, when revolt reached Vienna and he had to leave office.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Who he was", "Duke Metternich, Chancellor of Austria"],
            noteAmber: "Board 2026 asked, as an MCQ, who was the Chancellor of Austria: Metternich, not Bismarck.",
          },
          { cells: ["Period named after him", "1815 to 1848"] },
          { cells: ["His policy", "Conservatism: restore and protect old monarchies, oppose liberal and national ideas"] },
          { cells: ["His methods", "Censorship of newspapers and books, spies, troops against revolts"] },
          { cells: ["What ended his era", "The revolutions of 1848"] },
        ],
      },
      practiceSet: [
        { prompt: "Which country did Duke Metternich serve as Chancellor?", answer: "Austria" },
        { prompt: "Which political idea did Metternich defend: liberalism or conservatism?", answer: "Conservatism" },
        { prompt: "Which year of revolutions brought the Metternich era to an end?", answer: "1848" },
      ],
      pyqExampleId: "b77c552a-32be-4f4a-b22c-be6752052d0a",
      traps: [
        {
          title: "Metternich called the Chancellor of Germany",
          body: "Metternich was Austria's Chancellor. Bismarck was the Chancellor of Prussia and later of the German Empire, a generation after Metternich.",
        },
        {
          title: "Writing only the dates for the Metternich era",
          body: "A 2-mark answer needs the dates AND what happened in them: Metternich led the conservative powers, restored monarchies, censored the press and crushed revolts until 1848.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxre-early-revolts",
      name: "Early revolts: Naples and the Greek war of independence",
      intuition:
        "The Vienna settlement put kings back, but it could not put the new ideas back in the box. Within a few years liberals in southern Italy and patriots in Greece rose in arms, and much of educated Europe cheered for the Greeks.",
      definition:
        "- **Naples (1820 to 1821):** liberals in the kingdom of Naples rose against their Bourbon king and forced him to grant a constitution. Austrian troops crushed the revolt in **1821**, showing how the Metternich system worked.\n" +
        "- **Greece:** Greece had been part of the **Ottoman Empire** since the fifteenth century. Its struggle for independence began in **1821**.\n" +
        "- The Greeks got help from Greeks living in exile and from West Europeans who loved ancient Greek culture. Poets and artists praised Greece as **the cradle of European civilisation**.\n" +
        "- The English poet **Lord Byron** raised funds and went to fight; he died of fever in **1824**.\n" +
        "- The **Treaty of Constantinople of 1832** recognised Greece as an independent nation.",
      table: {
        columns: ["Event", "Year", "Result"],
        rows: [
          {
            cells: ["Revolt of the liberals in Naples", "1820 to 1821", "Crushed by Austrian troops in 1821"],
            noteAmber: "Board 2025 asked the year of the Naples revolution: 1821.",
          },
          { cells: ["Greek war of independence begins", "1821", "Support from Greeks in exile and West Europeans"] },
          { cells: ["Lord Byron dies in Greece", "1824", "He had raised funds and gone to fight"] },
          { cells: ["Treaty of Constantinople", "1832", "Greece recognised as an independent nation"] },
        ],
      },
      practiceSet: [
        { prompt: "Which empire ruled Greece before its independence?", answer: "The Ottoman Empire" },
        { prompt: "Which English poet died of fever while fighting for the Greeks?", answer: "Lord Byron" },
        { prompt: "Which treaty recognised Greece as an independent nation?", answer: "The Treaty of Constantinople of 1832" },
      ],
      pyqExampleId: "13076f19-c46c-4be1-925c-37056db025e1",
      traps: [
        {
          title: "Cradle of civilisation taken as England",
          body: "England led the Industrial Revolution, but the land praised as the cradle of European civilisation, for its philosophy, art and democracy, is Greece.",
        },
        {
          title: "Greek war dated 1832",
          body: "The war began in 1821. The year 1832 is when the Treaty of Constantinople recognised Greece as independent.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxre-louis-philippe",
      name: "France from the July Revolution of 1830 to 1848",
      intuition:
        "France kept setting the pace. In 1830 Paris threw out its Bourbon king and chose a king who promised to rule with a constitution. Eighteen years later, hungry and jobless Parisians threw him out too.",
      definition:
        "- **July 1830:** liberal revolutionaries overthrew the Bourbon king **Charles X** and set up a **constitutional monarchy** with **Louis Philippe** at its head.\n" +
        "- The July Revolution sparked an uprising in **Brussels**, and **Belgium** broke away from the United Kingdom of the Netherlands.\n" +
        "- **Golden middle policy:** Louis Philippe followed the **golden middle way** (in French, juste milieu): a path between the old conservatives and the radical revolutionaries. He depended on the **rich middle class** for support.\n" +
        "- The policy pleased neither the workers nor the liberals who wanted more rights.\n" +
        "- **1848:** food shortages and unemployment brought Paris onto the streets. Barricades went up and **Louis Philippe was forced to flee**.\n" +
        "- The National Assembly then proclaimed a **Republic**, gave the vote to all adult men above 21, guaranteed the right to work and set up national workshops for jobs.",
      table: {
        columns: ["Year", "Event in France", "Result"],
        rows: [
          {
            cells: ["1830 (July)", "Bourbon king Charles X overthrown", "Constitutional monarchy under Louis Philippe"],
            noteAmber: "Board 2024 asked which country Louis Philippe ruled (France), and Board 2026 whose rule the July Revolution of 1830 set up (Louis Philippe's).",
          },
          { cells: ["1830", "Uprising in Brussels", "Belgium broke away from the Netherlands"] },
          {
            cells: ["1830 to 1848", "Golden middle way of Louis Philippe", "Rule leaning on the rich middle class"],
            noteAmber: "Board 2025 asked who adopted the golden middle policy and why: Louis Philippe, to keep a middle path and the support of the rich middle class.",
          },
          { cells: ["1848", "Food shortage, unemployment, barricades in Paris", "Louis Philippe fled; a Republic was proclaimed"] },
        ],
      },
      practiceSet: [
        { prompt: "Which country broke away from the United Kingdom of the Netherlands after the uprising in Brussels?", answer: "Belgium" },
        { prompt: "Which French king was overthrown in the July Revolution?", answer: "Charles X, a Bourbon king" },
        { prompt: "Who could vote in France after the Republic was proclaimed in 1848?", answer: "All adult men above 21" },
      ],
      pyqExampleId: "48567b3c-0be5-459c-8070-c346dd2dd18a",
      traps: [
        {
          title: "Charles X named as the king set up in 1830",
          body: "Charles X was the king the July Revolution removed. The ruler it put in his place was Louis Philippe.",
        },
        {
          title: "Golden middle policy given to Napoleon III or Metternich",
          body: "The golden middle way belongs to Louis Philippe, the king of France from 1830 to 1848. Write his name, the middle path he chose and the class he leaned on.",
        },
      ],
    },
  ],
};
