import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_LL_WATERWAYS_NOTE: SubtopicNote = {
  subtopicName: "Waterways and Airways",
  title: "Waterways, Sea Ports and Airways",
  oneLineDefinition:
    "Water is the cheapest way to move heavy goods, India's long coastline carries most of its foreign trade through its ports, and air travel is the fastest mode and reaches the hardest terrain.",
  whyItMatters:
    "3 questions, all one-mark parts: the state of the Deendayal port (2023), the year air transport was nationalised (2024) and the length of India's coastline (2025). All three are exact facts, so learn the figures to the decimal.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxll-ports",
      name: "Inland waterways, the coastline and the major ports",
      intuition:
        "A ship or barge can float a load far too heavy for any truck, and it burns little fuel doing it. That is why most of India's foreign trade leaves and arrives by sea.",
      definition:
        "- Waterways are the **cheapest** means of transport, best for **heavy and bulky goods**, and fuel-efficient and environment friendly.\n" +
        "- India has **14,500 km** of inland waterways, of which only **5,685 km** can be used by mechanised vessels.\n" +
        "- **National Waterway No. 1** is the Ganga between Allahabad and Haldia (1,620 km); **No. 2** is the Brahmaputra between Sadiya and Dhubri (891 km); **No. 3** is the West-Coast Canal in Kerala.\n" +
        "- India's coastline is **7,516.6 km** long, with **12 major** and **200 notified non-major** ports. The major ports handle **95 per cent** of India's foreign trade.\n" +
        "- **Kandla**, in Kuchchh in **Gujarat**, was the first port developed after Independence, after Karachi port went to Pakistan at the Partition. It is also known as the **Deendayal Port** and is a **tidal port**.\n" +
        "- **Mumbai** is the biggest port; **Marmagao** (Goa) is the premier iron ore exporting port; **Kolkata** is an inland riverine port, with **Haldia** as its subsidiary.",
      table: {
        columns: ["Fact or port", "Detail"],
        rows: [
          {
            cells: ["Length of India's coastline", "7,516.6 km"],
            noteAmber: "Board 2025 asked this as an MCQ whose options shuffled the same digits. Read it as seven thousand five hundred and sixteen point six.",
            pyqExampleId: "8ab42c87-577f-447a-a6c4-a9e2952c7616",
          },
          {
            cells: ["Deendayal Port (Kandla)", "In Kuchchh, Gujarat; a tidal port, the first developed after Independence"],
            noteAmber: "Board 2023 asked the state of this port. Write Gujarat.",
            pyqExampleId: "65d7b48f-b541-4804-ae4d-d8d78f5b179f",
          },
          { cells: ["Mumbai", "The biggest port, with a natural, well-sheltered harbour"] },
          { cells: ["Marmagao (Goa)", "Premier iron ore exporting port, about half of India's iron ore export"] },
          { cells: ["Vishakhapatnam", "The deepest landlocked and well-protected port"] },
        ],
        caption: "By sea India moves 95 per cent of its trade by volume and 68 per cent by value.",
      },
      selfCheckExample: {
        prompt: "Why was Kandla port developed soon after Independence?",
        steps: [
          "At the Partition the Karachi port went to Pakistan.",
          "Kandla was built to ease the heavy load of trade on the Mumbai port.",
        ],
        answer: "To ease the volume of trade on Mumbai port after Karachi port was lost to Pakistan",
      },
      practiceSet: [
        { prompt: "Which river forms National Waterway No. 2?", answer: "The Brahmaputra, between Sadiya and Dhubri" },
        { prompt: "How many major ports does India have?", answer: "12" },
        { prompt: "Which is the premier iron ore exporting port of India?", answer: "Marmagao, in Goa" },
        { prompt: "Name the inland riverine port that serves the Ganga-Brahmaputra basin.", answer: "Kolkata" },
      ],
      pyqExampleId: "8ab42c87-577f-447a-a6c4-a9e2952c7616",
      traps: [
        {
          title: "Digits in the wrong order",
          body: "The coastline is 7,516.6 km. Look-alike options swap the middle digits, so read each one digit by digit.",
        },
        {
          title: "Placing Deendayal Port in Maharashtra",
          body: "Deendayal is the new name of Kandla, in Kuchchh in Gujarat. Mumbai and Jawaharlal Nehru ports are the ones in Maharashtra.",
        },
        {
          title: "Calling roads the cheapest mode",
          body: "The book calls waterways the cheapest means of transport. Roads are cheap only for small loads over short distances.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxll-airways",
      name: "Airways: fastest and the key to hard terrain",
      intuition:
        "An aeroplane flies over a flooded river, a forest or a mountain ridge as easily as over a plain. Where roads and railways struggle, air transport keeps a region connected.",
      definition:
        "- Air travel is the **fastest, most comfortable and prestigious** mode of transport.\n" +
        "- It covers difficult terrain with ease: **high mountains, dreary deserts, dense forests** and long ocean stretches.\n" +
        "- In the **north-eastern states**, big rivers, dissected relief, dense forests, frequent floods and international frontiers make other transport hard, so air travel has made access easier.\n" +
        "- **Pawanhans Helicopters Ltd.** serves ONGC's off-shore operations and difficult areas such as the north-east and the interior of Jammu and Kashmir, Himachal Pradesh and Uttarakhand.\n" +
        "- **UDAN** (Ude Desh ka Aam Nagrik) is a regional connectivity scheme to make flying affordable for the common citizen.\n" +
        "- Air transport in India was **nationalised in 1953**. The present NCERT book does not print this year, but the paper has asked it.",
      table: {
        columns: ["Point", "Air transport"],
        rows: [
          {
            cells: ["Nationalised in", "1953"],
            noteAmber: "Board 2024 asked this year as an MCQ with options ten years apart.",
            pyqExampleId: "cd3db566-26c9-415d-8a1c-1f883b39b12d",
          },
          { cells: ["Why preferred in the north-east", "Rivers, dissected relief, forests, floods and frontiers block other modes"] },
          { cells: ["Helicopter services", "Pawanhans Helicopters Ltd."] },
          { cells: ["Scheme for cheap regional flights", "UDAN, the Regional Connectivity Scheme"] },
        ],
        caption: "Air travel is the fastest and most comfortable mode, but not the cheapest.",
      },
      selfCheckExample: {
        prompt: "Give two features of the north-east that make air travel the preferred mode there.",
        steps: [
          "The region has big rivers and dissected relief, which are hard for roads and railways.",
          "It also has dense forests and frequent floods.",
        ],
        answer: "Big rivers and dissected relief, and dense forests with frequent floods",
      },
      practiceSet: [
        { prompt: "Which is the fastest and most comfortable mode of transport?", answer: "Air transport" },
        { prompt: "Which company gives helicopter services to ONGC's off-shore operations?", answer: "Pawanhans Helicopters Ltd." },
        { prompt: "What is the full form of UDAN?", answer: "Ude Desh ka Aam Nagrik" },
      ],
      pyqExampleId: "cd3db566-26c9-415d-8a1c-1f883b39b12d",
      traps: [
        {
          title: "Calling air travel the cheapest mode",
          body: "Air travel is the fastest and most comfortable. The cheapest mode is the waterway.",
        },
        {
          title: "Guessing the decade",
          body: "The options sit ten years apart, so a rough idea is not enough. Learn the exact year air transport was nationalised.",
        },
      ],
    },
  ],
};
