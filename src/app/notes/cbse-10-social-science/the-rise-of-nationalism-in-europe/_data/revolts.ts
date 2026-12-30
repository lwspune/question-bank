import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RE_REVOLTS_NOTE: SubtopicNote = {
  subtopicName: "The Age of Revolutions: 1830-1848",
  title: "The Age of Revolutions: 1830-1848",
  oneLineDefinition:
    "Liberalism and nationalism turned to revolt: Greece won independence, poets and musicians built national feeling, hardship brought crowds onto the streets and the middle classes demanded constitutions.",
  whyItMatters:
    "This page has 21 questions, 16 from board papers of 2023 to 2026, and most were 5-mark answers. The themes that came back again and again are the economic hardship of the 1830s, the role of culture and Romanticism, the Greek war of independence, Polish language and the revolution of 1848.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxre-greek-independence",
      name: "July 1830 and the Greek war of independence",
      intuition:
        "Metternich once said that when France sneezes, the rest of Europe catches cold. A revolt in Paris was followed by one in Brussels. Far to the east the Greeks rose too, and Europe's educated people took their side.",
      definition:
        "- Revolutions were led by **liberal-nationalists** of the educated middle class: professors, schoolteachers, clerks and members of the commercial middle classes.\n" +
        "- In **July 1830** the restored **Bourbon** kings of France were overthrown, and a constitutional monarchy under **Louis Philippe** was set up.\n" +
        "- The July Revolution sparked an uprising in **Brussels**, and **Belgium** broke away from the United Kingdom of the Netherlands.\n" +
        "- Greece had been part of the **Ottoman Empire** since the fifteenth century. Its struggle began in **1821**.",
      table: {
        columns: ["Who or what", "Part in the Greek struggle"],
        rows: [
          {
            cells: ["Greeks in exile and many west Europeans", "Gave support; they admired ancient Greek culture"],
            pyqExampleId: "cb144ea7-ae8c-493a-94ae-d21872b58d45",
            noteAmber: "Board 2024 and 2025 asked how the Greek war stirred nationalist feeling across Europe.",
          },
          { cells: ["Poets and artists", "Praised Greece as the cradle of European civilisation and built public opinion against a Muslim empire"] },
          { cells: ["Lord Byron, English poet", "Raised funds, went to fight and died of fever in 1824"] },
          { cells: ["Delacroix, French painter", "Painted The Massacre at Chios in 1824 to win sympathy for the Greeks"] },
          { cells: ["Treaty of Constantinople, 1832", "Recognised Greece as an independent nation"] },
        ],
      },
      practiceSet: [
        { prompt: "Who became the constitutional monarch of France after the July Revolution?", answer: "Louis Philippe" },
        { prompt: "Which state broke away from the United Kingdom of the Netherlands?", answer: "Belgium" },
        { prompt: "Arrange: Treaty of Vienna, Greek struggle begins, Treaty of Constantinople.", answer: "Treaty of Vienna (1815), Greek struggle (1821), Treaty of Constantinople (1832)" },
      ],
      pyqExampleId: "cb144ea7-ae8c-493a-94ae-d21872b58d45",
      traps: [
        {
          title: "Greece listed under the Habsburgs",
          body: "Greece was part of the Ottoman Empire, and the Treaty of Constantinople of 1832 recognised its independence.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxre-romanticism",
      name: "Romanticism and folk culture",
      intuition:
        "You can feel you belong to a people because you know its songs and stories, even if you cannot read. Romantic artists used this. They put feeling above cold reason and looked to ordinary people for the true spirit of a nation.",
      definition:
        "- Nationalism did not grow only through wars and territory. **Culture** helped create the idea of the nation: art and poetry, stories and music.\n" +
        "- **Romanticism** was a cultural movement that tried to build a particular kind of national feeling.\n" +
        "- Romantics criticised the glorification of **reason and science** and stressed **emotions, intuition and mystical feelings**, to create a sense of a shared heritage and a common cultural past.",
      table: {
        columns: ["Person or idea", "What they did or held"],
        rows: [
          {
            cells: ["Johann Gottfried Herder, German philosopher", "True German culture lived among the common people, das volk; folk songs, poetry and dances spread the volksgeist (spirit of the nation)"],
            pyqExampleId: "ddb30344-a603-42d9-ba5b-fa034b2c5944",
            noteAmber: "Board 2024 asked his school of thought; board 2025 asked how Romanticism helped nationalism.",
          },
          { cells: ["Grimm brothers, Jacob and Wilhelm", "Collected folktales over six years, first published in 1812, to oppose French domination and build a German identity"] },
          { cells: ["Vernacular language and folklore", "Carried the national message to mostly illiterate audiences"] },
          { cells: ["Karol Kurpinski, Poland", "Operas and music; made the polonaise and mazurka national symbols"] },
        ],
      },
      practiceSet: [
        { prompt: "What did Herder mean by das volk?", answer: "The common people" },
        { prompt: "Why was collecting folk tales and songs important to nation-building?", answer: "They showed a shared culture and could reach people who could not read" },
        { prompt: "What did the Romantics place above reason and science?", answer: "Emotions, intuition and mystical feelings" },
      ],
      pyqExampleId: "ddb30344-a603-42d9-ba5b-fa034b2c5944",
      traps: [
        {
          title: "Romanticism read as love stories",
          body: "In this chapter it is a cultural movement that built national feeling through art, stories and music, not a type of love writing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxre-poland-language",
      name: "Language as resistance in Poland",
      intuition:
        "A country can disappear from the map and still live in the words people speak. In Poland, speaking Polish in church became a way of saying no to Russian rule.",
      definition:
        "- Poland was **partitioned** at the end of the eighteenth century by **Russia, Prussia and Austria** and no longer existed as an independent territory.\n" +
        "- National feeling was kept alive through **music and language**.\n" +
        "- After the Russian occupation, Polish was forced out of schools and **Russian** imposed everywhere.\n" +
        "- In **1831** an armed rebellion against Russian rule was crushed.",
      table: {
        columns: ["Step", "Result"],
        rows: [
          {
            cells: ["Clergy used Polish for church gatherings and religious instruction", "Polish became a weapon of national resistance"],
            pyqExampleId: "1c1ba003-5095-4704-9a5d-d607403e849c",
            noteAmber: "Board 2026 asked the role of language in Polish nationalism.",
          },
          { cells: ["Priests and bishops refused to preach in Russian", "Many were jailed or sent to Siberia"] },
          { cells: ["Using Polish", "Came to be seen as a symbol of the struggle against Russian dominance"] },
        ],
      },
      practiceSet: [
        { prompt: "Which three powers partitioned Poland?", answer: "Russia, Prussia and Austria" },
        { prompt: "What happened to priests who refused to preach in Russian?", answer: "They were put in jail or sent to Siberia" },
      ],
      pyqExampleId: "1c1ba003-5095-4704-9a5d-d607403e849c",
      traps: [
        {
          title: "Poland described as independent at that time",
          body: "Poland had been divided among three great powers. Its people kept national feeling alive without a state of their own.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxre-hardship",
      name: "Hunger and hardship",
      intuition:
        "When there are more workers than jobs, food costs rise and cheap foreign goods take away your trade, patience runs out. These troubles made crowds ready to revolt.",
      definition:
        "- **More people, fewer jobs:** population rose greatly in the first half of the nineteenth century.\n" +
        "- **Migration:** rural people moved to cities and lived in overcrowded **slums**.\n" +
        "- **Competition:** small producers in towns faced cheap machine-made goods from **England**, especially in textiles, made mainly in homes and small workshops.\n" +
        "- **Feudal burden:** where aristocrats still held power, peasants carried feudal dues and obligations.\n" +
        "- **Bad harvests and dear food** led to widespread **pauperism** (great poverty) in town and country.\n" +
        "- In **1845** weavers in **Silesia** revolted against contractors who cut their payments; eleven weavers were shot.",
      formula: {
        label: "Why hardship led to revolt",
        latex: "\\text{more people} + \\text{few jobs} + \\text{cheap imports} + \\text{dear food} \\rightarrow \\text{poverty} \\rightarrow \\text{revolt}",
      },
      authoredExample: {
        prompt: "How did distress in France in 1848 lead to the fall of the monarch?",
        steps: [
          "It was a year of food shortages and widespread unemployment.",
          "People of Paris came out on the roads and put up barricades.",
          "Louis Philippe was forced to flee.",
          "A National Assembly proclaimed a republic.",
          "All adult males above 21 got the vote and the right to work was guaranteed.",
          "National workshops were set up to give employment.",
        ],
        answer: "Hunger and joblessness brought Paris onto the streets, the monarch fled and a republic with wider suffrage and work schemes was set up.",
      },
      selfCheckExample: {
        prompt: "Why did the Silesian weavers revolt?",
        steps: [
          "Contractors supplied raw material and ordered finished cloth.",
          "They drastically reduced the payments to weavers.",
        ],
        answer: "Contractors cut their payments sharply while the weavers were desperate for work.",
      },
      practiceSet: [
        { prompt: "From which country did cheap machine-made goods come?", answer: "England" },
        { prompt: "What is pauperism?", answer: "A condition of great poverty" },
        { prompt: "Who described the events of the Silesian village?", answer: "The journalist Wilhelm Wolff" },
      ],
      pyqExampleId: "778f2d28-5976-4d62-b9f9-0e46b7e589a1",
      traps: [
        {
          title: "Only the food problem written",
          body: "A five mark answer on the hardship also needs population growth, migration to slums, competition from English goods and feudal dues.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxre-liberals-1848",
      name: "1848: the revolution of the liberals",
      intuition:
        "While poor workers and peasants rose for bread, the educated middle classes rose for a constitution and a nation-state. They built a parliament in Germany, but the king said no and the soldiers ended it.",
      definition:
        "- In Germany, Italy, Poland and the Austro-Hungarian Empire, liberals joined demands for **constitutionalism** with **national unification**: a constitution, freedom of the press and freedom of association.\n" +
        "- In the German regions, middle-class associations met at **Frankfurt**. On **18 May 1848**, **831** elected representatives took their places in the Church of **St Paul**.\n" +
        "- They wrote a constitution for a German nation under a monarchy subject to parliament. **Friedrich Wilhelm IV** of Prussia rejected the crown and joined others against the assembly.\n" +
        "- The middle classes resisted the demands of workers and artisans and lost their support. Troops made the assembly disband.\n" +
        "- **Women** took part in large numbers (Louise Otto-Peters founded a women's journal) but were denied suffrage and allowed only as observers in the visitors' gallery.\n" +
        "- Though crushed, the liberals could not be ignored: serfdom and bonded labour ended in the Habsburg lands and Russia, and Hungary got more autonomy in **1867**.",
      formula: {
        label: "Outline for an answer on the liberal revolution",
        latex: "\\text{demands} \\rightarrow \\text{parliament} \\rightarrow \\text{refusal and defeat} \\rightarrow \\text{women's question} \\rightarrow \\text{later concessions}",
      },
      authoredExample: {
        prompt: "Why was the question of political rights for women a controversial issue in the liberal movement?",
        steps: [
          "Many women took part in the movement through associations, newspapers and demonstrations.",
          "They were still denied the right to vote for the all-German Assembly.",
          "Some liberals, such as Carl Welcker, held that men and women had different natural roles.",
          "Louise Otto-Peters argued that liberty is indivisible and that free men should not accept unfree women.",
        ],
        answer: "Liberals spoke of liberty and equality but many did not extend them to women, though women had worked in the movement.",
      },
      selfCheckExample: {
        prompt: "Who refused the crown offered by the deputies, and what did he do next?",
        steps: [
          "Friedrich Wilhelm IV, King of Prussia, rejected the crown.",
          "He joined other monarchs to oppose the elected assembly.",
        ],
        answer: "The King of Prussia refused and joined other monarchs against the assembly.",
      },
      practiceSet: [
        { prompt: "In which building did the Frankfurt parliament meet?", answer: "The Church of St Paul" },
        { prompt: "Name two things the liberals wanted in a nation-state based on parliament.", answer: "Any two of a constitution, freedom of the press and freedom of association" },
        { prompt: "Why did the parliament lose the support of workers and artisans?", answer: "Its middle class majority resisted their demands" },
      ],
      pyqExampleId: "1428ce32-ebb9-456b-8d4f-7da8248fbcd5",
      traps: [
        {
          title: "Women said to have voted for the parliament",
          body: "Women were denied suffrage in the election and could only watch from the visitors' gallery.",
        },
        {
          title: "1848 treated as a complete failure",
          body: "The revolt was suppressed, but the old order could not fully return. Serfdom was abolished and Hungary later got more autonomy.",
        },
      ],
    },
  ],
};
