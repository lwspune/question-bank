import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_CD_CORRUPTION_NOTE: SubtopicNote = {
  subtopicName: "Corruption and Criminalisation of Politics",
  title: "Corruption and Criminalisation of Politics: Money, Muscle Power and Lost Confidence",
  oneLineDefinition:
    "Corruption in the public sector and in elections makes people lose confidence in democracy, and criminals entering politics raise the role of money and muscle power; the judiciary is working to make the political process transparent.",
  whyItMatters:
    "Eight questions, four of them from board papers: explain the concept of criminalisation of politics (2024), the effects of criminalisation of politics (2024), explain the concept of corruption (2025), and a true or false that people may lose confidence in the democratic process due to corruption during elections (2026). The textbook adds the efforts to bring transparency into the political process.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspcd-corruption",
      name: "Corruption and people's confidence",
      intuition:
        "If you must pay a bribe to get a simple certificate, or you see votes being bought, you stop trusting the whole system. That loss of trust is the real damage corruption does to democracy.",
      definition:
        "**Corruption:**\n" +
        "- In India the extent of corruption is said to be **very high in the public sector**.\n" +
        "- Corruption at the **political and administrative levels** reduces the government's **working capacity**.\n" +
        "- People develop **distrust and dissatisfaction** about the entire governmental system because of **delay in governmental work**, **poor public services and facilities** and **different financial blunders**.\n" +
        "- **Corruption in the electoral process**: **bogus voting**, **bribing the voters**, **abducting the voters** and other such things **reduce people's confidence in the democratic process**.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Where it is high", "The public sector"] },
          { cells: ["Effect on the government", "Corruption at political and administrative levels reduces its working capacity"] },
          { cells: ["Effect on people", "Distrust and dissatisfaction, from delays, poor public services and financial blunders"], pyqExampleId: "1c49953d-5ac0-4896-9271-ade0ec35550e", noteAmber: "Board 2025 asked to explain the concept of corruption." },
          { cells: ["In elections", "Bogus voting, bribing voters, abducting voters reduce confidence in the democratic process"], pyqExampleId: "ee141036-d999-4963-8275-e34672d7d92c", noteAmber: "Board 2026 asked if people may lose confidence due to corruption during elections (True)." },
        ],
      },
      pyqExampleId: "1c49953d-5ac0-4896-9271-ade0ec35550e",
      selfCheckExample: {
        prompt: "A citizen waits months for a simple certificate and finds the office full of delays. What feeling does such corruption create in people, according to the book?",
        steps: [
          "Delay in governmental work, poor public services and financial blunders come from corruption.",
          "They make people develop distrust and dissatisfaction about the entire governmental system.",
        ],
        answer: "Distrust and dissatisfaction about the entire governmental system.",
      },
      practiceSet: [
        { prompt: "Name three forms of corruption in the electoral process.", answer: "Bogus voting, bribing the voters and abducting the voters" },
        { prompt: "At which two levels does corruption reduce the government's working capacity?", answer: "The political and administrative levels" },
        { prompt: "In which sector is corruption said to be very high in India?", answer: "The public sector" },
      ],
      traps: [
        {
          title: "Give the book's election examples",
          body: "For the true or false on losing confidence (it is **True**), name the electoral corruption the book gives: **bogus voting, bribing the voters, abducting the voters**. A general line about dishonesty does not earn the reason mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspcd-criminalisation",
      name: "Criminalisation of politics and its effects",
      intuition:
        "When a party gives a ticket to someone with a criminal record because he can bring money and fear, the election stops being a fair contest of ideas.",
      definition:
        "**Criminalisation of politics:**\n" +
        "- It is the **increased participation of criminals in the political process**, another **serious problem** for democratic systems.\n" +
        "- Sometimes political parties give **candidature** to people having a **criminal background**, people **facing criminal allegations** and people facing **allegations of corruption**.\n\n" +
        "**Effects:**\n" +
        "- It **increases the role of money and muscle power** in politics.\n" +
        "- It **may also lead to violence during elections**.\n\n" +
        "**Remedy:** to prevent it, the **judiciary** has adopted measures like **strict punishment to criminals** and **prohibiting criminals from participating in the political process**.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Meaning", "Increased participation of criminals in the political process"], pyqExampleId: "8339db60-ac89-4c0e-8818-3028c5397de1", noteAmber: "Board 2024 asked to explain the concept of criminalisation of politics." },
          { cells: ["How it happens", "Parties give candidature to people with a criminal background or facing criminal or corruption allegations"] },
          { cells: ["Effects", "More role of money and muscle power; possible violence during elections"], pyqExampleId: "e8b44db2-4189-4b49-9210-f25366002229", noteAmber: "Board 2024 asked the effects of criminalisation of politics." },
          { cells: ["Judiciary's measures", "Strict punishment to criminals; prohibiting criminals from the political process"] },
        ],
      },
      pyqExampleId: "e8b44db2-4189-4b49-9210-f25366002229",
      selfCheckExample: {
        prompt: "Define criminalisation of politics and say who sometimes makes it possible.",
        steps: [
          "Criminalisation of politics is the increased participation of criminals in the political process.",
          "Political parties sometimes give candidature to people with a criminal background or facing criminal or corruption allegations.",
        ],
        answer: "The increased participation of criminals in the political process, made possible when political parties give them candidature.",
      },
      practiceSet: [
        { prompt: "Name the three kinds of people the book says parties sometimes give candidature to.", answer: "People with a criminal background, people facing criminal allegations, people facing allegations of corruption" },
        { prompt: "Which institution has adopted measures to prevent criminalisation of politics?", answer: "The judiciary" },
      ],
      traps: [
        {
          title: "Effects come in a pair",
          body: "The effects the book names are **two**: a bigger role for **money and muscle power**, and possible **violence during elections**. Write both, then the judiciary's remedy if the marks allow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspcd-transparency",
      name: "Efforts to bring transparency into the political process",
      intuition:
        "Transparent means you can see through it. A clean political process is one where people can see who is standing for election, and criminals cannot hide in it.",
      definition:
        "**The judiciary** in India is seen to be making **conscious efforts to make the political process transparent**.\n" +
        "- To prevent the criminalisation of politics, it has adopted measures like **strict punishment to criminals**.\n" +
        "- It is **prohibiting criminals from participating in the political process**.\n\n" +
        "This is one of the steps the book gives for making Indian democracy successful (see the Deepening of Democracy page for all of them).",
      table: {
        columns: ["Who", "Effort"],
        rows: [
          { cells: ["The judiciary", "Conscious efforts to make the political process transparent"], pyqExampleId: "1afb235b-39a9-467f-a237-aaa1fb2207b7" },
          { cells: ["The judiciary", "Strict punishment to criminals"] },
          { cells: ["The judiciary", "Prohibiting criminals from participating in the political process"] },
        ],
      },
      pyqExampleId: "1afb235b-39a9-467f-a237-aaa1fb2207b7",
      selfCheckExample: {
        prompt: "Why does the judiciary prohibit criminals from participating in the political process?",
        steps: [
          "The judiciary is making conscious efforts to make the political process transparent.",
          "Keeping criminals out prevents the criminalisation of politics.",
        ],
        answer: "To prevent the criminalisation of politics and make the political process transparent.",
      },
      practiceSet: [
        { prompt: "Which institution in India is making conscious efforts to make the political process transparent?", answer: "The judiciary" },
        { prompt: "Which problem in politics are the judiciary's measures meant to prevent?", answer: "The criminalisation of politics" },
      ],
      traps: [
        {
          title: "Name the institution",
          body: "The book gives the credit for transparency efforts to the **judiciary**. An answer that names no institution, or names the parties, misses the point.",
        },
      ],
    },
  ],
};
