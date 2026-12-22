import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_LL_WATERWAYS_NOTE: SubtopicNote = {
  subtopicName: "Waterways and Airways",
  title: "Waterways, Sea Ports and Airways",
  oneLineDefinition:
    "Waterways are the cheapest mode for heavy, bulky goods and carry most of India's foreign trade through 12 major ports; airways are the fastest mode and reach difficult land like the north-east.",
  whyItMatters:
    "8 questions, from all four years. The ports came most often: a description of the east coast ports (2024), true or false on Kolkata (2023) and Haldia (2025), Kandla's other name as a blank (2026), and Marmagao on the 2026 map question. Air transport in the north-eastern states came in 2024, the year air transport was nationalised in 2023, and water and air transport in four points in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxll-waterways",
      name: "Waterways and the national waterways",
      intuition:
        "One ship can carry what thousands of trucks carry, and water needs no road to be built. So for heavy goods over long distances, a boat is the cheapest way to move them.",
      definition:
        "- Waterways are the **cheapest** means of transport, best for **heavy and bulky goods**. They are **fuel-efficient** and **environment friendly**.\n" +
        "- India has **14,500 km** of inland waterways; only **5,685 km** can be used by mechanised vessels.\n" +
        "- The national waterways:\n" +
        "- **N.W. No. 1:** the Ganga between Allahabad and Haldia (1620 km).\n" +
        "- **N.W. No. 2:** the Brahmaputra between Sadiya and Dhubri (891 km).\n" +
        "- **N.W. No. 3:** the West-Coast Canal in Kerala (Kottapuram to Kollam, Udyogamandal and Champakkara canals, 205 km).\n" +
        "- **N.W. No. 4:** stretches of the Godavari and Krishna with the Kakinada to Puducherry canals (1078 km).\n" +
        "- **N.W. No. 5:** stretches of the Brahmani with the Matai, the delta channels of the Mahanadi and Brahmani, and the East Coast Canal (588 km).\n" +
        "- Other busy inland waterways: Mandavi, Zuari and Cumberjua, the Sunderbans, the Barak and the backwaters of Kerala.\n" +
        "- In a \"water and air transport\" answer, give two points on each mode and keep them apart.",
      formula: {
        label: "Why water transport",
        latex: "\\text{Cheapest} + \\text{Heavy, bulky goods} + \\text{Fuel-efficient} + \\text{Environment friendly}",
      },
      authoredExample: {
        prompt:
          "A steel plant has to bring 60,000 tonnes of iron ore by sea. Why is a ship a better choice than trucks? Give two reasons.",
        steps: [
          "The load is heavy and bulky, and water transport is best for such goods.",
          "Water transport is the cheapest means and is fuel-efficient, so the cost per tonne stays low.",
        ],
        answer: "Water transport is cheapest for heavy, bulky goods and saves fuel.",
      },
      practiceSet: [
        { prompt: "Which national waterway runs on the Brahmaputra, and between which places?", answer: "N.W. No. 2, between Sadiya and Dhubri" },
        { prompt: "On which river is National Waterway No. 1?", answer: "The Ganga (Allahabad to Haldia)" },
        {
          prompt: "Of India's 14,500 km of inland waterways, how much can mechanised vessels use?",
          answer: "5,685 km",
        },
      ],
      pyqExampleId: "bb5bf511-2303-4b6d-9f82-12a3565bcc94",
      traps: [
        {
          title: "Mixing the two modes",
          body: "When a question asks for water and air transport together, a point like \"it is the fastest\" belongs to air, \"it is the cheapest\" to water. Label which mode each point is about.",
        },
        {
          title: "The wrong river for N.W. No. 1",
          body: "N.W. No. 1 is the Ganga from Allahabad to Haldia. The Brahmaputra stretch (Sadiya to Dhubri) is N.W. No. 2.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxll-ports",
      name: "Major sea ports of India",
      intuition:
        "Go round the coast from Gujarat to West Bengal. The west coast has Kandla, Mumbai, Marmagao and Kochchi; the east coast has Tuticorin, Chennai, Visakhapatnam, Paradip and Kolkata. Each port has one fact the paper asks.",
      definition:
        "- India's coastline is **7,516.6 km** long, with **12 major ports** and **200 notified non-major** ports. The major ports handle 95 per cent of India's foreign trade.\n" +
        "- **Kandla**, now **Deendayal Port**, was the **first port developed after Independence**, to ease trade on Mumbai port after Karachi went to Pakistan at Partition. It is a **tidal port**.\n" +
        "- **Kolkata** is an **inland riverine port** on the Hooghly. Being tidal, it needs constant dredging. **Haldia** was built as its **subsidiary port**.\n" +
        "- In the map question, say in words where the place is: its coast, its state and what it is known for. For example, Marmagao is a port in Goa on the west coast.",
      table: {
        columns: ["Port", "Coast and state", "Known for"],
        rows: [
          {
            cells: [
              "Deendayal (Kandla)",
              "West coast, Kachchh in Gujarat",
              "First port after Independence; a tidal port serving the granary and industrial belt from Jammu and Kashmir to Gujarat",
            ],
            noteAmber: "Board 2026 asked its other name as a blank.",
          },
          { cells: ["Mumbai", "West coast, Maharashtra", "The biggest port, with a spacious, natural, well-sheltered harbour"] },
          { cells: ["Jawaharlal Nehru", "West coast, near Mumbai", "Built to decongest Mumbai port and serve as a hub port"] },
          {
            cells: ["Marmagao", "West coast, Goa", "Premier iron ore exporting port, about fifty per cent of India's iron ore export"],
            noteAmber: "Board 2026 put it on the map question.",
          },
          { cells: ["New Mangalore", "West coast, Karnataka", "Exports iron ore concentrates from the Kudremukh mines"] },
          { cells: ["Kochchi", "Extreme south-west", "At the entrance of a lagoon, with a natural harbour"] },
          {
            cells: ["Tuticorin", "East coast, Tamil Nadu (extreme south-east)", "Natural harbour and rich hinterland; trade with Sri Lanka, the Maldives and India's coast"],
          },
          { cells: ["Chennai", "East coast, Tamil Nadu", "One of the oldest artificial ports; next to Mumbai in volume of trade and cargo"] },
          { cells: ["Visakhapatnam", "East coast, Andhra Pradesh", "The deepest landlocked, well-protected port; first planned for iron ore exports"] },
          { cells: ["Paradip", "East coast, Odisha", "Specialises in the export of iron ore"] },
          {
            cells: ["Kolkata", "East coast, West Bengal", "Inland riverine port on the Hooghly, serving the Ganga-Brahmaputra basin"],
            noteAmber: "Board 2023 asked true or false on what kind of port it is.",
          },
          {
            cells: ["Haldia", "East coast, West Bengal", "Subsidiary port built to relieve the pressure on Kolkata"],
            noteAmber: "Board 2025 asked true or false on this.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which port was planned to decongest Mumbai port?", answer: "Jawaharlal Nehru port" },
        { prompt: "Which port exports iron ore concentrates from the Kudremukh mines?", answer: "New Mangalore" },
        { prompt: "Which is the deepest landlocked and well-protected port?", answer: "Visakhapatnam" },
      ],
      pyqExampleId: "e19ae9d3-6cb7-4c83-bf32-53199df3e257",
      traps: [
        {
          title: "A west coast port in an east coast answer",
          body: "Kandla, Mumbai, Jawaharlal Nehru, Marmagao, New Mangalore and Kochchi are on the west coast. Tuticorin, Chennai, Visakhapatnam, Paradip, Kolkata and Haldia are on the east coast.",
        },
        {
          title: "Kolkata on the open sea",
          body: "Kolkata is an inland riverine port on the Hooghly, not on the coast itself. It is tidal and must be dredged all the time, which is why Haldia was built.",
        },
        {
          title: "Kandla's other name",
          body: "Kandla is also called Deendayal Port. Do not confuse it with Jawaharlal Nehru port, which is near Mumbai.",
        },
        {
          title: "Chennai as the deepest",
          body: "Chennai is one of the oldest artificial ports. The deepest landlocked port is Visakhapatnam.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxll-airways",
      name: "Airways and the north-east",
      intuition:
        "A plane does not care whether the ground below is a flooded river, a thick forest or a mountain ridge. Where roads and railways struggle, air travel gets through.",
      definition:
        "- Air travel is the **fastest, most comfortable and prestigious** mode of transport.\n" +
        "- It crosses very difficult land with ease: **high mountains, dreary deserts, dense forests and long ocean stretches**.\n" +
        "- **North-east:** big rivers, dissected relief, dense forests, frequent floods and international frontiers make roads and railways hard there. Air travel has made access easier.\n" +
        "- **Pawan Hans Helicopters Ltd.** gives helicopter services to ONGC's offshore operations and to hard-to-reach areas: the north-eastern states and the interior of Jammu and Kashmir, Himachal Pradesh and Uttarakhand.\n" +
        "- **UDAN** (Ude Desh ka Aam Nagrik), a regional connectivity scheme, aims to make flying affordable for the common citizen on regional and remote routes.\n" +
        "- Air transport was **nationalised in 1953**. The 2023 paper asked this date; the present NCERT book does not state it, so learn it as one line.",
      table: {
        columns: ["Point", "Air transport"],
        rows: [
          { cells: ["Speed and comfort", "The fastest, most comfortable and prestigious mode"] },
          { cells: ["Difficult land", "Crosses mountains, deserts, dense forests and long sea stretches with ease"] },
          {
            cells: ["North-eastern states", "Big rivers, dissected relief, forests and floods block roads and railways; air travel gives easy access"],
          },
          { cells: ["Helicopter services", "Pawan Hans Helicopters Ltd., for ONGC offshore work and remote hill areas"] },
          { cells: ["Nationalised", "In 1953"], noteAmber: "Board 2023 asked when." },
        ],
      },
      practiceSet: [
        {
          prompt: "Which company gives helicopter services to ONGC's offshore operations?",
          answer: "Pawan Hans Helicopters Ltd.",
        },
        { prompt: "What does UDAN stand for?", answer: "Ude Desh ka Aam Nagrik" },
        {
          prompt: "Name two kinds of difficult land that air transport crosses with ease.",
          answer: "Any two of: high mountains, dreary deserts, dense forests, long ocean stretches",
        },
      ],
      pyqExampleId: "d3fcdabb-6943-4191-8d98-36c867c59ba1",
      traps: [
        {
          title: "A reason with no geography",
          body: "\"Air travel is fast\" does not explain the north-east. Name the land: big rivers, dissected relief, dense forests and frequent floods, which make roads and railways hard to build.",
        },
        {
          title: "The wrong year",
          body: "Air transport was nationalised in 1953. Do not mix it with 1853, the year of the first train.",
        },
      ],
    },
  ],
};
