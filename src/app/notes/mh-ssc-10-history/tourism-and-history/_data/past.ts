import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_TO_PAST_NOTE: SubtopicNote = {
  subtopicName: "Tourism in the Past",
  title: "Tourism in the Past: Travellers, Pilgrims and Thomas Cook",
  oneLineDefinition:
    "Why people travelled in India from ancient times, the famous travellers and their accounts, and how Thomas Cook began modern tourism.",
  whyItMatters:
    "Five questions, two of them from board papers: a wrong pair of travellers and their countries in 2022 and a short note on Marco Polo in 2026. Learn each traveller with his century, his country and what he wrote about.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshto-tradition",
      name: "The tradition of travelling and Thomas Cook",
      intuition:
        "Long before anyone used the word tourism, Indians were on the road: to a pilgrim centre, a fair, a good teacher or a market. Thomas Cook turned such journeys into a business by selling tickets for planned trips.",
      definition:
        "**The tradition of travelling is quite old in India.** People travelled for **pilgrimage**, to go to **local fairs and festivals**, in search of a **renowned teacher and good education**, and for **trade**.\n" +
        "- Buddhist literature tells us that **Gautam Buddha** travelled to several cities for preaching, and Buddhist monks were ordained to keep travelling, not to stay at one place. Jain monks and sadhus also travelled constantly.\n" +
        "- **Yuan Shwang**, the Chinese monk, travelled to India in **630 C.E.**\n" +
        "- In the medieval period **Saint Namdev, Saint Eknath, Guru Nanak and Ramdas Swami** travelled extensively in India.\n" +
        "- **Vishnubhat Godase** wrote the account of his journey from Maharashtra to Ayodhya and back, during the war of independence of **1857**, published as **'Maza Pravas'** (My Journey). It describes the life of Lakshmibai, the queen of Jhansi, and is an important source of history.\n\n" +
        "**Tourism** can be defined as **travelling to visit places in distant regions for a specific purpose**.\n\n" +
        "**Thomas Cook**, in the latter half of the **19th century C.E.**, organised a trip by railway from **Leicester to Loughborough** for about **600 people**, and later a **round trip of Europe**. He then established a **travel agency selling tourist tickets**. This venture opened doors for the development of **modern tourism**.",
      table: {
        columns: ["Who", "Travel in the book"],
        rows: [
          { cells: ["Gautam Buddha and Buddhist monks", "Travelled from city to city to preach"] },
          { cells: ["Yuan Shwang", "Chinese monk who came to India in 630 C.E."] },
          { cells: ["Namdev, Eknath, Guru Nanak, Ramdas Swami", "Travelled extensively in medieval India"] },
          { cells: ["Vishnubhat Godase", "Maharashtra to Ayodhya and back during 1857; wrote Maza Pravas"] },
          { cells: ["Thomas Cook", "Railway trip, Leicester to Loughborough; then a travel agency"] },
        ],
      },
      pyqExampleId: "bf8f6fbb-d731-409f-aa6a-ee98036300ac",
      selfCheckExample: {
        prompt: "Give four reasons for which people in India travelled in the past.",
        steps: [
          "The book lists pilgrimage first.",
          "Then local fairs and festivals.",
          "Then the search for a renowned teacher and good education, and trade.",
        ],
        answer: "Pilgrimage, local fairs and festivals, the search for a good teacher and education, and trade.",
      },
      practiceSet: [
        { prompt: "Define tourism.", answer: "Travelling to visit places in distant regions for a specific purpose" },
        { prompt: "Between which two places did Thomas Cook organise a railway trip?", answer: "Leicester and Loughborough" },
        { prompt: "Name the book in which Vishnubhat Godase wrote the account of his journey.", answer: "Maza Pravas (My Journey)" },
        { prompt: "Name two saints of the medieval period who travelled extensively in India.", answer: "Any two: Saint Namdev, Saint Eknath, Guru Nanak, Ramdas Swami" },
      ],
      traps: [
        {
          title: "Thomas Cook sold tickets, not goods",
          body: "Thomas Cook's travel agency sold **tourist tickets**. His venture is remembered because it opened doors for **modern tourism**.",
        },
        {
          title: "A short note on the tradition needs the reasons",
          body: "Begin a note on the tradition of travelling with the four **reasons** people travelled, then give the examples: Buddha and the monks, Yuan Shwang, the medieval saints.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshto-travellers",
      name: "Famous travellers and their accounts",
      intuition:
        "A traveller who writes down what he sees leaves a record for historians. Each traveller here is known for one thing: where he came from, when he lived and what his writing tells us.",
      definition:
        "- **Benjamin of Tudela** is known as the **first European traveller/discoverer**. He was **born in Spain**. Between **1159 and 1173 C.E.** he travelled to France, Germany, Italy, Greece, Syria, Arabia, Egypt, Iraq, Persia, India and China, and kept **diaries** of his travels, now important historical documents.\n" +
        "- **Marco Polo**, the **Italian** traveller of the **13th century**, introduced **Asia, especially China, to Europe**. He stayed in China for **17 years** and wrote about the **flora and fauna, social life, culture and trade systems** of Asia.\n" +
        "- **Ibn Batuta**, the traveller of the **14th century**, took the world on a virtual travel of the **Islamic world** with his accounts. He travelled for **30 years** and resolved **never to travel twice on the same route**. His accounts help us understand **medieval history and social life**.\n" +
        "- **Gerardus Mercator** of the **16th century** was a **cartographer**, known for a **world map and a globe** of the earth that proved very useful for navigation.\n" +
        "- **Yuan Shwang** was a **Chinese** monk who came to India in 630 C.E.",
      table: {
        columns: ["Traveller", "Century and country", "Known for"],
        rows: [
          { cells: ["Benjamin of Tudela", "1159 to 1173 C.E.; born in Spain", "First European traveller; diaries of his travels"] },
          { cells: ["Marco Polo", "13th century, Italy", "Introduced Asia, especially China, to Europe; 17 years in China"] },
          { cells: ["Ibn Batuta", "14th century", "Accounts of the Islamic world; 30 years of travel; never the same route twice"] },
          { cells: ["Gerardus Mercator", "16th century", "Cartographer: world map and globe"] },
          { cells: ["Yuan Shwang", "630 C.E.; China", "Chinese monk who came to India"] },
        ],
      },
      pyqExampleId: "61c56c32-ec63-4e58-afbc-648efebf4662",
      selfCheckExample: {
        prompt: "Which traveller resolved never to travel twice on the same route, and what do his accounts help us understand?",
        steps: [
          "The traveller who travelled for many years and never repeated a route is Ibn Batuta.",
          "His accounts are helpful in understanding medieval history and social life.",
        ],
        answer: "Ibn Batuta; medieval history and social life.",
      },
      practiceSet: [
        { prompt: "Who is known as the first European traveller?", answer: "Benjamin of Tudela" },
        { prompt: "For how many years did Marco Polo stay in China?", answer: "17 years" },
        { prompt: "What did Marco Polo write about?", answer: "The flora and fauna, social life, culture and trade systems of Asia" },
        { prompt: "Who was Gerardus Mercator?", answer: "A 16th century cartographer known for his world map and globe of the earth" },
      ],
      traps: [
        {
          title: "Marco Polo introduced Asia to Europe",
          body: "It is **Marco Polo** who introduced **Asia, especially China, to Europe**. Benjamin of Tudela is the **first European traveller**, and Ibn Batuta wrote of the **Islamic world**. Keep the three apart.",
        },
        {
          title: "Mercator made maps, he did not write travel accounts",
          body: "Gerardus Mercator was a **cartographer**: his world map and globe helped navigation. Do not list him among the writers of travel diaries.",
        },
      ],
    },
  ],
};
