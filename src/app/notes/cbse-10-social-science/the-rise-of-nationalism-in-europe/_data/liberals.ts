import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RE_LIBERALS_NOTE: SubtopicNote = {
  subtopicName: "The Making of Nationalism in Europe",
  title: "The Making of Nationalism in Europe",
  oneLineDefinition:
    "Liberals wanted freedom, equal law and open markets, the powers at Vienna rebuilt a conservative order in 1815, and secret societies such as Mazzini's worked against it.",
  whyItMatters:
    "With 27 questions, this is a heavy page. Twenty-six came from board papers of 2023 to 2026: the meaning of liberalism and its link with national unity, the spirit of conservatism and the Treaty of Vienna, and Mazzini and the underground societies. One source-based set in 2025 was built on the revolutionaries.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxre-liberalism",
      name: "What liberalism stood for",
      intuition:
        "Liber is the Latin word for free. For the new middle classes freedom had three faces: a free person, a government that needs the people's consent, and a free market. A strong answer names all three.",
      definition:
        "- Society was led by a small **landed aristocracy**, while most people were **peasants**. With industry and trade came towns, **workers** and **middle classes** (industrialists, businessmen, professionals).\n" +
        "- Ideas of national unity were closely allied to **liberalism**, and spread mainly among the **educated, liberal middle classes**.\n" +
        "- Equality before law did **not** mean a vote for all. In revolutionary France only **property-owning men** could vote and stand for election. All adult males voted only briefly under the **Jacobins**.\n" +
        "- The **Napoleonic Code** went back to limited suffrage and treated women as minors under fathers and husbands. Women and men without property kept organising for equal political rights.\n" +
        "- Cultural ties also helped unity, so a question on the idea of the nation may want art and language too.",
      table: {
        columns: ["Field", "Liberal demand"],
        rows: [
          {
            cells: ["Social", "Freedom for the individual and equality of all before the law; end of privileges based on birth"],
            pyqExampleId: "5e4297d7-770b-4628-a89b-3ac8658257ef",
            noteAmber: "Board 2024, 2025 and 2026 asked how liberalism was linked with national unity and politics.",
          },
          { cells: ["Political", "Government by consent; end of autocracy and clerical privileges"] },
          { cells: ["Constitutional", "A constitution and representative government through parliament"] },
          { cells: ["Property", "Private property must not be violated"] },
          { cells: ["Economic", "Free markets; no state-imposed limits on movement of goods and capital"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the Latin root of the word liberalism, and what does it mean?", answer: "Liber, meaning free" },
        { prompt: "Who could vote in revolutionary France?", answer: "Men who owned property (all adult males only briefly under the Jacobins)" },
        { prompt: "What status did the Napoleonic Code give to women?", answer: "That of a minor, subject to the authority of fathers and husbands" },
      ],
      pyqExampleId: "5e4297d7-770b-4628-a89b-3ac8658257ef",
      traps: [
        {
          title: "Equality before law read as votes for everyone",
          body: "Liberal equality before the law did not stand for universal suffrage. Women and men without property were kept out of political rights.",
        },
        {
          title: "Social, political and economic sides mixed",
          body: "When the question names three aspects, use three headings. Put free markets under economic, not under political.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxre-zollverein",
      name: "Why traders wanted one market: the zollverein",
      intuition:
        "Picture a merchant taking cloth from one town to the next. At each border he pays a duty, changes his money and measures the cloth again in a new unit. A single market would save all this, and that is why traders wanted the German lands to be one.",
      definition:
        "- Napoleon's measures had left a **confederation of 39 states**, each with its own currency and weights and measures.\n" +
        "- In **1833** a merchant going from Hamburg to Nuremberg passed **11 customs barriers**, paying about **5 per cent** duty at each.\n" +
        "- The **elle**, a unit for cloth, had a different length in each region.\n" +
        "- In **1834**, on **Prussia's initiative**, the **zollverein** (customs union) was formed and joined by most German states.\n" +
        "- It ended **tariff barriers** and cut currencies from **over thirty to two**. Railways further tied economic interests to national unification.\n" +
        "- **Friedrich List**, a professor of economics, wrote that the union aimed to bind the Germans economically into a nation.",
      formula: {
        label: "Economic liberalism to national unity",
        latex: "\\text{many customs barriers} \\rightarrow \\text{demand for one market} \\rightarrow \\text{zollverein} \\rightarrow \\text{wish for one nation}",
      },
      authoredExample: {
        prompt: "What difficulties did a German merchant face before the customs union, and how did the union remove them?",
        steps: [
          "There were 39 states, each with its own currency, weights and measures.",
          "A trader paid duty again and again at customs barriers.",
          "Different measures, such as the elle, meant slow calculation.",
          "The zollverein of 1834 abolished tariff barriers.",
          "It reduced the number of currencies from over thirty to two.",
        ],
        answer: "Separate money, measures and duties slowed trade; the zollverein removed tariffs and cut the currencies, and so helped unity.",
      },
      selfCheckExample: {
        prompt: "Who took the lead in forming the zollverein?",
        steps: ["The customs union was formed at the initiative of one state.", "That state was Prussia."],
        answer: "Prussia",
      },
      practiceSet: [
        { prompt: "What does the word zollverein mean in this chapter?", answer: "A customs union" },
        { prompt: "What was the elle used to measure?", answer: "Cloth" },
        { prompt: "What did railways add to the work of the customs union?", answer: "They increased mobility and linked economic interests to national unification" },
      ],
      pyqExampleId: "d60df70f-8c6b-4955-bd79-d2c07d5775e2",
      traps: [
        {
          title: "Zollverein taken as a political union",
          body: "The zollverein was an economic union of customs. It did not make Germany one state; that came later through Prussia's wars.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxre-conservatism-vienna",
      name: "Conservatism and the Treaty of Vienna",
      intuition:
        "After a long war, the winning kings wanted calm and their old seats back. They did not want to turn the clock back completely. They wanted a stronger monarchy, with a modern army and officials to protect it.",
      definition:
        "- **Conservatism:** a belief that traditional institutions (monarchy, Church, social ranks, property, family) should be preserved, with gradual change.\n" +
        "- Most conservatives did not want a full return to the days before the Revolution. A modern army, an efficient bureaucracy, a dynamic economy and the end of feudalism and serfdom could strengthen autocratic monarchies.\n" +
        "- In **1815** Britain, Russia, Prussia and Austria met at **Vienna**, hosted by the Austrian Chancellor **Duke Metternich**, after Napoleon's defeat.\n" +
        "- The regimes set up were **autocratic**: no criticism or dissent, and **censorship** of newspapers, books, plays and songs. Freedom of the press became a main liberal demand.",
      table: {
        columns: ["Provision of the Treaty of Vienna", "Purpose or result"],
        rows: [
          {
            cells: ["Bourbon dynasty restored in France", "Old monarchy brought back"],
            pyqExampleId: "3d45daaa-1c66-461b-b3b7-81afb631570a",
            noteAmber: "Board 2023 and 2026 asked the aims and provisions of the Treaty.",
          },
          { cells: ["France gives up lands annexed under Napoleon", "Undo the changes of the wars"] },
          { cells: ["Kingdom of the Netherlands (with Belgium) set up in the north, Genoa added to Piedmont in the south", "Stop French expansion"] },
          { cells: ["Prussia gets new lands in the west and part of Saxony", "Reward to a victor"] },
          { cells: ["Austria gets control of northern Italy; Russia gets part of Poland", "Share among the great powers"] },
          { cells: ["German Confederation of 39 states left untouched", "No German nation created"] },
        ],
      },
      practiceSet: [
        { prompt: "Give two methods the conservative regimes used against criticism.", answer: "They curbed activities that questioned their right to rule and censored newspapers, books, plays and songs" },
        { prompt: "Why did some conservatives welcome modern reforms?", answer: "A modern army, bureaucracy and economy could strengthen the monarchy" },
        { prompt: "Arrange: the zollverein is formed, Napoleon is defeated at Leipzig, the Greek struggle begins.", answer: "Leipzig (1813), Greek struggle (1821), zollverein (1834)" },
      ],
      pyqExampleId: "3d45daaa-1c66-461b-b3b7-81afb631570a",
      traps: [
        {
          title: "Vienna gave Germany unity",
          body: "The Treaty left the German Confederation of 39 states as it was. Its aim was to restore monarchies and build a conservative order.",
        },
        {
          title: "Netherlands placed on the south of France",
          body: "The kingdom of the Netherlands was set up to the north of France, and Genoa was added to Piedmont in the south.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxre-revolutionaries",
      name: "Secret societies and Giuseppe Mazzini",
      intuition:
        "When open protest can put you in prison, people meet in secret. Young liberals in many countries did so. Mazzini gave them a model and a dream: one free Italian republic.",
      definition:
        "- After **1815** fear of repression drove many liberal-nationalists **underground**. Secret societies in many European states trained revolutionaries and spread ideas.\n" +
        "- To be revolutionary meant opposing the monarchies set up after the Vienna Congress and fighting for liberty. Most also wanted **nation-states**.\n" +
        "- Societies on Mazzini's model appeared in **Germany, France, Switzerland and Poland**.\n" +
        "- Mazzini's opposition to monarchy and his vision of democratic republics frightened conservatives. Metternich called him the most dangerous enemy of our social order.",
      table: {
        columns: ["Fact about Mazzini", "Detail"],
        rows: [
          {
            cells: ["Born", "Genoa, 1805"],
          },
          { cells: ["First secret society", "The Carbonari"] },
          { cells: ["Exile", "1831, at 24, after attempting a revolution in Liguria"] },
          { cells: ["Societies founded", "Young Italy in Marseilles, then Young Europe in Berne"] },
          { cells: ["Members of Young Europe", "Young men from Poland, France, Italy and the German states"] },
          { cells: ["His belief", "Nations are the natural units of mankind, so Italy must be one unified republic within a wider alliance of nations"] },
          {
            cells: ["Why people went underground", "Autocratic rulers allowed no open dissent"],
            pyqExampleId: "e1b257b3-116f-438b-971a-24e7cbedb9dd",
            noteAmber: "Board 2025 asked, in a source-based set, why liberal-nationalists went underground.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Where were Young Italy and Young Europe founded?", answer: "Young Italy in Marseilles and Young Europe in Berne" },
        { prompt: "What did Mazzini think God had intended nations to be?", answer: "The natural units of mankind" },
        { prompt: "What did being a revolutionary mean after the Congress of Vienna?", answer: "Opposing the restored monarchies, fighting for liberty and freedom, and often working for a nation-state" },
      ],
      pyqExampleId: "e1b257b3-116f-438b-971a-24e7cbedb9dd",
      traps: [
        {
          title: "The two cities swapped",
          body: "Young Italy belongs with Marseilles and Young Europe with Berne.",
        },
        {
          title: "Mazzini shown as a king's supporter",
          body: "He opposed monarchy and wanted democratic republics. Unity under King Victor Emmanuel II was not his plan.",
        },
      ],
    },
  ],
};
