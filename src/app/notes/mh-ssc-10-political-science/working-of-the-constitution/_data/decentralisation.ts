import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_WC_DECENTRALISATION_NOTE: SubtopicNote = {
  subtopicName: "Decentralisation of Democracy",
  title: "Decentralisation of Democracy: Power Shared with Local Self-Government",
  oneLineDefinition:
    "Decentralisation of power is central to democratic government: it controls the misuse of power and lets common people take part, and the 73rd and 74th amendments put it into the Constitution.",
  whyItMatters:
    "One question, from the textbook exercise: the essence of democracy, whose answer here is decentralisation of power. The 73rd and 74th amendments behind it were also asked in the 2024 board paper, on the Political Maturity page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspwc-decentralisation",
      name: "Decentralisation and the 73rd and 74th amendments",
      intuition:
        "When all power sits in one place, it can be misused, and ordinary people have no way in. Sharing power down to the village and the town fixes both problems.",
      definition:
        "**Decentralisation of power is central to democratic government.**\n" +
        "- It **controls the misuse of power**.\n" +
        "- It **creates opportunities for political participation** for the common people.\n\n" +
        "The **Directive Principles of State Policy** include provisions for **democratic decentralisation**. One important provision is about **empowering local self-government** to make genuine democratic governance a reality.\n\n" +
        "After independence, several attempts were made towards democratic decentralisation. One important attempt is the **73rd and 74th amendment** to the Indian Constitution, which **gave constitutional status to local self-governing institutions** and **increased their powers**.\n\n" +
        "**Changes that came with it:**\n" +
        "- Some seats are reserved for **women** to increase their participation in the political process.\n" +
        "- Some seats are reserved for **weaker sections** so that they get a share in political power.\n" +
        "- The **State Election Commission** has been established.\n" +
        "- The **11th and 12th schedule** was added to the Constitution.",
      table: {
        columns: ["Step towards decentralisation", "What it does"],
        rows: [
          { cells: ["Directive Principles of State Policy", "Include provisions for democratic decentralisation"] },
          { cells: ["73rd and 74th amendment", "Gave local self-governing institutions constitutional status and more powers"] },
          { cells: ["Seats reserved for women", "Increase their participation in the political process"] },
          { cells: ["Seats reserved for weaker sections", "Give them a share in political power"] },
        ],
      },
      pyqExampleId: "6258fe21-1f50-4509-bd7e-433f62d92766",
      selfCheckExample: {
        prompt: "Give the two reasons the book gives for calling decentralisation of power central to democratic government.",
        steps: [
          "Decentralisation controls the misuse of power.",
          "It creates opportunities for political participation for the common people.",
        ],
        answer: "It controls the misuse of power and creates opportunities for political participation for the common people.",
      },
      practiceSet: [
        { prompt: "Which part of the Constitution includes provisions for democratic decentralisation?", answer: "The Directive Principles of State Policy" },
        { prompt: "Which amendments gave constitutional status to local self-governing institutions?", answer: "The 73rd and 74th amendments" },
        { prompt: "Which schedules were added to the Constitution along with these amendments?", answer: "The 11th and 12th schedules" },
        { prompt: "Which commission was established for local elections?", answer: "The State Election Commission" },
      ],
      traps: [
        {
          title: "The book's essence of democracy",
          body: "In this book's exercise, the essence of democracy is **decentralisation of power**: the book says it is **central to democratic government**. Universal adult franchise appears in the options too, but the book presents it as the provision that made India the largest democracy.",
        },
        {
          title: "Constitutional status, not creation",
          body: "Local self-governing bodies existed before the 73rd and 74th amendments. The amendments **gave them constitutional status** and **increased their powers**; do not write that they created them.",
        },
      ],
    },
  ],
};
