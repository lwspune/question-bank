import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_CD_DEEPENING_NOTE: SubtopicNote = {
  subtopicName: "Deepening of Democracy",
  title: "Deepening of Democracy: Alert Effort and the Steps to Make It Successful",
  oneLineDefinition:
    "Democracy is a continuous living process that needs alert and conscious effort; the book gives four steps to make Indian democracy successful, from including minorities to wider people's participation.",
  whyItMatters:
    "Five questions, two of them from board papers: explain the concept of the rights based approach (2024) and which factors are required for the success of democracy in India (2025). The textbook adds the true or false on alertness, the MCQ on who contests elections, and the same factors question.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspcd-living-process",
      name: "Democracy is a continuous living process",
      intuition:
        "A garden does not stay a garden because it was planted once. It needs watering every day. Democracy is the same: adopting it is only the start, and citizens must keep tending it.",
      definition:
        "**Democracy is a continuous living process.**\n" +
        "- **Mere adoption** of democracy does not bring democracy into practice.\n" +
        "- **Alert and conscious efforts** are required to **sustain** democracy.\n" +
        "- Threats to democracy must be **understood in time** and dealt with **in a democratic manner**.\n\n" +
        "**Political parties:** in a democracy, **political parties contest elections** to get power. The book asks whether parties hold elections inside themselves: it is necessary that political parties hold **elections at the organisational level**.\n\n" +
        "**India's measures:** to make democracy more meaningful, the government of India **decentralised power** and adopted the policy of **reservation for women and weaker sections** of society. The book asks us to think whether such measures really gave power into the hands of citizens.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Nature of democracy", "A continuous living process; mere adoption does not bring it into practice"] },
          { cells: ["What sustains it", "Alert and conscious efforts; threats understood in time and dealt with democratically"], pyqExampleId: "7c4ae279-5493-4ef7-9636-eca181ed722e" },
          { cells: ["Who contests elections for power", "Political parties"], pyqExampleId: "e6cb84b2-05b3-4938-b2b4-7aa815b2a5f7" },
          { cells: ["Inside parties", "Parties should hold elections at the organisational level"] },
          { cells: ["India's measures", "Decentralisation of power; reservation for women and weaker sections"] },
        ],
      },
      pyqExampleId: "7c4ae279-5493-4ef7-9636-eca181ed722e",
      selfCheckExample: {
        prompt: "Which two measures did the government of India adopt to make democracy more meaningful?",
        steps: [
          "The book says the government of India decentralised power.",
          "It also adopted the policy of reservation for women and weaker sections of society.",
        ],
        answer: "Decentralisation of power, and reservation for women and weaker sections of society.",
      },
      practiceSet: [
        { prompt: "How should threats to democracy be dealt with?", answer: "Understood in time and dealt with in a democratic manner" },
        { prompt: "At which level should political parties hold internal elections?", answer: "At the organisational level" },
        { prompt: "Does the mere adoption of democracy bring it into practice?", answer: "No; alert and conscious efforts are needed to sustain it" },
      ],
      traps: [
        {
          title: "Parties, not courts or social organisations",
          body: "In a democracy it is **political parties** that contest elections and get political power. Courts do not contest elections, and social organisations work on issues without seeking power.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspcd-success",
      name: "Steps to make Indian democracy successful",
      intuition:
        "Democracy succeeds when nobody is left out: not minorities, not honest voters pushed aside by criminals, not ordinary citizens who think it is only the government's job.",
      definition:
        "**What steps should be taken to make Indian democracy successful?**\n\n" +
        "**(1) Include minorities.** In a democracy the party with a majority of votes comes to power and Parliament decides by majority. When importance is given to the majority, **injustice may be done to those who are marginal and in a minority**. It is the **duty of the government** to consider the interests of minorities, and **everyone's opinion should be considered important**. A majority government should **not be the government of the majority community**: all **religious, linguistic, ethnic and caste groups** should get an **equal opportunity** to take part in decision-making.\n\n" +
        "**(2) Make the political process transparent.** The **judiciary** is making conscious efforts: **strict punishment to criminals** and **prohibiting criminals** from the political process.\n\n" +
        "**(3) Efforts at the social and individual level**, not only by government, administration and judiciary. Projects at the level of government and administration: **Sarva Shiksha Abhiyan, Swachh Bharat Abhiyan, Gram Samruddhi Yojana, Self-help Groups, Mahatma Gandhi National Rural Employment Guarantee Scheme**. To increase women's political participation, **50% seats are reserved** in local self-governing institutions.\n\n" +
        "**(4) Increase people's participation at all levels**, especially at the level of the government. It helps in **changing public policies**, which are made through **interaction with the people**. Interaction with those **not in power** is also important.\n\n" +
        "**Values in personal life:** equality, liberty, social justice and secularism should be respected even in our personal life. Everyone should remember that **we are responsible citizens** of the nation.",
      table: {
        columns: ["Step", "What it means"],
        rows: [
          { cells: ["Include minorities", "Government must consider minorities' interests; all religious, linguistic, ethnic and caste groups get an equal chance in decisions"] },
          { cells: ["Transparent political process", "Judiciary: strict punishment to criminals, keeping criminals out of politics"] },
          { cells: ["Social and individual effort", "Government projects such as Swachh Bharat Abhiyan; 50% seats for women in local bodies; everyone's own effort"], pyqExampleId: "c25c28eb-2687-4564-ad48-5936ebbe4b9b" },
          { cells: ["People's participation at all levels", "Helps change public policies; interaction with those not in power"], pyqExampleId: "5c987a1c-8354-4380-81e6-94f0b70bd6c6", noteAmber: "Board 2025 asked which factors are required for the success of democracy in India." },
          { cells: ["Values", "Equality, liberty, social justice, secularism, even in personal life"] },
        ],
      },
      pyqExampleId: "c25c28eb-2687-4564-ad48-5936ebbe4b9b",
      selfCheckExample: {
        prompt: "Why should a majority government not become the government of the majority community?",
        steps: [
          "When importance is given to the majority, injustice may be done to those who are marginal and in a minority.",
          "So all religious, linguistic, ethnic and caste groups must get an equal opportunity to take part in decision-making.",
        ],
        answer: "Because minorities may suffer injustice; every group must get an equal opportunity in decision-making.",
      },
      practiceSet: [
        { prompt: "What share of seats is reserved for women in local self-governing institutions?", answer: "50%" },
        { prompt: "Name two projects undertaken at the level of government and administration.", answer: "Any two: Sarva Shiksha Abhiyan, Swachh Bharat Abhiyan, Gram Samruddhi Yojana, Self-help Groups, Mahatma Gandhi National Rural Employment Guarantee Scheme" },
        { prompt: "Which values should be respected even in our personal life?", answer: "Equality, liberty, social justice and secularism" },
      ],
      traps: [
        {
          title: "Write the book's four steps",
          body: "For \"factors required for the success of democracy in India\", write the book's four: **include minorities**, a **transparent political process**, **social and individual effort**, and **people's participation at all levels**. A long list of general factors from outside the book wastes time.",
        },
        {
          title: "Not only the government's job",
          body: "The book says efforts by government, administration and judiciary are **not sufficient**: everyone at the **social and individual level** must make conscious efforts. Leaving this out makes the answer one-sided.",
        },
      ],
    },
  ],
};
