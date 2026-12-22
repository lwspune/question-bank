import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_AI_FACTORIES_NOTE: SubtopicNote = {
  subtopicName: "Factories Come Up",
  title: "Factories Come Up",
  oneLineDefinition:
    "Cotton was the first symbol of the new industrial era, and in India the first cotton and jute mills of the 1850s were started by entrepreneurs who had made money in trade and who hired workers through jobbers.",
  whyItMatters:
    "5 questions. Four are MCQs: cotton as the first symbol of the new era (2023), the year of Bengal's first jute mill (2024), the year of Bombay's first cotton mill (2025) and a positive effect of industrialisation (2026). A 2026 OR asked how India's early entrepreneurs managed capital, technology and labour.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxai-cotton-symbol",
      name: "Cotton, the first symbol of the new era",
      intuition:
        "Every age has a symbol. For the age of machines in Britain it was cotton: its raw material poured in, its mills grew fastest, and its output rose far beyond what hands at home could make.",
      definition:
        "- **The first symbol of the new era was cotton.** Its production boomed in the late nineteenth century.\n" +
        "- In **1760** Britain imported **2.5 million pounds** of raw cotton for its cotton industry. By **1787** this had soared to **22 million pounds**.\n" +
        "- Cotton was the **leading sector** in the first phase of industrialisation up to the **1840s**. After that **iron and steel** led, as railways spread in England from the 1840s and in the colonies from the 1860s.\n" +
        "- The big gain of machines and factories was a **rise in production**: more output per worker and goods made on a large scale. The costs were the hard lives of workers and the ruin of many hand weavers.",
      table: {
        columns: ["Phase in Britain", "Leading industry"],
        rows: [
          {
            cells: ["First phase, up to the 1840s", "Cotton"],
            noteAmber: "Board 2023 asked which good was called the first symbol of the new era.",
            pyqExampleId: "3aa441e4-459e-43eb-9b43-5331aea15ff8",
          },
          { cells: ["After the 1840s, as railways spread", "Iron and steel"] },
        ],
      },
      selfCheckExample: {
        prompt: "By 1873, what was the value of Britain's iron and steel exports compared with its cotton exports?",
        steps: ["Britain was exporting iron and steel worth about £77 million.", "This was double the value of its cotton exports."],
        answer: "About double: iron and steel worth about £77 million.",
      },
      practiceSet: [
        {
          prompt: "How many pounds of raw cotton did Britain import in 1760, and how many by 1787?",
          answer: "2.5 million pounds in 1760, and 22 million pounds by 1787.",
        },
        {
          prompt: "Even at the end of the nineteenth century, what share of Britain's workforce was in technologically advanced industries?",
          answer: "Less than 20 per cent.",
        },
      ],
      pyqExampleId: "3aa441e4-459e-43eb-9b43-5331aea15ff8",
      traps: [
        {
          title: "Wool, silk or jute as the symbol",
          body: "Wool and silk were old crafts, and jute rose later in Bengal. The book names cotton as the first symbol of the new era.",
        },
        {
          title: "A harm picked as a positive effect",
          body: "Unemployment, pollution and poverty are harms. The clear gain of industrialisation was a great increase in production.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxai-early-mills",
      name: "India's first mills, by place and year",
      intuition:
        "The MCQs here test one fact each: which mill, which place, which year. Learn the list as a short timeline from Bombay round to Madras.",
      definition:
        "- The first **cotton mill** came up in **Bombay** and went into production two years after it was set up.\n" +
        "- Around the same time **jute mills** came up in **Bengal**; the first was set up in **1855** and another seven years later.\n" +
        "- In north India the **Elgin Mill** was started in **Kanpur**, and a year later the first cotton mill of **Ahmedabad** was set up.\n" +
        "- By **1874** the first spinning and weaving mill of **Madras** began production.",
      table: {
        columns: ["Mill", "Place", "Year"],
        rows: [
          {
            cells: ["First cotton mill", "Bombay", "Set up in 1854, in production two years later"],
            noteAmber: "Board 2025 asked the year of Bombay's first cotton mill.",
            pyqExampleId: "ff5de692-16a5-4203-86dd-926eeba96ff1",
          },
          { cells: ["First jute mill", "Bengal", "1855"], noteAmber: "Board 2024 asked the year of Bengal's first jute mill." },
          { cells: ["Elgin Mill", "Kanpur", "The 1860s"] },
          { cells: ["First spinning and weaving mill", "Madras", "1874"] },
          { cells: ["First iron and steel works", "Jamshedpur", "1912, by J.N. Tata"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which city did the first spinning and weaving mill of south India begin production, and by which year?",
        steps: ["The book names the Madras mill as the last of the early mills in its list.", "It began production by 1874."],
        answer: "Madras, by 1874.",
      },
      practiceSet: [
        { prompt: "How many years after Bengal's first jute mill was its second one set up?", answer: "Seven years later" },
        { prompt: "In which city was the Elgin Mill started?", answer: "Kanpur" },
        {
          prompt: "Who set up the first iron and steel works in India, where and when?",
          answer: "J.N. Tata, at Jamshedpur, in 1912.",
        },
      ],
      pyqExampleId: "ff5de692-16a5-4203-86dd-926eeba96ff1",
      traps: [
        {
          title: "Swapping cotton and jute",
          body: "Bombay's first mill was a cotton mill; Bengal's was a jute mill, set up a year later. An MCQ on one often lists the other's year as an option.",
        },
        {
          title: "Setting up and production as one date",
          body: "The Bombay cotton mill was set up in one year and began production two years later. Read whether the question asks when it came up or when it started producing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxai-entrepreneurs",
      name: "The early entrepreneurs: capital, machines and workers",
      intuition:
        "To start a mill you need three things: money, machines and people to run them. Ask where each came from in India, and you have the whole answer on the early entrepreneurs.",
      definition:
        "**Capital (money):**\n" +
        "- Many business groups grew rich through the **China trade**. From the late eighteenth century the British shipped Indian opium to China and carried Chinese tea to England; Indians took part as junior players, lending money, gathering supplies and shipping goods.\n" +
        "- **Dwarkanath Tagore** of Bengal made his fortune in the China trade and set up six joint-stock companies in the 1830s and 1840s. He invested in shipping, shipbuilding, mining, banking, plantations and insurance.\n" +
        "- In Bombay, Parsis like **Dinshaw Petit** and **Jamsetjee Nusserwanjee Tata** made money from exports to China and raw cotton shipped to England. **Seth Hukumchand**, a Marwari, set up the first Indian jute mill in Calcutta in **1917**. G.D. Birla's father and grandfather also traded with China.\n" +
        "- Other merchants traded with Burma, the Middle East and East Africa, or within India.\n" +
        "**Control and machines:** till the First World War, **European Managing Agencies** (Bird Heiglers and Co., Andrew Yule, Jardine Skinner and Co.) controlled a large sector of industry. Indians often gave the capital, while the Agencies took the decisions. Industrial machinery was mostly **imported**.\n" +
        "**Labour:** workers came mostly from nearby districts. Industrialists hired them through a **jobber**, an old and trusted worker who brought people from his village, got them jobs, helped them settle and lent money in a crisis. In time he demanded money and gifts and controlled workers' lives.",
      formula: {
        label: "Answer layout for the entrepreneurs",
        latex: "\\text{Capital (trade fortunes)} + \\text{Control (managing agencies)} + \\text{Labour (jobbers)}",
      },
      authoredExample: {
        prompt: "Who was a jobber, and why did he become powerful in the Indian mills?",
        steps: [
          "Industrialists usually employed a jobber to get new recruits; he was often an old and trusted worker.",
          "He recruited men from his own village, found them a place in the mill, helped them find their feet in the city and lent them money when trouble came.",
          "So he gained authority, and he began demanding money and gifts for his favours and controlling the lives of workers.",
        ],
        answer: "A trusted worker who recruited for the mills; because workers depended on him for jobs and help, he gained power over them.",
      },
      selfCheckExample: {
        prompt: "Why could Indian businessmen not join the chambers of commerce of the European merchant-industrialists?",
        steps: ["The European merchant-industrialists had their own chambers of commerce.", "Indian businessmen were not allowed to join them."],
        answer: "Because those chambers were kept for Europeans; Indians were not allowed to join.",
      },
      practiceSet: [
        {
          prompt: "Name the three biggest European Managing Agencies in India before the First World War.",
          answer: "Bird Heiglers and Co., Andrew Yule, and Jardine Skinner and Co.",
        },
        {
          prompt: "From which district did over half the workers of Bombay's cotton mills come in 1911?",
          answer: "Ratnagiri",
        },
        {
          prompt: "Which goods were Indian merchants made to export under colonial control?",
          answer: "Mostly raw materials and food grains: raw cotton, opium, wheat and indigo.",
        },
      ],
      pyqExampleId: "56d692a5-af2d-4577-8725-d12fbfb19df4",
      traps: [
        {
          title: "Indians took all the decisions",
          body: "Till the First World War the European Managing Agencies made the investment and business decisions in many firms, even when Indian financiers supplied the capital.",
        },
        {
          title: "The jobber was only a helper",
          body: "He did help workers, but the book also says he grew powerful, demanded money and gifts and controlled their lives. A full answer gives both sides.",
        },
      ],
    },
  ],
};
