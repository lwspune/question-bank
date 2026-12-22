import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_OD_DIGNITY_NOTE: SubtopicNote = {
  subtopicName: "Dignity and Freedom of the Citizens",
  title: "Dignity and Freedom of the Citizens, and Social Diversity",
  oneLineDefinition:
    "Democracy stands far above any other form of government in promoting the dignity and freedom of the individual; it has strengthened the claims of women and disadvantaged castes, and it accommodates social differences when the majority works with the minority.",
  whyItMatters:
    "1 question: a one-word answer in 2023 naming the system of governance that is best for keeping the dignity and freedom of citizens. The same ideas answer the 2-mark questions on outcomes of democracy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxod-dignity",
      name: "Dignity and freedom: women, caste and the citizen",
      intuition:
        "Everyone wants to be treated with respect. Many quarrels start because someone feels slighted. Democracy writes that respect into law, so a person who is treated badly has a legal and moral right to fight back.",
      definition:
        "- Democracy is **much superior** to any other form of government in promoting the **dignity and freedom** of the individual.\n" +
        "- The **passion for respect and freedom** is the basis of democracy.\n" +
        "- **Women:** most societies were historically male dominated. Long struggles by women have made people see that respect and equal treatment of women are necessary in a democratic society. Once the principle is recognised, it becomes easier for women to struggle against what is now unacceptable legally and morally.\n" +
        "- **Caste:** democracy in India has strengthened the claims of the disadvantaged and discriminated castes for **equal status and equal opportunity**. Caste-based inequalities still occur, but they lack moral and legal foundations.\n" +
        "- **The examination never gets over:** as people get some benefits of democracy, they ask for more. Their complaints show the success of democracy: it turns a **subject into a citizen**.\n" +
        "- Most people today believe their vote makes a difference to how the government is run.",
      authoredExample: {
        prompt: "How has democracy helped women gain respect? Answer in two points.",
        steps: [
          "Long struggles by women in democracies have made people accept that respect and equal treatment of women are part of a democratic society.",
          "Once this principle is recognised, women can struggle against unfair treatment, because it is now unacceptable legally and morally.",
        ],
        answer: "Democracy recognises equal respect for women, which gives their struggle a legal and moral basis",
      },
      selfCheckExample: {
        prompt: "Why do people's complaints about democracy show that it has succeeded?",
        steps: [
          "People complain because they have become aware and expect more from those in power.",
          "This shows democracy has turned them from subjects into citizens who look critically at power holders.",
        ],
        answer: "Complaints show awareness: people have become citizens, not subjects",
      },
      practiceSet: [
        { prompt: "What is the basis of democracy, according to the chapter?", answer: "The passion for respect and freedom" },
        { prompt: "For which group in India has democracy strengthened the claim to equal status and opportunity?", answer: "The disadvantaged and discriminated castes" },
        { prompt: "What does democracy transform a subject into?", answer: "A citizen" },
      ],
      pyqExampleId: "b7440ab1-4437-403b-82b6-d3082cb49427",
      traps: [
        {
          title: "Saying women are always respected now",
          body: "The book does not say women are always treated with respect. It says that once the principle is recognised, their struggle against unfair treatment becomes easier.",
        },
        {
          title: "Saying caste inequality has ended",
          body: "Caste-based inequalities and atrocities still occur. What democracy has done is remove their moral and legal foundations.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxod-diversity",
      name: "Accommodation of social diversity: two conditions",
      intuition:
        "A cricket team picked only from one family would never let anyone else play. A fair club lets every member hope to be in the team one day. Democracy stays fair to every group only if every citizen has a chance to be in the majority some time.",
      definition:
        "- Democracies develop a **procedure to conduct their competition**, which lowers the chance of social tensions turning violent. **Belgium** successfully negotiated differences among its ethnic groups.\n" +
        "- No society can fully and permanently resolve conflicts among groups, but people can learn to respect differences and find ways to negotiate them.\n" +
        "- Non-democratic regimes often turn a blind eye to, or suppress, internal social differences.\n" +
        "- The example of **Sri Lanka** shows that a democracy must meet **two conditions**:\n" +
        "- **1.** Democracy is **not simply rule by majority opinion**. The majority must work with the minority, and majority and minority opinions are not permanent.\n" +
        "- **2.** Rule by majority must **not become rule by the majority community** of a religion, race or language. Every citizen must have a chance of being in the majority at some time.",
      authoredExample: {
        prompt: "When does democracy stop being accommodative for a group?",
        steps: [
          "Democracy stays democracy only while every citizen has a chance of being in the majority at some point.",
          "If someone is barred from the majority because of birth, such as religion, race or language, democratic rule ceases to accommodate that person or group.",
        ],
        answer: "When a group is shut out of the majority because of its birth",
      },
      selfCheckExample: {
        prompt: "Which country does the book give as an example of a democracy that negotiated differences among ethnic groups successfully?",
        steps: [
          "The first chapter of the book showed how one country handled the differences among its ethnic groups.",
          "That country, the book's own example, is Belgium.",
        ],
        answer: "Belgium",
      },
      practiceSet: [
        { prompt: "Name the two conditions a democracy must meet to accommodate social diversity.", answer: "The majority works with the minority, and majority rule does not become rule by one community of religion, race or language" },
        { prompt: "Which country's example warns that a democracy must meet conditions to handle social divisions?", answer: "Sri Lanka" },
        { prompt: "Write True or False: non-democratic regimes usually respect internal social differences.", answer: "False. They often ignore or suppress them" },
      ],
      traps: [
        {
          title: "Democracy as majority rule only",
          body: "Democracy is not simply rule by majority opinion. The majority must always work with the minority.",
        },
        {
          title: "A permanent majority",
          body: "Majority and minority are not fixed. If one community is always the majority by birth, democracy stops accommodating the others.",
        },
      ],
    },
  ],
};
