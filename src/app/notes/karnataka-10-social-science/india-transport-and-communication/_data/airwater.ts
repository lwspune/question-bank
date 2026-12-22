import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_TC_AIRWATER_NOTE: SubtopicNote = {
  subtopicName: "Air and Water Transport",
  title: "Sea Ports, Waterways and Air Transport of India",
  oneLineDefinition:
    "Waterways are the cheapest way to carry heavy goods and most of India's foreign trade leaves through its major sea ports, while air transport is the fastest way to reach far and difficult places.",
  whyItMatters:
    "2 questions, both 3-mark lists of ports: the major ports of the east coast in 2023 and of the west coast in 2026 (an OR choice). Learn each port with its state and one fact, coast by coast.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxtc-westports",
      name: "Major ports of the west coast",
      intuition:
        "Walk down the west coast from Gujarat to Kerala and you pass six major ports. Each grew for a reason: Kandla to replace a lost port, Marmagao and New Mangalore for iron ore, Mumbai for its fine natural harbour.",
      definition:
        "- **Waterways are the cheapest means of transport.** They suit **heavy and bulky goods**, save fuel and do little harm to the environment.\n" +
        "- India has a coastline of **7,516.6 km**, with **12 major ports** and about 200 smaller ports. The major ports handle **95 per cent of India's foreign trade**.\n" +
        "- **Kandla** (now **Deendayal Port**) in Kachchh was the **first port developed after Independence**, because Karachi port went to Pakistan at Partition. It is a **tidal port**.\n" +
        "- **Mumbai** is the **biggest port**, with a spacious natural and well-sheltered harbour. **Jawaharlal Nehru port** was planned to take load off Mumbai.\n" +
        "- **Marmagao** (Goa) is the premier **iron ore exporting** port, handling about half of India's iron ore export. **New Mangalore** (Karnataka) exports **iron ore concentrates from Kudremukh**. **Kochi** is the extreme **south-western** port, at the entrance of a lagoon.",
      table: {
        columns: ["Port", "State", "Remember it for"],
        rows: [
          { cells: ["Kandla (Deendayal)", "Gujarat", "First port after Independence; a tidal port"] },
          { cells: ["Mumbai", "Maharashtra", "Biggest port, natural sheltered harbour"] },
          { cells: ["Jawaharlal Nehru (Nhava Sheva)", "Maharashtra", "Built to take load off Mumbai port"] },
          { cells: ["Marmagao", "Goa", "About half of India's iron ore export"] },
          { cells: ["New Mangalore", "Karnataka", "Iron ore concentrates from Kudremukh"] },
          { cells: ["Kochi", "Kerala", "Extreme south-west, at a lagoon's entrance"] },
        ],
        caption: "North to south along the Arabian Sea coast. Board 2026 asked for this list as a 3-mark OR question.",
      },
      selfCheckExample: {
        prompt: "Why was Kandla port developed soon after Independence?",
        steps: [
          "At Partition, the port of Karachi went to Pakistan.",
          "Mumbai port alone had to carry too much of the trade.",
          "Kandla in Kachchh was built to ease the trade load on Mumbai.",
        ],
        answer: "To make up for the loss of Karachi port and to reduce the load on Mumbai port",
      },
      practiceSet: [
        { prompt: "Which port of Karnataka exports iron ore concentrates, and from which mines?", answer: "New Mangalore port, from the Kudremukh mines" },
        { prompt: "Which is the biggest port of India?", answer: "Mumbai" },
        { prompt: "Name the port that handles about half of India's iron ore export.", answer: "Marmagao, in Goa" },
        { prompt: "Why are waterways suited to heavy and bulky goods?", answer: "They are the cheapest means of transport and save fuel" },
      ],
      pyqExampleId: "c950f6ce-2eb4-45e1-9c82-7c4e94ef55ea",
      traps: [
        {
          title: "Putting Kochi on the east coast",
          body: "Kochi is in Kerala, on the Arabian Sea. It is the last major port at the south-western end, so it belongs to the west coast list.",
        },
        {
          title: "Writing only city names",
          body: "For a 3-mark list, write each port with its state, as in Marmagao (Goa). It shows you know where the port lies and leaves no doubt between two ports of one city.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxtc-eastports",
      name: "Major ports of the east coast",
      intuition:
        "On the Bay of Bengal side the ports run from Tuticorin at the southern tip up to Kolkata on the Hooghly. Two of them, Visakhapatnam and Paradip, grew for iron ore, and Kolkata sits far up a river.",
      definition:
        "- **Tuticorin** (V. O. Chidambaranar port, Tamil Nadu) is the extreme **south-eastern** port, with a natural harbour; it trades with Sri Lanka and the Maldives.\n" +
        "- **Chennai** is **one of the oldest artificial ports** and is **next to Mumbai** in the volume of trade. **Ennore** (Kamarajar port) lies close to Chennai.\n" +
        "- **Visakhapatnam** (Andhra Pradesh) is the **deepest landlocked and well-protected** port, first planned for iron ore exports.\n" +
        "- **Paradip** (Odisha) specialises in the **export of iron ore**.\n" +
        "- **Kolkata** (West Bengal) is an **inland riverine port** on the Hooghly. Being tidal, it needs constant dredging. **Haldia** was developed as a **subsidiary port** to relieve Kolkata.",
      table: {
        columns: ["Port", "State", "Remember it for"],
        rows: [
          { cells: ["Tuticorin (V. O. Chidambaranar)", "Tamil Nadu", "Extreme south-east, natural harbour"] },
          { cells: ["Chennai", "Tamil Nadu", "Old artificial port, second to Mumbai in trade"] },
          { cells: ["Ennore (Kamarajar)", "Tamil Nadu", "Close to Chennai"] },
          { cells: ["Visakhapatnam", "Andhra Pradesh", "Deepest landlocked, well-protected port"] },
          { cells: ["Paradip", "Odisha", "Export of iron ore"] },
          { cells: ["Kolkata with Haldia", "West Bengal", "Inland river port; Haldia relieves it"] },
        ],
        caption: "South to north along the Bay of Bengal coast. Board 2023 asked for this list as a 3-mark question.",
      },
      selfCheckExample: {
        prompt: "Why was Haldia port developed?",
        steps: [
          "Kolkata is an inland port on the Hooghly and needs constant dredging.",
          "Its trade kept growing and the port was under pressure.",
        ],
        answer: "As a subsidiary port to relieve the growing pressure on Kolkata port",
      },
      practiceSet: [
        { prompt: "Which is the deepest landlocked port of India?", answer: "Visakhapatnam, in Andhra Pradesh" },
        { prompt: "Name the inland riverine port of India and the river it stands on.", answer: "Kolkata, on the Hooghly" },
        { prompt: "In which state is Paradip port, and what does it export most?", answer: "Odisha; iron ore" },
      ],
      pyqExampleId: "8bb39de3-388b-408e-842b-96a683ca852b",
      traps: [
        {
          title: "Calling Visakhapatnam a Tamil Nadu port",
          body: "Visakhapatnam is in Andhra Pradesh. The Tamil Nadu ports of the east coast are Tuticorin, Chennai and Ennore.",
        },
        {
          title: "Calling Kolkata a sea-coast port",
          body: "Kolkata stands far up the Hooghly, so it is an inland riverine port. Haldia, nearer the sea, was added to help it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxtc-airways",
      name: "Air transport",
      intuition:
        "A road to a village in Arunachal Pradesh may be washed away by floods for weeks. A plane or helicopter simply flies over the rivers, forests and mountains. That speed and reach is what air transport sells.",
      definition:
        "- Air travel is the **fastest, most comfortable and prestigious** mode of transport.\n" +
        "- It crosses **high mountains, deserts, dense forests and long stretches of sea** with ease.\n" +
        "- It matters most in the **north-eastern states**, with their big rivers, broken relief, forests, floods and international borders.\n" +
        "- **Air India** gives domestic and international services. **Pawan Hans Helicopters Ltd.** serves the ONGC's offshore work and hard-to-reach areas.\n" +
        "- The **UDAN** scheme (Ude Desh ka Aam Nagrik) encourages flights on regional and remote routes so that common people can afford to fly.",
      authoredExample: {
        prompt: "Why is air transport preferred in the north-eastern states of India? Give two reasons.",
        steps: [
          "The region has big rivers, broken relief and dense forests, so roads and railways are hard to build and keep open.",
          "Frequent floods cut the roads, but planes and helicopters fly over the flooded land.",
        ],
        answer: "Difficult land and frequent floods make surface transport slow, while air transport reaches these areas easily",
      },
      selfCheckExample: {
        prompt: "Give one advantage and one disadvantage of air transport.",
        steps: [
          "Advantage: it is the fastest mode and crosses mountains and seas easily.",
          "Disadvantage: it is costly, so it does not suit cheap, heavy goods.",
        ],
        answer: "Fastest and reaches difficult areas, but costly",
      },
      practiceSet: [
        { prompt: "Which company gives helicopter services to ONGC's offshore operations?", answer: "Pawan Hans Helicopters Ltd." },
        { prompt: "What does the UDAN scheme aim at?", answer: "Affordable flights on regional and remote routes for common citizens" },
      ],
      traps: [
        {
          title: "Calling air transport the cheapest",
          body: "Waterways are the cheapest means of transport. Air transport is the fastest, and the costliest.",
        },
      ],
    },
  ],
};
