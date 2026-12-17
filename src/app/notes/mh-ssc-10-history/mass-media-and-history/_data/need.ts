import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_MM_NEED_NOTE: SubtopicNote = {
  subtopicName: "Why do we need Mass Media",
  title: "Why do we need Mass Media: A Free Flow of Information",
  oneLineDefinition:
    "Mass media lets information flow freely to every section of society: newspapers give news and a platform for opinions, and television shows an event as it happened.",
  whyItMatters:
    "This page has 1 question, from the book's exercise: a short note on why we need mass media. The board asked the same idea in 2025 as a reason item, so one prepared answer serves both.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshmm-free-flow",
      name: "The need for mass media",
      intuition:
        "Information is useful only when it reaches everyone, not just a few. Mass media carries it to every group in society, and lets people answer back with their own opinions.",
      definition:
        "We need mass media to facilitate a **free flow of information to all strata of the society**.\n\n" +
        "- **Newspapers:** **editorials, various columns and supplements** are essential parts of newspapers. Readers are also ensured of a **platform to voice their opinions**. So newspapers can help in making **democracy stronger**.\n" +
        "- **Television:** it is an **audio-visual medium**. It could cross the inherent limitations of newspapers and the radio and show the **actual visuals of an event** to people.\n" +
        "- **Radio:** Akashvani's special programmes reach **farmers, workers, the youth and women**.\n\n" +
        "**Write the short note** as the main sentence first, then one point per medium.",
      table: {
        columns: ["Medium", "How it helps the free flow of information"],
        rows: [
          { cells: ["Newspapers", "Editorials, columns, supplements; a platform for readers' opinions; a stronger democracy"] },
          { cells: ["Radio", "Special programmes for farmers, workers, the youth and women"] },
          { cells: ["Television", "Shows the actual visuals of an event"] },
        ],
      },
      pyqExampleId: "fbdb8182-728e-4bdf-9bf3-803724653c48",
      selfCheckExample: {
        prompt: "A reader writes a letter that a newspaper prints on its opinion page. Which need of mass media does this show, and how does it help democracy?",
        steps: [
          "Newspapers ensure readers a platform to voice their opinions.",
          "When people can voice their opinions, newspapers help in making democracy stronger.",
        ],
        answer: "It shows the platform newspapers give readers to voice their opinions, which helps make democracy stronger.",
      },
      practiceSet: [
        { prompt: "Name three essential parts of a newspaper besides news.", answer: "Editorials, various columns and supplements" },
        { prompt: "To whom should mass media carry information?", answer: "To all strata of society" },
        { prompt: "What can television show that newspapers and radio cannot?", answer: "The actual visuals of an event" },
      ],
      traps: [
        {
          title: "Start with the book's key phrase",
          body: "The answer must state that mass media gives a **free flow of information to all strata of society**. Points about each medium support that phrase; they do not replace it.",
        },
      ],
    },
  ],
};
