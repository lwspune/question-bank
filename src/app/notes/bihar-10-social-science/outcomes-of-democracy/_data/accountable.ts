import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_OD_ACCOUNTABLE_NOTE: SubtopicNote = {
  subtopicName: "Accountable, Responsive and Legitimate Government",
  title: "Accountable, Responsive and Legitimate Government",
  oneLineDefinition:
    "Democracy's most basic outcome is a government that answers to the citizens, listens to their needs and is legitimate because the people elected it; free elections on universal adult franchise and the citizen's right to information are how people keep it answerable.",
  whyItMatters:
    "3 questions. A 2026 MCQ asked the most fundamental outcome of democracy. Two were written answers: how the Right to Information helps an accountable democracy (2025) and the meaning of universal suffrage (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxod-answerable",
      name: "Accountable, responsive and legitimate government",
      intuition:
        "A cricket captain chosen by the team must explain his choices to the team, listen to the players and can lose the captaincy next season. He leads because the team picked him. A democratic government stands in the same place before its citizens.",
      definition:
        "- **Accountable:** people have the **right to choose their rulers** and **control over the rulers**. The government must answer to them. This is the **most basic outcome** of democracy.\n" +
        "- **Responsive:** the government pays attention to the **needs and expectations** of the citizens.\n" +
        "- **Legitimate:** it is the **people's own government**. It may be slow, less efficient, not always responsive or clean, but people support it because they chose it.\n" +
        "- **Slow but acceptable:** democracy is based on **deliberation and negotiation**, so it takes time to follow procedures. Its decisions are then more acceptable and more effective. A dictator decides fast, but people may not accept the decision.\n" +
        "- **Honest record:** democracies often ignore people's demands and are not free of **corruption**. But nothing shows that non-democracies are less corrupt or more caring.",
      authoredExample: {
        prompt: "Explain in three points how democracy produces an accountable government.",
        steps: [
          "Citizens choose their rulers in regular, free and fair elections, and can vote them out.",
          "Decisions follow set norms and procedures, so a citizen can check how a decision was taken.",
          "Citizens can take part in decisions that affect them and can question the government, so it must answer for its work.",
        ],
        answer: "Elections to choose and remove rulers, decisions by procedure that citizens can check, and citizens' part in decision making",
      },
      selfCheckExample: {
        prompt: "A democratic government may be slow and not always clean. Why is it still called legitimate?",
        steps: [
          "It is elected by the people, so it is the people's own government.",
          "That is why people across the world support the idea of democracy even when they dislike some of its work.",
        ],
        answer: "Because the people chose it; it is their own government",
      },
      practiceSet: [
        { prompt: "On which two ideas is decision making in a democracy based, which cause some delay?", answer: "Deliberation and negotiation" },
        { prompt: "Which word in the chapter means that a government pays attention to people's needs?", answer: "Responsive" },
        { prompt: "Are non-democratic governments shown to be less corrupt than democracies?", answer: "No. Nothing shows that non-democracies are less corrupt or more sensitive to the people" },
      ],
      pyqExampleId: "1209bf16-55df-4081-a5e4-1641828fc853",
      traps: [
        {
          title: "Economic growth as the basic outcome",
          body: "High economic development, strict laws or military power are not what democracy is first judged on. The most fundamental outcome is an accountable government.",
        },
        {
          title: "Accountable means fast",
          body: "A democratic government can be slow and still be accountable. Accountable means it answers to the people, not that it works quickly.",
        },
        {
          title: "Saying democracy has no corruption",
          body: "The book admits democracies are not free of corruption. The point to write is that non-democracies are not shown to be any cleaner.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxod-rti",
      name: "Transparency and the Right to Information",
      intuition:
        "If your marks are added up behind a closed door, you can only hope they are right. If you may ask to see your answer sheet, the teacher knows any mistake will be caught. The Right to Information opens the government's door in the same way.",
      definition:
        "- **Transparency:** decisions in a democracy follow **norms and procedures**. A citizen has the **right and the means** to find out whether a decision followed the correct procedure. A non-democratic government often hides this.\n" +
        "- **Right to Information Act, 2005:** any citizen may ask a government office in writing for information about its work. The office must reply within a fixed time, usually **30 days**.\n" +
        "- **Nannu's story in the book:** a daily wage earner in East Delhi could not get a duplicate ration card for three months. Within a week of his application under the Right to Information Act, an inspector came to tell him the card was ready.\n" +
        "- **What to look for in a democracy:** regular, free and fair elections; open public debate on major policies and laws; and the citizen's right to information. Democracies have done well on the first two but not very well on sharing information.",
      table: {
        columns: ["How the Right to Information helps", "Result for democracy"],
        rows: [
          {
            cells: ["Citizens can see how a decision was taken and how money was spent", "Government work becomes transparent"],
            pyqExampleId: "242550b4-3164-4a95-8266-7bc159a48b9c",
            noteAmber: "Board 2025 asked how the Right to Information helps an accountable democracy.",
          },
          { cells: ["Officials know they can be questioned in writing", "They do their work on time and more honestly"] },
          { cells: ["Wrong-doing and corruption come to light", "Corruption becomes harder to hide"] },
          { cells: ["People can check whether schemes reach them", "The government answers to the citizens, so it is accountable"] },
        ],
      },
      pyqExampleId: "242550b4-3164-4a95-8266-7bc159a48b9c",
      practiceSet: [
        { prompt: "In which year was the Right to Information Act passed in India?", answer: "2005" },
        { prompt: "What is transparency in government?", answer: "The citizen's right and means to examine whether a decision followed the correct procedure" },
        { prompt: "On which practice is the record of democracies weakest: elections, open debate or sharing information?", answer: "Sharing information with citizens" },
      ],
      traps: [
        {
          title: "The Right to Information is only for officials",
          body: "Any ordinary citizen can use it, as Nannu, a daily wage earner, did. It is a citizen's tool to question the government.",
        },
        {
          title: "One point for a written answer",
          body: "A short answer on the Right to Information wants separate points: transparency, less corruption, officials made answerable, and citizens able to check schemes. Do not repeat one idea in other words.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxod-franchise",
      name: "Universal adult franchise",
      intuition:
        "In a school election where only the toppers could vote, the leader would care only about the toppers. When every student votes, the leader must care about everyone. That is why a democracy gives every adult one vote.",
      definition:
        "- **Universal suffrage** (also called **universal adult franchise**) means every adult citizen has the **right to vote**, with no bar of religion, caste, sex, wealth or education.\n" +
        "- In India every citizen aged **18 years or more** can vote.\n" +
        "- **One person, one vote, one value:** all individuals have equal weight in electing representatives. This is **political equality**.\n" +
        "- Free and fair elections held on this franchise are how citizens choose their rulers and remove them, so it is the base of an accountable government.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          {
            cells: ["Universal suffrage", "Every adult citizen may vote, without discrimination"],
            pyqExampleId: "3c0eed40-2624-4ef0-aff9-00b7422dc96a",
            noteAmber: "Board 2026 asked what universal suffrage means.",
          },
          { cells: ["Voting age in India", "18 years"] },
          { cells: ["Political equality", "Every vote has equal weight"] },
          { cells: ["Free and fair election", "Citizens choose their representatives without force or fraud"] },
        ],
      },
      pyqExampleId: "3c0eed40-2624-4ef0-aff9-00b7422dc96a",
      practiceSet: [
        { prompt: "Give another name for universal suffrage.", answer: "Universal adult franchise" },
        { prompt: "Can a citizen be refused the vote in India because she has not studied in school?", answer: "No. Every adult citizen can vote, whatever the education, wealth, caste, religion or sex" },
        { prompt: "What is meant by political equality in a democracy?", answer: "Every individual has equal weight in electing representatives" },
      ],
      traps: [
        {
          title: "Suffrage means suffering",
          body: "Suffrage is the right to vote. It has nothing to do with suffering. Universal suffrage is the right to vote for every adult.",
        },
        {
          title: "Leaving out \"adult\" and \"without discrimination\"",
          body: "A full answer says both: every ADULT citizen votes, and no one is left out because of religion, caste, sex, wealth or education. Give the voting age of 18 as the Indian example.",
        },
      ],
    },
  ],
};
