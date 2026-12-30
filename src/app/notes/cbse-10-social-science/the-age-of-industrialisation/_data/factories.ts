import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_AI_FACTORIES_NOTE: SubtopicNote = {
  subtopicName: "Factories Come Up",
  title: "Factories Come Up",
  oneLineDefinition:
    "Cotton and jute mills appeared in India from the 1850s, set up by merchants who had built their money through trade, and staffed mostly by people from nearby villages.",
  whyItMatters:
    "4 questions, all from board papers of 2023: the date of the first cotton mill, two early industrialists, how Indian entrepreneurs survived British controls, and an MCQ on the first iron and steel works.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxai-first-mills",
      name: "The first mills and the first steel works",
      intuition:
        "These dates come up as short answers and MCQs, so learn them as a timeline, place by place.",
      definition:
        "- **Bombay:** first cotton mill **1854**, in production two years later. By **1862**, four mills with 94,000 spindles and 2,150 looms.\n" +
        "- **Bengal:** first jute mill **1855**, another in **1862**.\n" +
        "- **Kanpur:** Elgin Mill in the **1860s**; **Ahmedabad's** first cotton mill a year later.\n" +
        "- **Madras:** first spinning and weaving mill in production by **1874**.\n" +
        "- **J.N. Tata** set up India's first **iron and steel works** at **Jamshedpur** in **1912**.\n" +
        "- Factory workers: **584,000** in 1901, over **2,436,000** by 1946. Over half the Bombay cotton workers in 1911 came from **Ratnagiri**.\n" +
        "- A **jobber**, often an old trusted worker, recruited hands and gained power over them.",
      table: {
        columns: ["First", "Place and date"],
        rows: [
          {
            cells: ["Cotton mill", "Bombay, 1854"],
            noteAmber: "Board 2023 asked the date.",
            pyqExampleId: "bff99a87-3e56-4b76-923a-1817669cdb72",
          },
          { cells: ["Jute mill", "Bengal, 1855"] },
          {
            cells: ["Iron and steel works", "J.N. Tata, Jamshedpur, 1912"],
            noteAmber: "Board 2023 MCQ listed J.R.D. Tata among the choices; the works was set up by J.N. Tata.",
          },
          { cells: ["First Indian jute mill", "Seth Hukumchand, Calcutta, 1917"] },
        ],
      },
      practiceSet: [
        { prompt: "Which was the first mill in Kanpur, and when did it start?", answer: "The Elgin Mill, in the 1860s" },
        { prompt: "What did a jobber do?", answer: "He brought workers from his village, found them jobs, helped them settle and lent them money" },
      ],
      pyqExampleId: "bff99a87-3e56-4b76-923a-1817669cdb72",
      traps: [
        {
          title: "Cotton and jute mills swapped",
          body: "Link cotton with Bombay and jute with Bengal. Their first mills started about a year apart.",
        },
        {
          title: "J.N. Tata confused with J.R.D. Tata",
          body: "J.N. Tata started the steel works in 1912. J.R.D. Tata led the group much later.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxai-entrepreneurs",
      name: "Early entrepreneurs and how they survived",
      intuition:
        "Indians could not easily compete with British goods, so they made money where the British let them, then put it into industry.",
      definition:
        "- **Trade with China** (opium out, tea to England) let many Indians earn as financiers, suppliers and shippers.\n" +
        "- **Dwarkanath Tagore** (Bengal) set up six joint-stock companies in the 1830s and 1840s.\n" +
        "- **Dinshaw Petit** and **Jamsetjee Nusserwanjee Tata** (Bombay, Parsis) built big industrial groups.\n" +
        "- Others traded with Burma, West Asia and East Africa, or moved money and goods within India.\n" +
        "- **British controls:** barred from trading manufactured goods with Europe, limited to raw materials and food grains, pushed out of shipping.\n" +
        "- **European Managing Agencies** (Bird Heiglers, Andrew Yule, Jardine Skinner) controlled much of industry till the First World War.",
      formula: {
        label: "Where industrial capital came from",
        latex: "\\text{China trade and other trade} \\rightarrow \\text{savings} \\rightarrow \\text{factories}",
      },
      authoredExample: {
        prompt: "What limits did British rule put on Indian merchants? Give three. (3 marks)",
        steps: [
          "They were barred from trading with Europe in manufactured goods.",
          "They had to export mostly raw materials and grains such as raw cotton, wheat, indigo and opium.",
          "They were gradually pushed out of the shipping business.",
        ],
        answer: "No manufactured trade with Europe, mostly raw exports and no place in shipping",
      },
      practiceSet: [
        { prompt: "Name the three biggest European Managing Agencies.", answer: "Bird Heiglers and Co., Andrew Yule and Jardine Skinner and Co." },
        { prompt: "Who usually provided capital in the managing agency system, and who decided?", answer: "Indian financiers gave capital; the European agencies took business decisions" },
      ],
      pyqExampleId: "b27cce4f-721d-4735-84fc-ed6f5a327c45",
      traps: [
        {
          title: "Managing agencies called Indian firms",
          body: "They were European. Indian businessmen could not even join their chambers of commerce.",
        },
      ],
    },
  ],
};
