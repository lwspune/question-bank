import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_CB_SHG_NOTE: SubtopicNote = {
  subtopicName: "Women's Self Help Groups",
  title: "Women's Self Help Groups in Rural Areas",
  oneLineDefinition:
    "A self-help group is a small group of rural women who save money together, lend it to one another at low interest and take bank loans as a group, so that they can start work of their own and stand on their own feet.",
  whyItMatters:
    "1 question so far: a 3-mark answer in 2023 asked the main role of women's self-help groups in rural areas.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxcb-shg-role",
      name: "How self-help groups help rural women",
      intuition:
        "One poor woman cannot get a bank loan: she has nothing to pledge. Fifteen women who have saved a little every week, and who vouch for one another, can. The group gives each woman what she could not get alone.",
      definition:
        "- **Self-help group (SHG):** a small group, usually of 10 to 20 women from the same area, who meet regularly and save a small amount each.\n" +
        "- **How it works:** the savings form a common fund; members take small loans from it at low interest; after regular saving, the group can get a larger loan from a bank. The group itself decides on loans and repayment.\n" +
        "- **Main role in rural areas:**\n" +
        "- It teaches women to **save regularly**.\n" +
        "- It gives **small loans at low interest**, freeing women from money-lenders.\n" +
        "- It helps women **start small businesses** and earn an income.\n" +
        "- It makes women **economically independent and self-confident**.\n" +
        "- Women gain a voice in **decisions in the family and in society**.\n" +
        "- Meetings spread **awareness** about health, education and social problems.",
      table: {
        columns: ["Role", "What it means for a rural woman"],
        rows: [
          { cells: ["Saving", "A habit of saving a little every week or month"] },
          { cells: ["Cheap credit", "Small loans at low interest, no money-lender"] },
          { cells: ["Self-employment", "Money to start tailoring, dairy or a small shop"] },
          { cells: ["Empowerment", "Income of her own, confidence and a say in decisions"] },
          { cells: ["Awareness", "Learning about health, education and social problems"] },
        ],
        caption: "Board 2023 asked the main role of women's self-help groups in rural areas (3 marks).",
      },
      selfCheckExample: {
        prompt: "A group of 12 women each save Rs 50 a week. How much is in their common fund after 8 weeks, before any loan is given?",
        steps: [
          "Each week the group saves \\(12 \\times 50 = 600\\) rupees.",
          "In 8 weeks: \\(600 \\times 8 = 4800\\) rupees.",
        ],
        answer: "Rs 4,800",
      },
      practiceSet: [
        { prompt: "Why do members of a self-help group no longer need a money-lender?", answer: "They get small loans from the group's fund at low interest" },
        { prompt: "How can a self-help group get a bigger loan than its own fund?", answer: "After regular saving, the group as a whole can borrow from a bank" },
        { prompt: "Name two kinds of small business that an SHG loan can start.", answer: "Tailoring and dairy (also a small shop, pickle making)" },
      ],
      pyqExampleId: "a4c7bf39-b499-4585-b431-8482fa377c1b",
      traps: [
        {
          title: "SHG as a bank",
          body: "A self-help group is not a bank. It is a group of women who save together and may take a loan from a bank as a group.",
        },
        {
          title: "Only savings in the answer",
          body: "Saving is one role. A 3-mark answer also names cheap loans, self-employment and the confidence and say in decisions that women gain.",
        },
        {
          title: "Loans at high interest",
          body: "The point of an SHG is low-interest credit, so that women escape the high interest of money-lenders.",
        },
      ],
    },
  ],
};
