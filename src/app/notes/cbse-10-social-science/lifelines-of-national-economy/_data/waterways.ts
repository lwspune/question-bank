import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_LL_WATERWAYS_NOTE: SubtopicNote = {
  subtopicName: "Waterways and Airways",
  title: "Waterways, Ports and Airways",
  oneLineDefinition:
    "Water is the cheapest way to move bulky goods and air the fastest way to move people and urgent loads.",
  whyItMatters:
    "8 questions. Board papers of 2022, 2023 and 2025 asked air transport and waterways as written answers, matched ports with their features and set map items on ports and airports.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxll-inland-water",
      name: "Waterways and national waterways",
      intuition:
        "A barge needs no road to be built. The river is already there.",
      definition:
        "- India has been a seafaring country since ancient times.\n" +
        "- **Cheapest** mode, best for **heavy and bulky** goods, fuel efficient and environment friendly.\n" +
        "- Inland navigation waterways: **14,500 km**, of which **5,685 km** can take mechanised vessels.\n" +
        "- **NW1** Ganga, Allahabad to Haldia (1620 km). **NW2** Brahmaputra, Sadiya to Dhubri (891 km). **NW3** West Coast Canal, Kerala. **NW4** Godavari and Krishna stretches with Kakinada to Puducherry canals. **NW5** Brahmani, Mahanadi delta channels and East Coast Canal.\n" +
        "- Others: Mandovi, Zuari, Cumberjua, Sunderbans, Barak, Kerala backwaters.\n" +
        "- **95 per cent** of foreign trade by volume (68 per cent by value) goes by sea.",
      formula: {
        label: "Why water",
        latex: "\\text{cheap} + \\text{bulky goods} + \\text{fuel saving} + \\text{clean}",
      },
      authoredExample: {
        prompt: "A company must move thousands of tonnes of stone along the Ganga. Give three reasons to use a barge. (3 marks)",
        steps: [
          "It is the cheapest way to move it.",
          "Water carries heavy, bulky cargo well.",
          "Less fuel is burnt for each tonne, so pollution is lower.",
        ],
        answer: "Cost, capacity and fuel saving.",
      },
      selfCheckExample: {
        prompt: "Which river forms National Waterway 2?",
        steps: ["It runs between Sadiya and Dhubri."],
        answer: "The Brahmaputra",
      },
      practiceSet: [
        { prompt: "What share of foreign trade by value goes by sea?", answer: "68 per cent" },
        { prompt: "Which waterway lies in Kerala?", answer: "The West Coast Canal (National Waterway 3)" },
      ],
      pyqExampleId: "ff1b8ce8-00c7-4f77-bb51-30ea060742fd",
      traps: [
        {
          title: "Volume and value shares mixed",
          body: "95 per cent is by volume, 68 per cent is by value.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxll-major-ports",
      name: "Major ports and what each is known for",
      intuition:
        "Walk the coast from Gujarat down to the south and up to Bengal, one special fact at each stop.",
      definition:
        "- Coastline **7,516.6 km**, **12 major** and 200 non-major ports. Major ports handle 95 per cent of foreign trade.\n" +
        "- Each port gets one tag in a matching item.",
      table: {
        columns: ["Port", "State", "Remember"],
        rows: [
          { cells: ["Kandla (Deendayal)", "Gujarat", "First port developed after Independence, tidal port"] },
          { cells: ["Mumbai and Jawaharlal Nehru", "Maharashtra", "Mumbai biggest; Jawaharlal Nehru built to decongest it"] },
          { cells: ["Marmagao and New Mangalore", "Goa and Karnataka", "Iron ore exports"] },
          { cells: ["Kochchi and Tuticorin", "Kerala and Tamil Nadu", "Lagoon harbour in the south west; natural harbour in the south east"] },
          { cells: ["Chennai and Visakhapatnam", "Tamil Nadu and Andhra Pradesh", "One of the oldest artificial ports; deepest landlocked and well protected"], noteAmber: "The NCERT exercise asks the landlocked port.", pyqExampleId: "a3815f82-6769-4d27-b317-ba41e897e93c" },
          { cells: ["Paradip, Kolkata, Haldia", "Odisha and West Bengal", "Iron ore; riverine port on the Hooghly; Haldia relieves Kolkata"] },
        ],
        caption: "The 2023 paper matched four of these.",
      },
      pyqExampleId: "a084a61a-6b3e-4447-a8f5-e4a7640b55c1",
      selfCheckExample: {
        prompt: "Which port is a subsidiary of Kolkata?",
        steps: ["It was developed to ease pressure."],
        answer: "Haldia",
      },
      practiceSet: [
        { prompt: "Which port exports Kudremukh ore?", answer: "New Mangalore" },
        { prompt: "Why does Kolkata port need dredging?", answer: "It is a tidal riverine port on the Hooghly." },
      ],
      traps: [
        {
          title: "Biggest and deepest swapped",
          body: "Mumbai is the biggest port. Visakhapatnam is the deepest landlocked one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxll-airways",
      name: "Air transport",
      intuition:
        "Where a road would take days around rivers and jungle, a plane takes an hour.",
      definition:
        "- **Fastest, most comfortable and most prestigious** mode.\n" +
        "- Crosses **high mountains, deserts, dense forests and long ocean stretches**.\n" +
        "- Vital in the **north eastern states**: big rivers, broken land, forests, floods and international borders.\n" +
        "- **Pawan Hans Helicopters:** service to ONGC offshore work and to hard places in the north east, Jammu and Kashmir, Himachal Pradesh and Uttarakhand.\n" +
        "- **UDAN** (Ude Desh ka Aam Nagrik): makes regional flying affordable for ordinary citizens.",
      formula: {
        label: "Strengths",
        latex: "\\text{speed} + \\text{comfort} + \\text{any terrain}",
      },
      authoredExample: {
        prompt: "After floods cut a hill district, why is air transport the first choice for relief? (2 marks)",
        steps: [
          "Roads and bridges may be washed away.",
          "Helicopters can fly over floods and hills and reach people quickly.",
        ],
        answer: "Speed and freedom from the terrain.",
      },
      selfCheckExample: {
        prompt: "Which scheme aims to make flying affordable on regional routes?",
        steps: ["Its name is a four letter short form."],
        answer: "UDAN",
      },
      practiceSet: [
        { prompt: "Which company provides helicopter service to ONGC?", answer: "Pawan Hans Helicopters Limited" },
        { prompt: "Give one reason air transport is popular in the north east.", answer: "Big rivers, forests, broken land and floods make surface travel hard." },
      ],
      pyqExampleId: "4a08cfc8-cd01-4099-8c9f-96d8dea06dca",
      traps: [
        {
          title: "Cheap given as a merit",
          body: "Air is the fastest and most comfortable, not the cheapest. Water is cheapest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxll-map",
      name: "Map places for this chapter",
      intuition:
        "Fix each name to a state, then picture the coast or a nearby big city.",
      definition:
        "- Attempt only the number of places asked.\n" +
        "- Power stations and software parks from other chapters appear in the same map item.",
      table: {
        columns: ["Place", "Where to mark", "Years"],
        rows: [
          { cells: ["Indira Gandhi International Airport", "Delhi", "2023"], pyqExampleId: "3a2aca67-0cc3-4c33-be1d-eff29ccbec83" },
          { cells: ["Netaji Subhas Chandra Bose Airport", "Kolkata", "2025"] },
          { cells: ["Raja Sansi (Sri Guru Ram Das Jee) Airport", "Amritsar, Punjab", "2025"] },
          { cells: ["Kandla port", "Gulf of Kachchh, Gujarat", "2023, 2025"] },
          { cells: ["Paradip port", "Coast of Odisha", "2025"] },
          { cells: ["Mumbai High oil field", "Arabian Sea off Mumbai", "2025"] },
          { cells: ["Kakrapara atomic station", "South Gujarat near Surat", "2023"] },
          { cells: ["Tarapur atomic station", "Coast of Maharashtra north of Mumbai", "2025"] },
          { cells: ["Narora atomic station", "Western Uttar Pradesh on the Ganga", "2025"] },
          { cells: ["Hyderabad and Bengaluru software parks", "Telangana and south east Karnataka", "2023, 2025"] },
        ],
      },
      pyqExampleId: "3a2aca67-0cc3-4c33-be1d-eff29ccbec83",
      selfCheckExample: {
        prompt: "In words, where would you mark Tuticorin?",
        steps: ["It is in the extreme south east."],
        answer: "On the south eastern coast of Tamil Nadu",
      },
      practiceSet: [
        { prompt: "Which state holds Marmagao port?", answer: "Goa" },
        { prompt: "Is Visakhapatnam in Andhra Pradesh or Odisha?", answer: "Andhra Pradesh" },
      ],
      traps: [
        {
          title: "Kakrapara placed in Maharashtra",
          body: "Kakrapara is in Gujarat. Tarapur is the Maharashtra station.",
        },
      ],
    },
  ],
};
