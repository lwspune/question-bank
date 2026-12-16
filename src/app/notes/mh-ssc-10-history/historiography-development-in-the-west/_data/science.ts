import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_HW_SCIENCE_NOTE: SubtopicNote = {
  subtopicName: "Development of Scientific Perspective in Europe and Historiography",
  title: "The Scientific Perspective in Europe and the First History Department",
  oneLineDefinition:
    "By the eighteenth century Europe believed social and historical truths could be studied scientifically, and in 1737 the Gottingen University in Germany opened the first independent department of history.",
  whyItMatters:
    "This page has one question, from the 2020 board paper: which subject is called the mother of science and all other subjects. Learn the 1737 Gottingen fact and the difference between the laboratory method and historical research as well, since both sit in this section of the book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshhw-europe",
      name: "Europe turns to a scientific study of history",
      intuition:
        "A scientist can repeat an experiment as many times as she likes. A historian cannot bring back the past. Yet Europe's scholars came to believe that history too could be studied carefully and objectively, and universities began to teach it as a subject of its own.",
      definition:
        "**The empirical method:** the physical and natural sciences test knowledge by laboratory experiments and observation. This lets them form **laws that remain true irrespective of time and space**, which can be tested and proved again and again.\n\n" +
        "**Why history cannot use it:** we were not present in the historical time and space, and **historical events cannot be recreated**. So in history it is not possible to form laws that remain true irrespective of time and space.\n\n" +
        "**Section 1.3 of the book:**\n" +
        "- Till the **eighteenth century C.E.** Europe had made remarkable progress in **Philosophy and Science**.\n" +
        "- Scholars came to believe that social and historical truths could be studied by **applying scientific methods**; philosophical discussions turned more and more to **objectivity** in history and historiography.\n" +
        "- Before the eighteenth century, all European universities were interested only in philosophical discourses revolving around **Divine phenomena**.\n" +
        "- In **1737 C.E.** the **Gottingen University** was founded in **Germany**. For the first time it had an **independent department of history**. Later, other German universities also became centres of historical studies.\n\n" +
        "**The 2020 board question:** it asked which subject is considered the mother of science and all other subjects. The expected answer is **Philosophy**. The present book does not use this phrase, so give this one-mark item little time beyond remembering the answer.",
      table: {
        columns: ["When", "What happened"],
        rows: [
          { cells: ["Before the eighteenth century", "European universities discussed only the Divine phenomena"] },
          { cells: ["Till the eighteenth century C.E.", "Remarkable progress in Philosophy and Science in Europe"] },
          { cells: ["1737 C.E.", "Gottingen University founded in Germany, with the first independent department of history"] },
          { cells: ["Later", "Other German universities became centres of historical studies"] },
        ],
      },
      pyqExampleId: "5dbf0415-dc76-410c-a893-51a57e07286b",
      selfCheckExample: {
        prompt: "A student says a historian can prove a fact about a battle fought centuries ago the way a chemist proves a law, by repeating it. Give two reasons from the book why this is wrong.",
        steps: [
          "We were not present in the historical time and space.",
          "Historical events cannot be recreated, so there is no laboratory test to repeat.",
        ],
        answer: "Historians were not present in that time and space, and historical events cannot be recreated; so history cannot form laws true for all time and space.",
      },
      practiceSet: [
        { prompt: "Which university first had an independent department of history, and in which year was it founded?", answer: "The Gottingen University in Germany, founded in 1737 C.E." },
        { prompt: "Before the eighteenth century, what kind of discourses interested European universities?", answer: "Only philosophical discourses revolving around Divine phenomena" },
        { prompt: "What is the empirical method?", answer: "The laboratory method of experiments and observation, used in the physical and natural sciences" },
      ],
      traps: [
        {
          title: "Gottingen is in Germany, not France",
          body: "The **Gottingen University** (1737 C.E.) is in **Germany**. France gave the Annales School and the Louvre museum; do not mix the two countries.",
        },
        {
          title: "History has no laws for all time",
          body: "Science forms laws true **irrespective of time and space**. History cannot, because events cannot be recreated. An answer saying history 'proves laws' contradicts the book.",
        },
      ],
    },
  ],
};
