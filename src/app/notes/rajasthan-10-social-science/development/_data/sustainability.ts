import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_DV_SUSTAINABILITY_NOTE: SubtopicNote = {
  subtopicName: "Sustainability of Development",
  title: "Sustainable Development: Groundwater and Crude Oil",
  oneLineDefinition:
    "Development is sustainable when it can go on for future generations too; overusing groundwater and using up crude oil show how today's way of developing may not last.",
  whyItMatters:
    "1 question: the 2026 paper asked what sustainable development is, a 1-mark very short answer. The book's two examples, groundwater and crude oil, give the reasons behind it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxdv-sustainable",
      name: "Sustainable development, renewable and non-renewable resources",
      intuition:
        "Think of a family that spends its savings faster than it earns. It lives well for a while, then runs out. A country that uses water and oil faster than they can be replaced is doing the same thing to its children.",
      definition:
        "- **Sustainable development** meets the needs of today **without harming the environment** or the ability of **future generations** to meet their needs.\n" +
        "- Since the second half of the twentieth century, scientists have warned that the present type and level of development **cannot last**.\n" +
        "- **Renewable resources** are replenished by nature, like crops, plants and **groundwater**. Even these are overused if we take more than nature puts back, for example more groundwater than rain refills.\n" +
        "- **Non-renewable resources** have a fixed stock on earth and get **exhausted** after some years of use, like **crude oil**. New finds add to the stock, but over time even these run out.\n" +
        "- Damage to the environment **does not stop at state or national borders**, so our future is linked together.\n" +
        "- The book's saying: \"We have not inherited the world from our forefathers, we have borrowed it from our children.\"",
      table: {
        columns: ["Example", "What the book says"],
        rows: [
          {
            cells: ["Groundwater decline", "About 300 districts saw the water level fall by over 4 metres in 20 years"],
            noteAmber: "Board 2026 asked the meaning of sustainable development (1 mark).",
          },
          { cells: ["Groundwater overuse", "Nearly one-third of the country overuses it; 60 per cent could in another 25 years"] },
          { cells: ["Where overuse is worst", "Punjab and Western U.P., hard rock plateaus of central and south India, some coasts, growing cities"] },
          { cells: ["Crude oil, world", "Reserves would last only about 50 years more at the present rate"] },
          { cells: ["Crude oil, India", "India imports oil, so a rise in oil prices is a burden for everyone"] },
        ],
      },
      selfCheckExample: {
        prompt: "Groundwater is a renewable resource. How can it still be overused?",
        steps: [
          "Rain refills groundwater every year.",
          "If people pump out more water than the rain puts back, the level keeps falling.",
        ],
        answer: "By using more groundwater than rain replenishes",
      },
      practiceSet: [
        { prompt: "Is crude oil a renewable or a non-renewable resource?", answer: "Non-renewable" },
        { prompt: "Name two regions where groundwater overuse is found.", answer: "Punjab and Western U.P. (also the hard rock plateaus of central and south India)" },
        { prompt: "At the present rate, for about how many more years will the world's crude oil reserves last?", answer: "About 50 years" },
      ],
      pyqExampleId: "5d3840ae-9da9-4663-b2db-481261b1bb53",
      traps: [
        {
          title: "Renewable means it can never run short",
          body: "A renewable resource such as groundwater can still be overused when we take more than nature replaces. Do not write that it is unlimited.",
        },
        {
          title: "Leaving out the future",
          body: "A definition of sustainable development must mention future generations. \"Development without pollution\" alone misses the key idea.",
        },
        {
          title: "A problem for one country only",
          body: "Environmental damage does not respect state or national borders. Sustainability is a shared problem for all.",
        },
      ],
    },
  ],
};
