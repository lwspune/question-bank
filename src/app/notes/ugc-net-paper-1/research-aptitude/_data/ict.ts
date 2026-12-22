import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_RA_ICT_NOTE: SubtopicNote = {
  subtopicName: "ICT in research",
  title: "ICT in research",
  oneLineDefinition:
    "How computers and the internet change research: studies run on the web, data recorded automatically, and digital tools for finding, citing and analysing sources.",
  whyItMatters:
    "1 question, from the 30 August 2024 Shift 2 paper. It asks which statements about web-based studies of human subjects are true: who they can reach, when data are collected, how they are recorded, and how much researcher time each participant takes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnraic-web",
      name: "Web-based studies and research tools",
      intuition:
        "A web study trades control for reach: you lose sight of the participant, but you can reach anyone online at any hour.",
      definition:
        "- **Strengths of a web-based study:** participants take part at their **own convenience**, data are **recorded automatically**, it reaches people who could **never come to a laboratory**, and it needs **less researcher time per participant**, since no one is met and supervised one by one.\n" +
        "- **Weaknesses:** little **control** over the setting and distractions, no sure check of **who** is responding, more people **dropping out** midway, and a sample limited to people with internet access.\n" +
        "- **Common digital tools:** online survey forms; statistical software such as **SPSS** and **R**; reference managers such as **Zotero** and **Mendeley**; and **Shodhganga**, INFLIBNET's open repository of Indian theses.",
      table: {
        columns: ["Feature", "Web-based study", "Laboratory study"],
        rows: [
          { cells: ["Researcher time per participant", "Less", "More"] },
          { cells: ["When and where", "At the participant's convenience", "At a fixed time and place"] },
          { cells: ["Recording of data", "Automatic", "Often by the researcher"] },
          { cells: ["Reach", "People far away or hard to reach", "People who can come to the laboratory"] },
          { cells: ["Control over conditions", "Low", "High"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give two weaknesses of a web-based experiment compared with the same experiment run in a laboratory.",
        steps: [
          "The researcher cannot control the setting, so noise and distractions vary from person to person.",
          "The researcher cannot be sure who is responding, and more people leave halfway.",
        ],
        answer: "Low control over conditions; no sure check of who responds (and more dropouts)",
      },
      practiceSet: [
        { prompt: "Must the researcher record each answer by hand in a web-based study?", answer: "No. The data are recorded automatically." },
        { prompt: "Which INFLIBNET repository holds Indian Ph.D. theses?", answer: "Shodhganga" },
        { prompt: "Name a reference manager used to store and cite sources.", answer: "Zotero or Mendeley" },
        { prompt: "Is a web-based sample open to everyone in a population?", answer: "No. It reaches only people with internet access." },
      ],
      pyqExampleId: "ee4dccca-767c-465c-9d7d-9bd5da52a384",
      traps: [
        {
          title: "Web studies save researcher time",
          body: "A statement that a web-based study needs more time per person than a laboratory study is false. With no one-to-one sessions, it usually needs less.",
        },
      ],
    },
  ],
};
