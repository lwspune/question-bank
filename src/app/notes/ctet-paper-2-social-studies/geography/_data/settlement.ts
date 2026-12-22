import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_GE_SETTLEMENT_NOTE: SubtopicNote = {
  subtopicName: "Settlement, Transport and Communication",
  title: "Settlement, Transport and Communication",
  oneLineDefinition:
    "People build settlements where land and work allow, link them by roads, railways, waterways and airways, and keep in touch through communication, above all the mass media.",
  whyItMatters:
    "7 questions, all from Paper II: two from August 2023, three from the 2024 sittings and two from the 2026 sittings. The papers ask where scattered settlements are found, why people migrate from villages to cities, which means of transport is cheapest for heavy goods over long distances (asked twice), facts about roads, why railways now reach the mountains, and which means of communication binds the world into one society.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xgese-settlement",
      name: "Settlements and migration to cities",
      intuition:
        "On a fertile plain houses cluster close together; in hills and forests, where good land comes in small patches, they spread far apart.",
      definition:
        "- A **settlement** is a place where people build their homes. **Permanent** settlements last for years; **temporary** ones are used for a season by people who hunt, gather, practise shifting cultivation or move with their herds.\n" +
        "- **Rural settlements** (villages) depend on farming, fishing, forestry, crafts and trade. **Urban settlements** (towns and cities) depend on manufacturing, trade and services.\n" +
        "- **Compact settlements** have houses built close together; they grow on **fertile plains** where land is good for farming.\n" +
        "- **Scattered (dispersed) settlements** have houses spread far apart; they are found in **hilly tracts, thick forests and regions of extreme climate**, where usable land comes in small patches.\n" +
        "- **Rural-urban migration**: people leave villages when there is **no work** (the rural labour market is disrupted) and when **farm output falls**. Many settle in **slums** near industrial sites in cities.",
      table: {
        columns: ["Type", "Where found", "Why"],
        rows: [
          { cells: ["Compact settlement", "Fertile plains", "Good land all round, so houses stay close"] },
          { cells: ["Scattered settlement", "Hilly tracts, thick forests, extreme climate", "Usable land in small, separate patches"] },
          {
            cells: ["Migration to city slums", "Near industrial sites", "Loss of village work and falling farm output"],
            pyqExampleId: "f865be7d-cee2-4e44-aa9d-027dc936e3cc",
            noteAmber: "Paper II, August 2023: worse living standards in cities and a more skilled rural workforce are not the reasons.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "In the Ganga plain of Bihar, the houses of a village stand close together around a temple and a pond, with fields all round. What type of settlement is this, and why does it take this form?",
        steps: [
          "Houses built close together make a compact settlement.",
          "On a fertile plain good farmland lies all round, so people can live together in one place and walk to their fields.",
        ],
        answer: "A compact settlement, because the fertile plain lets people live close together",
      },
      practiceSet: [
        { prompt: "Name two activities that rural settlements depend on.", answer: "Any two of: farming, fishing, forestry, crafts." },
        { prompt: "Is a herders' camp used for one season a permanent or a temporary settlement?", answer: "Temporary" },
        { prompt: "What do urban settlements mainly depend on?", answer: "Manufacturing, trade and services" },
        { prompt: "Give one reason why villagers migrate to cities.", answer: "No work in the village, or falling farm output." },
      ],
      pyqExampleId: "7bdb0a56-ec86-40be-88c2-2305113f7ac2",
      traps: [
        {
          title: "Hills and forests scatter houses",
          body: "Compact or nucleated settlements belong to fertile plains. In hilly tracts, thick forests and extreme climates the answer is scattered.",
        },
        {
          title: "Push factors are in the village",
          body: "People leave villages because work and harvests fail there. Worse living conditions in cities would keep them away, so that option is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgese-transport",
      name: "Transport and communication",
      intuition:
        "Air is fastest but costliest, water is slowest but cheapest, and roads go almost everywhere.",
      definition:
        "- **Roadways** are the most commonly used means of transport, especially for **short distances**. The **plains** have a dense network of roads. Roads built underground are **subways or underpaths**; **flyovers** are roads built on raised structures.\n" +
        "- **Railways** carry heavy goods and people over long distances quickly and cheaply. Building them in mountains is hard, but **advances in technology** (tunnels, bridges) now make it possible.\n" +
        "- **Waterways** are the **cheapest** way to carry **heavy and bulky goods over long distances**. **Inland waterways** (navigable rivers and lakes) and **sea routes** have been used since early days.\n" +
        "- **Airways** are the **fastest** but the most **expensive**. They reach remote places with no roads or railways; helicopters help in hard terrain and in disasters.\n" +
        "- **Communication** is the passing of messages. **Mass media** (newspapers, radio, television) reach millions at once and have done most to make the world a **large global society**. **Satellites** have made communication faster, and the internet links people worldwide.",
      table: {
        columns: ["Means", "Best for", "Remember"],
        rows: [
          {
            cells: ["Roadways", "Short distances", "Most commonly used; dense in plains; subways run underground"],
            pyqExampleId: "ad0ef79b-ca2a-4b65-a7fa-efbe52bcc489",
            noteAmber: "Paper II, 15 December 2024: roads are NOT the cheapest for heavy goods over long distances.",
          },
          {
            cells: ["Railways", "Heavy goods and people over long distances", "Now built in mountains thanks to technology"],
            pyqExampleId: "df3f52bb-eb4c-4493-9c9f-46e8beb39f80",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Waterways", "Heavy, bulky goods over long distances", "Cheapest"],
            pyqExampleId: "699182d1-8f08-4989-a514-5abbff5541a3",
            noteAmber: "Paper II, August 2023.",
          },
          { cells: ["Airways", "Speed; remote places", "Fastest and costliest"] },
          {
            cells: ["Mass media", "Reaching millions at once", "Binds the world into a global society"],
            pyqExampleId: "4e4b3996-b9be-4de6-a7f1-254726989b81",
            noteAmber: "Paper II, 8 February 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "After a flood cuts off a hill village, the roads and the railway line are washed away. Which means of transport can still carry medicines there quickly, and what is its drawback?",
        steps: [
          "With no roads or rails, only air transport can reach the village quickly; helicopters can land in hard terrain.",
          "Airways are the fastest means but also the most expensive.",
        ],
        answer: "A helicopter (airways): fast, but costly",
      },
      practiceSet: [
        { prompt: "Which means of transport is the fastest?", answer: "Airways" },
        { prompt: "What are roads built on raised structures called?", answer: "Flyovers" },
        { prompt: "Name the three main mass media.", answer: "Newspapers, radio and television." },
        { prompt: "Which part of India has the densest network of roads: the plains or the mountains?", answer: "The plains" },
      ],
      pyqExampleId: "31fa7489-c42e-4f4a-a233-11322be7cbda",
      traps: [
        {
          title: "Cheapest is waterways, not roads",
          body: "For heavy and bulky goods over long distances, waterways are cheapest and railways come next. 'Roadways are cheapest for heavy goods over long distances' is the incorrect statement.",
        },
        {
          title: "Mountains are not easy for railways",
          body: "Railways are spreading in the mountains because technology now allows it, not because building there is easy or the mountains are eroded.",
        },
      ],
    },
  ],
};
