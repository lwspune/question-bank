import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_LL_WATERWAYS_NOTE: SubtopicNote = {
  subtopicName: "Waterways and Airways",
  title: "Waterways and Airways",
  oneLineDefinition:
    "Waterways are the cheapest way to carry heavy and bulky goods; India has national waterways on its rivers and canals and major sea ports on both coasts, while airways are the fastest way across difficult land.",
  whyItMatters:
    "5 questions. Written answers asked for four national waterways (2024) and an account of the major national waterways (2025); MCQs asked the longest national waterway (2025), the port not on the east coast (2024) and the strait between India and Sri Lanka (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxll-nw",
      name: "The national waterways",
      intuition:
        "A barge on the Ganga can carry the load of many trucks, burns little fuel and needs no road to be built. That is why the government declares long, navigable stretches of rivers and canals as national waterways.",
      definition:
        "- **Waterways** are the **cheapest** means of transport, most suited to **heavy and bulky goods**, and **fuel-efficient and environment friendly**.\n" +
        "- India has **14,500 km** of inland waterways, of which only 5,685 km can be used by mechanised vessels. Some stretches are declared **National Waterways (N.W.)**.\n" +
        "- In a written answer, give each waterway's number, river or canal, and its two ends; the length is a bonus.",
      table: {
        columns: ["Waterway", "River or canal", "Between", "Length"],
        rows: [
          {
            cells: ["N.W. 1", "The Ganga", "Allahabad (Prayagraj) and Haldia", "1620 km, the longest"],
            noteAmber: "Board 2025 asked which is the longest national waterway.",
          },
          { cells: ["N.W. 2", "The Brahmaputra", "Sadiya and Dhubri", "891 km"] },
          { cells: ["N.W. 3", "West Coast Canal, Kerala", "Kottapuram and Kollam, with the Udyogamandal and Champakkara canals", "205 km"] },
          { cells: ["N.W. 4", "Stretches of the Godavari and Krishna with canals", "Kakinada and Puducherry", "1078 km"] },
          { cells: ["N.W. 5", "Brahmani, Matai and Mahanadi delta channels with the East Coast Canal", "Odisha to West Bengal", "588 km"] },
        ],
      },
      pyqExampleId: "0c65a5a8-46f0-44cf-a1ad-ef2e83400316",
      practiceSet: [
        { prompt: "On which river is National Waterway 2?", answer: "The Brahmaputra, between Sadiya and Dhubri" },
        { prompt: "Which national waterway is a canal system in Kerala?", answer: "National Waterway 3, the West Coast Canal" },
        { prompt: "Which kind of goods are waterways best suited to carry?", answer: "Heavy and bulky goods" },
      ],
      traps: [
        {
          title: "N.W. 2 on the Ganga",
          body: "N.W. 1 is the Ganga (the one that passes through Bihar); N.W. 2 is the Brahmaputra in Assam. Keep the numbers and rivers paired.",
        },
        {
          title: "Only the river's name",
          body: "Writing Ganga, Brahmaputra, Kerala canal earns less. Give each waterway's number and its two end points.",
        },
        {
          title: "Waterways are slow, so they are costly",
          body: "Waterways are slow but the cheapest means of transport. Slow and cheap go together here.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxll-ports",
      name: "Sea ports of the two coasts, and the Palk Strait",
      intuition:
        "Walk the coast from Kandla in the west round the tip of India to Kolkata in the east. Every port you meet belongs to one coast. Sort them once into west and east and the odd-one-out MCQ is easy.",
      definition:
        "- India's coastline is **7,516.6 km** long, with **12 major** and about 200 notified non-major ports. The major ports handle **95 per cent** of India's foreign trade.\n" +
        "- **West coast:** Kandla (Kachchh, Gujarat, the first port built after Independence), **Mumbai** (the biggest port), Jawaharlal Nehru Port, **Marmagao** (Goa, the premier iron ore exporting port), New Mangalore (Karnataka), Kochchi (Kerala).\n" +
        "- **East coast:** **Tuticorin** (Tamil Nadu, the extreme south-eastern port), **Chennai** (one of the oldest artificial ports), **Visakhapatnam** (the deepest landlocked port), **Paradip** (Odisha, iron ore), **Kolkata** (an inland riverine port) and **Haldia** (its subsidiary port).\n" +
        "- The **Palk Strait** is the narrow sea between Tamil Nadu and **Sri Lanka**.",
      table: {
        columns: ["Port", "Coast", "Known for"],
        rows: [
          {
            cells: ["Marmagao (Goa)", "West", "Premier iron ore exporting port, about half of India's iron ore export"],
            noteAmber: "Board 2024 asked which port is not on the eastern coast.",
          },
          { cells: ["Kandla (Gujarat)", "West", "First port developed after Independence"] },
          { cells: ["Tuticorin (Tamil Nadu)", "East", "Extreme south-eastern port with a natural harbour"] },
          { cells: ["Visakhapatnam (Andhra Pradesh)", "East", "Deepest landlocked and well-protected port"] },
          { cells: ["Paradip (Odisha)", "East", "Specialises in iron ore export"] },
        ],
      },
      pyqExampleId: "947d61cb-d003-4416-99cf-1e282b7bb822",
      practiceSet: [
        { prompt: "Which is the biggest port of India?", answer: "Mumbai" },
        { prompt: "Which port was the first developed after Independence?", answer: "Kandla, in Kachchh (Gujarat)" },
        { prompt: "Which narrow sea separates Tamil Nadu from Sri Lanka?", answer: "The Palk Strait" },
      ],
      traps: [
        {
          title: "Malacca for Sri Lanka",
          body: "The Strait of Malacca lies between Malaysia and Indonesia, and the Bering Strait between Asia and North America. India and Sri Lanka are separated by the Palk Strait.",
        },
        {
          title: "Every iron ore port on one coast",
          body: "Marmagao exports iron ore from the west coast, and Paradip and Visakhapatnam from the east. Fix each port to its coast before the MCQ.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxll-airways",
      name: "Airways and the north-east",
      intuition:
        "In the north-east, big rivers, steep hills, forests and floods make roads and railways hard to build. A plane or helicopter flies over all of it, so air travel there is a need, not a luxury.",
      definition:
        "- **Air travel** is the **fastest**, most comfortable and prestigious mode of transport.\n" +
        "- It crosses high mountains, deserts, dense forests and long sea stretches with ease.\n" +
        "- It matters most in the **north-eastern states**, with big rivers, dissected relief, dense forests, frequent floods and international frontiers.\n" +
        "- **Pawan Hans Helicopters Ltd.** serves the Oil and Natural Gas Corporation offshore and reaches difficult areas such as the north-east and the interior of Jammu and Kashmir, Himachal Pradesh and Uttarakhand.",
      formula: {
        label: "Why air transport suits a region",
        latex: "\\text{Difficult terrain} + \\text{no easy road or rail} \\Rightarrow \\text{air transport}",
      },
      authoredExample: {
        prompt: "Why is air transport preferred in the north-eastern states? Write three points.",
        steps: [
          "The region has big rivers, dissected relief and dense forests, so roads and railways are hard to build.",
          "Frequent floods cut roads and rail lines, but they do not stop aircraft.",
          "Air travel crosses these difficult areas quickly and links them with the rest of India.",
        ],
        answer: "Difficult terrain, floods and forests make land transport hard, and air travel crosses them quickly.",
      },
      selfCheckExample: {
        prompt: "Which company gives helicopter services to the ONGC for its offshore work?",
        steps: ["It also flies to difficult hilly areas of the north-east and the Himalayan states."],
        answer: "Pawan Hans Helicopters Ltd.",
      },
      practiceSet: [
        { prompt: "Which is the fastest mode of transport?", answer: "Air transport" },
      ],
      traps: [
        {
          title: "Air travel because it is cheap",
          body: "Air travel is the fastest mode, not the cheapest. Waterways are the cheapest. In the north-east it is chosen because land routes are hard, not because of cost.",
        },
      ],
    },
  ],
};
