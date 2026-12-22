import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_AI_FACTORIES_NOTE: SubtopicNote = {
  subtopicName: "Factories Come Up",
  title: "Factories Come Up: India's First Mills, Entrepreneurs and Workers",
  oneLineDefinition:
    "From 1854 cotton mills in Bombay and jute mills in Bengal began work, built with money made largely in trade, and filled with workers from nearby districts brought in by jobbers.",
  whyItMatters:
    "1 question: the 2025 paper asked, in one sentence, where India's first cotton mill was set up. The early entrepreneurs, the European Managing Agencies and the jobber on this page are the facts a short answer on early Indian industry needs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxai-first-mills",
      name: "The first mills and the early entrepreneurs",
      intuition:
        "Many of India's first industrialists had made their money in the China trade. When the chance came to build mills, they had the capital, but the colonial rules still kept the biggest decisions in European hands.",
      definition:
        "- The **first cotton mill in Bombay came up in 1854** and began production two years later. Jute mills came up in **Bengal**; mills followed in Kanpur, Ahmedabad and Madras (see the table).\n" +
        "- **Where the money came from:** many business groups made it in the **trade with China**. The British sent opium to China and took tea to England, and Indians joined as junior partners, giving finance, procuring supplies and shipping goods.\n" +
        "- Other merchants traded with **Burma** (from Madras), the **Middle East and East Africa**. Still others moved goods, banked money and financed traders within India.\n" +
        "- **Colonial limits:** Indian merchants were **barred from trading with Europe in manufactured goods**. They had to export mostly raw materials and food grains (raw cotton, opium, wheat and indigo) and were slowly pushed out of shipping.\n" +
        "- **European Managing Agencies** controlled a large part of Indian industry till the **First World War**. The three biggest were **Bird Heiglers & Co., Andrew Yule, and Jardine Skinner & Co.** Indian financiers often gave the capital, but the Agencies made all investment and business decisions. Indians could not join the European chambers of commerce.",
      table: {
        columns: ["Mill or person", "Place", "Year or fact"],
        rows: [
          {
            cells: ["First cotton mill", "Bombay", "Came up in 1854 and went into production two years later"],
            noteAmber: "Board 2025 asked where India's first cotton mill was set up.",
          },
          { cells: ["Four cotton mills at work", "Bombay", "By 1862, with 94,000 spindles and 2,150 looms"] },
          { cells: ["First jute mill", "Bengal", "Set up in 1855; another came up seven years later, in 1862"] },
          { cells: ["Elgin Mill", "Kanpur, north India", "Started in the 1860s"] },
          { cells: ["First cotton mill of Ahmedabad", "Ahmedabad", "Set up a year after the Elgin Mill"] },
          { cells: ["First spinning and weaving mill of Madras", "Madras", "Began production by 1874"] },
          { cells: ["Dwarkanath Tagore", "Bengal", "Made his fortune in the China trade; set up six joint-stock companies in the 1830s and 1840s"] },
          { cells: ["Dinshaw Petit and Jamsetjee Nusserwanjee Tata", "Bombay", "Parsis who built huge industrial empires with wealth from exports to China and raw cotton shipped to England"] },
          { cells: ["Seth Hukumchand", "Calcutta", "A Marwari businessman who set up the first Indian jute mill in 1917; he too traded with China"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two of the three biggest European Managing Agencies in India.", answer: "Andrew Yule and Jardine Skinner & Co. (the third was Bird Heiglers & Co.)" },
        { prompt: "Name two raw materials Indian merchants had to export for the British.", answer: "Raw cotton and indigo (also opium and wheat)" },
        { prompt: "Which Bengal businessman set up six joint-stock companies in the 1830s and 1840s?", answer: "Dwarkanath Tagore" },
      ],
      pyqExampleId: "fe964a12-bb39-4636-9ea6-15ce85e6685b",
      traps: [
        {
          title: "The first jute mill and the first Indian jute mill",
          body: "The first jute mill in Bengal came up in 1855. Seth Hukumchand's mill of 1917 was the first jute mill set up by an Indian.",
        },
        {
          title: "Ahmedabad as the home of the first cotton mill",
          body: "India's first cotton mill came up in Bombay in 1854. Ahmedabad's first mill came only in the 1860s, a year after Kanpur's Elgin Mill.",
        },
        {
          title: "Managing Agencies as Indian firms",
          body: "They were European. Indian financiers often gave the capital, but the European Agencies took the business decisions.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxai-workers",
      name: "Where the workers came from: the jobber",
      intuition:
        "There were always more people at the mill gate than jobs inside. The man who could get you through that gate, the jobber, soon became the man you had to pay.",
      definition:
        "- Factory workers grew from **584,000 in 1901** to **over 2,436,000 by 1946**.\n" +
        "- Most workers came from the **districts around** the mills. In **1911** over **50 per cent** of the workers in Bombay's cotton mills came from the nearby district of **Ratnagiri**; the Kanpur mills got most of their hands from villages in **Kanpur district**.\n" +
        "- Mill workers often moved between village and city, going home for **harvests and festivals**.\n" +
        "- Later, workers travelled far: from the **United Provinces** to the textile mills of Bombay and the jute mills of Calcutta.\n" +
        "- Jobs were always fewer than job seekers. Industrialists used a **jobber** to recruit: usually an **old and trusted worker**. He brought people from his village, got them jobs, helped them settle and lent money in a crisis.\n" +
        "- So the jobber gained **authority and power**. He began to demand **money and gifts** for his favours and to **control the lives** of workers.\n" +
        "- **Bhai Bhosle**, a trade unionist of Bombay, remembered shifts of **10 hours, from 5 pm to 3 am**, in the 1930s and 1940s.",
      formula: {
        label: "Frame for a jobber answer",
        latex: "\\text{who he was} \\rightarrow \\text{how he helped} \\rightarrow \\text{how he misused his power}",
      },
      authoredExample: {
        prompt: "Who was a jobber? How did he become powerful?",
        steps: [
          "A jobber was a person employed by industrialists to get new recruits, usually an old and trusted worker.",
          "He brought people from his village, made sure they got jobs, helped them settle in the city and gave them money in a crisis.",
          "Because workers depended on him, he gained authority. He began demanding money and gifts and controlling the workers' lives.",
        ],
        answer: "An old, trusted worker who recruited new hands; workers' dependence on him gave him power, which he misused",
      },
      selfCheckExample: {
        prompt: "By how many did the number of workers in Indian factories rise from 1901 to 1946?",
        steps: [
          "There were 584,000 workers in 1901 and over 2,436,000 by 1946.",
          "2,436,000 minus 584,000 = 1,852,000.",
        ],
        answer: "By more than 1,852,000 workers",
      },
      practiceSet: [
        { prompt: "From which district did over half of Bombay's cotton mill workers come in 1911?", answer: "Ratnagiri" },
        { prompt: "Why did mill workers often go back to their villages for a while?", answer: "For harvests and festivals" },
        { prompt: "Who was Bhai Bhosle?", answer: "A trade unionist of Bombay who recalled 10-hour mill shifts from 5 pm to 3 am in the 1930s and 1940s" },
      ],
      traps: [
        {
          title: "Workers came from far away from the start",
          body: "Most first came from the districts around the mills, like Ratnagiri for Bombay. Long journeys, as from the United Provinces, came later as news of jobs spread.",
        },
        {
          title: "The jobber as a company officer",
          body: "He was an old and trusted worker, not an officer. His power came from workers needing him to get a job.",
        },
      ],
    },
  ],
};
