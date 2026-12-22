import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_TC_LAND_NOTE: SubtopicNote = {
  subtopicName: "Road and Rail Transport",
  title: "Roads, Railways and Why Transport Matters",
  oneLineDefinition:
    "Transport moves raw materials, goods and people from where they are to where they are needed, and roads and railways are the two land networks that carry most of this load in India.",
  whyItMatters:
    "1 question so far: a 3-mark written answer in 2024 on how transport helps the economic development of a country. Expect the same kind of question with the word How or Explain, answered in separate points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxtc-lifeline",
      name: "Transport as the lifeline of the economy",
      intuition:
        "Rice grown in a Mandya field is of no use to a family in Bengaluru until a truck or a train carries it there. Every factory, shop and farm depends on things moving. When transport stops, work stops. That is why transport is called the lifeline of a nation.",
      definition:
        "- Goods and services do not move on their own. **Transport** carries them from where they are produced (supply) to where they are wanted (demand).\n" +
        "- Goods move over three domains: **land, water and air**. So transport is land, water or air transport.\n" +
        "- **Transport, communication and trade are complementary**: each one helps the other two grow.\n" +
        "- How transport helps development, one point a line:\n" +
        "- It carries **raw materials to factories** and **finished goods to markets**.\n" +
        "- It lets **farmers sell their crops** in distant markets and bring back seeds and fertilisers.\n" +
        "- It helps **trade** inside the country and with other countries.\n" +
        "- It **creates jobs** for drivers, porters, mechanics and many others.\n" +
        "- It moves people for work, study and tourism, and carries help quickly during **floods and earthquakes**.\n" +
        "- It joins far regions together and so helps **national unity**.",
      formula: {
        label: "The chain transport keeps moving",
        latex: "\\text{Raw materials} \\rightarrow \\text{Factory} \\rightarrow \\text{Finished goods} \\rightarrow \\text{Market} \\rightarrow \\text{Consumer}",
      },
      authoredExample: {
        prompt: "How does a good all-weather road help the farmers of a village? Give three points.",
        steps: [
          "Farmers can carry their vegetables and grain to a town market quickly, before they spoil.",
          "They get a better price because they can reach more buyers.",
          "Seeds, fertilisers and farm machines reach the village easily and cheaply.",
        ],
        answer: "The road gives farmers faster access to markets, better prices and easy supply of farm inputs",
      },
      selfCheckExample: {
        prompt: "Explain how transport helps people when a flood hits a district.",
        steps: [
          "Boats, helicopters and trucks carry stranded people to safe places.",
          "Food, drinking water and medicines are brought in from other districts.",
          "Doctors and rescue teams reach the area in time.",
        ],
        answer: "Transport carries rescue teams and relief to the area and moves people to safety",
      },
      practiceSet: [
        { prompt: "Name the three domains over which goods and people are carried.", answer: "Land, water and air" },
        { prompt: "Why are transport, communication and trade called complementary?", answer: "Each helps the other two to grow: trade needs transport to move goods and communication to pass on orders and news" },
        { prompt: "Give one way in which transport creates employment.", answer: "It needs drivers, conductors, porters, mechanics and loaders" },
      ],
      pyqExampleId: "4cae1e20-2244-4bd5-91ed-6e7c177a2d76",
      traps: [
        {
          title: "One long sentence for a 3-mark answer",
          body: "A 3-mark How or Explain question wants at least three separate points, each a different idea: raw materials, markets, jobs, trade, unity. One sentence that repeats one idea earns one mark.",
        },
        {
          title: "Only talking about people",
          body: "Transport moves goods as well as people. Name raw materials going to factories and finished goods going to markets, or the answer misses the economic point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxtc-roadrail",
      name: "Roads and railways of India",
      intuition:
        "Roads reach almost every village and climb steep hills, so they are best for short trips and small loads. Railways carry huge loads and crowds over long distances. The two work together: a road often brings goods to the railway station.",
      definition:
        "- **Why roads matter:** roads are **cheaper to build** than railway lines, they cross **rough and hilly land**, they climb **steep slopes** like the Himalayas, they are cheap for a **few people or small loads over short distances**, they give **door-to-door service**, and they act as a **feeder** to railway stations, airports and seaports.\n" +
        "- **Classes of roads:** the **Golden Quadrilateral** super highways link Delhi, Kolkata, Chennai and Mumbai; the **North-South corridor** links Srinagar and Kanniyakumari, and the **East-West corridor** links Silchar and Porbandar. **National Highways** link far parts of the country. **State Highways** link the state capital with district headquarters. **District Roads** link a district headquarters with other places in the district. **Other (rural) roads** link villages with towns, helped by the Pradhan Mantri Grameen Sadak Yojana. **Border Roads** are built by the Border Roads Organisation, set up in **1960**.\n" +
        "- **Metalled roads** (cement, concrete or bitumen) are all-weather roads; **unmetalled roads** go out of use in the rainy season.\n" +
        "- **Railways** are the main carrier of goods and passengers over long distances. The **first train ran from Mumbai to Thane in 1853**, covering **34 km**. Indian Railways is the **largest public sector undertaking** in the country.\n" +
        "- The **Konkan railway** runs along the west coast past the Sahyadri, a range that railway lines can cross only through gaps or passes (ghats).",
      authoredExample: {
        prompt: "Give reasons: roads are more useful than railways in hilly areas.",
        steps: [
          "Roads cost much less to build than railway lines.",
          "Roads can cross rough, broken land and climb steep slopes that a railway cannot.",
          "In hills the loads and the number of travellers are small, and roads carry these cheaply.",
        ],
        answer: "Roads are cheaper, can climb steep slopes and suit small loads, so they serve hilly areas better",
      },
      selfCheckExample: {
        prompt: "A road joins Bengaluru, the capital of Karnataka, with Mysuru, a district headquarters. Into which class of road does it fall?",
        steps: [
          "A road linking a state capital with a district headquarters is a State Highway.",
          "District Roads only link places inside one district.",
        ],
        answer: "A State Highway",
      },
      practiceSet: [
        { prompt: "Between which two places did the first train in India run, and in which year?", answer: "Mumbai and Thane, in 1853 (34 km)" },
        { prompt: "Which four cities does the Golden Quadrilateral link?", answer: "Delhi, Kolkata, Chennai and Mumbai" },
        { prompt: "In which year was the Border Roads Organisation set up?", answer: "1960" },
        { prompt: "Why are unmetalled roads not all-weather roads?", answer: "They are not made of cement, concrete or bitumen, so they go out of use in the rainy season" },
      ],
      traps: [
        {
          title: "Saying railways are cheaper to build than roads",
          body: "It is the other way round: a road costs much less to build than a railway line. Railways are cheaper for heavy loads over long distances.",
        },
        {
          title: "Putting Bengaluru on the Golden Quadrilateral",
          body: "The Golden Quadrilateral links only Delhi, Kolkata, Chennai and Mumbai. Srinagar to Kanniyakumari is the North-South corridor, a separate part of the same project.",
        },
        {
          title: "Mixing up State Highways and District Roads",
          body: "A State Highway links the state capital with district headquarters. A District Road links the district headquarters with towns and villages of that district.",
        },
      ],
    },
  ],
};
