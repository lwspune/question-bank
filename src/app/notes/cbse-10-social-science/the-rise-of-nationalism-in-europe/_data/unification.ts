import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RE_UNIFICATION_NOTE: SubtopicNote = {
  subtopicName: "The Making of Germany and Italy",
  title: "The Making of Germany and Italy",
  oneLineDefinition:
    "Germany was unified under Prussia and Bismarck through three wars, Italy under Sardinia-Piedmont with Cavour, Garibaldi and Victor Emmanuel II, and Britain became a nation-state by a slow process.",
  whyItMatters:
    "No page in this chapter has more, with 31 questions, 27 of them from board papers of 2023 to 2026. Long answers asked the unification of Germany and of Italy, the parts played by Bismarck, Mazzini and Cavour and the making of the British nation. Match and order questions tested the leaders and the years.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxre-germany",
      name: "Germany: unification by Prussia",
      intuition:
        "The liberals tried to unite Germany by debate in 1848 and lost. Prussia then did it with an army. The king became an emperor, and Bismarck planned the road.",
      definition:
        "- After **1848** nationalism moved away from democracy and revolution; conservatives used it to promote state power.\n" +
        "- The liberal attempt was repressed by the monarchy, the military and the **Junkers** (large landowners of Prussia).\n" +
        "- **Prussia** then took the lead. Its chief minister **Otto von Bismarck** was the architect, working with the Prussian army and bureaucracy.\n" +
        "- **Three wars over seven years**, with **Austria, Denmark and France**, ended in Prussian victory.\n" +
        "- In **January 1871** King **William I** of Prussia was proclaimed German Emperor in the **Hall of Mirrors** at **Versailles**.\n" +
        "- The new state modernised currency, banking, law and the courts, often on the Prussian model.",
      formula: {
        label: "Germany in order",
        latex: "\\text{liberals fail} \\rightarrow \\text{Prussia leads} \\rightarrow \\text{three wars} \\rightarrow \\text{Emperor at Versailles}",
      },
      authoredExample: {
        prompt: "Describe the ceremony of January 1871 and what the new German Empire did afterwards.",
        steps: [
          "Princes of the German states, army officers and Prussian ministers, including Bismarck, gathered at Versailles.",
          "The place was the Hall of Mirrors.",
          "Kaiser William I of Prussia was proclaimed head of the new German Empire.",
          "The state modernised the currency and banking systems.",
          "It also modernised the legal and judicial systems, often using Prussian practice as the model.",
        ],
        answer: "William I was proclaimed Emperor in the Hall of Mirrors, and the new state then modernised money, banking, law and courts.",
      },
      selfCheckExample: {
        prompt: "Who were the Junkers?",
        steps: [
          "They were large landowners of Prussia.",
          "With the monarchy and the military they crushed the liberal attempt to unite Germany.",
        ],
        answer: "Prussia's large landowners, who backed the monarchy and army against the liberals.",
      },
      practiceSet: [
        { prompt: "Which three countries did Prussia fight during unification?", answer: "Austria, Denmark and France" },
        { prompt: "Who carried out unification with the help of the army and the bureaucracy?", answer: "Otto von Bismarck, chief minister of Prussia" },
        { prompt: "Arrange: unification of Italy (king proclaimed), German Emperor proclaimed, Napoleon's defeat, Greece recognised.", answer: "Napoleon's defeat (1815), Greece (1832), Italy (1861), Germany (1871)" },
      ],
      pyqExampleId: "4d80b5ca-cd46-4aab-90be-b421ae856f04",
      traps: [
        {
          title: "The Frankfurt Parliament said to have unified Germany",
          body: "The Frankfurt Parliament's attempt was crushed. Unity came through Prussia's army and wars.",
        },
        {
          title: "Kaiser and chief minister confused",
          body: "William I was proclaimed Emperor. Bismarck was the chief minister who planned the unification.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxre-italy",
      name: "Italy: Sardinia-Piedmont unites the peninsula",
      intuition:
        "Italy was cut into pieces ruled by different houses. One small kingdom with an Italian ruler took the lead: a clever minister brought help from France, and a soldier with volunteers took the south.",
      definition:
        "- In the middle of the nineteenth century Italy had **seven states**; only **Sardinia-Piedmont** had an Italian princely house.\n" +
        "- The north was under the **Austrian Habsburgs**, the centre under the **Pope** and the south under the **Bourbon kings of Spain**.\n" +
        "- After the uprisings of **1831** and **1848** failed, King **Victor Emmanuel II** took up unification.\n" +
        "- **Chief Minister Cavour**, neither a revolutionary nor a democrat, made a tactful alliance with **France**, and Austria was defeated in **1859**.\n" +
        "- In **1860** **Giuseppe Garibaldi**'s armed volunteers marched into South Italy and the **Kingdom of the Two Sicilies** and drove out the Spanish rulers with peasant support.\n" +
        "- In **1861** Victor Emmanuel II was proclaimed king of united Italy. **Venetia** joined in **1866** and the **Papal States** in **1870**.",
      formula: {
        label: "Italy in order",
        latex: "\\text{seven states} \\rightarrow \\text{war with France's help (1859)} \\rightarrow \\text{south taken (1860)} \\rightarrow \\text{king (1861)} \\rightarrow 1866, 1870",
      },
      authoredExample: {
        prompt: "How far did ordinary people share the idea of a united Italy?",
        steps: [
          "Many Italians, with very high rates of illiteracy, knew little of liberal-nationalist ideas.",
          "The peasants who supported Garibaldi in the south had never heard of Italia.",
          "They even thought La Talia was the wife of Victor Emmanuel.",
          "So the unity was led from above by rulers and elites.",
        ],
        answer: "Much of the population remained unaware of the national idea, and leadership came mainly from the ruling elite.",
      },
      selfCheckExample: {
        prompt: "Which state led unification, and who was its ruler?",
        steps: ["Sardinia-Piedmont led it.", "Its ruler was King Victor Emmanuel II."],
        answer: "Sardinia-Piedmont under Victor Emmanuel II",
      },
      practiceSet: [
        { prompt: "Who ruled the centre of Italy before unification?", answer: "The Pope" },
        { prompt: "In which order did Sicily, Sardinia-Piedmont and Venetia come into united Italy?", answer: "Sardinia-Piedmont (it led), then the Sicilies (1860), then Venetia (1866)" },
        { prompt: "What did Cavour do to defeat Austria?", answer: "He made a diplomatic alliance with France" },
      ],
      pyqExampleId: "bcd2d9cc-0924-4f27-9db7-c8ad62ef8188",
      traps: [
        {
          title: "Venetia joined in 1861",
          body: "Victor Emmanuel II was proclaimed king in 1861, but Venetia was added in 1866 and the Papal States in 1870.",
        },
        {
          title: "Cavour called a general",
          body: "Cavour was the chief minister and diplomat. Garibaldi led the armed volunteers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxre-italian-leaders",
      name: "Mazzini, Cavour and Garibaldi: who did what",
      intuition:
        "Three Italians are easy to mix up. One gave the idea, one did the diplomacy and one led the fighting. Keep their jobs apart.",
      definition:
        "- **Mazzini** wanted a single **unitary Italian Republic** and set up **Young Italy**; his uprisings failed.\n" +
        "- **Cavour** led the movement as chief minister of Sardinia-Piedmont. Like many of the elite he spoke French better than Italian.\n" +
        "- **Garibaldi** (1807 to 1882) was a sailor who met Mazzini in **1833** and fled to South America after the 1834 uprising. In **1860** he led the **Expedition of the Thousand**; his volunteers, the **Red Shirts**, grew to about **30,000**.",
      table: {
        columns: ["Leader", "Role in unification"],
        rows: [
          {
            cells: ["Giuseppe Mazzini", "Gave the programme of a united republic and trained revolutionaries through secret societies"],
            pyqExampleId: "cafd95d3-9609-492c-805e-40e3da964f9a",
            noteAmber: "Board 2024, 2025 and 2026 asked Mazzini's role; some asked you to examine the statement.",
          },
          { cells: ["Count Cavour", "Chief minister; French alliance that defeated Austria"] },
          { cells: ["Giuseppe Garibaldi", "Armed volunteers; won the south in 1860"] },
          { cells: ["Victor Emmanuel II", "Ruler who became king of united Italy in 1861"] },
        ],
      },
      practiceSet: [
        { prompt: "What were Garibaldi's volunteers popularly called?", answer: "Red Shirts" },
        { prompt: "What was Mazzini's aim for Italy?", answer: "A single unitary republic" },
        { prompt: "Why was Mazzini's share limited when unity came?", answer: "His uprisings failed, and unity came as a monarchy under Sardinia-Piedmont, not as a republic" },
      ],
      pyqExampleId: "cafd95d3-9609-492c-805e-40e3da964f9a",
      traps: [
        {
          title: "Mazzini shown as the king's minister",
          body: "He was a republican revolutionary. The minister who served Victor Emmanuel II was Cavour.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxre-britain",
      name: "Britain: a nation by slow steps",
      intuition:
        "Germany and Italy were made by wars in a few years. Britain grew differently. One nation inside the islands, the English, slowly spread its power over the others.",
      definition:
        "- Britain is often called the **model** of the nation-state. Its formation was not the result of a sudden upheaval but of a **long-drawn-out process**.\n" +
        "- Before the eighteenth century there was no British nation; people were **English, Welsh, Scot or Irish**, each with its own traditions.\n" +
        "- As the English nation grew in wealth and power, it extended its influence over the others.\n" +
        "- The older nations survived only as **subordinate partners** in the union.",
      table: {
        columns: ["Step", "What happened"],
        rows: [
          {
            cells: ["1688", "English Parliament took power from the monarchy and built a nation-state with England at its centre"],
            pyqExampleId: "9a5551c2-2eed-4683-ad6d-661ed55b8b44",
            noteAmber: "Board 2026 asked you to justify that the British nation-state was formed differently.",
          },
          { cells: ["1707, Act of Union", "England and Scotland became the United Kingdom of Great Britain; English members dominated Parliament"] },
          { cells: ["Scotland", "Culture and institutions suppressed; Highlanders forbidden their Gaelic language and national dress"] },
          { cells: ["Ireland", "Protestants helped to dominate a largely Catholic land; Wolfe Tone's revolt failed in 1798"] },
          { cells: ["1801", "Ireland forcibly joined to the United Kingdom"] },
          { cells: ["New British symbols", "Union Jack, God Save Our Noble King and the English language"] },
        ],
      },
      practiceSet: [
        { prompt: "What joined England and Scotland?", answer: "The Act of Union of 1707" },
        { prompt: "Who led the failed Irish revolt of 1798?", answer: "Wolfe Tone and his United Irishmen" },
        { prompt: "Name two symbols of the new Britain.", answer: "Any two of the Union Jack, the national anthem and the English language" },
      ],
      pyqExampleId: "9a5551c2-2eed-4683-ad6d-661ed55b8b44",
      traps: [
        {
          title: "Britain born in a revolution",
          body: "Britain was formed by a long process of English expansion, not one sudden uprising.",
        },
        {
          title: "Act of Union and Ireland's union mixed up",
          body: "The 1707 Act joined England and Scotland. Ireland was brought in by force in 1801.",
        },
      ],
    },
  ],
};
