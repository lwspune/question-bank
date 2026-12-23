import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_PS_SOURCES_NOTE: SubtopicNote = {
  subtopicName: "Primary and Secondary Sources",
  title: "Primary and Secondary Sources",
  oneLineDefinition:
    "A primary source gives first-hand information from the people or the time concerned; a secondary source reports or interprets what others collected, and both carry a point of view.",
  whyItMatters:
    "7 questions, from five of the eight Paper II sittings (January 2024, July 2024, both December 2024 sittings and 1 March 2026). The papers ask which source gives first-hand information on a topic, what is true about sources, which resources suit a theme such as discrimination or a project on Shivaji, and when to use secondary data.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xpsso-sources",
      name: "Primary and secondary sources",
      intuition:
        "Ask: did this come straight from the people who lived it, or from someone who wrote about them later?",
      definition:
        "- A **primary source** gives **first-hand** information, from the people concerned or from the time itself: **eyewitness accounts, personal letters**, diaries, **personal interviews**, inscriptions, coins, and what students observe on a **field trip**.\n" +
        "- A **secondary source** reports or interprets information gathered by others. In these papers **textbooks, newspaper articles and biographies** are treated as secondary sources.\n" +
        "- Sources are **concrete** material. Not all of them are historical, and they are **not objective**: each carries the point of view of the person who made it, so sources are **questioned and compared**.\n" +
        "- Pick the source that speaks **directly** to the theme. For **discrimination**, a first-hand narrative, such as B.R. Ambedkar's account of being refused a place to stay because of his caste, lets students feel what discrimination does to a person.",
      table: {
        columns: ["Source", "Primary or secondary"],
        rows: [
          {
            cells: ["Eyewitness accounts and personal letters", "Primary"],
            pyqExampleId: "2e25833b-5239-4d74-a42b-52b7074f354f",
            noteAmber: "Paper II, January 2024: sources are concrete and include these; they are not all historical and not objective.",
          },
          {
            cells: ["A field trip to the Village Panchayat", "Primary: first-hand and authentic"],
            pyqExampleId: "5635e55b-8763-4f1d-ab54-cc88db9af0ae",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
          { cells: ["Personal interviews with the people concerned", "Primary"] },
          { cells: ["Textbooks, newspaper articles, biographies", "Secondary"] },
          {
            cells: ["Ambedkar's narrative of looking for a place to stay", "A first-hand account, for the theme of discrimination"],
            pyqExampleId: "54360ba2-850c-4c64-820d-68a37fcea03a",
            noteAmber: "Paper II, July 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "To teach how a weekly market works, a teacher can (i) read the textbook chapter with the class or (ii) take the class to the market to talk to sellers and buyers. Which gives primary information?",
        steps: [
          "The textbook is a second-hand account written by others.",
          "Talking to sellers and buyers gives information straight from the people concerned.",
        ],
        answer: "(ii) The visit to the market",
      },
      practiceSet: [
        { prompt: "Is a personal letter a primary or a secondary source?", answer: "Primary" },
        { prompt: "Are all sources objective?", answer: "No. Each carries the point of view of its maker, so sources are questioned and compared." },
        { prompt: "Is a coin from the Gupta period a primary or a secondary source?", answer: "Primary" },
        { prompt: "Are all sources historical in nature?", answer: "No." },
      ],
      pyqExampleId: "b4840d14-7034-4136-ae0f-48cc833c7154",
      traps: [
        {
          title: "Sources are not objective",
          body: "A statement that sources are objective is false. They are concrete, but each reflects its maker's point of view.",
        },
        {
          title: "Written by others is secondary",
          body: "Textbooks, newspaper articles and biographies are second-hand here. For first-hand information choose interviews, eyewitness accounts or a field visit.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpsso-data",
      name: "Primary data and secondary data",
      intuition:
        "You cannot count every child in every state yourself. For big comparisons, use the figures someone has already collected.",
      definition:
        "- **Primary data** is collected by the students or the teacher themselves, for example by a survey of their own class or colony.\n" +
        "- **Secondary data** was collected earlier by another agency, such as the Census or government surveys.\n" +
        "- To **compare** states and Union Territories, or to see **trends** over several years, use **secondary data analysis**: tables, graphs and comparisons of published figures. Collecting primary data across all states is not practical, and a field trip covers only one place.\n" +
        "- **Ethnographic data** describes the culture and way of life of a group; it is not a source of statistics.",
      table: {
        columns: ["Task", "Data to use"],
        rows: [
          { cells: ["Compare a figure such as the sex ratio across all the States", "Secondary data"] },
          { cells: ["See trends in poverty across States and Union Territories", "Secondary data analysis"] },
          { cells: ["Find how many children in your class walk to school", "Primary data"] },
          { cells: ["Describe the customs and way of life of a community", "Ethnographic data"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A class wants to compare the number of hospitals in each district of their state over the last ten years. Which data should they use?",
        steps: [
          "The comparison covers many districts and many years.",
          "Such figures are already collected and published by government agencies.",
        ],
        answer: "Secondary data",
      },
      practiceSet: [
        { prompt: "Who collects primary data?", answer: "The person doing the study, at first hand." },
        { prompt: "Name one source of secondary data on population.", answer: "The Census" },
        { prompt: "Which pedagogy suits a study of trends across all the States?", answer: "Secondary data analysis" },
        { prompt: "Does ethnographic data give literacy statistics?", answer: "No. It describes the culture and way of life of a group." },
      ],
      pyqExampleId: "4117d3b0-51f4-4f53-8c90-fbd73ab3b03c",
      traps: [
        {
          title: "Big comparisons need secondary data",
          body: "For comparisons across States or over many years, 'primary data' and 'field trip' are wrong. The figures already exist; analyse them.",
        },
      ],
    },
  ],
};
