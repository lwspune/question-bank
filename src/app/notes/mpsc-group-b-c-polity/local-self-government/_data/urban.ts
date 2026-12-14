import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LS_URBAN_NOTE: SubtopicNote = {
  subtopicName: "Urban Bodies and State Election Commission",
  title: "Urban Bodies and State Election Commission",
  oneLineDefinition:
    "The 74th Amendment and Part IXA, the Twelfth Schedule, Metropolitan Planning Committees and Town Area Committees, and the State Election Commission that runs local elections.",
  whyItMatters:
    "Seven questions in the bank: five on towns and cities, two on Maharashtra's State Election Commission.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscglsur-urban",
      name: "Urban local bodies",
      intuition: "The 74th Amendment is the 73rd for towns: Part IXA, a schedule of functions, elected municipalities.",
      definition:
        "- **74th Amendment (1992)**: added **Part IXA** (The Municipalities, Articles 243P to 243ZG) and the **Twelfth Schedule** of **18 functions**, among them urban planning, planning for economic and social development, **urban poverty alleviation**, **urban forestry**, and slaughter houses and **tanneries**.\n" +
        "- **243ZG** bars the courts from interfering in municipal **electoral matters**. Part IXA does not affect the **Darjeeling Gorkha Hill Council**.\n" +
        "- **Metropolitan Planning Committee** (243ZE): the **state** law fixes its composition, the manner of election and the representation of the Centre, the state and other bodies.\n" +
        "- A **Town Area Committee** runs a small town; it may be wholly elected, wholly nominated or partly each.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Amendment on urban local self-government", "74th"], pyqExampleId: "a18037c9-e5d4-4b30-922a-1b9b1cd52639" },
          { cells: ["74th: courts barred; Darjeeling council kept; Manipur hill councils kept", "First two"], pyqExampleId: "0e1ed472-db43-45cf-9336-a4da4eab3ae6" },
          { cells: ["Incorrect about the Metropolitan Planning Committee", "None"], pyqExampleId: "f24f8bad-b592-4d4c-81ba-18c13607b135" },
          { cells: ["Twelfth Schedule functions: poverty alleviation, planning, tanneries, urban forestry", "All four"], pyqExampleId: "6ae48c51-b92f-4d78-b2c2-78c37bce34df" },
          { cells: ["A Town Area Committee may be", "Elected, nominated, or both"], pyqExampleId: "4395c44f-626f-4faf-ad5e-264d1143d81f" },
        ],
      },
      pyqExampleId: "6ae48c51-b92f-4d78-b2c2-78c37bce34df",
      selfCheckExample: {
        prompt: "How many functions does the Twelfth Schedule give municipalities?",
        steps: ["The Eleventh Schedule for panchayats has 29.", "The Twelfth is shorter."],
        answer: "18.",
      },
      practiceSet: [{ prompt: "Which Part of the Constitution covers the Municipalities?", answer: "Part IXA" }],
      traps: [
        {
          title: "Manipur's hill councils are a 73rd exclusion",
          body: "The hill-area district councils of Manipur are kept out of **Part IX** (panchayats). The 74th's exclusion is the **Darjeeling Gorkha Hill Council**.",
        },
        {
          title: "Tanneries are in",
          body: "'Regulation of slaughter houses and tanneries' is a Twelfth Schedule item, odd as it sounds.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscglsur-commission",
      name: "State Election Commission",
      intuition: "The State Election Commission (राज्य निवडणूक आयोग) runs panchayat and municipal elections, nothing higher.",
      definition:
        "- Set up under **Articles 243K and 243ZA**; Maharashtra's was established in **April 1994**.\n" +
        "- It conducts elections to **panchayats and municipalities**. Assembly elections, and Legislative Council seats elected by local bodies, are run by the **Election Commission of India**.\n" +
        "- The State Election Commissioner is **appointed by the Governor** but can be removed only in the way and on the grounds of a **High Court judge**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Established April 1994; conducts Assembly and local elections", "Only the first"], pyqExampleId: "deffccb4-4d8a-45ae-8b73-054ed415de64" },
          { cells: ["Conducts Council elections by local bodies; Governor cannot remove the Commissioner", "Only the second"], pyqExampleId: "b9410964-f7f3-4df1-b42a-11a626c593d2" },
        ],
      },
      pyqExampleId: "b9410964-f7f3-4df1-b42a-11a626c593d2",
      selfCheckExample: {
        prompt: "Who runs the election of Legislative Council members chosen by local bodies?",
        steps: ["The State Election Commission runs only local body elections.", "Legislature elections belong to the national body."],
        answer: "The Election Commission of India.",
      },
      practiceSet: [{ prompt: "In which year was Maharashtra's State Election Commission established?", answer: "1994" }],
      traps: [
        {
          title: "Not the Assembly",
          body: "The State Election Commission never runs **Assembly** elections, despite its name.",
        },
        {
          title: "Appointed by the Governor, not removable by him",
          body: "The Commissioner is removed only like a **High Court judge**, so the Governor alone cannot do it.",
        },
      ],
    },
  ],
};
