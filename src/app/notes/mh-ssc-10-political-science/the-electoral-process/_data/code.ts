import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_EP_CODE_NOTE: SubtopicNote = {
  subtopicName: "Code of Conduct",
  title: "Code of Conduct: Rules for Government, Parties and Voters",
  oneLineDefinition:
    "The code of conduct is the set of rules the Election Commission lays down for the government, political parties and voters before and during elections, which even the government cannot break.",
  whyItMatters:
    "Two questions, both from the textbook exercise: explain the meaning of the code of conduct, and a true or false on who lays it down. The board asked the code itself three times, in 2020, 2024 and 2026, on the Conduct of Elections page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspep-code-of-conduct",
      name: "Meaning of the code of conduct",
      intuition:
        "A game is fair only when every player follows the same rules, and an umpire enforces them. In elections the Election Commission is the umpire, and the code of conduct is its rule book.",
      definition:
        "To ensure **free and fair elections**, the Election Commission has adopted several measures. The **Code of Conduct** is one of them.\n" +
        "- In the last few decades the Commission has used its powers to **control malpractices** during elections.\n" +
        "- The code explains the **rules to be followed by the Government, political parties and voters**, **before** and **during** elections.\n" +
        "- **Even the Government cannot violate** these rules. The Government has to observe the code of conduct declared by the Election Commission.\n" +
        "- Because of its **strict observance** in the last few elections, the **common voters have become confident**.\n\n" +
        "**Violations, from the book's own activity:** a candidate **distributing items of household use**, and an **appeal on the basis of caste and religion** to get support. A promise to solve the water problem if elected, and going door to door to request votes, are not violations.",
      table: {
        columns: ["Action during an election", "Is it a violation?"],
        rows: [
          { cells: ["Candidate distributes items of household use", "Yes"] },
          { cells: ["Appeal on the basis of caste and religion", "Yes"] },
          { cells: ["Promise to solve the water problem if elected", "No"] },
          { cells: ["Going door to door to request votes", "No"] },
        ],
      },
      pyqExampleId: "7e653370-b7d5-48e4-8bd9-c467ca3b9890",
      selfCheckExample: {
        prompt: "The ruling party says the code of conduct does not apply to the government. Is it right? Give the reason.",
        steps: [
          "The code lays down rules for the Government, political parties and voters.",
          "The book says even the Government cannot violate these rules.",
        ],
        answer: "No. The Government has to observe the code of conduct declared by the Election Commission; even the Government cannot violate it.",
      },
      practiceSet: [
        { prompt: "Who lays down the code of conduct for elections?", answer: "The Election Commission" },
        { prompt: "Name the three groups who must follow the code of conduct.", answer: "The Government, political parties and voters" },
        { prompt: "What has strict observance of the code done for common voters?", answer: "Made them confident" },
      ],
      traps: [
        {
          title: "Name all three groups",
          body: "The code binds the **Government, political parties and voters**. An answer that names only candidates misses two of the three.",
        },
        {
          title: "Before and during elections",
          body: "Write that the rules apply **before elections and during elections**, and add that **even the Government cannot violate** them. That line is what proves the Commission's authority.",
        },
      ],
    },
  ],
};
