import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_RE_UNIFICATION_NOTE: SubtopicNote = {
  subtopicName: "The Making of Germany and Italy",
  title: "The Making of Germany and Italy",
  oneLineDefinition:
    "After 1848 nationalism was taken up by conservatives: Prussia united Germany by war under Bismarck, and Sardinia-Piedmont united Italy with Cavour's diplomacy and Garibaldi's volunteers.",
  whyItMatters:
    "2 questions. A 2024 MCQ asked which country King William I became emperor of in 1871 (Germany), and a 3-mark answer in 2023 asked for a brief account of the unification of Italy. Learn the German story as a chain of years, and the Italian story as four people in order: Mazzini, Victor Emmanuel II, Cavour, Garibaldi.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxre-prussia-leads",
      name: "Germany united by Prussia",
      intuition:
        "In 1848 Germans tried to build their nation with votes in a parliament, and they failed. The strongest German state, Prussia, then did it with soldiers and officials instead. Germany was born out of war, not out of an election.",
      definition:
        "- After 1848 nationalism lost its link with democracy and revolution. National feeling was now used by **conservatives**, to make the state powerful and to dominate Europe.\n" +
        "- In 1848 middle-class Germans tried to unite the German confederation into a nation-state run by an **elected parliament**. The **monarchy and the military**, backed by Prussia's large landowners, the **Junkers**, crushed this.\n" +
        "- From then on **Prussia** took the lead. The man who planned and carried out unification was its chief minister, **Otto von Bismarck**, and his tools were the **Prussian army and bureaucracy**.\n" +
        "- The new German state worked hard to modernise its **currency, banking, legal and judicial systems**. Prussian practices often became the model for the rest of Germany.",
      table: {
        columns: ["When", "Step in the making of Germany"],
        rows: [
          { cells: ["1848", "The liberal attempt to unite Germany through an elected parliament fails"] },
          { cells: ["After 1848", "Prussia takes the lead; Bismarck uses the army and the bureaucracy"] },
          { cells: ["Seven years of war", "Three wars, with Austria, Denmark and France, all end in Prussian victory"] },
          {
            cells: ["18 January 1871", "In the Hall of Mirrors of the Palace of Versailles, the Prussian king William I is proclaimed German Emperor (Kaiser)"],
            noteAmber: "Board 2024 asked, as an MCQ, which country William I became emperor of in 1871: Germany.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Who were the Junkers?", answer: "The large landowners of Prussia" },
        { prompt: "Name the three countries Prussia defeated on the way to German unity.", answer: "Austria, Denmark and France" },
        { prompt: "Which systems did the new German state modernise?", answer: "Its currency, banking, legal and judicial systems" },
      ],
      pyqExampleId: "37c01039-da3e-4b58-9f9a-7b0f64ead835",
      traps: [
        {
          title: "William I made emperor of Prussia or France",
          body: "William I was the king of Prussia, and he was proclaimed Emperor of Germany. The ceremony happened at Versailles in France, which is why France is a tempting wrong option.",
        },
        {
          title: "Germany united by the 1848 parliament",
          body: "The 1848 attempt through an elected parliament came to nothing. Unity came later, through Bismarck, the Prussian army and three wars.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxre-italy-steps",
      name: "How Italy became one country",
      intuition:
        "Think of a relay race with four runners. Mazzini ran first with the idea but could not finish. A king and his minister took the baton with an army and a clever alliance. A soldier with his volunteers ran the last stretch in the south. Then the king was crowned for all of Italy.",
      definition:
        "- By the middle of the nineteenth century Italy was split into **seven states**. Only **Sardinia-Piedmont** had an Italian ruling family. Austria's **Habsburgs** held the north, the **Pope** ruled the middle, and the **Bourbon kings of Spain** controlled the south. Even the Italian language had no one common form.\n" +
        "- In the 1830s **Mazzini** planned a single Italian republic and formed **Young Italy**. The uprisings of **1831** and **1848** failed.\n" +
        "- The task passed to **King Victor Emmanuel II** of Sardinia-Piedmont, who would unite Italy through war. For the ruling elite, a united Italy meant economic growth and political power.\n" +
        "- The movement was led by **Cavour**, the chief minister. Cavour was no revolutionary and no democrat; like many rich, educated Italians, his French was better than his Italian. He made a careful alliance with **France**, and with it Sardinia-Piedmont defeated the Austrian forces in **1859**.\n" +
        "- **Giuseppe Garibaldi** (1807 to 1882), once a sailor in the merchant navy, led armed volunteers. In **1860** they marched into South Italy and the **Kingdom of the Two Sicilies** and, with the local peasants' support, drove out the Spanish rulers. This was the Expedition of the Thousand; his volunteers, the **Red Shirts**, grew to about 30,000.\n" +
        "- In **1861** Victor Emmanuel II was proclaimed **king of united Italy**. The last obstacle was the **Papal States**, guarded by French troops in Rome. They joined Italy in **1870**, when France pulled its troops out of Rome during its war with Prussia.",
      formula: {
        label: "Italy in four people",
        latex: "\\text{Mazzini (the idea)} \\rightarrow \\text{Victor Emmanuel II and Cavour (war and the French alliance, 1859)} \\rightarrow \\text{Garibaldi (the south, 1860)} \\rightarrow \\text{king of Italy (1861)}",
      },
      authoredExample: {
        prompt: "Who was Giuseppe Garibaldi? Write three points on his part in making Italy.",
        steps: [
          "Garibaldi was a celebrated Italian freedom fighter, once a sailor in the merchant navy. He met Mazzini in 1833 and joined Young Italy.",
          "After a failed republican uprising in Piedmont he lived in exile in South America till 1848, and later supported Victor Emmanuel II in uniting the Italian states.",
          "In 1860 he led the Expedition of the Thousand into South Italy and the Kingdom of the Two Sicilies; with the peasants' help his Red Shirts drove out the Spanish rulers.",
        ],
        answer: "An Italian freedom fighter of Young Italy who backed Victor Emmanuel II and, in 1860, freed the south with his Red Shirts",
      },
      selfCheckExample: {
        prompt: "Why was it hard to think of Italy as one nation before unification?",
        steps: [
          "Italians lived in several dynastic states and inside the many-nation Habsburg Empire.",
          "Different rulers held the north, the centre and the south, and the Italian language had many local forms.",
        ],
        answer: "Italy was split among several rulers and had no single common form of its language",
      },
      practiceSet: [
        { prompt: "Which Italian state had an Italian princely house as its ruler?", answer: "Sardinia-Piedmont" },
        { prompt: "With which country did Cavour make a diplomatic alliance?", answer: "France" },
        { prompt: "What were Garibaldi's volunteers popularly called?", answer: "The Red Shirts" },
      ],
      pyqExampleId: "38e10422-f7ff-42d7-b28b-412f2e664b88",
      traps: [
        {
          title: "Cavour called a revolutionary democrat",
          body: "Cavour was neither a revolutionary nor a democrat. He was a member of the rich, educated elite who worked through diplomacy.",
        },
        {
          title: "Garibaldi named as the king",
          body: "Garibaldi led the volunteers. The king of united Italy, proclaimed in 1861, was Victor Emmanuel II.",
        },
        {
          title: "The south ruled by Austria",
          body: "Austria held the north. The south was under the Bourbon kings of Spain, whom Garibaldi's volunteers drove out.",
        },
      ],
    },
  ],
};
