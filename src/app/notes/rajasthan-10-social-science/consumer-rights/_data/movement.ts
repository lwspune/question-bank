import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_CR_MOVEMENT_NOTE: SubtopicNote = {
  subtopicName: "Consumer Movement",
  title: "The Consumer Movement in India and COPRA",
  oneLineDefinition:
    "Unhappy consumers organised themselves in the 1960s, and their pressure led to the Consumer Protection Act of 1986 (COPRA), which set up consumer commissions at three levels.",
  whyItMatters:
    "5 questions, the busiest page of the chapter. The 2023 paper asked for the name of the Act passed on 24 December 1986 and for two factors that made the movement effective; 2024 asked for two measures of consumer awareness; 2025 asked in an MCQ when the Act came into force; 2026 asked for two reasons the movement arose in the 1960s.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxcr-rise",
      name: "Why the movement arose and how it grew",
      intuition:
        "For a long time an unhappy buyer could only stop going to that shop. There was no law to turn to. When food ran short and was hoarded and adulterated, people came together, and the movement was born.",
      definition:
        "- The movement arose out of **dissatisfaction** with unfair practices by sellers. There was **no legal system** to protect consumers.\n" +
        "- Earlier it was thought that being careful while buying was the **consumer's responsibility** alone.\n" +
        "- In India the movement began as a **social force**, to protect consumers against unethical and unfair trade practices.\n" +
        "- **Causes:** rampant **food shortages, hoarding, black marketing**, and **adulteration of food and edible oil** gave it an organised form in the **1960s**.\n" +
        "- **Till the 1970s** consumer groups mostly wrote articles and held exhibitions. They looked into malpractices in **ration shops** and overcrowding in **road passenger transport**.\n" +
        "- The pressure of these groups on business firms and on the government led to **COPRA in 1986**. More recently, the number of consumer groups has grown sharply.\n" +
        "- **Abroad:** in 1985 the United Nations adopted the **UN Guidelines for Consumer Protection**. **Consumers International** is an umbrella body of over 200 member organisations from over 100 countries.",
      authoredExample: {
        prompt: "Explain how consumer organisations made the consumer movement effective in India. Write two points.",
        steps: [
          "Point 1: Consumer groups wrote articles, held exhibitions and checked malpractices in ration shops and road passenger transport, which made people aware.",
          "Point 2: Their pressure on business firms and the government led to the Consumer Protection Act, which gave consumers a legal way to get justice.",
        ],
        answer: "Awareness work by consumer groups, and their pressure that led to the Consumer Protection Act",
      },
      selfCheckExample: {
        prompt: "In which decade did the consumer movement in India take an organised form, and what kind of work did consumer groups do until the 1970s?",
        steps: [
          "It took an organised form in the 1960s.",
          "Until the 1970s the groups mainly wrote articles and held exhibitions.",
        ],
        answer: "The 1960s; they wrote articles and held exhibitions",
      },
      practiceSet: [
        { prompt: "Name two malpractices that consumer groups first looked into in India.", answer: "Malpractices in ration shops and overcrowding in road passenger transport" },
        { prompt: "In which year did the United Nations adopt the UN Guidelines for Consumer Protection?", answer: "1985" },
        { prompt: "What is Consumers International?", answer: "An umbrella body of over 200 consumer organisations from over 100 countries" },
        { prompt: "Before the movement, whose responsibility was it thought to be to take care while buying?", answer: "The consumer's" },
      ],
      pyqExampleId: "6611cb3f-154b-44af-82a3-3a39f1f29847",
      traps: [
        {
          title: "Writing the wrong decade",
          body: "The movement took an organised form in the 1960s. The 1970s is when groups were still mainly writing articles and holding exhibitions.",
        },
        {
          title: "Giving vague reasons",
          body: "Name the book's causes exactly: food shortages, hoarding, black marketing, and adulteration of food and edible oil. \"Prices were high\" alone earns little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxcr-copra",
      name: "COPRA and the three-tier consumer commissions",
      intuition:
        "COPRA is the law that gave consumers their own courts. A small claim goes to the district, a bigger one to the state, the biggest to the national commission, just like steps on a ladder.",
      definition:
        "- The **Consumer Protection Act**, popularly known as **COPRA**, was enacted by the Indian Parliament in **1986**.\n" +
        "- **National Consumers' Day** is observed on **24 December**, the day the Act was enacted.\n" +
        "- Under COPRA, a **three-tier quasi-judicial machinery** at the district, state and national levels settles consumer disputes.\n" +
        "- If a case is dismissed at the district level, the consumer can **appeal** to the state and then to the national commission.\n" +
        "- COPRA also led to separate **Departments of Consumer Affairs** in the central and state governments.\n" +
        "- COPRA was **amended in 2019**: buying through the internet is now included, and disputes can be settled with the help of a neutral person called a **mediator**.\n" +
        "- Local **consumer forums** or **consumer protection councils** guide consumers on how to file cases, and often represent them.",
      table: {
        columns: ["Level of commission", "Claims it hears"],
        rows: [
          { cells: ["District Consumer Disputes Redressal Commission", "Claims up to Rs 1 crore"] },
          { cells: ["State Consumer Disputes Redressal Commission", "Claims between Rs 1 crore and Rs 10 crore"] },
          { cells: ["National Consumer Disputes Redressal Commission", "Claims above Rs 10 crore"] },
          {
            cells: ["The Act behind them", "Consumer Protection Act (COPRA), 1986"],
            noteAmber: "Board 2023 asked the name of the Act passed on 24 December as a blank. Write Consumer Protection Act.",
            pyqExampleId: "29e768d0-10e3-4e6e-988f-28b94d404b5a",
          },
          {
            cells: ["Year of the Act", "1986 (not 1985, which is the year of the UN guidelines)"],
            noteAmber: "Board 2025 asked the year as an MCQ. Pick 1986.",
            pyqExampleId: "bd7efc42-44d3-48c6-bd40-f5c13c73b48f",
          },
        ],
        caption: "A consumer can file a complaint alone or as a group (a class action suit), in person or through the internet.",
      },
      selfCheckExample: {
        prompt: "A shopper's claim for a faulty car is worth Rs 15 lakh. In which consumer commission should she file it, and where can she go if it is dismissed?",
        steps: [
          "Rs 15 lakh is less than Rs 1 crore, so it belongs to the district commission.",
          "If the district commission dismisses it, she can appeal to the state commission and then to the national commission.",
        ],
        answer: "The District Commission; she can appeal to the State and then the National Commission",
      },
      practiceSet: [
        { prompt: "What is the popular short name of the Consumer Protection Act?", answer: "COPRA" },
        { prompt: "Which day is observed as National Consumers' Day in India?", answer: "24 December" },
        { prompt: "Which commission hears consumer claims above Rs 10 crore?", answer: "The National Consumer Disputes Redressal Commission" },
        { prompt: "In which year was COPRA amended to include buying through the internet?", answer: "2019" },
      ],
      pyqExampleId: "29e768d0-10e3-4e6e-988f-28b94d404b5a",
      traps: [
        {
          title: "Mixing up the year of the Act and the UN guidelines",
          body: "The UN Guidelines for Consumer Protection came first. India's Consumer Protection Act came the year after, in the year National Consumers' Day marks.",
        },
        {
          title: "Calling the commissions ordinary courts",
          body: "They are quasi-judicial bodies set up under COPRA only for consumer disputes, at three levels: district, state and national.",
        },
        {
          title: "Thinking every case starts at the top",
          body: "A case goes to the commission whose claim limit fits it. Most go first to the district commission, and an appeal climbs to the state and the national level.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxcr-aware",
      name: "Becoming a well-informed consumer",
      intuition:
        "A law helps only those who know it. An alert buyer checks the packet, keeps the bill and knows where to complain. That habit is consumer awareness.",
      definition:
        "- When consumers know their rights, they can **make informed choices** while buying goods and services.\n" +
        "- The government spreads awareness through **posters** and **advertisements on television**; the campaign known as **Jago Grahak Jago** is one such effort.\n" +
        "- **Measures an aware consumer takes:**\n" +
        "- Look for a quality logo such as **ISI, Agmark or Hallmark**.\n" +
        "- Read the **price (MRP), date of manufacture, expiry date** and the maker's address on the pack.\n" +
        "- **Insist on a bill (cash memo)** and keep it safely, because it is the evidence in a complaint.\n" +
        "- **Complain** to the seller, and if needed to a consumer commission, when cheated.\n" +
        "- **Why awareness is still slow:** the redressal process is becoming cumbersome, expensive and time consuming; cash memos are often not issued, so evidence is hard to gather; most purchases are small retail sales.",
      authoredExample: {
        prompt: "You are buying a packet of biscuits and a tube of toothpaste. Write two things you will do to act as an aware consumer.",
        steps: [
          "Measure 1: check the MRP, the date of manufacture and the expiry date printed on each pack.",
          "Measure 2: ask for a bill and keep it, so that a complaint can be proved if a product is spoilt.",
        ],
        answer: "Check the printed price and dates, and insist on a bill",
      },
      selfCheckExample: {
        prompt: "Why should a consumer always insist on a cash memo?",
        steps: [
          "A consumer commission needs proof of the purchase before it can act.",
          "Without a cash memo, evidence is not easy to gather.",
        ],
        answer: "It is the proof of purchase needed to make a complaint",
      },
      practiceSet: [
        { prompt: "Give one reason why consumer awareness in India is spreading only slowly.", answer: "The redressal process is cumbersome, expensive and time consuming (or cash memos are often not issued)" },
        { prompt: "Name two details an aware consumer reads on a packet before buying.", answer: "The MRP and the expiry date (also the date of manufacture, batch number, ingredients)" },
        { prompt: "Name one way the government spreads consumer awareness.", answer: "Posters and advertisements on television" },
      ],
      pyqExampleId: "4b6d0659-84c9-49bf-bb14-a7117fc1bb55",
      traps: [
        {
          title: "Listing a right instead of a measure",
          body: "A question on measures of awareness wants actions: check the logo and dates, take a bill, complain. Writing \"right to safety\" does not answer it.",
        },
        {
          title: "Throwing away the bill",
          body: "The bill is the evidence. Without it a complaint is hard to prove, which is one reason the book gives for slow progress.",
        },
      ],
    },
  ],
};
