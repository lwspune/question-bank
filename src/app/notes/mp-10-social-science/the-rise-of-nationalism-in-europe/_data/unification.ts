import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_RE_UNIFICATION_NOTE: SubtopicNote = {
  subtopicName: "The Making of Germany and Italy",
  title: "The Making of Germany and Italy",
  oneLineDefinition:
    "After 1848 nationalism moved away from democracy: Germany was united by Prussia's army under Bismarck, and Italy by Sardinia-Piedmont under Cavour, Garibaldi and King Victor Emmanuel II.",
  whyItMatters:
    "1 question so far: a 2023 MCQ on the year Napoleon invaded Italy, the date that opens the chapter's timeline. The page also teaches how Germany and Italy became nation-states, with the leaders and years a one-mark item can ask.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxre-germany",
      name: "How Prussia unified Germany",
      intuition:
        "The middle classes tried to unite Germany with a parliament in 1848 and failed. So the job passed to the strongest German state, Prussia, and it used its army instead of votes. Three short wars, and Germany became one empire with the Prussian king at its head.",
      definition:
        "- After 1848, nationalism moved away from democracy and revolution. **Conservatives** used national feeling to build state power.\n" +
        "- The liberal attempt of 1848 was crushed by the monarchy and the military, backed by the large landowners of Prussia, the **Junkers**.\n" +
        "- **Prussia** then led the movement. Its chief minister **Otto von Bismarck** was the architect of unification, using the Prussian **army and bureaucracy**.\n" +
        "- **Three wars over seven years**, with **Austria, Denmark and France**, ended in Prussian victory.\n" +
        "- On **18 January 1871**, in the **Hall of Mirrors** in the Palace of **Versailles**, the Prussian king **William I** was proclaimed German Emperor (Kaiser).\n" +
        "- The new state modernised Germany's currency, banking, legal and judicial systems, and Prussian practices became a model for the rest of Germany.",
      formula: {
        label: "German unification in one line",
        latex: "\\text{Prussia} + \\text{Bismarck} + \\text{army and bureaucracy} + \\text{wars with Austria, Denmark, France} \\rightarrow \\text{German Empire under Kaiser William I}",
      },
      authoredExample: {
        prompt: "Describe the process of the unification of Germany in four points.",
        steps: [
          "In 1848 the middle classes tried to unite Germany through an elected parliament, but the monarchy, the military and the Junkers of Prussia crushed the attempt.",
          "Prussia took over the leadership. Its chief minister, Otto von Bismarck, carried out unification with the help of the Prussian army and bureaucracy.",
          "Three wars over seven years, with Austria, Denmark and France, ended in Prussian victory.",
          "In January 1871 the Prussian king William I was proclaimed German Emperor at Versailles, and the new state modernised its currency, banking and legal system.",
        ],
        answer: "A failed liberal attempt, then Prussian leadership under Bismarck, three victorious wars, and William I proclaimed Emperor at Versailles in 1871",
      },
      selfCheckExample: {
        prompt: "Who were the Junkers, and whom did they support in crushing the liberal attempt of 1848?",
        steps: [
          "The Junkers were the large landowners of Prussia.",
          "They backed the monarchy and the military, which together repressed the liberal attempt to unite Germany.",
        ],
        answer: "The large landowners of Prussia; they supported the monarchy and the military",
      },
      practiceSet: [
        { prompt: "Who was proclaimed German Emperor in 1871?", answer: "William I, the king of Prussia" },
        { prompt: "Name the three countries Prussia fought on the way to German unification.", answer: "Austria, Denmark and France" },
        { prompt: "In which hall was the German Empire proclaimed?", answer: "The Hall of Mirrors in the Palace of Versailles" },
      ],
      traps: [
        {
          title: "Germany united by an elected parliament",
          body: "The elected Frankfurt Parliament of 1848 failed. Germany was united by Prussia's army and bureaucracy under Bismarck.",
        },
        {
          title: "The Empire proclaimed in Berlin",
          body: "It was proclaimed in the Hall of Mirrors at Versailles, in France, in January 1871.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxre-italy",
      name: "How Italy was unified",
      intuition:
        "Italy was like a house split into seven rooms, with different owners in each: Austria in the north, the Pope in the centre, Spanish kings in the south. Mazzini dreamed of joining the rooms, but his revolts failed. In the end a king, his clever minister and a band of volunteers joined them by war and diplomacy.",
      definition:
        "- **Napoleon invaded Italy**, and the Napoleonic wars began, at the very start of the chapter's timeline. The Vienna settlement later gave Austria control of northern Italy.\n" +
        "- In the middle of the nineteenth century Italy was divided into **seven states**. Only one, **Sardinia-Piedmont**, was ruled by an Italian princely house. The north was under the **Austrian Habsburgs**, the centre under the **Pope**, and the south under the **Bourbon kings of Spain**. Even the Italian language had many regional forms.\n" +
        "- In the 1830s **Mazzini** planned a unitary Italian Republic and formed **Young Italy**. The uprisings of **1831** and **1848** failed.\n" +
        "- The task then fell to **Sardinia-Piedmont** under **King Victor Emmanuel II**, to unify Italy through war.\n" +
        "- Its chief minister **Cavour** led the movement. He was neither a revolutionary nor a democrat, and spoke French better than Italian. Through a diplomatic alliance with **France**, Sardinia-Piedmont defeated the Austrian forces in **1859**.\n" +
        "- Armed volunteers under **Giuseppe Garibaldi** marched into South Italy and the **Kingdom of the Two Sicilies** in **1860** and, with the peasants' support, drove out the Spanish rulers.\n" +
        "- In **1861** Victor Emmanuel II was proclaimed **king of united Italy**. Many peasants knew nothing of the idea: some thought \"La Talia\" was the king's wife.",
      table: {
        columns: ["Year", "Event in the making of Italy"],
        rows: [
          { cells: ["1797", "Napoleon invades Italy; the Napoleonic wars begin"], noteAmber: "Board 2023 asked this year as an MCQ. The book's timeline opens with it." },
          { cells: ["1815", "The Treaty of Vienna gives Austria control of northern Italy"] },
          { cells: ["1831", "A revolutionary uprising fails; Mazzini is exiled for an attempted revolution in Liguria"] },
          { cells: ["1848", "Revolutionary uprisings fail again"] },
          { cells: ["1859", "Sardinia-Piedmont, allied with France, defeats the Austrian forces"] },
          { cells: ["1860", "Garibaldi's volunteers march into South Italy and the Kingdom of the Two Sicilies"] },
          { cells: ["1861", "Victor Emmanuel II proclaimed king of united Italy"] },
          { cells: ["1859 to 1870", "The whole period of the unification of Italy"] },
        ],
      },
      practiceSet: [
        { prompt: "Into how many states was Italy divided in the middle of the nineteenth century, and which one had an Italian ruling house?", answer: "Seven states; only Sardinia-Piedmont" },
        { prompt: "Who led the armed volunteers into the Kingdom of the Two Sicilies?", answer: "Giuseppe Garibaldi" },
        { prompt: "Which chief minister led the movement to unify Italy?", answer: "Cavour, chief minister of Sardinia-Piedmont" },
      ],
      pyqExampleId: "1cfc05b4-b46b-4f09-927f-bbd6e5bcab44",
      traps: [
        {
          title: "Napoleon's invasion placed after the Vienna Congress",
          body: "Napoleon invaded Italy in the 1790s, when the Napoleonic wars began. The Vienna Congress came after his fall. Learn the timeline in order.",
        },
        {
          title: "Cavour as a revolutionary democrat",
          body: "Cavour was neither a revolutionary nor a democrat. He was a wealthy, educated member of the elite who worked through diplomacy and an alliance with France.",
        },
        {
          title: "Garibaldi crowned king",
          body: "Garibaldi led the volunteers. The king of united Italy, from 1861, was Victor Emmanuel II of Sardinia-Piedmont.",
        },
      ],
    },
  ],
};
