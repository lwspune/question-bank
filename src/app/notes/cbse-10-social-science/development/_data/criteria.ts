import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_DV_CRITERIA_NOTE: SubtopicNote = {
  subtopicName: "Income and Other Criteria",
  title: "Health, Schooling and the Human Development Index",
  oneLineDefinition:
    "Infant mortality, literacy, school attendance and life expectancy show what income alone cannot, and the UNDP joins health, education and income into one index.",
  whyItMatters:
    "29 questions, 22 of them from board papers between 2023 and 2026, nine of those in 2026. Almost all the board ones are 1 mark items on a definition, a report or a data table; one was a 2 mark answer in 2024.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxdv-health-terms",
      name: "Four terms the board defines in one mark",
      intuition:
        "Each term counts a group of people in a fixed way. Learn who is counted and out of how many.",
      definition:
        "- Each measure has a **fixed age** and a **fixed base**. Most slips are in one of these two.\n" +
        "- Reason these matter: **money in your pocket cannot buy all** you need to live well.",
      table: {
        columns: ["Term", "Meaning", "Number to remember"],
        rows: [
          {
            cells: ["Infant Mortality Rate", "Children who die before the age of one year", "Per 1,000 live births in that year"],
            noteAmber: "Board 2026 asked the age in this definition (1 mark).",
          },
          {
            cells: ["Literacy Rate", "Share of literate people in the population", "Age group 7 years and above"],
            noteAmber: "Board 2024 and 2026 asked this age (1 mark).",
          },
          { cells: ["Net Attendance Ratio", "Children of an age group who attend school, as a percentage of that group", "The book uses ages 14 and 15; a 2026 question used 6 to 10"] },
          { cells: ["Life expectancy at birth", "Average number of years a person is expected to live at the time of birth", "Counted in years"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a year 2,000 babies were born alive in a district and 50 of them died before turning one. Find the infant mortality rate.",
        steps: [
          "The rate is per 1,000 live births.",
          "\\(\\dfrac{50}{2000} \\times 1000 = 25\\).",
        ],
        answer: "25 per 1,000 live births",
      },
      practiceSet: [
        { prompt: "What is the lowest age counted in the literacy rate?", answer: "7 years" },
        { prompt: "Is a low infant mortality rate a good or a bad sign?", answer: "A good sign: fewer babies die, so health care is better" },
        { prompt: "In what unit is life expectancy at birth measured?", answer: "Years" },
      ],
      pyqExampleId: "e46a7639-9b8b-4f91-84bf-57c3af28df0d",
      traps: [
        {
          title: "Per 100 instead of per 1,000",
          body: "Infant mortality is out of 1,000 live births. Attendance and literacy are out of 100.",
        },
        {
          title: "Attendance and absence",
          body: "A net attendance ratio of 70 means 30 of every 100 children of that age group are NOT attending. Read which one the question wants.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxdv-state-tables",
      name: "Reading a table of states",
      intuition:
        "Read the column heading first, then decide whether a bigger number is good or bad before you compare.",
      definition:
        "- **Infant mortality:** smaller is better.\n" +
        "- **Literacy, attendance, life expectancy:** bigger is better.\n" +
        "- The book's three states: **Haryana** has the highest per capita income (Rs 2,36,147 in 2018-19), but **Kerala** (Rs 2,04,105) does far better on infant mortality (7 against 30), literacy (94 against 82 per cent) and attendance (83 against 61).\n" +
        "- **Bihar** is lowest on income (Rs 40,982) and on all three, and about half its children aged 14 and 15 are not in school beyond Class 8.",
      authoredExample: {
        prompt: "State M has an infant mortality rate of 12 and state N of 36. State M's literacy rate is 90 per cent and N's is 72. Which state does better, by how much, and how many times is N's rate of M's? (3 marks)",
        steps: [
          "Infant mortality: M is lower, so M is better. \\(36 \\div 12 = 3\\), so N's rate is three times M's.",
          "Literacy: M is higher by \\(90 - 72 = 18\\) points.",
          "So M does better on both.",
        ],
        answer: "M is better; N's infant mortality is three times M's and its literacy is 18 points lower",
      },
      selfCheckExample: {
        prompt: "States R, S and T have life expectancy of 66.4, 74.1 and 70.3 years. Arrange them from lowest to highest.",
        steps: ["Compare the numbers: \\(66.4 < 70.3 < 74.1\\)."],
        answer: "R, T, S",
      },
      practiceSet: [
        { prompt: "Which is the better literacy figure: 71 or 88 per cent?", answer: "88 per cent" },
        { prompt: "Of Haryana and Kerala, which has the higher per capita income and which the lower infant mortality?", answer: "Haryana has the higher income; Kerala has the lower infant mortality" },
        { prompt: "For which measure is the smallest value the best one?", answer: "Infant mortality rate" },
      ],
      pyqExampleId: "353bba8f-0897-412e-aefb-80ee24344479",
      traps: [
        {
          title: "Reading the wrong column",
          body: "Data tables give several columns. Use only the one the question names, even if another looks tempting.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxdv-hdr",
      name: "The Human Development Report",
      intuition:
        "Development is about people: how healthy they are, how much they learn and what they can buy.",
      definition:
        "- Published by the **UNDP**, the United Nations Development Programme.\n" +
        "- It compares countries on **educational levels of people, their health status and per capita income**.\n" +
        "- The **World Bank** differs: it uses income alone.\n" +
        "- Adding the word **Human** makes clear that people, their health and well-being, matter most.\n" +
        "- Education is read through mean years of schooling of people aged 25 and above; health through life expectancy; income as per capita income in dollars that buy the same amount in every country.",
      table: {
        columns: ["What is compared", "Measured by"],
        rows: [
          {
            cells: ["Health", "Life expectancy at birth"],
            noteAmber: "Board 2024 asked how UNDP's criterion differs from the World Bank's (2 marks).",
          },
          { cells: ["Education", "Years of schooling, such as mean years of schooling at 25 and above"] },
          { cells: ["Income", "Per capita income in US dollars, adjusted so a dollar buys the same everywhere"] },
        ],
      },
      selfCheckExample: {
        prompt: "A country's income rises fast but its schools stay poor. Would the World Bank grouping or the UNDP ranking notice the weak schooling?",
        steps: ["The World Bank looks at income only.", "The UNDP also counts educational levels."],
        answer: "The UNDP ranking",
      },
      practiceSet: [
        { prompt: "Which body publishes the Human Development Report?", answer: "The United Nations Development Programme" },
        { prompt: "Which word in the report's name shows that people come first?", answer: "Human" },
        { prompt: "Why are incomes compared in one currency with equal buying power?", answer: "So that countries can be compared fairly" },
      ],
      pyqExampleId: "11590d5e-26a2-43ef-81db-184b2f45a92d",
      traps: [
        {
          title: "Picking a different UN body",
          body: "The Health Organisation and the Trade Organisation do not publish this report. It is the UNDP's.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxdv-neighbours",
      name: "India and its neighbours",
      intuition:
        "A smaller neighbour can be ahead of India, and countries with less income can still have people who live longer.",
      definition:
        "- In the book's data for 2021, **Sri Lanka** is ahead of India on income, life expectancy, schooling and HDI rank (73 against 132).\n" +
        "- **Nepal and Bangladesh** earn less per person than India but have **higher life expectancy**.\n" +
        "- Figures: India 6,590 dollars, 67.2 years, 6.7 years of schooling; Bangladesh 72.4 years and rank 129; Nepal 68.4 years and rank 143; Pakistan rank 161.\n" +
        "- Some older papers print older figures. Use the table the paper gives.",
      authoredExample: {
        prompt: "A table gives country P: life expectancy 64 years, mean schooling 9 years, income 9,000 dollars; country Q: life expectancy 71 years, mean schooling 6 years, income 4,000 dollars. In what is Q ahead of P? (2 marks)",
        steps: [
          "Compare one column at a time.",
          "Life expectancy: Q has 71 against 64, so Q is ahead.",
          "Schooling and income: P is ahead on both.",
        ],
        answer: "Only in life expectancy, by 7 years",
      },
      selfCheckExample: {
        prompt: "Using the book's 2021 figures, by how many years does a person in Bangladesh expect to live longer than one in India?",
        steps: ["\\(72.4 - 67.2 = 5.2\\) years."],
        answer: "5.2 years",
      },
      practiceSet: [
        { prompt: "Which of the neighbours in the 2021 data had the lowest mean years of schooling?", answer: "Pakistan, 4.5 years" },
        { prompt: "On life expectancy, is Nepal ahead of India or behind?", answer: "Ahead" },
        { prompt: "What was India's HDI rank in the 2021-22 data?", answer: "132" },
      ],
      pyqExampleId: "a5075e40-cccd-47a5-969d-d9087a3b1f81",
      traps: [
        {
          title: "Bigger rank number, better country",
          body: "Rank 73 is far better than rank 130. A larger number is a lower place.",
        },
      ],
    },
  ],
};
