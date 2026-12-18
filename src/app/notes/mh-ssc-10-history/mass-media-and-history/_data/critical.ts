import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_MM_CRITICAL_NOTE: SubtopicNote = {
  subtopicName: "Critical Understanding of Mass Media",
  title: "Critical Understanding of Mass Media: Check Before You Believe",
  oneLineDefinition:
    "News in the media may not always be the exact truth, as the forged Hitler diaries sold by the German weekly 'Stern' showed, and a newspaper needs history to explain any news well.",
  whyItMatters:
    "This page has 3 questions, two of them from board papers: both the 2022 and the 2024 papers asked why knowledge of history is essential for newspaper articles. The book's exercise asks why information from mass media must be reviewed critically.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshmm-review-critically",
      name: "Reviewing media information critically: the Hitler diaries",
      intuition:
        "Even news that has been checked can turn out to be false. The book's example from Germany shows that a reader must think before believing what is printed.",
      definition:
        "**Statement:** any information received through mass media needs to be **reviewed critically**.\n\n" +
        "**Reason:** the news or information in the media **may not always represent exact truth**, so we need to scan it very carefully.\n\n" +
        "**The book's example:** **'Stern'**, a **German weekly magazine**, had purchased a number of so called **handwritten diaries of Adolf Hitler**. It sold them to various publication companies. The diaries were verified for their authenticity and the news appeared in print. Later those diaries were **proved to be forged**.\n\n" +
        "**Conclusion:** we need to be very careful about the information published by the media.",
      table: {
        columns: ["Part of the answer", "What to write"],
        rows: [
          { cells: ["Reason", "Media news may not always represent exact truth"] },
          { cells: ["Example: who", "'Stern', a German weekly magazine"] },
          { cells: ["Example: what", "So called handwritten diaries of Adolf Hitler, sold to publication companies"] },
          { cells: ["Example: result", "The diaries were later proved to be forged"] },
          { cells: ["Conclusion", "Be very careful about information published by the media"] },
        ],
      },
      pyqExampleId: "11e5fa3e-91c3-4b7f-871d-23e709c5c8d6",
      selfCheckExample: {
        prompt: "A website shares a 'secret letter' said to be written by a famous leader. Using the book's lesson about mass media, what should a reader do, and why?",
        steps: [
          "Information in the media may not always represent the exact truth.",
          "Even documents that seemed verified, like the diaries 'Stern' bought, have been proved forged.",
          "So the reader should scan the information very carefully before believing it.",
        ],
        answer: "Review it critically before believing it, because media information may not be the exact truth and documents can be forged.",
      },
      practiceSet: [
        { prompt: "Which German weekly magazine bought the so called diaries of Adolf Hitler?", answer: "'Stern'" },
        { prompt: "What was finally proved about the Hitler diaries?", answer: "They were forged" },
        { prompt: "In which country did this event of unauthentic information take place?", answer: "Germany" },
      ],
      traps: [
        {
          title: "The diaries were checked, and still forged",
          body: "The point of the example is that the diaries **were verified** and the news **still** turned out false. Leaving out the verification step weakens the reason.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshmm-history-in-news",
      name: "Why newspaper articles need history",
      intuition:
        "Fresh news makes sense only when you know what came before it. A reporter who knows history can explain the background, compare the event with the past and write well on anniversaries.",
      definition:
        "**Statement:** knowledge of history is essential for newspaper articles.\n\n" +
        "- Newspapers must give **fresh news** and also **unfold the background** of an event, so they have to resort to history.\n" +
        "- Reporters **compare** the news with **parallel events of the past**; the past event may be printed in a **separate frame**, giving the reader better insight.\n" +
        "- Columns like **'50 Years Ago'** or **'100 Years Ago'** are based on historical documents or written history.\n" +
        "- **Supplements and special issues** mark anniversaries: **2014** was the **100th year of World War I** (which began in 1914), and **2017** completed **seventy five years** of the **'Quit India'** announcement. Articles, editorials, reviews and columns like **'what happened in history on this day'** need a review of history.\n" +
        "- Newspapers also publish **crossword puzzles** based on history.",
      table: {
        columns: ["Newspaper work", "Why it needs history"],
        rows: [
          { cells: ["Background of a news event", "It must be unfolded from the past"] },
          { cells: ["Parallel past event in a separate frame", "Gives the reader better insight"] },
          { cells: ["'50 Years Ago' or '100 Years Ago' columns", "Based on historical documents or written history"] },
          { cells: ["Anniversary supplements and special issues", "The event's history must be reviewed"], pyqExampleId: "ae3c7290-2f9f-4f85-bbd7-c706aae783ca", noteAmber: "Board 2022 asked this reason too." },
        ],
      },
      pyqExampleId: "4321e571-55e8-4b3b-ae04-957ea77ad156",
      selfCheckExample: {
        prompt: "A newspaper plans a special issue on the anniversary of a famous battle. Give two kinds of writing it will carry and say why the writers need history.",
        steps: [
          "On anniversaries newspapers carry articles, editorials, reviews and columns like 'what happened in history on this day'.",
          "To write any of them, the history of the event has to be reviewed.",
        ],
        answer: "Any two of articles, editorials, reviews and 'on this day' columns; each needs a review of the event's history.",
      },
      practiceSet: [
        { prompt: "Name two headings of newspaper columns based on history.", answer: "'50 Years Ago' and '100 Years Ago'" },
        { prompt: "What may a reporter print in a separate frame beside current news?", answer: "A parallel event from the past" },
        { prompt: "Which movement completed seventy five years of its announcement in 2017?", answer: "The 'Quit India' movement" },
      ],
      traps: [
        {
          title: "Give the book's examples, not general praise",
          body: "Lines like 'history makes a journalist wise' earn little. Write the book's points: **background, parallel events, '50 Years Ago' columns, anniversary supplements** on World War I and the Quit India movement.",
        },
      ],
    },
  ],
};
