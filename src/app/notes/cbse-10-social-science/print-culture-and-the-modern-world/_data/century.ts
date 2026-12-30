import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PC_CENTURY_NOTE: SubtopicNote = {
  subtopicName: "The Nineteenth Century",
  title: "The Nineteenth Century",
  oneLineDefinition:
    "Nineteenth century Europe gained new readers among children, women and workers, and new presses that printed much faster.",
  whyItMatters:
    "2 questions, both from board papers and both on the same theme: the changes in printing technology in the nineteenth century, asked in 2025 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxpc-innovations",
      name: "New presses and new readers",
      intuition:
        "Each small improvement to the press saved time. Together they changed how much could be printed and how it looked.",
      definition:
        "- Metal presses came by the late eighteenth century.\n" +
        "- **Richard M. Hoe** of New York perfected the **power driven cylindrical press** by the mid nineteenth century: **8,000 sheets an hour**, good for newspapers.\n" +
        "- Late nineteenth century: the **offset press**, up to **six colours** at a time.\n" +
        "- From 1900: electric presses, better paper feeding and plates, automatic reels, photoelectric colour control.\n" +
        "- Readers: compulsory primary schooling made children important; a children's press began in France in **1857**; women read and wrote (Jane Austen, the Bronte sisters, George Eliot); workers used **lending libraries**.",
      formula: {
        label: "Order of the inventions",
        latex: "\\text{cylindrical press} \\rightarrow \\text{offset press} \\rightarrow \\text{electric presses and automatic controls}",
      },
      authoredExample: {
        prompt: "How did publishers in the twentieth century try to keep people buying books? Give three examples. (3 marks)",
        steps: [
          "In England in the 1920s popular works came out in the cheap Shilling Series.",
          "The dust cover or book jacket was introduced.",
          "In the 1930s, fearing a fall in sales during the Great Depression, publishers brought out cheap paperbacks.",
        ],
        answer: "The Shilling Series, book jackets and cheap paperbacks",
      },
      selfCheckExample: {
        prompt: "Which press could print six colours at a time?",
        steps: ["The offset press of the late nineteenth century."],
        answer: "The offset press",
      },
      practiceSet: [
        { prompt: "How did periodicals change the way novels were written?", answer: "They published important novels in instalments, which shaped a serial style of writing" },
        { prompt: "What did the Grimm Brothers collect?", answer: "Traditional folk tales from peasants, published in 1812" },
        { prompt: "Which magazine of 1832 to 1835 was aimed mainly at the working class?", answer: "Penny Magazine" },
      ],
      pyqExampleId: "a6a2bb71-0c42-4e24-8547-d76d5169044a",
      traps: [
        {
          title: "Offset and cylindrical press swapped",
          body: "Hoe's cylindrical press was for speed (8,000 sheets an hour). The offset press was for several colours.",
        },
      ],
    },
  ],
};
