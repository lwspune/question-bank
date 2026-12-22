import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LP_INTRO_NOTE: SubtopicNote = {
  subtopicName: "What are Life Processes",
  title: "What are Life Processes",
  oneLineDefinition:
    "Life processes are the jobs that keep a living body in working order, day and night: nutrition, respiration, transportation and excretion.",
  whyItMatters:
    "2 questions. A short answer in 2023 asked you to define life processes, and a Section A blank in 2026 gave the definition and asked for the term. Learn one clean sentence: the processes that together do the maintenance work of a living body.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtslp-maintenance-work",
      name: "The maintenance work of a living body",
      intuition:
        "A bicycle left in the rain rusts, and its parts wear out unless someone oils and repairs them. The cells of a body also wear and break all the time. A living thing must keep repairing itself, and it must keep doing so even while it sleeps. That nonstop repair work is what the chapter calls life processes.",
      definition:
        "- **Life processes:** all the processes which together do the **maintenance** job of a living organism.\n" +
        "- This job never stops: it goes on while we sit still in class and even while we are asleep.\n" +
        "- Repair needs **energy**. The energy comes from food taken in from outside the body (**nutrition**).\n" +
        "- The food is broken down inside the cells, mostly with oxygen, to free that energy (**respiration**).\n" +
        "- Food and oxygen have to reach every cell, and wastes have to be carried away (**transportation**).\n" +
        "- Harmful by-products of the body's reactions are removed (**excretion**).",
      table: {
        columns: ["Life process", "What it does", "Where you meet it in this chapter"],
        rows: [
          { cells: ["Nutrition", "Takes in food for energy and body-building", "Photosynthesis in leaves, digestion in the alimentary canal"] },
          { cells: ["Respiration", "Breaks down food in cells to free energy", "Pyruvate broken down in the mitochondria"] },
          { cells: ["Transportation", "Moves food, oxygen and wastes round the body", "The heart pumping blood"] },
          { cells: ["Excretion", "Throws out harmful wastes", "Kidneys removing urea, plants storing gums in old xylem"] },
        ],
      },
      practiceSet: [
        { prompt: "Does a sleeping cat carry out life processes? Give a reason.", answer: "Yes. The maintenance of its body must go on all the time, even in sleep" },
        { prompt: "Why do life processes need a supply of energy?", answer: "They repair and maintain the body, and that work uses energy, which comes from food" },
        { prompt: "Name the life process that carries oxygen to every cell.", answer: "Transportation" },
      ],
      pyqExampleId: "20a56394-c201-49f0-959e-612fa5393ccb",
      traps: [
        {
          title: "Four names given as a definition",
          body: "Writing only \"nutrition, respiration, transportation and excretion\" does not define the term. First say what they are (the processes that together maintain the body), then give the four as examples.",
        },
        {
          title: "Thinking they stop during rest",
          body: "Life processes are not only for when we run or work. The book stresses that they go on even when the organism is doing nothing at all.",
        },
      ],
    },
  ],
};
