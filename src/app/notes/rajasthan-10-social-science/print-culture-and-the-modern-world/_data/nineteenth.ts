import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PC_NINETEENTH_NOTE: SubtopicNote = {
  subtopicName: "The Nineteenth Century",
  title: "The Nineteenth Century: New Readers and Faster Presses",
  oneLineDefinition:
    "In the nineteenth century literacy spread fast, so children, women, workers and the poor became readers, and new presses printed more and more cheaply.",
  whyItMatters:
    "1 question: a one-line answer in 2026 on the benefits print brought to the poor, with examples. Learn the examples by name, both from Europe and from India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxpc-poor-readers",
      name: "How print reached the poor",
      intuition:
        "A worker with no money for candles or books still found ways to read: cheap books at a market crossing, a library in town, newspapers rented for a few coins. Print gave such people a voice too.",
      definition:
        "- **In Europe:** lending libraries, there since the seventeenth century, became in nineteenth-century England a way to educate white-collar workers, artisans and the lower middle class. As working hours grew shorter, workers wrote political tracts and autobiographies. **Thomas Wood**, a Yorkshire mechanic, rented old newspapers and read them by firelight.\n" +
        "- **In India:** very **cheap small books** were sold at crossroads in nineteenth-century **Madras** towns, so the poor travelling to markets could buy them. **Public libraries** were set up from the early twentieth century, mostly in cities and towns.\n" +
        "- Print let the poor write about their own lives. **Kashibaba**, a Kanpur mill worker, wrote **Chhote Aur Bade Ka Sawal** (1938) on the links between caste and class exploitation. Another Kanpur mill worker wrote poems as **Sudarshan Chakr**, collected as Sacchi Kavitayan.\n" +
        "- By the **1930s**, **Bangalore cotton mill workers** set up libraries to educate themselves, following the workers of Bombay.",
      table: {
        columns: ["Benefit to the poor", "Example"],
        rows: [
          {
            cells: ["Cheap books within reach", "Small cheap books sold at crossroads in Madras towns"],
            noteAmber: "Board 2026 asked the benefits of print to the poor, with examples. Give at least two, each with its example.",
            pyqExampleId: "c5c0d2df-587b-48ad-9966-1db5bd2093cd",
          },
          { cells: ["More access to books", "Public libraries from the early twentieth century"] },
          { cells: ["A voice for workers", "Kashibaba's Chhote Aur Bade Ka Sawal, 1938"] },
          { cells: ["Self-education", "Libraries set up by Bangalore mill workers by the 1930s"] },
        ],
      },
      practiceSet: [
        { prompt: "Who wrote Chhote Aur Bade Ka Sawal, and in which year?", answer: "Kashibaba, a Kanpur mill worker, in 1938" },
        { prompt: "Where in India were very cheap small books sold at crossroads in the nineteenth century?", answer: "In the towns of Madras" },
        { prompt: "How did Thomas Wood manage to read newspapers?", answer: "He rented old newspapers and read them by firelight, as he could not afford candles" },
      ],
      selfCheckExample: {
        prompt: "How did libraries help workers in India in the 1930s?",
        steps: [
          "Bangalore cotton mill workers set up libraries, following the example of Bombay workers.",
          "These helped them educate themselves and spread literacy.",
        ],
        answer: "Workers set up their own libraries to educate themselves",
      },
      pyqExampleId: "c5c0d2df-587b-48ad-9966-1db5bd2093cd",
      traps: [
        {
          title: "Benefits with no example",
          body: "When the question says \"give examples\", name them: Madras cheap books, public libraries, Kashibaba's book. A general line alone is thin.",
        },
        {
          title: "Libraries in every village",
          body: "The early public libraries were mostly in cities and towns, and at times in prosperous villages, not everywhere.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxpc-new-readers",
      name: "Children, women and faster presses in Europe",
      intuition:
        "More people could read, so printers looked for new readers and new ways to print faster and sell cheaper.",
      definition:
        "- **Children:** primary education became compulsory from the late nineteenth century, so school textbooks mattered. A **children's press** was set up in **France in 1857**. The **Grimm Brothers** of Germany published folk tales collected from peasants in **1812**.\n" +
        "- **Women:** **penny magazines** and manuals on behaviour and housekeeping were meant for women. Some of the best-known novelists were women: **Jane Austen, the Bronte sisters, George Eliot**.\n" +
        "- **Faster presses:** by the mid-nineteenth century **Richard M. Hoe** of New York perfected the **power-driven cylindrical press**, which printed **8,000 sheets per hour**. The **offset press** of the late nineteenth century printed up to **six colours** at a time.\n" +
        "- **Selling more:** periodicals serialised novels; the **Shilling Series** of the 1920s in England sold cheap books; in the 1930s Depression, publishers brought out cheap **paperbacks**.",
      formula: {
        label: "Hoe's press, as a rate",
        latex: "8000 \\text{ sheets per hour}",
      },
      authoredExample: {
        prompt: "At the rate of Hoe's cylindrical press, how many sheets could it print in a working day of 6 hours, and why did that matter for newspapers?",
        steps: [
          "Sheets in 6 hours \\(= 8000 \\times 6 = 48{,}000\\).",
          "A newspaper must print many copies every day, and fast.",
          "So this press was especially useful for printing newspapers.",
        ],
        answer: "48,000 sheets; such speed let newspapers print large daily runs",
      },
      selfCheckExample: {
        prompt: "Why did children become an important group of readers in the nineteenth century?",
        steps: [
          "Primary education became compulsory from the late nineteenth century.",
          "So school textbooks were in demand, and a children's press was set up in France in 1857.",
        ],
        answer: "Because primary education became compulsory, creating a large demand for textbooks and children's books",
      },
      practiceSet: [
        { prompt: "Who perfected the power-driven cylindrical press?", answer: "Richard M. Hoe of New York" },
        { prompt: "How many colours could the offset press print at a time?", answer: "Up to six" },
        { prompt: "Name two women novelists of the nineteenth century.", answer: "Any two: Jane Austen, the Bronte sisters, George Eliot" },
      ],
      traps: [
        {
          title: "Grimm Brothers as French",
          body: "The Grimm Brothers were in Germany. The children's press of 1857 was in France.",
        },
        {
          title: "Paperbacks in the nineteenth century",
          body: "Cheap paperbacks came in the 1930s, during the Great Depression. The Shilling Series was the 1920s.",
        },
      ],
    },
  ],
};
