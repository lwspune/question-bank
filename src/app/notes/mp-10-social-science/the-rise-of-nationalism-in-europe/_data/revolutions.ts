import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_RE_REVOLUTIONS_NOTE: SubtopicNote = {
  subtopicName: "The Age of Revolutions: 1830-1848",
  title: "The Age of Revolutions: 1830-1848",
  oneLineDefinition:
    "Between 1830 and 1848 revolutions broke out across Europe, culture (folk tales, music, language and painting) gave people a feeling of nationhood, and in 1848 the liberal middle classes tried to build a German nation through the Frankfurt Parliament.",
  whyItMatters:
    "2 questions, both from the 2024 paper: an MCQ on the country where the Grimm brothers were born, and a blank asking the name of the liberal politician who sat in the Frankfurt Parliament. Both test one name tied to one place.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxre-romanticism",
      name: "The first revolutions and Romantic national feeling",
      intuition:
        "A nation is not built only by armies. Grandmothers' stories, village songs and the language people pray in also tell them who they are. Romantic writers, painters and musicians collected these things and used them to make people feel they shared one past.",
      definition:
        "- **Revolutions began in France in July 1830:** the Bourbon kings were overthrown and a constitutional monarchy was set up under **Louis Philippe**. This sparked an uprising in **Brussels**, and Belgium broke away from the United Kingdom of the Netherlands.\n" +
        "- **The Greek war of independence** began in **1821** against the Ottoman Empire. The English poet **Lord Byron** raised funds and went to fight; he died of fever in 1824. The **Treaty of Constantinople (1832)** recognised Greece as an independent nation.\n" +
        "- **Romanticism** was a cultural movement. Its artists and poets criticised the glorification of reason and science and focused on **emotions, intuition and mystical feelings**, to build a shared cultural past as the basis of a nation.\n" +
        "- The German philosopher **Johann Gottfried Herder** said true German culture was found among the common people, **das volk**. Folk songs, folk poetry and folk dances carried the true spirit of the nation, the **volksgeist**.\n" +
        "- **Poland** had been partitioned by Russia, Prussia and Austria, yet national feeling stayed alive through **music and language**. After an armed rebellion against Russian rule in 1831 was crushed, the clergy used the **Polish language** in Church gatherings and religious teaching as a weapon of resistance.\n" +
        "- **The Grimm brothers**, Jacob and Wilhelm, were born in the German city of **Hanau** in 1785 and 1786. They travelled from village to village for six years writing down folk tales, and published their first collection in **1812**. They saw French domination as a threat to German culture.",
      table: {
        columns: ["Person", "Country", "How he built national feeling"],
        rows: [
          { cells: ["Jacob and Wilhelm Grimm", "Germany (born in Hanau)", "Collected old German folk tales and published a 33-volume dictionary of the German language, to oppose French domination"], noteAmber: "Board 2024 asked the country where the Grimm brothers were born: Germany." },
          { cells: ["Johann Gottfried Herder", "Germany", "Said the spirit of the nation lives in the folk songs, poems and dances of the common people"] },
          { cells: ["Karol Kurpinski", "Poland", "Celebrated the national struggle through operas and music; made the polonaise and mazurka into national symbols"] },
          { cells: ["Eugène Delacroix", "France", "Painted The Massacre at Chios (1824) to win sympathy for the Greeks"] },
          { cells: ["Lord Byron", "England", "Raised funds for the Greek war of independence and went to fight in it"] },
        ],
      },
      practiceSet: [
        { prompt: "In which year did the Grimm brothers publish their first collection of folk tales?", answer: "1812" },
        { prompt: "What did Herder mean by volksgeist?", answer: "The true spirit of the nation, carried by folk songs, folk poetry and folk dances" },
        { prompt: "Which treaty recognised Greece as an independent nation, and in which year?", answer: "The Treaty of Constantinople, 1832" },
      ],
      pyqExampleId: "b405ad85-db75-4e76-9773-4a02da307289",
      traps: [
        {
          title: "Romantics praised reason and science",
          body: "Romantic artists and poets criticised the glorification of reason and science. They stressed emotions, intuition and mystical feelings.",
        },
        {
          title: "The Grimm tales were only children's stories",
          body: "The Grimms saw their folk tales as a pure German spirit. Collecting them and developing the German language was part of the effort to oppose French domination and build a German identity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxre-frankfurt",
      name: "1848: hunger, revolt and the Frankfurt Parliament",
      intuition:
        "In 1848 two kinds of anger met. The poor were hungry and jobless, and the educated middle classes wanted a constitution and a nation. In the German lands the middle classes elected a parliament to write a constitution for all Germany, but the king of Prussia refused their offer and the parliament was broken up.",
      definition:
        "- **Hunger and hardship:** the 1830s were years of economic hardship. Population grew, jobs were few, and small producers lost out to cheap machine-made goods from England. In **1845** weavers in **Silesia** revolted against contractors who had cut their payments.\n" +
        "- In **1848** food shortages and unemployment brought the people of Paris onto the roads. **Louis Philippe** fled, a Republic was proclaimed, all adult males above 21 got the vote, and national workshops were set up to give work.\n" +
        "- **The revolution of the liberals:** in Germany, Italy, Poland and the Austro-Hungarian Empire, the liberal middle classes joined their demand for a **constitution** with **national unification**: a nation-state on parliamentary principles, with freedom of the press and of association.\n" +
        "- On **18 May 1848**, **831 elected representatives** took their places in the **Frankfurt Parliament** in the **Church of St Paul**. They drafted a constitution for a German nation headed by a monarchy subject to a parliament.\n" +
        "- The crown was offered to **Friedrich Wilhelm IV, King of Prussia**. He **rejected** it and joined other monarchs against the assembly. The parliament, run by the middle classes, lost the support of workers and artisans, and troops forced it to disband.\n" +
        "- **Women** were denied the vote in this election. In the Church of St Paul they were allowed in only as observers in the visitors' gallery. The liberal politician **Carl Welcker**, an elected member, argued that equality between the sexes would destroy the dignity of the family. **Louise Otto-Peters** founded a women's journal and a feminist political association.\n" +
        "- The old order could not come back. Serfdom and bonded labour were abolished in the Habsburg lands and in Russia, and the Habsburgs gave the Hungarians more autonomy in 1867.",
      table: {
        columns: ["Year", "Event"],
        rows: [
          { cells: ["1821", "The Greek struggle for independence begins"] },
          { cells: ["July 1830", "Liberal revolution in France; Louis Philippe heads a constitutional monarchy"] },
          { cells: ["1832", "The Treaty of Constantinople recognises an independent Greece"] },
          { cells: ["1845", "Revolt of the Silesian weavers"] },
          { cells: ["February 1848", "Louis Philippe flees Paris; France becomes a republic with the vote for all adult men"] },
          { cells: ["18 May 1848", "831 elected members meet in the Frankfurt Parliament, Church of St Paul"], noteAmber: "Board 2024 asked, as a blank, the liberal politician who was an elected member of this parliament: Carl Welcker." },
          { cells: ["1867", "The Habsburg rulers give the Hungarians more autonomy"] },
        ],
      },
      practiceSet: [
        { prompt: "Who refused the crown offered by the Frankfurt Parliament?", answer: "Friedrich Wilhelm IV, King of Prussia" },
        { prompt: "In which building did the Frankfurt Parliament meet?", answer: "The Church of St Paul in Frankfurt" },
        { prompt: "Who was Louise Otto-Peters?", answer: "A political activist who founded a women's journal and later a feminist political association" },
      ],
      pyqExampleId: "3dd881ea-c717-4b60-ab26-62d54137a2a4",
      traps: [
        {
          title: "Carl Welcker as a champion of women's rights",
          body: "Welcker was a liberal member of the Frankfurt Parliament who argued AGAINST equality between men and women. The voice for women's rights was Louise Otto-Peters.",
        },
        {
          title: "The Frankfurt Parliament made Germany a nation",
          body: "It failed. The King of Prussia rejected its crown, workers and artisans withdrew their support, and troops forced it to disband. Germany was united later, under Prussia.",
        },
      ],
    },
  ],
};
