import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_WE_DIVISION_NOTE: SubtopicNote = {
  subtopicName: "Division of Labour",
  title: "Work, Paid and Unpaid Work, and the Division of Labour",
  oneLineDefinition:
    "Work is any effort that meets a need; some work earns a wage or salary and some is done for love or duty, and in every society the tasks are shared out among people by skill, age and gender.",
  whyItMatters:
    "1 question so far: a 2-mark answer in 2024 on how paid work differs from unpaid work. A difference answer wants both sides and an example of each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxwe-paidwork",
      name: "Paid work and unpaid work",
      intuition:
        "A cook in a hotel and a mother cooking at home do the same job. The cook gets a salary; the mother gets nothing in money. Both are work. The only difference is whether it is paid.",
      definition:
        "- **Paid work** brings a **wage, salary or some other material benefit**. A factory worker, a teacher in a school and a mechanic repairing vehicles do paid work.\n" +
        "- **Unpaid work** is done **without any payment**, out of **love, duty or for self-satisfaction**. Household work by a mother and social service are unpaid work.\n" +
        "- Unpaid work at home is real work: it keeps the family running, though it is not counted in money.",
      table: {
        columns: ["Point", "Paid work", "Unpaid work"],
        rows: [
          { cells: ["Reward", "Wage, salary or material benefit", "No payment"] },
          { cells: ["Done for", "Earning a living", "Love, duty or self-satisfaction"] },
          { cells: ["Examples", "Factory worker, school teacher, mechanic", "Mother's housework, social service"] },
        ],
        caption: "Board 2024 asked this difference as a 2-mark question: write one point for each side and give an example.",
      },
      selfCheckExample: {
        prompt: "Sort these into paid and unpaid work: a nurse in a hospital, a grandfather teaching his grandson at home, a tailor stitching clothes for customers, a volunteer cleaning a lake.",
        steps: [
          "The nurse and the tailor earn money for their work, so theirs is paid work.",
          "The grandfather and the volunteer get no payment, so theirs is unpaid work.",
        ],
        answer: "Paid: nurse, tailor. Unpaid: grandfather, volunteer",
      },
      practiceSet: [
        { prompt: "Give one example of unpaid work done out of a sense of duty.", answer: "Household work by a mother (or social service)" },
        { prompt: "What makes a piece of work paid work?", answer: "It brings a wage, salary or some other material benefit" },
      ],
      pyqExampleId: "621b6f58-e4bc-41ed-afb2-a5c8a70b88dd",
      traps: [
        {
          title: "Saying housework is not work",
          body: "Household work is work. It is unpaid work, because no money is given for it, but it takes effort and meets the family's needs.",
        },
        {
          title: "Defining one side only",
          body: "A How is it different question needs both: what paid work is and what unpaid work is, each with an example.",
        },
        {
          title: "Calling all work done at home unpaid",
          body: "The place does not decide it, the payment does. A woman who makes pickles at home and sells them in the market is doing paid work.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxwe-division",
      name: "Division of labour",
      intuition:
        "Building a bus takes engineers, welders, painters and drivers who test it. No one person does it all. When each person does the part they do best, more work gets done, but each also depends on all the others.",
      definition:
        "- **Division of labour** means breaking a job into parts and giving each part to a different person or group, by **skill, training, age or gender**.\n" +
        "- It raises **efficiency and output**, because each worker becomes skilled at one task.\n" +
        "- It makes people **depend on one another**, which binds a society together. **Emile Durkheim** wrote about this in his book **The Division of Labour in Society**.\n" +
        "- **Sexual (gender) division of labour:** tasks shared out by sex, for example housework and child care left to women and outside paid work to men. Such division is made by society, not by nature, and can change.",
      authoredExample: {
        prompt: "Explain with an example how division of labour increases production.",
        steps: [
          "In a shirt factory one worker cuts the cloth, another stitches, another fixes buttons and another irons and packs.",
          "Each worker repeats one task and becomes fast and skilled at it.",
          "Time is not lost in moving from one task to another, so many more shirts are made in a day.",
        ],
        answer: "Splitting the work into parts makes each worker skilled and fast at one task, so total output rises",
      },
      selfCheckExample: {
        prompt: "What is meant by the sexual division of labour? Give one example.",
        steps: [
          "It is the sharing of tasks between men and women by their sex.",
          "Example: women are expected to cook and look after children while men go out to earn.",
        ],
        answer: "Tasks divided by sex, such as housework given to women and paid outside work to men",
      },
      practiceSet: [
        { prompt: "Who wrote The Division of Labour in Society?", answer: "Emile Durkheim" },
        { prompt: "Give one advantage of the division of labour.", answer: "Workers become skilled at one task, so production increases" },
        { prompt: "Why does division of labour make people depend on one another?", answer: "Each person does only one part of the work and needs others for the rest" },
      ],
      traps: [
        {
          title: "Treating the gender division of tasks as natural",
          body: "Which tasks men and women do is decided by society and custom, not by nature. Women work as doctors, pilots and engineers too.",
        },
      ],
    },
  ],
};
