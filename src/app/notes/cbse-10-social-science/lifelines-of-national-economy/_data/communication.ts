import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_LL_COMMUNICATION_NOTE: SubtopicNote = {
  subtopicName: "Communication",
  title: "Communication",
  oneLineDefinition:
    "Post, telecom, mass media and the internet carry messages and information across the country and complement transport.",
  whyItMatters:
    "4 questions. Board papers of 2022 and 2023 asked why communication matters to a nation, its rapid transformation and how it complements transport, and the NCERT exercise asks why they are lifelines.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxll-communication-change",
      name: "Modern communication",
      intuition:
        "A letter once took weeks. Now a message crosses the world while you blink, and nobody has to travel.",
      definition:
        "- **Personal:** post, telephone, internet. **Mass:** television, radio, press, films.\n" +
        "- **Postal network** largest in the world. First class mail (cards, envelopes) is airlifted; second class (books, newspapers, periodicals) goes by surface. Six mail channels: Rajdhani, Metro, Green, Business, Bulk Mail, Periodical.\n" +
        "- **Telecom:** one of the largest networks in Asia; STD in over two thirds of villages; uniform STD rates, made possible by space and communication technology together.\n" +
        "- **All India Radio** and **Doordarshan**; newspapers in about 100 languages and dialects; India makes the most feature films, certified by the Central Board of Film Certification.\n" +
        "- **Digital India** prepares for a knowledge based society.",
      formula: {
        label: "Cover the media",
        latex: "\\text{post} + \\text{telecom} + \\text{mass media} + \\text{digital}",
      },
      authoredExample: {
        prompt: "Why are uniform STD rates across India useful for a family with members in far states? (2 marks)",
        steps: [
          "The charge does not rise with distance within the country.",
          "They can talk often at a fair cost.",
        ],
        answer: "Distance no longer makes calls dearer.",
      },
      selfCheckExample: {
        prompt: "Which national broadcaster runs television in India?",
        steps: ["It is one of the largest terrestrial networks in the world."],
        answer: "Doordarshan",
      },
      practiceSet: [
        { prompt: "Name three mail channels.", answer: "Rajdhani, Metro and Green (Business, Bulk Mail and Periodical also count)" },
        { prompt: "Which body certifies films in India?", answer: "Central Board of Film Certification" },
      ],
      pyqExampleId: "82f5f529-5653-4274-ba49-44bbe9f88f86",
      traps: [
        {
          title: "Only mobiles and internet",
          body: "The postal network, telecom and mass media all count. Write points from each.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxll-transport-communication",
      name: "Transport, communication and trade as lifelines",
      intuition:
        "A trader learns by phone that a town needs rice; a lorry takes it there. Message and goods work as a pair.",
      definition:
        "- Transport, communication and trade are **complementary**.\n" +
        "- Communication tells where goods are needed; transport carries them.\n" +
        "- Together they have made the world a large village and link a vast, diverse country.\n" +
        "- They spread information and awareness of national programmes, help trade and enrich life.\n" +
        "- A dense, efficient network is needed for local, national and global trade.",
      formula: {
        label: "Three together",
        latex: "\\text{communication} \\leftrightarrow \\text{transport} \\leftrightarrow \\text{trade}",
      },
      authoredExample: {
        prompt: "How does a mobile phone help a fisherman and a truck driver? (3 marks)",
        steps: [
          "The fisherman learns prices and can pick where to sell.",
          "The driver gets route and order updates and avoids wasted trips.",
          "Both save time and money, and more goods reach the market.",
        ],
        answer: "Better information makes transport and trade more efficient.",
      },
      selfCheckExample: {
        prompt: "What are transport and communication called for a nation and its economy?",
        steps: ["It is the chapter's title."],
        answer: "Lifelines",
      },
      practiceSet: [
        { prompt: "What does mass communication provide besides entertainment?", answer: "Awareness of national programmes and policies" },
        { prompt: "Why is a dense network of transport needed for global trade?", answer: "Goods must move quickly from producers to ports and markets." },
      ],
      pyqExampleId: "4f401313-a863-4427-8dd2-c81e60253579",
      traps: [
        {
          title: "Two separate essays",
          body: "Complementary means each helps the other. Join them in every point.",
        },
      ],
    },
  ],
};
