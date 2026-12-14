import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_ME_SOUTH_NOTE: SubtopicNote = {
  subtopicName: "Early Medieval Kingdoms, Vijayanagar and the Deccan",
  title: "Early Medieval Kingdoms, Vijayanagar and the Deccan",
  oneLineDefinition:
    "The trends of the early middle ages, the founders of the Rashtrakuta, Chola, Pala and Paramara lines, Rajendra Chola's conquests, Vijayanagar under Krishnadevaraya, and the five Deccan Sultanates.",
  whyItMatters:
    "Eight questions in the bank. Four are about Vijayanagar, two of them about Krishnadevaraya. Learn each king with his titles and court, and each dynasty with its founder or capital.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsmeso-dynasties",
      name: "Early medieval dynasties and the Cholas",
      intuition:
        "Between the Guptas and the Sultanate, regional dynasties ruled India. MPSC asks who founded each, and how far the Cholas reached.",
      definition:
        "- Two trends of the early middle ages: the rise of philosophies such as **Advaita Vedanta**, and the growth of **temple towns** such as **Chidambaram** and **Madurai**.\n" +
        "- Founders: **Rashtrakutas**, **Dantidurga**; **Palas**, **Gopala**; **Paramaras**, **Upendra**; the Chola revival, **Vijayalaya**.\n" +
        "- **Rajendra Chola I**: his generals took his armies to the **Ganga**, and his admirals ruled **Ceylon**, the **Nicobar islands** and parts of the **Malay peninsula**.",
      table: {
        columns: ["Dynasty or king", "Fact"],
        rows: [
          { cells: ["Rashtrakutas", "Dantidurga"], pyqExampleId: "d7c8a704-2df6-4fe9-a6b1-3f9152a8955b" },
          { cells: ["Palas", "Gopala"], pyqExampleId: "d7c8a704-2df6-4fe9-a6b1-3f9152a8955b" },
          { cells: ["Paramaras", "Upendra"], pyqExampleId: "d7c8a704-2df6-4fe9-a6b1-3f9152a8955b" },
          { cells: ["Rajendra Chola I", "Armies to the Ganga; fleets to Ceylon and Malaya"], pyqExampleId: "11ce3088-b34d-4684-a302-4f99ddae29e9" },
          { cells: ["Early middle ages", "Advaita Vedanta; temple towns"], pyqExampleId: "67333acd-beb3-4fc8-ac8f-df73d640bf82" },
        ],
      },
      pyqExampleId: "d7c8a704-2df6-4fe9-a6b1-3f9152a8955b",
      selfCheckExample: {
        prompt: "Which Chola king's generals reached the Ganga and whose admirals took Ceylon and the Nicobar islands?",
        steps: [
          "Rajaraja I built the Chola power; his son pushed it furthest.",
          "Rajendra Chola I took the title Gangaikonda after his armies reached the Ganga, and his navy crossed to Ceylon and South-East Asia.",
        ],
        answer: "Rajendra Chola I.",
      },
      practiceSet: [
        { prompt: "Who founded the Pala dynasty?", answer: "Gopala" },
        { prompt: "Which king founded the Rashtrakuta power?", answer: "Dantidurga" },
        { prompt: "Name two temple towns that grew in the early middle ages.", answer: "Chidambaram and Madurai" },
      ],
      traps: [
        {
          title: "Rajendra, not Rajaraja",
          body: "**Rajaraja I** is the famous builder of Thanjavur, but the conquests **up to the Ganga** and **overseas to Malaya** belong to his son **Rajendra Chola I**.",
        },
        {
          title: "Upendra is the Paramaras, Gopala the Palas",
          body: "In the founders match, **Gopala** goes with the **Palas** and **Upendra** with the **Paramaras**; the names are swapped in the options.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsmeso-vijayanagar",
      name: "Vijayanagar and the Deccan Sultanates",
      intuition:
        "Vijayanagar (विजयनगर) was the great Hindu kingdom of the south, admired by foreign visitors; north of it, the Bahmani kingdom broke into five Sultanates.",
      definition:
        "- The Persian envoy **Abdur Razzaq** visited Vijayanagar in the reign of **Deva Raya II** and wrote that no eye had seen a city like it.\n" +
        "- **Krishnadevaraya** was of the **Tuluva** dynasty, **not** the Sangama. He took the titles **Andhra Bhoja** (आंध्रभोज) and **Abhinava Bhoja**, wrote the Telugu poem **Amuktamalyada**, kept **eight Telugu poets** including **Peddana**, founded **Nagalapuram**, and took **Bidar** and **Gulbarga**.\n" +
        "- The Deccan Sultanates and their capitals: **Adil Shahi**, **Bijapur**; **Nizam Shahi**, **Ahmadnagar**; **Imad Shahi**, **Berar**; **Qutb Shahi**, **Golconda**; **Barid Shahi**, **Bidar**.",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Abdur Razzaq's visit", "Reign of Deva Raya II"], pyqExampleId: "e2344a01-8ce1-4f21-b0a0-ce2fb5417174" },
          { cells: ["Krishnadevaraya", "Tuluva; Andhra Bhoja; Amuktamalyada"], pyqExampleId: "4fd6160b-79d2-42c6-bd86-f5331eca0b73" },
          { cells: ["Adil Shahi", "Bijapur"], pyqExampleId: "810fe33a-3c6f-44c9-8f12-5d3e13db8e0f" },
          { cells: ["Imad Shahi", "Berar"], pyqExampleId: "810fe33a-3c6f-44c9-8f12-5d3e13db8e0f" },
          { cells: ["Barid Shahi", "Bidar"], pyqExampleId: "810fe33a-3c6f-44c9-8f12-5d3e13db8e0f" },
        ],
      },
      pyqExampleId: "4fd6160b-79d2-42c6-bd86-f5331eca0b73",
      selfCheckExample: {
        prompt: "Which Vijayanagar king founded Nagalapuram and kept eight famous Telugu poets at his court?",
        steps: [
          "The eight poets are the Ashtadiggajas, led by Peddana.",
          "They served Krishnadevaraya, who also built Nagalapuram.",
        ],
        answer: "Krishnadevaraya.",
      },
      practiceSet: [
        { prompt: "In whose reign did Abdur Razzaq visit Vijayanagar?", answer: "Deva Raya II" },
        { prompt: "From which city did the Qutb Shahi Sultans rule?", answer: "Golconda" },
        { prompt: "Which Telugu poem did Krishnadevaraya write?", answer: "Amuktamalyada" },
      ],
      traps: [
        {
          title: "Krishnadevaraya was Tuluva, not Sangama",
          body: "The **Sangama** brothers founded Vijayanagar, but **Krishnadevaraya** belonged to the later **Tuluva** dynasty. That is the false statement.",
        },
        {
          title: "Deva Raya II, not Krishnadevaraya, for Abdur Razzaq",
          body: "**Abdur Razzaq** came in the **1440s**, under **Deva Raya II**. Krishnadevaraya ruled about seventy years later and was described by **Paes** and **Nuniz**.",
        },
      ],
    },
  ],
};
