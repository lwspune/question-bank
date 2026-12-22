import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PS_DESIRABLE_NOTE: SubtopicNote = {
  subtopicName: "Why Power Sharing is Desirable",
  title: "Why Power Sharing is Desirable, and Its Forms",
  oneLineDefinition:
    "Power sharing is good for two kinds of reasons, prudential and moral, and in a democracy it takes four common forms.",
  whyItMatters:
    "1 question: a true or false in 2024 on whether power sharing lowers conflict between communities. The NCERT exercises ask for one prudential and one moral reason and for the forms of power sharing with examples, so learn both as answers in points.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxps-reasons",
      name: "Prudential and moral reasons for power sharing",
      intuition:
        "There are two ways to argue for sharing power. One says it works better: fewer fights, a steadier country. The other says it is simply right, because people should have a say in how they are ruled.",
      definition:
        "- **Prudential:** based on prudence, that is, a careful calculation of gains and losses.\n" +
        "- **Prudential reason:** power sharing reduces the possibility of conflict between social groups. Social conflict often leads to violence and political instability, so sharing power keeps the political order stable.\n" +
        "- Forcing the majority's will on others may look attractive in the short run, but in the long run it undermines the unity of the nation. **Tyranny of the majority** harms the minority and often harms the majority too.\n" +
        "- **Moral reason:** power sharing is the very spirit of democracy. People affected by the use of power, who have to live with its effects, have a right to be consulted on how they are governed.\n" +
        "- A **legitimate government** is one where citizens, through participation, acquire a stake in the system.",
      table: {
        columns: ["Point", "Prudential reason", "Moral reason"],
        rows: [
          {
            cells: ["Main idea", "Power sharing brings better outcomes", "The act of sharing power is valuable in itself"],
            noteAmber: "Board 2024 asked a true or false on the prudential reason. It is true, and the book gives the reason: less conflict means a stable political order.",
            pyqExampleId: "8c7c1976-bc06-40a7-ae2d-89f1663a27f7",
          },
          { cells: ["What it protects", "Stability of the political order and unity of the nation", "The right of people to be consulted"] },
          { cells: ["Danger it avoids", "Violence, instability and tyranny of the majority", "A government in which citizens have no stake"] },
          { cells: ["Example: more power to panchayats", "It can reduce corruption and increase administrative efficiency", "It puts power back in the hands of the people"] },
        ],
      },
      practiceSet: [
        { prompt: "What does the word prudential mean?", answer: "Based on a careful calculation of gains and losses" },
        { prompt: "Which reason says that power sharing is the very spirit of democracy?", answer: "The moral reason" },
        { prompt: "What is a legitimate government?", answer: "One where citizens, through participation, acquire a stake in the system" },
        { prompt: "Does tyranny of the majority harm only the minority?", answer: "No, it often harms the majority as well" },
      ],
      selfCheckExample: {
        prompt: "State one prudential reason and one moral reason for power sharing.",
        steps: [
          "Prudential: it lowers the chance of conflict between social groups and so keeps the political order stable.",
          "Moral: it is the spirit of democracy; people who live with the effects of power have a right to be consulted.",
        ],
        answer: "Prudential: it ensures stability by preventing conflict. Moral: people have a right to a say in how they are governed",
      },
      pyqExampleId: "8c7c1976-bc06-40a7-ae2d-89f1663a27f7",
      traps: [
        {
          title: "Swapping prudential and moral",
          body: "Prudential is about results (less conflict, more stability). Moral is about what is right (the spirit of democracy, the right to be consulted).",
        },
        {
          title: "Believing sharing power weakens a country",
          body: "The book's lesson is the opposite: refusing to share power can undermine the unity of a country, as Sri Lanka shows.",
        },
        {
          title: "Saying majority rule is good in the long run",
          body: "Forcing the majority's will may look attractive in the short run only. In the long run it undermines national unity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxps-forms",
      name: "The four forms of power sharing",
      intuition:
        "Power can be split across, down, between groups, or between parties. Each split has a name and a standard example, and an answer needs both.",
      definition:
        "- **1. Among organs of government** (legislature, executive and judiciary): the **horizontal distribution** of power. Each organ checks the others, a system of **checks and balances**. Example: judges can check the executive or laws made by the legislature.\n" +
        "- **2. Among governments at different levels** (a general government for the whole country and governments at the provincial or regional level): the **federal division** of power. Extended to municipality and panchayat, it is the **vertical division** of power. Example: the Central and State Governments of India.\n" +
        "- **3. Among social groups** such as religious and linguistic groups. Example: the community government in Belgium, and reserved constituencies in India for weaker sections.\n" +
        "- **4. Among political parties, pressure groups and movements.** Competition among parties keeps power from staying in one hand. Example: a **coalition government** formed by an alliance of parties.",
      formula: {
        label: "Four forms, four examples",
        latex: "\\text{Organs: checks and balances} \\quad \\text{Levels: federal} \\quad \\text{Groups: community government} \\quad \\text{Parties: coalition}",
      },
      authoredExample: {
        prompt: "What are the different forms of power sharing in modern democracies? Give an example of each.",
        steps: [
          "Horizontal: power is shared among the legislature, executive and judiciary; for example, the judiciary can check laws made by the legislature.",
          "Vertical or federal: power is shared between the Union Government and the State Governments, and further with municipalities and panchayats.",
          "Among social groups: the community government of Belgium, or reserved constituencies for weaker sections in India.",
          "Among political parties and groups: two or more parties form an alliance and, if elected, run a coalition government.",
        ],
        answer: "Horizontal, vertical (federal), among social groups, and among political parties and pressure groups, each with its example",
      },
      selfCheckExample: {
        prompt: "Why is the sharing of power among the legislature, executive and judiciary called horizontal?",
        steps: [
          "These organs are placed at the same level of government.",
          "Each one exercises different powers and checks the others.",
        ],
        answer: "Because the organs sit at the same level and share power side by side, checking one another",
      },
      practiceSet: [
        { prompt: "What is the sharing of power between higher and lower levels of government called?", answer: "Vertical division of power" },
        { prompt: "What is a government formed by an alliance of two or more parties called?", answer: "A coalition government" },
        { prompt: "What is the system in which each organ of government checks the others called?", answer: "Checks and balances" },
      ],
      traps: [
        {
          title: "Horizontal and vertical swapped",
          body: "Horizontal is among organs at the same level (legislature, executive, judiciary). Vertical is between levels (centre, state, local).",
        },
        {
          title: "A form without its example",
          body: "The NCERT question asks for an example of each form. Name one with every form, or the answer is incomplete.",
        },
      ],
    },
  ],
};
