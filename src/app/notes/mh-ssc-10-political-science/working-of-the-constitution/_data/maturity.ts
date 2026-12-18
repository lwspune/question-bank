import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_WC_MATURITY_NOTE: SubtopicNote = {
  subtopicName: "Democracy and Political Maturity",
  title: "Democracy and Political Maturity: Signs of a Successful Democracy",
  oneLineDefinition:
    "Democracy is more than a representative structure: it matures when its principles are practised, through regular free elections, growing participation and good governance.",
  whyItMatters:
    "Five questions, all from board papers: a true or false on India as the largest democracy (2020), a concept map of democratic values (2020), the 73rd and 74th amendments (2024), and the Right to Information and secrecy in government (2025 and 2026). Learn the signs of a successful democracy and the six features of good governance.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspwc-mature-democracy",
      name: "Signs of a mature democracy",
      intuition:
        "Having a Parliament and elections does not by itself make a country democratic. Democracy matures when people actually use it: they vote regularly, take part, compete politically and come to think democratically.",
      definition:
        "The Constitution came into force on **26th January 1950** and declared its objective to establish a **sovereign, socialist, secular, democratic Republic**, with provisions to ensure **justice** and protect the **freedom** of citizens.\n\n" +
        "**Political maturity:** democracy does not merely imply a representative structure. The essence of the representative system is to **integrate the principles of democracy in actual practice**. Once this is done, democracy becomes an integral part of the political life of the society.\n" +
        "- Indian people have **direct representation** in the Parliament, the State legislature and local government.\n" +
        "- Holding **free and fair elections at regular intervals** is an important indicator of India's successful democracy.\n" +
        "- The **increasing participation** of people in the political process and **political competition** show that Indian democracy has become successful to a great extent.\n" +
        "- India has the **largest number of voters** of any democratic nation, so it is the **largest democracy in the world**.\n" +
        "- The 73rd and 74th amendments gave **constitutional status to local self-governing institutions**, taking democracy to the local level.\n\n" +
        "There are many challenges before India's democracy, and government acts and policies have not ended all problems. What is important is that the people of India have developed a **democratic mind-set**.",
      table: {
        columns: ["Sign of a successful democracy", "What the book says"],
        rows: [
          { cells: ["Representation", "Direct representation in Parliament, State legislature and local government"] },
          { cells: ["Elections", "Free and fair elections held at regular intervals"] },
          { cells: ["Participation", "Increasing participation of people and political competition"] },
          { cells: ["Size", "Largest number of voters of any democratic nation"], pyqExampleId: "fb4cabfc-288f-4830-8121-9ac34d02bdc4", noteAmber: "Board 2020 asked this as a true or false item." },
          { cells: ["Local democracy", "73rd and 74th amendments gave local self-governing institutions constitutional status"], pyqExampleId: "b7cf8503-7d13-474d-bc4f-7ad281a8dbb4", noteAmber: "Board 2024 asked this as a fill in the blank." },
          { cells: ["Values", "Justice, freedom, equality and secularism, the objectives the Constitution declares"] },
        ],
      },
      pyqExampleId: "fb4cabfc-288f-4830-8121-9ac34d02bdc4",
      selfCheckExample: {
        prompt: "Give two signs from the book which show that Indian democracy has become successful to a great extent.",
        steps: [
          "The book names regular elections as an important indicator of successful democracy.",
          "It also names growing participation of people and political competition.",
        ],
        answer: "Free and fair elections held at regular intervals, and the increasing participation of people in the political process along with political competition.",
      },
      practiceSet: [
        { prompt: "On which date did the Indian Constitution come into force?", answer: "26th January 1950" },
        { prompt: "In which three bodies do Indian people have direct representation?", answer: "Parliament, the State legislature and local government" },
        { prompt: "What, according to the book, is the essence of the representative system?", answer: "To integrate the principles of democracy in actual practice" },
        { prompt: "What kind of mind-set have the people of India developed, according to the book?", answer: "A democratic mind-set" },
      ],
      traps: [
        {
          title: "A Parliament alone is not democracy",
          body: "The book says democracy does **not merely imply a representative structure**. Marks come from saying that its principles must be **practised**: regular free elections, participation and political competition.",
        },
        {
          title: "Largest democracy: give the reason, not only True",
          body: "For the true or false item on India as the largest democracy, write **True** and then the reason: adult suffrage, the voting age lowered from 21 to 18, and so the **largest number of voters** of any democratic nation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspwc-good-governance",
      name: "Good governance and transparency",
      intuition:
        "A democracy needs a government that answers to people, works well and works in the open. The Right to Information pushes the government in exactly that direction, which is why it is linked to good governance.",
      definition:
        "Democracy requires **good governance**, or best governing practices. The book lists its features:\n" +
        "- **Accountable** or responsible government\n" +
        "- **Effective and efficient** government\n" +
        "- **Responsive** government\n" +
        "- **Transparency** in the working of the government\n" +
        "- **Just and all-inclusive** development\n" +
        "- **People's participation** in governing and decision making\n\n" +
        "**Transparency and accountability** are called the **hallmarks of good governance**. The Government of India gave citizens the **Right to Information (RTI 2005)** to ensure them. RTI has made the government **more transparent** and has **reduced the element of secrecy** in its working.",
      table: {
        columns: ["Feature of good governance", "Meaning in simple words"],
        rows: [
          { cells: ["Accountable government", "The government answers for what it does"] },
          { cells: ["Effective and efficient government", "Work is done well and without waste"] },
          { cells: ["Responsive government", "The government acts on people's needs"] },
          { cells: ["Transparency", "Working of the government is open to citizens"], pyqExampleId: "6f998785-3b4f-4a08-a85d-deebfa8d5000", noteAmber: "Board 2026 asked whether RTI increased secrecy (False)." },
          { cells: ["Just and all-inclusive development", "Development reaches every section"] },
          { cells: ["People's participation", "Citizens share in governing and decision making"] },
        ],
      },
      pyqExampleId: "6f998785-3b4f-4a08-a85d-deebfa8d5000",
      selfCheckExample: {
        prompt: "Which two features of good governance does the book call its hallmarks, and which right was given to ensure them?",
        steps: [
          "The book calls transparency and accountability the hallmarks of good governance.",
          "The Government of India gave the Right to Information to ensure them.",
        ],
        answer: "Transparency and accountability; the Right to Information (RTI 2005).",
      },
      practiceSet: [
        { prompt: "Name any three features of good governance given in the book.", answer: "Any three: accountable government, effective and efficient government, responsive government, transparency, just and all-inclusive development, people's participation" },
        { prompt: "What has the Right to Information done to secrecy in government?", answer: "It has reduced the element of secrecy and made the government more transparent" },
        { prompt: "In which year did the Right to Information come, as the book writes it?", answer: "2005 (RTI 2005)" },
      ],
      traps: [
        {
          title: "RTI reduced secrecy; it did not increase it",
          body: "The statement that secrecy increased because of RTI is **False**. RTI made the government more transparent and **reduced** secrecy. Write the verdict first, then this reason.",
        },
      ],
    },
  ],
};
