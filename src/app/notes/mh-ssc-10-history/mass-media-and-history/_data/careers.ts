import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_MM_CAREERS_NOTE: SubtopicNote = {
  subtopicName: "Mass Media and Professional Opportunities",
  title: "Mass Media and Professional Opportunities: Where a Historian Is Needed",
  oneLineDefinition:
    "Newspapers, radio and television all need people with a deep knowledge of history, for background stories, anniversary programmes and accurate historical serials.",
  whyItMatters:
    "This page has 2 questions, both from the book's exercise: a short note on mass media and professional opportunities, and why newspaper articles need history. The board set the same short note in 2025, so write one point for each medium.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshmm-careers",
      name: "History in newspapers, radio and television",
      intuition:
        "Every medium tells stories about the past: a newspaper's old columns, a radio talk on a leader's birth anniversary, a TV serial on a king. Each needs someone who knows that history well.",
      definition:
        "- **Newspapers:** they unfold the background of news, compare it with past events, print columns like '50 Years Ago' and bring out anniversary supplements. All this needs history.\n" +
        "- **Radio:** history is essential in **planning radio programmes**. Akashvani has preserved **recordings of all the speeches** delivered each year by the **prime ministers of India on 15th August**. It invites **historians as experts** for discussions on anniversaries of the birth or death of national leaders and of historical events, and lectures on national leaders need historical information. **'On This Day in History'** is part of its daily programmes.\n" +
        "- **Television:** Doordarshan and other channels create interest in history through historical shows and serials. While producing them, **accuracy** in the **environment, outfits, weaponry, life styles and lingual expression** is essential, which needs a deep understanding of the period. Some parts are **enacted by actors**, and serials on ancient monuments, forts, histories of empires and the history of culinary arts are widely watched.\n\n" +
        "**Conclusion:** people with **deep knowledge of history** in the respective field are **sought out** in all these fields.",
      table: {
        columns: ["Medium", "Work that needs a knowledge of history"],
        rows: [
          { cells: ["Newspapers", "Background of news, '100 Years Ago' columns, anniversary supplements"], pyqExampleId: "e70e47de-36d1-49df-b09c-bf0fa4340072" },
          { cells: ["Radio (Akashvani)", "Recordings of prime ministers' 15th August speeches; historians as experts; 'On This Day in History'"] },
          { cells: ["Television", "Historical serials accurate in environment, outfits, weaponry, life styles and language"] },
        ],
      },
      pyqExampleId: "cc59cd35-5a34-41fd-8afd-a260ccd9ce61",
      selfCheckExample: {
        prompt: "A TV channel is making a serial set in a king's court. Which five things must the makers present accurately, and what kind of expert should they consult?",
        steps: [
          "The book lists the environment, outfits, weaponry, life styles and lingual expression.",
          "Presenting them accurately needs a deep understanding of the history of that period.",
        ],
        answer: "Environment, outfits, weaponry, life styles and lingual expression; they should consult someone with a deep knowledge of the history of that period.",
      },
      practiceSet: [
        { prompt: "Which speeches has Akashvani preserved every year?", answer: "The speeches of the prime ministers of India on 15th August" },
        { prompt: "Name the daily Akashvani programme based on history.", answer: "'On This Day in History'" },
        { prompt: "Whom does Akashvani invite for discussions on anniversaries of national leaders?", answer: "Historians, as experts" },
      ],
      traps: [
        {
          title: "Cover all three media in the short note",
          body: "A note on professional opportunities that speaks only of newspapers is half an answer. Give one point each for **newspapers, radio and television**, then the conclusion that people with **deep knowledge of history are sought out**.",
        },
      ],
    },
  ],
};
