import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_RE_VIENNA_NOTE: SubtopicNote = {
  subtopicName: "The Making of Nationalism in Europe",
  title: "The Making of Nationalism in Europe",
  oneLineDefinition:
    "In the early nineteenth century the liberal middle classes wanted a united nation, the Congress of Vienna tried to turn the clock back to the old monarchies, and revolutionaries like Mazzini went underground to fight for free nation-states.",
  whyItMatters:
    "3 questions, the biggest page of the chapter. The board asked who hosted the Vienna Congress (one word, 2026), whether Mazzini was a French revolutionary (true or false, 2026) and who Giuseppe Mazzini was (the 2-mark Question 9, 2025). Every one asks a person and his country, so learn each name with its country and its work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxre-liberalism",
      name: "What liberal nationalism stood for",
      intuition:
        "Imagine a trader who has to stop at a toll gate every few hours, pay a fee each time, and measure his cloth again in every town because each town has its own unit. He will soon want one country with one market. That wish, together with the wish for freedom and equal laws, is what the liberal middle classes stood for.",
      definition:
        "- Society was led by a small **landed aristocracy** who spoke French in high society. Most people were **peasants**. With industry and trade came new groups: a **working class**, and **middle classes** of industrialists, businessmen and professionals. Ideas of national unity were popular among the **educated, liberal middle classes**.\n" +
        "- **Liberalism** comes from the Latin root **liber**, meaning free.\n" +
        "- **Politically** it meant freedom for the individual, equality of all before the law, **government by consent**, the end of autocracy and clerical privileges, a constitution and representative government through parliament. Liberals also held private property to be inviolable.\n" +
        "- But equality before the law did not mean the vote for all. In revolutionary France only **property-owning men** could vote. The Napoleonic Code reduced women to the status of a minor.\n" +
        "- **Economically** it meant **freedom of markets** and the end of state restrictions on the movement of goods and capital.\n" +
        "- **Example:** Napoleon had made a confederation of **39 German states**, each with its own currency and weights and measures. A merchant going from Hamburg to Nuremberg in 1833 crossed **11 customs barriers**, paying about 5 per cent duty at each.\n" +
        "- In **1834** a customs union, the **zollverein**, was formed at the initiative of **Prussia**. It abolished tariff barriers and cut the number of currencies from over thirty to two. Railways added to the mobility.",
      formula: {
        label: "Liberalism in two parts",
        latex: "\\text{liberalism} = \\underbrace{\\text{freedom, equality before law, consent, parliament}}_{\\text{political}} + \\underbrace{\\text{free markets, no tariff barriers}}_{\\text{economic}}",
      },
      authoredExample: {
        prompt: "What did liberalism stand for in the economic sphere? Explain with one example from the German regions.",
        steps: [
          "In the economic sphere, liberalism stood for the freedom of markets and the abolition of state restrictions on the movement of goods and capital.",
          "The German regions were split into a confederation of 39 states, each with its own currency and its own weights and measures, so trade between them was slow and costly.",
          "The new commercial classes wanted one economic territory. In 1834 Prussia led the formation of the zollverein, a customs union that removed tariff barriers and reduced over thirty currencies to two.",
        ],
        answer: "Free markets with no state restrictions on goods and capital; the zollverein of 1834, started by Prussia, removed tariff barriers among the German states",
      },
      selfCheckExample: {
        prompt: "Why did the vote in revolutionary France not reach everyone, even though liberals stood for equality before the law?",
        steps: [
          "The right to vote and to be elected was given only to men who owned property.",
          "Men without property and all women were left out.",
          "So equality before the law did not mean universal suffrage.",
        ],
        answer: "Only property-owning men could vote; men without property and all women were excluded",
      },
      practiceSet: [
        { prompt: "From which Latin word does the term liberalism come, and what does it mean?", answer: "Liber, meaning free" },
        { prompt: "An elle of cloth was 54.7 cm in Frankfurt and 65.6 cm in Nuremberg. How much longer was the Nuremberg elle?", answer: "10.9 cm (65.6 cm less 54.7 cm)" },
        { prompt: "What is suffrage?", answer: "The right to vote" },
      ],
      traps: [
        {
          title: "Zollverein started by Austria",
          body: "The zollverein (customs union) was formed at the initiative of Prussia and joined by most German states.",
        },
        {
          title: "Liberal equality meant the vote for all",
          body: "Nineteenth-century liberals gave the vote only to men with property. Women and men without property had to organise movements to demand equal political rights.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxre-vienna",
      name: "The Congress of Vienna and the new conservatism",
      intuition:
        "After Napoleon was beaten, the kings who had beaten him met to put Europe back the way it was. They brought back old royal families and built a ring of states around France so that it could not spread again. This wish to keep old institutions is called conservatism.",
      definition:
        "- **Conservatism:** a political philosophy that stresses tradition, established institutions and customs, and prefers gradual development to quick change. Conservatives wanted to keep the monarchy, the Church, social hierarchies, property and the family.\n" +
        "- They did not want to go back fully to the days before the Revolution. They saw that modern changes, such as a modern army, an efficient bureaucracy and the end of serfdom, could make monarchies **stronger**.\n" +
        "- In **1815** the four powers that had defeated Napoleon, **Britain, Russia, Prussia and Austria**, met at Vienna. The Congress was hosted by the **Austrian Chancellor Duke Metternich**.\n" +
        "- The **Treaty of Vienna** aimed to undo most of the changes of the Napoleonic wars, restore the monarchies Napoleon had overthrown and create a new **conservative order** in Europe.\n" +
        "- The new conservative regimes were **autocratic**. They used censorship to control newspapers, books, plays and songs. Liberal-nationalists made **freedom of the press** one of their main demands.",
      table: {
        columns: ["What the Treaty of Vienna decided", "The aim"],
        rows: [
          { cells: ["The Bourbon dynasty was restored to power in France", "Bring back a royal family the Revolution had removed"] },
          { cells: ["France lost the territories it had annexed under Napoleon", "Undo Napoleon's conquests"] },
          { cells: ["The kingdom of the Netherlands, including Belgium, was set up in the north", "A state on France's border to stop French expansion"] },
          { cells: ["Genoa was added to Piedmont in the south", "Another barrier on France's border"] },
          { cells: ["Prussia got important new territories on its western frontier, and Austria got control of northern Italy", "Strengthen the powers that had beaten Napoleon"] },
          { cells: ["Russia got part of Poland, and Prussia a portion of Saxony", "Rewards for the victors in the east"] },
          { cells: ["The German confederation of 39 states set up by Napoleon was left untouched", "No change made here"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the four European powers that met at Vienna after defeating Napoleon.", answer: "Britain, Russia, Prussia and Austria" },
        { prompt: "Which dynasty did the Treaty of Vienna restore to power in France?", answer: "The Bourbon dynasty" },
        { prompt: "What is conservatism?", answer: "A political philosophy that stresses tradition, established institutions and customs, and prefers gradual development to quick change" },
      ],
      pyqExampleId: "8aa5db17-357b-41f2-91d4-0bd5c749be67",
      traps: [
        {
          title: "The host of the Congress named as Napoleon or Bismarck",
          body: "Napoleon had just been defeated, and Bismarck belongs to a later age. The host was the Austrian Chancellor, Duke Metternich.",
        },
        {
          title: "The Treaty set up a new German nation",
          body: "The Treaty left Napoleon's German confederation of 39 states as it was. Its aim was to restore old monarchies, not to unite nations.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxre-mazzini",
      name: "Giuseppe Mazzini and the secret societies",
      intuition:
        "When speaking openly could send you to jail, people who wanted change met in secret. Mazzini was the most famous of them. He believed Italy should not stay a patchwork of small kingdoms but become one republic, and the old rulers were afraid of him.",
      definition:
        "- After the Vienna settlement, fear of repression drove many liberal-nationalists **underground**. **Secret societies** sprang up in many European states to train revolutionaries and spread their ideas.\n" +
        "- To be a revolutionary then meant opposing the monarchies set up after the Vienna Congress and fighting for liberty, usually through the creation of **nation-states**.\n" +
        "- **Giuseppe Mazzini** was an **Italian** revolutionary, born in **Genoa** in **1805**. He became a member of the secret society of the **Carbonari**.\n" +
        "- As a young man he was sent into **exile in 1831** for attempting a revolution in **Liguria**.\n" +
        "- He founded **Young Italy** in **Marseilles** and then **Young Europe** in **Berne**, whose members came from Poland, France, Italy and the German states.\n" +
        "- He believed God intended **nations to be the natural units of mankind**, so Italy had to be forged into a single unified **republic**. Secret societies on his model were set up in Germany, France, Switzerland and Poland.\n" +
        "- His opposition to monarchy frightened the conservatives. **Metternich** called him \"the most dangerous enemy of our social order\".",
      table: {
        columns: ["About Mazzini", "Fact"],
        rows: [
          { cells: ["Nationality and birthplace", "Italian, born in Genoa"], noteAmber: "Board 2026 asked, as true or false, whether Mazzini was a French revolutionary: false, he was Italian." },
          { cells: ["Year of birth", "1805"] },
          { cells: ["First secret society", "The Carbonari"] },
          { cells: ["Exile", "1831, as a young man, for attempting a revolution in Liguria"] },
          { cells: ["Societies he founded", "Young Italy in Marseilles, then Young Europe in Berne"], noteAmber: "Board 2025 asked \"Who was Giuseppe Mazzini?\" for 2 marks: write his country, his societies and his aim." },
          { cells: ["His aim", "A single unified Italian republic within a wider alliance of nations"] },
          { cells: ["What Metternich called him", "The most dangerous enemy of our social order"] },
        ],
      },
      practiceSet: [
        { prompt: "Where did Mazzini found Young Italy, and where Young Europe?", answer: "Young Italy in Marseilles; Young Europe in Berne" },
        { prompt: "Which secret society did Mazzini join as a young man?", answer: "The Carbonari" },
        { prompt: "Why did Metternich fear Mazzini?", answer: "Mazzini relentlessly opposed monarchy and wanted democratic republics; Metternich called him the most dangerous enemy of our social order" },
      ],
      pyqExampleId: "a2f49b35-8c11-4c0f-a52d-c9798ba64429",
      traps: [
        {
          title: "Mazzini born in 1807",
          body: "Mazzini was born in Genoa in 1805, the year the book prints. Write that year as it is; do not work it out backwards from his age when he was exiled in 1831.",
        },
        {
          title: "Young Europe founded in Marseilles",
          body: "Marseilles is where Mazzini founded Young Italy. Young Europe was founded later, in Berne.",
        },
      ],
    },
  ],
};
