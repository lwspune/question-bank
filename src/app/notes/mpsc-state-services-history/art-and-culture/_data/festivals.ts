import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_AC_FESTIVALS_NOTE: SubtopicNote = {
  subtopicName: "Festivals, Shrines and Languages",
  title: "Festivals, Shrines and Languages",
  oneLineDefinition:
    "Teej, Ningol Chakouba and Sarhul with their states and deities, the twelve Jyotirlingas, and the order in which India's classical languages were recognised.",
  whyItMatters:
    "Five questions in the bank, three of them on festivals. Learn each festival with its state or deity, the Jyotirlinga list, and the classical languages with their years.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsacfe-festivals",
      name: "Festivals and their states",
      intuition:
        "A festival question names a festival and asks for its state or its deity; one fact settles it.",
      definition:
        "- **Teej** is dedicated to the goddess **Parvati** (पार्वती), and married women keep it for a happy married life.\n" +
        "- **Ningol Chakouba** is a festival of **Manipur**: married daughters are invited back to their parents' home for a feast.\n" +
        "- **Sarhul** is the spring festival of the **Munda** and **Oraon** tribes of **Jharkhand**.",
      table: {
        columns: ["Festival", "State or deity"],
        rows: [
          { cells: ["Teej", "Goddess Parvati"], pyqExampleId: "524f24cb-8481-4932-a5f5-f9f4cfb5c722" },
          { cells: ["Ningol Chakouba", "Manipur"], pyqExampleId: "dfdc1df4-8bb7-42c3-b81a-56f4ab3e3771" },
          { cells: ["Sarhul", "Jharkhand"], pyqExampleId: "d5d26d3e-d260-4350-bb77-6fc77c936bcc" },
        ],
      },
      pyqExampleId: "dfdc1df4-8bb7-42c3-b81a-56f4ab3e3771",
      selfCheckExample: {
        prompt: "In which state do married daughters return home for the Ningol Chakouba feast?",
        steps: [
          "Ningol Chakouba is a festival of the Meitei people.",
          "The Meitei live in Manipur.",
        ],
        answer: "Manipur.",
      },
      practiceSet: [
        { prompt: "To which goddess is Teej dedicated?", answer: "Parvati" },
        { prompt: "In which state is Sarhul celebrated?", answer: "Jharkhand" },
        { prompt: "Which tribes celebrate Sarhul?", answer: "The Munda and the Oraon" },
      ],
      traps: [
        {
          title: "Sarhul is Jharkhand, not Chhattisgarh",
          body: "**Chhattisgarh** and **Odisha** also have large tribal populations. **Sarhul** is listed with **Jharkhand**.",
        },
        {
          title: "Teej is Parvati, not Durga",
          body: "**Durga** is another form of the goddess, but **Teej** honours **Parvati**, the model of a married woman.",
        },
        {
          title: "Ningol Chakouba is in the north-east",
          body: "**Ladakh** and **Sikkim** are mountain regions too. **Ningol Chakouba** is **Manipur's**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsacfe-shrines",
      name: "The twelve Jyotirlingas",
      intuition:
        "The twelve Jyotirlingas (ज्योतिर्लिंग) are the most sacred Shiva shrines, and five of them are in Maharashtra.",
      definition:
        "- **Somnath** (Gujarat), **Mallikarjun** at Srisailam (Andhra Pradesh), **Mahakaleshwar** at Ujjain and **Omkareshwar** (Madhya Pradesh), **Kedarnath** (Uttarakhand), **Vishweshwar** at Varanasi (Uttar Pradesh) and **Rameshwar** (Tamil Nadu).\n" +
        "- In Maharashtra: **Trimbakeshwar**, **Vaidyanath** at Parli, **Aundha Nagnath**, **Grishneshwar** at Ellora and **Bhimashankar**.\n" +
        "- **Amarnath** in Jammu and Kashmir is a famous cave shrine of Shiva but **not** a Jyotirlinga.",
      table: {
        columns: ["Shrine", "Jyotirlinga?"],
        rows: [
          { cells: ["Mallikarjun, Rameshwar, Vishweshwar", "Yes"], pyqExampleId: "2c2b2079-16dd-4b27-8a80-f998a17a7f42" },
          { cells: ["Trimbakeshwar, Grishneshwar, Bhimashankar", "Yes, in Maharashtra"], pyqExampleId: "2c2b2079-16dd-4b27-8a80-f998a17a7f42" },
          { cells: ["Amarnath", "No"], pyqExampleId: "2c2b2079-16dd-4b27-8a80-f998a17a7f42" },
        ],
      },
      pyqExampleId: "2c2b2079-16dd-4b27-8a80-f998a17a7f42",
      selfCheckExample: {
        prompt: "Which of Mallikarjun, Amarnath, Rameshwar and Vishweshwar is not a Jyotirlinga?",
        steps: [
          "Mallikarjun, Rameshwar and Vishweshwar are all in the list of twelve.",
          "Amarnath is a cave shrine of Shiva but not one of the twelve.",
        ],
        answer: "Amarnath.",
      },
      practiceSet: [
        { prompt: "How many Jyotirlingas are there?", answer: "Twelve" },
        { prompt: "Which Jyotirlinga stands near the Ellora caves?", answer: "Grishneshwar" },
        { prompt: "Name the Jyotirlinga at Ujjain.", answer: "Mahakaleshwar" },
      ],
      traps: [
        {
          title: "Amarnath is famous but not a Jyotirlinga",
          body: "**Amarnath** is a well-known Shiva shrine, which is why it hides in the list. It is **not** one of the twelve.",
        },
        {
          title: "Count Maharashtra's five",
          body: "**Trimbakeshwar**, **Parli Vaidyanath**, **Aundha Nagnath**, **Grishneshwar** and **Bhimashankar**: five shrines on the list are in Maharashtra.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsacfe-languages",
      name: "The classical languages",
      intuition:
        "The Government of India declares a language classical (अभिजात भाषा) when it is very old and has its own body of literature.",
      definition:
        "- **Tamil** (2004), **Sanskrit** (2005), **Telugu** and **Kannada** (2008), **Malayalam** (2013), **Odia** (2014).\n" +
        "- In **2024** five more: **Marathi**, **Pali**, **Prakrit**, **Assamese** and **Bengali**.",
      table: {
        columns: ["Language", "Recognised"],
        rows: [
          { cells: ["Tamil", "2004"], pyqExampleId: "d429afca-22e6-456a-9f45-05d445a0fdaf" },
          { cells: ["Sanskrit", "2005"], pyqExampleId: "d429afca-22e6-456a-9f45-05d445a0fdaf" },
          { cells: ["Telugu", "2008"], pyqExampleId: "d429afca-22e6-456a-9f45-05d445a0fdaf" },
          { cells: ["Odia", "2014"], pyqExampleId: "d429afca-22e6-456a-9f45-05d445a0fdaf" },
          { cells: ["Pali, Marathi", "2024"], pyqExampleId: "d429afca-22e6-456a-9f45-05d445a0fdaf" },
        ],
      },
      pyqExampleId: "d429afca-22e6-456a-9f45-05d445a0fdaf",
      selfCheckExample: {
        prompt: "Put Telugu, Sanskrit, Pali, Odia and Tamil in the order they were recognised as classical.",
        steps: [
          "Tamil was first, in 2004, and Sanskrit next, in 2005.",
          "Telugu followed in 2008, Odia in 2014 and Pali in 2024.",
        ],
        answer: "Tamil, Sanskrit, Telugu, Odia, Pali.",
      },
      practiceSet: [
        { prompt: "Which was the first classical language of India?", answer: "Tamil, in 2004" },
        { prompt: "In which year was Marathi recognised as a classical language?", answer: "2024" },
        { prompt: "Which was recognised first, Odia or Malayalam?", answer: "Malayalam (2013), then Odia (2014)" },
      ],
      traps: [
        {
          title: "Tamil came before Sanskrit",
          body: "Sanskrit is older as a language, but **Tamil** was **recognised** first, in **2004**; **Sanskrit** followed in **2005**.",
        },
        {
          title: "Pali is the newest",
          body: "**Pali** is an ancient language, yet it was recognised only in **2024**, with Marathi. Put it **last**.",
        },
      ],
    },
  ],
};
