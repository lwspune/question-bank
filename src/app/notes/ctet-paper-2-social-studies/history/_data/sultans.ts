import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_SULTANS_NOTE: SubtopicNote = {
  subtopicName: "Sultans of Delhi",
  title: "Sultans of Delhi",
  oneLineDefinition:
    "From the thirteenth century Delhi became the capital of the Sultans, who ruled through military commanders holding iqtas, and the chroniclers of their courts recorded both their deeds and their prejudices, as with Sultan Raziyya.",
  whyItMatters:
    "1 question, from the August 2023 paper. It quotes a thirteenth-century chronicler's line about a woman ruler and asks who she was: Raziyya, set against other women rulers of the time such as Didda of Kashmir and Rudramadevi of the Kakatiyas.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhisu-raziyya",
      name: "The Delhi Sultans and Raziyya",
      intuition:
        "A chronicler could admit that a ruler was able and still say she should not rule, only because she was a woman. Reading a source means noticing both.",
      definition:
        "- Delhi first became an important city under the **Tomara Rajputs** and then the **Chauhans**. In the early thirteenth century it became the capital of the **Delhi Sultanate**.\n" +
        "- **Iltutmish** ruled in the early thirteenth century. His daughter **Raziyya** became Sultan in **1236**. She was more able and qualified than her brothers, but the nobles were unhappy with a woman ruler, and she was **removed from the throne in 1240**.\n" +
        "- The chronicler **Minhaj-i Siraj** recognised her ability but felt that rule by a woman went against the social order created by God. His line about her 'account not falling under the column of men' expresses this.\n" +
        "- Other women rulers: **Rudramadevi** (1262 to 1289) of the **Kakatiya** dynasty of Warangal, who changed her name on inscriptions and presented herself as a man; and **Didda**, queen of **Kashmir** (958 to 1003).\n" +
        "- The Sultans gave military commanders lands called **iqtas**; the holder was the **iqtadar** or **muqti**, who led campaigns and collected revenue to pay his soldiers. **Alauddin Khalji** paid his soldiers in cash and controlled market prices; **Muhammad Tughluq** shifted people to a new capital at Daulatabad and issued a 'token' currency.",
      table: {
        columns: ["Ruler or writer", "Remember"],
        rows: [
          { cells: ["Raziyya", "Daughter of Iltutmish; Sultan from 1236, removed in 1240"] },
          { cells: ["Minhaj-i Siraj", "Chronicler who praised Raziyya yet opposed a woman's rule"] },
          { cells: ["Rudramadevi", "Kakatiya ruler, 1262 to 1289"] },
          { cells: ["Didda", "Queen of Kashmir, 958 to 1003"] },
          { cells: ["Alauddin Khalji", "Cash salaries for soldiers; controlled market prices"] },
          { cells: ["Muhammad Tughluq", "New capital at Daulatabad; token currency"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A chronicle says of a ruler: 'He was wise and generous, but since he was born of a slave mother, his virtues counted for nothing.' What should a reader notice about such a source?",
        steps: [
          "The writer admits the ruler's ability.",
          "He then dismisses it for a reason that has nothing to do with ability, which shows the writer's own prejudice.",
        ],
        answer: "The source records the ruler's merit and, at the same time, the chronicler's bias",
      },
      practiceSet: [
        { prompt: "Whose daughter was Raziyya?", answer: "Iltutmish's" },
        { prompt: "Which Sultan paid his soldiers in cash and controlled market prices?", answer: "Alauddin Khalji" },
        { prompt: "What was the holder of an iqta called?", answer: "An iqtadar or muqti" },
        { prompt: "To which new capital did Muhammad Tughluq shift people?", answer: "Daulatabad" },
      ],
      pyqExampleId: "049314e3-95f6-4450-9ba1-b4cf5cefe3f9",
      traps: [
        {
          title: "Thirteenth century and Delhi means Raziyya",
          body: "Didda (Kashmir, tenth century) and Rudramadevi (Kakatiya, late thirteenth century) were also women rulers. A quoted chronicler at the Delhi court in the thirteenth century points to Raziyya.",
        },
        {
          title: "Praise is not support",
          body: "Minhaj-i Siraj praised Raziyya's ability. That does not mean he approved of a woman ruling.",
        },
      ],
    },
  ],
};
