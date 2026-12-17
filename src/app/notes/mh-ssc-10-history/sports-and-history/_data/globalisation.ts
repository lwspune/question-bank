import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_SP_GLOBALISATION_NOTE: SubtopicNote = {
  subtopicName: "Globalisation of Sports",
  title: "Globalisation of Sports: Television, the Sports Economy and the Olympics",
  oneLineDefinition:
    "How television carried matches to every corner of the world and changed the sports economy, with the big competitions and Major Dhyan Chand's Olympic record.",
  whyItMatters:
    "Eight questions, seven of them from board papers. The Dhyan Chand passage set gave five of them in 2024 and 2025, a concept chart of international sports came in 2022, and the reason on the sports economy came in 2026. Learn the passage facts word for word.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshsp-economy",
      name: "Globalisation and the sports economy",
      intuition:
        "A match played in one country is now watched live all over the world. Once millions of people watch, companies want to advertise to them, and the money in sport grows.",
      definition:
        "The field of sports in the **20th and 21st centuries** was naturally influenced by the process of **globalisation**.\n" +
        "- International matches of cricket, football and lawn tennis can be watched on **television in any corner of the world**.\n" +
        "- So citizens of the **non-participant countries** can also enjoy these matches. For instance, the world cup winning match played by Indian cricketers was watched by cricket fans all over the world.\n\n" +
        "**Sports fans scattered all over the world have significantly affected the entire structure of the sports economy:**\n" +
        "- Fans watch the matches for **entertainment**.\n" +
        "- **Industrial and commercial companies** look at matches as a good opportunity to **advertise** their wares.\n" +
        "- **Retired sportsmen** get an opportunity to work as **commentators**.",
      table: {
        columns: ["Who", "What a televised match means to them"],
        rows: [
          { cells: ["Fans in any country", "Entertainment, even when their country is not playing"] },
          { cells: ["Industrial and commercial companies", "A good opportunity to advertise their wares"] },
          { cells: ["Retired sportsmen", "Work as commentators"] },
        ],
      },
      pyqExampleId: "c02fc5ab-3a19-4360-b9fa-f336d81bce92",
      selfCheckExample: {
        prompt: "Why can a fan in a country that is not playing a football match still enjoy that match?",
        steps: [
          "Globalisation has made international matches available on television in any corner of the world.",
          "So citizens of non-participant countries can watch them too.",
        ],
        answer: "Because the match is shown on television all over the world, so citizens of non-participant countries can also watch and enjoy it.",
      },
      practiceSet: [
        { prompt: "Which process influenced the field of sports in the 20th and 21st centuries?", answer: "Globalisation" },
        { prompt: "Why do companies value international matches?", answer: "They are a good opportunity to advertise their wares" },
        { prompt: "What opportunity do retired sportsmen get from televised matches?", answer: "To work as commentators" },
      ],
      traps: [
        {
          title: "A reason needs the cause and the effect",
          body: "For the sports economy reason, first give the cause (**globalisation** and matches on **television** everywhere, so fans are scattered all over the world), then the effect on **fans, companies and retired sportsmen**. Writing only \"sports earn a lot of money now\" gets no marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshsp-dhyan-chand",
      name: "Sports competitions and Major Dhyan Chand",
      intuition:
        "Competitions run from the village ground to the Olympics. Major Dhyan Chand is the book's example of an Indian who won at the very top, and the board copies his box almost word for word.",
      definition:
        "Sports competitions of various types are a **worldwide phenomenon**. Competitions like the **Olympics**, the **Asian Games (also known as the Asiad)**, the **Paralympic or Special Olympics** for disabled people and the **Cricket World Cup** are organised regularly. International competitions for hockey, wrestling, chess and other sports are also held on a grand scale.\n\n" +
        "In India hockey and cricket are very popular, and **hockey is our national game**. Competitions are held at local, city, taluka, district, state, national and international levels, and sportspersons who do well in national and international competitions have good career prospects.\n\n" +
        "**Major Dhyan Chand:**\n" +
        "- An expert hockey player and the **captain** of the Indian hockey team.\n" +
        "- India won the Olympic **gold medal** at **Berlin in 1936** under his captaincy.\n" +
        "- He was also part of the Indian teams that won Olympic gold in **1928 and 1932**.\n" +
        "- His birth date, **29th August**, is celebrated as **National Sports Day** in India.\n" +
        "- He was known as the **'Wizard of Hockey'** and was honoured with the **Padmabhushan** in **1956**.",
      table: {
        columns: ["Fact", "Major Dhyan Chand"],
        rows: [
          { cells: ["Game", "Hockey (India's national game)"] },
          { cells: ["Olympic golds as a team member", "1928 and 1932"] },
          { cells: ["Olympic gold as captain", "1936, Berlin"], pyqExampleId: "92aae35f-68d2-4d92-b674-a018b21a9d58" },
          { cells: ["National Sports Day", "29th August, his birth date"], pyqExampleId: "295b7518-fcd9-4567-9973-91cef81f02c1" },
          { cells: ["Title", "Wizard of Hockey"], pyqExampleId: "fdd9f000-8eb5-4244-8169-dabfe99a7fed" },
          { cells: ["Honour", "Padmabhushan, 1956"] },
        ],
      },
      pyqExampleId: "2377bc00-115b-482c-b044-4224a4bfd7e4",
      selfCheckExample: {
        prompt: "Name the competition held for disabled sportspersons and give the other name of the Asian Games.",
        steps: [
          "The book names the Paralympic or Special Olympics for disabled people.",
          "The Asian Games are also known as the Asiad.",
        ],
        answer: "The Paralympic (or Special Olympics); the Asiad.",
      },
      practiceSet: [
        { prompt: "Which game is India's national game?", answer: "Hockey" },
        { prompt: "By what title was Major Dhyan Chand known?", answer: "The Wizard of Hockey" },
        { prompt: "Which day is celebrated as National Sports Day in India?", answer: "29th August, the birth date of Major Dhyan Chand" },
        { prompt: "Name four international sports competitions organised regularly.", answer: "The Olympics, the Asian Games (Asiad), the Paralympic or Special Olympics, and the Cricket World Cup" },
      ],
      traps: [
        {
          title: "Captain once, gold three times",
          body: "Dhyan Chand **captained** India only at the **Berlin** Olympics. At the two earlier Olympics he was a **team member**. Write both parts in a \"contribution\" answer.",
        },
        {
          title: "International sports in a concept chart",
          body: "The book's list of **international sports** is Badminton, Table Tennis, Hockey, Cricket, Football, Golf and Polo. Four of these fill a concept chart headed International Sports.",
        },
        {
          title: "Padmabhushan, not Bharatratna",
          body: "Dhyan Chand was honoured with the **Padmabhushan**. In this chapter the Bharatratna title belongs to Sachin Tendulkar.",
        },
      ],
    },
  ],
};
