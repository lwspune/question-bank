import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_CT_ILLITERACY_NOTE: SubtopicNote = {
  subtopicName: "Illiteracy, Poverty and Over-population",
  title: "Illiteracy, Poverty and Over-population",
  oneLineDefinition:
    "Illiteracy, poverty and a fast-growing population feed one another; the government fights illiteracy with free and compulsory schooling, adult literacy programmes and help that keeps children in school.",
  whyItMatters:
    "3 questions, all on illiteracy: what the government does to remove it or raise literacy (2 marks, asked in both 2023 and 2024), and a 3-mark list of the programmes run to wipe it out (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxct-literacy-measures",
      name: "How the government is raising literacy",
      intuition:
        "A child who never goes to school grows into an adult who cannot read. So the fight has two fronts: get every child into school and keep them there, and teach the adults who missed school.",
      definition:
        "- A person who cannot read and write with understanding is **illiterate**. Illiteracy keeps people **poor**, and poor families often cannot send children to school, so the two feed each other. A fast-growing **population** makes it harder to give every child a school place.\n" +
        "- **Free and compulsory education** for children of **6 to 14 years** under the **Right to Education Act, 2009**.\n" +
        "- **Sarva Shiksha Abhiyan** to bring every child into elementary school.\n" +
        "- **Adult education** programmes such as **Saakshar Bharat** to make grown-ups literate.\n" +
        "- **Help to stay in school:** the **mid-day meal**, free textbooks, uniforms and scholarships.\n" +
        "- **Schools in every village** and special support for the **education of girls**.",
      formula: {
        label: "The two fronts against illiteracy",
        latex: "\\text{Every child in school} + \\text{every adult taught to read} \\rightarrow \\text{Full literacy}",
      },
      authoredExample: {
        prompt: "In a village, many children leave school after Class 4 to work, and many women cannot read. What steps can the government take? Write in points.",
        steps: [
          "Enforce free and compulsory education for children of 6 to 14 years under the Right to Education Act.",
          "Give the mid-day meal, free textbooks, uniforms and scholarships so that poor children stay in school.",
          "Run adult literacy classes, such as those under Saakshar Bharat, for the women of the village.",
          "Encourage the education of girls, and keep a school within reach of every home.",
        ],
        answer: "Compulsory schooling, help to stay in school, adult literacy classes and support for girls' education",
      },
      selfCheckExample: {
        prompt: "How does the mid-day meal help to remove illiteracy?",
        steps: [
          "Poor parents often keep children at home to work.",
          "A free cooked meal at school draws children to school and keeps them there.",
        ],
        answer: "It brings children from poor families to school and keeps them from dropping out",
      },
      practiceSet: [
        { prompt: "For which age group is education free and compulsory under the Right to Education Act?", answer: "Children of 6 to 14 years" },
        { prompt: "Name one programme for adult literacy.", answer: "Saakshar Bharat (also the National Literacy Mission)" },
        { prompt: "How are illiteracy and poverty linked?", answer: "Illiterate people find it hard to get good jobs and stay poor, and poor families often cannot send their children to school" },
      ],
      pyqExampleId: "6684ae20-c10d-4575-90ff-07f4fdfee250",
      traps: [
        {
          title: "Only naming schemes for children",
          body: "Removing illiteracy also means teaching adults. Add at least one point on adult education, such as Saakshar Bharat.",
        },
        {
          title: "Writing the wrong age group",
          body: "Free and compulsory education under the Right to Education Act is for children of 6 to 14 years, not up to 18.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxct-literacy-programmes",
      name: "Programmes to wipe out illiteracy",
      intuition:
        "A \"make a list\" question rewards names. Learn the programmes as a short list, each with one line on whom it helps, and you can write the answer in a minute.",
      definition:
        "- The **National Literacy Mission** (1988) aimed to make adults literate.\n" +
        "- The **Right to Education Act, 2009** gives free and compulsory education to children of 6 to 14 years. It rests on **Article 21A** of the Constitution.\n" +
        "- A **list** answer needs the names, one a line. A short note beside each name shows you know what it does.",
      table: {
        columns: ["Programme", "What it does"],
        rows: [
          { cells: ["National Literacy Mission", "Makes adults literate"] },
          { cells: ["Saakshar Bharat (Sakshara Bharat)", "Adult literacy, with a focus on women"] },
          { cells: ["Right to Education Act, 2009", "Free and compulsory education for children of 6 to 14 years (Article 21A)"] },
          { cells: ["Sarva Shiksha Abhiyan", "Brings every child into elementary school"] },
          { cells: ["Mid-day meal scheme", "A free cooked meal at school so that children come and stay"] },
          { cells: ["Adult education and night schools", "Classes for grown-ups who work by day"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which article of the Constitution makes education a right for children of 6 to 14 years?",
        steps: [
          "The Right to Education Act, 2009 was made to carry out this right.",
          "The right itself is in Article 21A.",
        ],
        answer: "Article 21A",
      },
      practiceSet: [
        { prompt: "In which year was the National Literacy Mission started?", answer: "1988" },
        { prompt: "In which year was the Right to Education Act passed?", answer: "2009" },
        { prompt: "Which scheme gives children a free cooked meal at school?", answer: "The mid-day meal scheme" },
      ],
      pyqExampleId: "1cb01cbe-8872-464f-bef7-f1b8e215c1b5",
      traps: [
        {
          title: "Listing poverty schemes in a literacy answer",
          body: "A list of programmes against illiteracy wants education schemes. Job or housing schemes belong to a poverty answer.",
        },
        {
          title: "Giving the Act without the right",
          body: "Name the Right to Education Act, 2009 with what it gives: free and compulsory education for children of 6 to 14 years.",
        },
      ],
    },
  ],
};
