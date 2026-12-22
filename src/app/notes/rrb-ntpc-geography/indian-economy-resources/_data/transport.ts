import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GIE_TRANSPORT_NOTE: SubtopicNote = {
  subtopicName: "Transport and Services",
  title: "Transport and Services",
  oneLineDefinition:
    "The three sectors of the economy and why services gather in big cities, the words for a transport network, India's highway corridors and railways, and the national waterways.",
  whyItMatters:
    "Seven questions in the bank: two on the service sector, three on transport networks, highways and railways, and two on national waterways.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgiets-sectors",
      name: "Primary, secondary and tertiary activities",
      intuition:
        "Every job takes something from nature, makes something from it, or serves someone. Farming and mining take, factories make, and trade, transport, banks, schools and hospitals serve. Services need many customers close by, so they crowd into cities.",
      definition:
        "- **Primary** activities take from nature: farming, fishing, forestry, mining.\n" +
        "- **Secondary** activities turn raw material into goods: manufacturing, construction.\n" +
        "- **Tertiary** activities are services: trade, **transport**, communication, banking, education, health.\n" +
        "- NCERT also names **quaternary** activities (knowledge work such as research and information technology) and **quinary** ones (the top decision-makers).\n" +
        "- Large cities have a higher share of tertiary work because of **agglomeration**: people, firms and infrastructure gather in one place, which creates a big demand for services.\n" +
        "- The regions with the big service hubs (Mumbai and Pune in the West, Bengaluru, Chennai and Hyderabad in the South, Delhi NCR in the North) lead in formal services. **North-Eastern India**, with poor connectivity and little industry, contributes the least to the formal tertiary sector.",
      table: {
        columns: ["Sector", "What it does", "Examples"],
        rows: [
          { cells: ["Primary", "Takes from nature", "Farming, fishing, mining"] },
          { cells: ["Secondary", "Makes goods", "Factories, construction"] },
          { cells: ["Tertiary", "Gives services", "Trade, transport, banking, health"], pyqExampleId: "66a1bb23-5eb3-4f23-8495-21c4c93c5b8a" },
          { cells: ["Quaternary", "Works with knowledge", "Research, information technology"] },
          { cells: ["Quinary", "Takes top decisions", "Senior officials and executives"] },
        ],
      },
      pyqExampleId: "10191397-c28a-4673-ba6d-49c19d68e3f0",
      selfCheckExample: {
        prompt: "A truck carries rice from a mill to a city shop. To which sector does growing the rice belong, to which does milling it belong, and to which does carrying it belong?",
        steps: [
          "Growing rice takes from nature: primary.",
          "Milling turns the paddy into a product: secondary.",
          "Carrying it to the shop is a service: tertiary.",
        ],
        answer: "Growing is primary, milling is secondary, carrying is tertiary.",
      },
      practiceSet: [
        { prompt: "To which sector of the economy does fishing belong?", answer: "Primary" },
        { prompt: "To which sector of the economy does banking belong?", answer: "Tertiary" },
        { prompt: "What is the name for the gathering of people, firms and infrastructure in one place that draws services to big cities?", answer: "Agglomeration" },
        { prompt: "To which sector of the economy does a cement factory belong?", answer: "Secondary" },
        { prompt: "Which kind of activity does NCERT call research and information technology work?", answer: "Quaternary" },
      ],
      traps: [
        {
          title: "Transport is a service",
          body: "Moving goods and people makes nothing new, so **transport** is a **tertiary** activity, like trade and banking. Building the road is construction, a secondary activity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiets-roads",
      name: "Transport networks, highway corridors and railways",
      intuition:
        "A transport map is dots and lines. The dots, where routes meet, are nodes; the lines between them are links. India's big road projects join its largest dots, the metro cities.",
      definition:
        "- A **node** is a place where two or more routes meet. A **link** is the road or line joining two nodes. All the nodes and links together form the **network**.\n" +
        "- The **Golden Quadrilateral**, about **5,846 km** of highway under the National Highways Development Project, joins the four metros **Delhi, Mumbai, Chennai and Kolkata**.\n" +
        "- The **North-South corridor** runs from **Srinagar to Kanniyakumari** and the **East-West corridor** from **Silchar to Porbandar**. They cross at **Jhansi**.\n" +
        "- India's first passenger train ran on **16 April 1853** from Bombay to Thane, about **34 km**.\n" +
        "- Indian Railways had a route length of **67,956 km** on 31 March 2020, most of it broad gauge.\n" +
        "- Gauges: **broad** 1.676 m, **metre** 1 m, **narrow** 0.762 m or 0.610 m.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Meeting point of routes", "Node"], pyqExampleId: "3e55a75d-4dc3-4671-a819-0e9466688cad" },
          { cells: ["Route joining two nodes", "Link"] },
          { cells: ["Golden Quadrilateral", "Delhi, Mumbai, Chennai, Kolkata; about 5,846 km"] },
          { cells: ["North-South corridor", "Srinagar to Kanniyakumari"] },
          { cells: ["East-West corridor", "Silchar to Porbandar"] },
          { cells: ["Where the two corridors cross", "Jhansi"] },
          { cells: ["First passenger train", "Bombay to Thane, 16 April 1853"] },
          { cells: ["Railway route length, 31 March 2020", "67,956 km"], pyqExampleId: "a7bd242e-2616-48cb-8a8a-d8dbe3cc268b" },
          { cells: ["Broad gauge width", "1.676 m"] },
        ],
      },
      pyqExampleId: "83a828f5-3e2d-4d5e-b278-c53aa09dd53e",
      selfCheckExample: {
        prompt: "Name the two end cities of the East-West highway corridor, and the town where it crosses the North-South corridor.",
        steps: [
          "The East-West corridor runs from Silchar in Assam to Porbandar in Gujarat.",
          "It crosses the North-South corridor, Srinagar to Kanniyakumari, at Jhansi.",
        ],
        answer: "Silchar and Porbandar; they cross at Jhansi.",
      },
      practiceSet: [
        { prompt: "In a transport network, what is the road or line joining two nodes called?", answer: "A link" },
        { prompt: "Between which two stations did India's first passenger train run in 1853?", answer: "Bombay and Thane" },
        { prompt: "What is the width of India's broad gauge?", answer: "1.676 m" },
        { prompt: "Between which two places does the North-South highway corridor run?", answer: "Srinagar and Kanniyakumari" },
        { prompt: "Under which highway project was the Golden Quadrilateral built?", answer: "The National Highways Development Project" },
      ],
      traps: [
        {
          title: "Node and link are not the same",
          body: "The **node** is the meeting point; the **link** is the route between two meeting points. Network and grid name the whole system, not one point.",
        },
        {
          title: "The Golden Quadrilateral joins only the four metros",
          body: "Its corners are **Delhi, Mumbai, Chennai and Kolkata**. Bengaluru, Hyderabad, Pune and Ahmedabad lie on or near it but are not its corners.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgiets-waterways",
      name: "National waterways",
      intuition:
        "A national waterway is a river or canal the Centre runs for cargo boats. The first five are the ones to know by number; after them, RRB asks for a river and its number one at a time.",
      definition:
        "- National waterways are run by the **Inland Waterways Authority of India**. The **National Waterways Act, 2016** raised their number to **111**.\n" +
        "- **NW 1**, the longest, is the **Ganga-Bhagirathi-Hooghly** from **Haldia to Prayagraj**. **Farakka** in West Bengal, with its barrage and navigation lock, lies on it.\n" +
        "- **NW 2** is the **Brahmaputra** from Dhubri to Sadiya in Assam.\n" +
        "- **NW 3** is the **West Coast Canal** of Kerala, from Kottapuram to Kollam.\n" +
        "- **NW 4** joins the **Krishna and Godavari** with canals to Kakinada and Puducherry.\n" +
        "- **NW 5** is the **Brahmani** river with the **Mahanadi** delta and the East Coast Canal, in Odisha and West Bengal.\n" +
        "- Some later numbers: NW 16 Barak (Assam), NW 37 Gandak, NW 57 Kopili (Assam), NW 68 Mandovi and NW 111 Zuari (both Goa).",
      table: {
        columns: ["Waterway", "River or canal", "Stretch or State"],
        rows: [
          { cells: ["NW 1", "Ganga-Bhagirathi-Hooghly", "Haldia to Prayagraj, the longest"] },
          { cells: ["NW 2", "Brahmaputra", "Dhubri to Sadiya, Assam"] },
          { cells: ["NW 3", "West Coast Canal", "Kottapuram to Kollam, Kerala"] },
          { cells: ["NW 4", "Krishna and Godavari", "With canals to Kakinada and Puducherry"] },
          { cells: ["NW 5", "Brahmani, Mahanadi delta, East Coast Canal", "Odisha and West Bengal"] },
          { cells: ["NW 16", "Barak", "Assam"] },
          { cells: ["NW 37", "Gandak", "Bihar"] },
          { cells: ["NW 57", "Kopili", "Assam"], pyqExampleId: "3e61a0a2-4fda-476b-888a-56c6ab7072d0" },
          { cells: ["NW 111", "Zuari", "Goa"] },
        ],
      },
      pyqExampleId: "0a874217-0a9a-44ff-a2fc-d0400d317b27",
      selfCheckExample: {
        prompt: "Which national waterway is the Brahmaputra, and between which two places does it run?",
        steps: [
          "The Brahmaputra is National Waterway 2.",
          "It runs from Dhubri to Sadiya in Assam.",
        ],
        answer: "NW 2, from Dhubri to Sadiya.",
      },
      practiceSet: [
        { prompt: "Which body runs India's national waterways?", answer: "The Inland Waterways Authority of India" },
        { prompt: "Which national waterway is the West Coast Canal of Kerala?", answer: "NW 3" },
        { prompt: "Which Act raised the number of national waterways to 111?", answer: "The National Waterways Act, 2016" },
        { prompt: "On which river is National Waterway 16?", answer: "The Barak" },
        { prompt: "Which two cities mark the ends of National Waterway 1?", answer: "Haldia and Prayagraj" },
      ],
      traps: [
        {
          title: "NW 1 is the Ganga, NW 2 the Brahmaputra",
          body: "A place on the Ganga, such as **Farakka**, Patna or Varanasi, is on **NW 1**. The Brahmaputra in Assam is **NW 2**; Kerala's canal is NW 3 and the Odisha system NW 5.",
        },
        {
          title: "Kopili is not Kali or Gandak",
          body: "NW 57 is the **Kopili**, a tributary of the Brahmaputra in Assam. The Gandak is NW 37 and the Zuari in Goa is NW 111.",
        },
      ],
    },
  ],
};
