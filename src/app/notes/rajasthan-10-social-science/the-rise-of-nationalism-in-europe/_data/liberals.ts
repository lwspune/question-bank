import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_RE_LIBERALS_NOTE: SubtopicNote = {
  subtopicName: "The Making of Nationalism in Europe",
  title: "The Making of Nationalism in Europe",
  oneLineDefinition:
    "The educated middle classes wanted freedom, equal laws and one market; the Congress of Vienna of 1815 tried to bring the old monarchies back; and revolutionaries such as Mazzini worked in secret for free nation-states.",
  whyItMatters:
    "4 questions, the most on any page of the chapter. A 2-mark answer in 2023 asked two features of the Treaty of Vienna, a 3-mark OR in 2024 asked what liberal nationalism stood for, and the MCQs of 2025 and 2026 both asked about Giuseppe Mazzini: his country, and the society he founded. Learn Mazzini fully, and the Treaty as a list of changes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxre-liberal-ideas",
      name: "What the liberal middle classes wanted",
      intuition:
        "Think of a cloth seller in the German lands who had to stop at a tax post again and again and measure his cloth in a new unit in every town. He wanted one country, one market and fair laws. The liberal middle classes wanted the same things, and that is why they backed national unity.",
      definition:
        "- Europe was ruled by a small **landed aristocracy**. Its members owned country estates and town-houses, spoke **French** in high society and married into each other's families. Most people were **peasants**.\n" +
        "- As industry and trade grew, so did towns. Two new groups came up: **workers** in the towns, and **middle classes** (industrialists, businessmen and professionals). National unity became a popular idea among the **educated, liberal middle classes**.\n" +
        "- **Liberalism** comes from the Latin root **liber**, which means free.\n" +
        "- **Liberals wanted equal laws, but not a vote for everyone.** In revolutionary France the right to vote and to stand for election went only to **men who owned property**. All adult males voted only for a short time under the **Jacobins**. The Napoleonic Code went back to a limited vote and made women subject to their fathers and husbands, like minors.\n" +
        "- In the German lands Napoleon had made a confederation of **39 states**, each with its own money and its own weights and measures. A trader going from Hamburg to Nuremberg in 1833 crossed **11 customs barriers** and paid about 5 per cent duty at each.\n" +
        "- Cloth was measured in an **elle**, which had a different length in each region. So the new commercial classes asked for one economic territory with free movement of goods, people and capital.",
      table: {
        columns: ["Sphere", "What liberalism stood for"],
        rows: [
          {
            cells: ["The person", "Freedom for the individual and equality of all before the law"],
            noteAmber: "Board 2024 asked, as a 3-mark OR, what liberal nationalism stood for: give the political and the economic side as separate points.",
          },
          { cells: ["Government", "Government by consent; the end of autocracy and of the privileges of the clergy"] },
          { cells: ["Constitution", "A written constitution and representative government through parliament"] },
          { cells: ["Property", "Private property could not be taken away (it was inviolable)"] },
          { cells: ["The economy", "Freedom of markets; no state limits on the movement of goods and capital"] },
          { cells: ["The zollverein, 1834", "A customs union started by Prussia and joined by most German states; it removed tariff barriers and cut the currencies from over thirty to two"] },
        ],
      },
      practiceSet: [
        { prompt: "What is suffrage, and who had it in revolutionary France?", answer: "The right to vote; only men who owned property (all adult males only briefly under the Jacobins)" },
        { prompt: "Which language did the European aristocracy speak in high society?", answer: "French" },
        { prompt: "Apart from the zollverein, what else helped bring the German regions together economically?", answer: "A network of railways, which increased mobility" },
      ],
      pyqExampleId: "ec9a3deb-aab1-489f-9270-f6d048f7f9b6",
      traps: [
        {
          title: "Liberals gave every adult the vote",
          body: "Nineteenth-century liberals gave the vote mainly to men with property. Women and men without property had to fight for equal political rights.",
        },
        {
          title: "Only the political side written",
          body: "Liberal nationalism had an economic side too: free markets, no tariff barriers and the zollverein of 1834. A 3-mark answer needs both sides.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxre-vienna-treaty",
      name: "The Congress of Vienna, 1815",
      intuition:
        "When a storm has passed, some people want to put every piece of furniture back exactly where it was. After Napoleon fell, the kings of Europe felt this way about their old order. This wish to protect old institutions is called conservatism.",
      definition:
        "- **Conservatism:** a political idea that stresses tradition, old institutions and customs, and wants slow change rather than quick change. Conservatives wanted to keep the **monarchy, the Church, social ranks, property and the family**.\n" +
        "- They did not want to go fully back to the days before the Revolution. They saw that a modern army, an efficient bureaucracy, a lively economy and the end of feudalism and serfdom could make kings **stronger**.\n" +
        "- In **1815** the four powers that had beaten Napoleon, **Britain, Russia, Prussia and Austria**, met at **Vienna**. The host was the **Austrian Chancellor Duke Metternich**.\n" +
        "- The **Treaty of Vienna** of 1815 tried to undo most changes of the Napoleonic wars, bring back the monarchies Napoleon had removed and set up a new **conservative order**.\n" +
        "- The regimes set up in 1815 were **autocratic**. They would not allow criticism and used **censorship** on newspapers, books, plays and songs. So **freedom of the press** became a chief demand of the liberal-nationalists.\n" +
        "- **For 2 marks**, write two of the changes in the table below, each as one full sentence.",
      table: {
        columns: ["Country or region", "What the Treaty of Vienna did"],
        rows: [
          {
            cells: ["France", "The Bourbon dynasty, removed in the Revolution, came back to power; France lost the lands it had taken under Napoleon"],
            noteAmber: "Board 2023 asked any two features of the Treaty of Vienna for 2 marks.",
          },
          { cells: ["The north of France's border", "The kingdom of the Netherlands, with Belgium inside it, was set up to block French expansion"] },
          { cells: ["The south of France's border", "Genoa was joined to Piedmont, for the same reason"] },
          { cells: ["Prussia", "Got important new lands on its western frontiers, and a portion of Saxony"] },
          { cells: ["Austria and Russia", "Austria got control of northern Italy; Russia got part of Poland"] },
          { cells: ["The German states", "Napoleon's confederation of 39 states was left as it was"] },
        ],
      },
      practiceSet: [
        { prompt: "Who hosted the Congress of Vienna?", answer: "The Austrian Chancellor, Duke Metternich" },
        { prompt: "Which four powers met at Vienna in 1815?", answer: "Britain, Russia, Prussia and Austria" },
        { prompt: "Why did liberal-nationalists demand freedom of the press after 1815?", answer: "The conservative regimes used censorship to control what newspapers, books, plays and songs could say" },
      ],
      pyqExampleId: "47d171b7-d454-48fd-9dbb-954049360406",
      traps: [
        {
          title: "The Treaty united the German states",
          body: "The Treaty left Napoleon's confederation of 39 German states untouched. Its aim was to restore old monarchies, not to build new nations.",
        },
        {
          title: "Conservatives wanted no change at all",
          body: "Most conservatives accepted some modern changes, such as a modern army and an efficient bureaucracy, because these made monarchies stronger.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxre-young-italy",
      name: "Mazzini and the secret societies",
      intuition:
        "When saying what you think can put you in jail, people who want change start meeting in secret. After 1815 many young Europeans did this. The best known of them was an Italian who dreamed of one free Italy and frightened the kings.",
      definition:
        "- After 1815 the fear of repression pushed many liberal-nationalists **underground**. **Secret societies** grew up in many states to train revolutionaries and spread their ideas.\n" +
        "- A revolutionary then was someone who opposed the monarchies set up after the Vienna Congress and fought for liberty. Most of them saw the making of **nation-states** as part of that fight.\n" +
        "- **Giuseppe Mazzini** was an **Italian** revolutionary. He believed God meant **nations to be the natural units of mankind**, so Italy could not stay a patchwork of small states. It had to become **one united republic**.\n" +
        "- Others copied his model: secret societies like his came up in **Germany, France, Switzerland and Poland**.",
      table: {
        columns: ["Question on Mazzini", "Answer"],
        rows: [
          {
            cells: ["Which country was he from?", "Italy; he was born in Genoa in 1805"],
            noteAmber: "Board 2025 asked his country as an MCQ: Italy, not France or Austria.",
            pyqExampleId: "7f060268-1852-49f6-90e8-fe66675deb43",
          },
          { cells: ["Which secret society did he join first?", "The Carbonari"] },
          { cells: ["Why was he exiled in 1831?", "For trying to start a revolution in Liguria, when he was 24"] },
          {
            cells: ["Which societies did he found?", "Young Italy, in Marseilles, and later Young Europe, in Berne"],
            noteAmber: "Board 2026 asked who founded Young Italy: Giuseppe Mazzini, not Cavour or Garibaldi.",
          },
          { cells: ["Who joined Young Europe?", "Young men from Poland, France, Italy and the German states"] },
          { cells: ["How did Metternich describe him?", "As the most dangerous enemy of our social order"] },
        ],
      },
      practiceSet: [
        { prompt: "In which city did Mazzini found Young Europe?", answer: "Berne" },
        { prompt: "What form of government did Mazzini want for a united Italy?", answer: "A single unified republic, within a wider alliance of nations" },
        { prompt: "Name two countries where secret societies were set up on Mazzini's model.", answer: "Any two of Germany, France, Switzerland and Poland" },
      ],
      pyqExampleId: "c705e1c6-0c93-421b-8f93-935444e6c739",
      traps: [
        {
          title: "Young Italy credited to Garibaldi or Cavour",
          body: "Garibaldi joined Young Italy later, and Cavour was a minister of Sardinia-Piedmont. The founder was Giuseppe Mazzini.",
        },
        {
          title: "Young Italy and Young Europe placed in the wrong cities",
          body: "Young Italy was founded in Marseilles and Young Europe in Berne. Swapping the two cities is a common slip.",
        },
      ],
    },
  ],
};
