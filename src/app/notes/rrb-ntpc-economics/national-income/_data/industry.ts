import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_XNI_INDUSTRY_NOTE: SubtopicNote = {
  subtopicName: "Industrial Policy and Reforms",
  title: "Industrial Policy and Reforms",
  oneLineDefinition:
    "What the industrial policy of 1991 kept and removed, the bodies and schemes set up for small industry and manufacturing, and how industrial output and productivity are measured.",
  whyItMatters:
    "Eight questions in the bank: four on what the 1991 industrial policy changed, two on the year a body or scheme began (NSIC, Make in India), and two on how industry grew in the 1990s.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbxniin-licence",
      name: "What the 1991 industrial policy changed",
      intuition:
        "Before 1991 a firm needed a government licence to start, expand or change what it made. The 1991 policy scrapped that for almost everything, opened the public sector's reserved fields and let foreign firms in, so Indian industry suddenly had to compete.",
      definition:
        "- **Licensing abolished** for all but a few product categories. By NCERT's list: **alcohol, cigarettes, hazardous chemicals, industrial explosives, electronics, aerospace, and drugs and pharmaceuticals**.\n" +
        "- A de-licensed unit only files an **Industrial Entrepreneurs Memorandum (IEM)** with the **Secretariat for Industrial Assistance**. It is a filing, not a permission.\n" +
        "- **Public sector reservation** cut sharply. By NCERT's account only a part of **atomic energy** and some core **railway** activities are still reserved.\n" +
        "- The **MRTP** asset limit on big firms was dropped; the **Competition Act, 2002** later replaced the MRTP Act.\n" +
        "- **Foreign investment**: automatic approval for foreign equity up to **51%** in high-priority industries. The entry of **multinational companies** brought new competition to Indian firms.\n" +
        "- Price controls, protection and public monopolies, all of which held competition back, were the features the reforms took apart.",
      table: {
        columns: ["Area", "After 1991"],
        rows: [
          { cells: ["Industrial licence", "Only for a short list such as alcohol, cigarettes, explosives, hazardous chemicals"] },
          { cells: ["De-licensed units", "File an Industrial Entrepreneurs Memorandum"] },
          { cells: ["Reserved for public sector", "A part of atomic energy and core railway work"] },
          { cells: ["Big firms", "MRTP asset limit removed; Competition Act in 2002"] },
          { cells: ["Foreign firms", "Up to 51% equity approved automatically in priority industries"], pyqExampleId: "d98dcded-e684-4db4-a529-f10f7effa5ac" },
        ],
      },
      pyqExampleId: "fa058868-dcf0-4e46-9931-0fdfbfcfa0a8",
      selfCheckExample: {
        prompt: "After the 1991 policy, which of these two firms still needs an industrial licence: one making cotton shirts or one making cigarettes?",
        steps: [
          "Licensing was kept only for a short list of products.",
          "Cigarettes are on that list; garments are not.",
        ],
        answer: "The firm making cigarettes",
      },
      practiceSet: [
        { prompt: "What does a de-licensed industry file after 1991 in place of a licence?", answer: "An Industrial Entrepreneurs Memorandum (IEM)" },
        { prompt: "Which Act replaced the MRTP Act?", answer: "The Competition Act, 2002" },
        { prompt: "Up to what share of foreign equity did the 1991 policy approve automatically in high-priority industries?", answer: "51%" },
        { prompt: "Name the two fields that NCERT says are still reserved for the public sector.", answer: "A part of atomic energy and some core railway activities" },
      ],
      traps: [
        {
          title: "Steel and food processing need no licence",
          body: "The licence list is short and covers goods that are harmful or strategic, such as **alcohol** and **cigarettes**. Ordinary industries like **steel** and **food processing** were freed.",
        },
        {
          title: "The licence list is not the reserved list",
          body: "Products needing a **licence** can be made by private firms with permission. Fields **reserved for the public sector** are closed to private firms. They are two different lists.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxniin-bodies",
      name: "Bodies and schemes for industry",
      intuition:
        "Small firms and new manufacturers get help from a set of public bodies and schemes. RRB asks the year each began, so learn them as a timeline.",
      definition:
        "- **National Small Industries Corporation (NSIC), 1955**: a public sector body that promotes small industries with marketing, finance and technology support.\n" +
        "- **Khadi and Village Industries Commission (KVIC), 1957**: promotes khadi and village industries.\n" +
        "- **Small Industries Development Bank of India (SIDBI), 1990**: the main bank for financing small industry.\n" +
        "- **Micro, Small and Medium Enterprises Development Act, 2006**: defines micro, small and medium firms.\n" +
        "- **Make in India, 25 September 2014**: to make India a manufacturing hub.\n" +
        "- **Digital India, 2015**, and **Startup India, 2016**, came soon after.",
      table: {
        columns: ["Body or scheme", "Year", "For"],
        rows: [
          { cells: ["NSIC", "1955", "Promoting small industries"], pyqExampleId: "8b375e23-ebbb-431f-8110-6cf6a942dcb9" },
          { cells: ["KVIC", "1957", "Khadi and village industries"] },
          { cells: ["SIDBI", "1990", "Finance for small industry"] },
          { cells: ["MSMED Act", "2006", "Defining micro, small and medium firms"] },
          { cells: ["Make in India", "2014", "Manufacturing"] },
          { cells: ["Startup India", "2016", "New businesses"] },
        ],
      },
      pyqExampleId: "a7104e0f-f4cb-4e1f-844f-3c8b9efdc2ac",
      selfCheckExample: {
        prompt: "Put these in the order they began: SIDBI, Startup India, NSIC.",
        steps: [
          "NSIC began in 1955.",
          "SIDBI began in 1990.",
          "Startup India began in 2016.",
        ],
        answer: "NSIC, then SIDBI, then Startup India",
      },
      practiceSet: [
        { prompt: "Which bank, set up in 1990, finances small industry in India?", answer: "SIDBI (Small Industries Development Bank of India)" },
        { prompt: "Which Act of 2006 defines micro, small and medium enterprises?", answer: "The MSME Development Act, 2006" },
        { prompt: "In which year was Startup India launched?", answer: "2016" },
        { prompt: "Which commission set up in 1957 promotes khadi?", answer: "The Khadi and Village Industries Commission (KVIC)" },
      ],
      traps: [
        {
          title: "Make in India is 2014",
          body: "**Make in India** began on 25 September **2014**. Digital India is 2015 and Startup India 2016, so an option of 2015 is a near miss.",
        },
        {
          title: "NSIC is 1955, SIDBI is 1990",
          body: "Both serve small industry. **NSIC**, the older promoter, dates from **1955**; **SIDBI**, the bank, from **1990**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxniin-output",
      name: "Measuring industrial growth and productivity",
      intuition:
        "To know whether industry is growing, the government tracks how much it produces each month. To know whether it is getting more efficient, economists ask how much output rose beyond what extra workers and machines explain.",
      definition:
        "- **Index of Industrial Production (IIP)**: the volume of industrial output, published **monthly** by the **NSO**.\n" +
        "- Its **sectoral** split: mining, manufacturing and electricity. Its **use-based** split: primary goods, capital goods, intermediate goods, infrastructure and construction goods, consumer durables and consumer non-durables.\n" +
        "- **Eight core industries**: coal, crude oil, natural gas, refinery products, fertilisers, steel, cement and electricity.\n" +
        "- **Total factor productivity (TFP)**: the growth of output that more labour and capital do not explain. It measures efficiency.\n" +
        "- **Capacity utilisation**: the share of installed capacity actually used. Idle machines still count as capital, so low use pulls measured TFP down.\n" +
        "- **The 1990s**: investment rose after the reforms but demand did not keep pace. **Goldar and Kumari** found the slowdown in manufacturing TFP growth was largely due to a **fall in capacity utilisation**. In the use-based IIP, **capital goods** growth slowed sharply over the decade.",
      table: {
        columns: ["Idea", "Meaning"],
        rows: [
          { cells: ["IIP", "Monthly volume of industrial output, by the NSO"] },
          { cells: ["Use-based groups", "Primary, capital, intermediate, infrastructure, consumer durables, non-durables"] },
          { cells: ["Core industries", "Eight, from coal to electricity"] },
          { cells: ["Total factor productivity", "Output growth beyond what inputs explain"] },
          { cells: ["Capacity utilisation", "Share of installed capacity in use"] },
        ],
      },
      pyqExampleId: "2359ec1f-72f8-46e3-82df-d07f4b0ff6cd",
      selfCheckExample: {
        prompt: "A factory can make 1,000 machines a year but makes 650. What is its capacity utilisation, and why does low utilisation pull down measured productivity?",
        steps: [
          "Capacity utilisation = 650 ÷ 1,000 = 65%.",
          "The idle part of the plant is still counted as capital used, but it adds no output, so output per unit of input looks lower.",
        ],
        answer: "65%; idle capacity counts as input without adding output.",
      },
      practiceSet: [
        { prompt: "Which office publishes the Index of Industrial Production each month?", answer: "The National Statistics Office (NSO)" },
        { prompt: "Name the three sectors in the IIP's sectoral split.", answer: "Mining, manufacturing and electricity" },
        { prompt: "How many core industries are tracked?", answer: "Eight" },
        { prompt: "What does total factor productivity measure?", answer: "The growth of output not explained by more labour and capital" },
      ],
      traps: [
        {
          title: "TFP is not output per worker",
          body: "Output per worker counts labour only. **Total factor productivity** compares output with **all** inputs, labour and capital together.",
        },
        {
          title: "Eight core industries are not the IIP's three sectors",
          body: "The **core industries** are eight named industries such as coal, steel and cement. The IIP's **sectoral** split has only three: mining, manufacturing and electricity.",
        },
      ],
    },
  ],
};
