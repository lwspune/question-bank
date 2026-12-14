import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_POVERTY_NOTE: SubtopicNote = {
  subtopicName: "Poverty and Human Development",
  title: "Poverty and Human Development",
  oneLineDefinition:
    "How India draws its poverty line and who drew it (Tendulkar, Rangarajan, the Planning Commission), and how inequality, multidimensional poverty and human development are measured.",
  whyItMatters:
    "Twenty-four questions in the bank: thirteen on poverty lines and the committees behind them, eleven on inequality, multidimensional poverty and human development.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiepo-line",
      name: "The poverty line and its committees",
      intuition: "Poverty (दारिद्र्य) is counted against a poverty line (दारिद्र्य रेषा); learn each committee with its percentage and its rupee figure.",
      definition:
        "- The **Planning Commission** was the nodal agency for poverty estimates, using NSS consumption data; the old calorie norm was **2,400 kcal** rural and 2,100 urban.\n" +
        "- **Tendulkar Committee** (2009): moved away from the calorie anchor, used different reference periods, included private spending on **health and education**; **21.9 per cent** poor in 2011-12.\n" +
        "- Planning Commission line for 2011-12: **₹816** a month rural, **₹1,000** urban.\n" +
        "- **Rangarajan Committee** (appointed 2011-12, reported 2014): **29.5 per cent** poor (rural 30.9, urban 26.4); line **₹32 a day rural, ₹47 urban**.\n" +
        "- Bihar ranked first in poverty in 2009-10 (Planning Commission press note, 2012). **Absolute** poverty can be eradicated; **relative** poverty compares income groups.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Nodal agency for estimating poverty", "Planning Commission"], pyqExampleId: "b61d4521-70eb-4a61-85da-e395afb15f78" },
          { cells: ["Tendulkar: no calorie anchor; different reference periods; health and education", "All three"], pyqExampleId: "1126fe73-d678-45ff-8884-8bf618968d75" },
          { cells: ["Rangarajan poverty line, 2011-12, rural and urban", "₹32 and ₹47 a day"], pyqExampleId: "4e5159f7-0cfa-42bc-9bc7-110dfa146d21" },
          { cells: ["Tendulkar estimate of the poor, 2011-12", "21.9%"], pyqExampleId: "63243697-9bfc-4940-aa93-8410d6e685e4" },
          { cells: ["Calories a rural Indian needs a day", "2,400"], pyqExampleId: "4f60018b-8042-467c-8f22-13aacfbd99ac" },
          { cells: ["Committee appointed in 2011-12 to re-examine poverty", "C. Rangarajan"], pyqExampleId: "89038290-10a4-42a4-8eec-5d97523e1154" },
          { cells: ["Planning Commission line for 2011-12", "₹816 rural and ₹1,000 urban a month"], pyqExampleId: "f1151dbf-5a6e-4ddc-a257-35e682ed394f" },
          { cells: ["State first in poverty in 2009-10", "Bihar"], pyqExampleId: "f80715ba-ca2a-444f-9faf-fba37c4825a9" },
          { cells: ["Who provided estimates of poverty in India", "Dandekar and Rath, Bardhan and Ahluwalia, Minhas and Ojha"], pyqExampleId: "10a4988b-7f42-4e4b-9328-74f7a8415834" },
          { cells: ["Rangarajan: 29.5% poor; rural 30.9%, urban 26.4%", "Both correct"], pyqExampleId: "d841e079-e990-407c-a3ec-687d6bbe8061" },
          { cells: ["Mahendra Dev and Ravi added expenditure on", "Health and education"], pyqExampleId: "ec386773-1978-47c6-978d-5491325aad3c" },
          { cells: ["Committees that defined the poverty line", "Tendulkar and Rangarajan"], pyqExampleId: "6d141f49-06d7-4bfa-a50c-4bff3ce2ff63" },
          { cells: ["Absolute poverty can end; relative poverty compares; poverty does not harm environment", "First and second"], pyqExampleId: "6d6cd32e-f86f-4b11-bd6a-7f5a8fcad78b" },
        ],
      },
      pyqExampleId: "d841e079-e990-407c-a3ec-687d6bbe8061",
      selfCheckExample: {
        prompt: "What poverty line did the Rangarajan Committee set for 2011-12?",
        steps: ["It is stated per person per day.", "Urban is higher than rural."],
        answer: "₹32 a day in rural areas and ₹47 a day in urban areas.",
      },
      practiceSet: [{ prompt: "What share of Indians were poor in 2011-12 by the Tendulkar method?", answer: "21.9 per cent" }],
      traps: [
        {
          title: "Two committees, two numbers",
          body: "**Tendulkar** gives 21.9 per cent for 2011-12; **Rangarajan** gives 29.5 per cent for the same year.",
        },
        {
          title: "Rural first, the smaller figure",
          body: "In ₹32 and ₹47 the smaller number is **rural**; an option that swaps them is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiepo-hd",
      name: "Inequality, multidimensional poverty and human development",
      intuition: "Income is one measure; multidimensional poverty (बहुआयामी दारिद्र्य) and the HDI look at health, education and living standards too.",
      definition:
        "- The **Multidimensional Poverty Index** was introduced by the **Human Development Report 2010**, replacing the Human Poverty Index. Dimensions: **health, education, living standards** (not income). A household is poor at a deprivation score of **33.33 per cent** or more.\n" +
        "- Since 2010 the **HDI** is the **geometric mean** of its dimension indices. Literacy is a **human resource development** indicator.\n" +
        "- **Gender Parity Index**: female gross enrolment ratio divided by male gross enrolment ratio.\n" +
        "- **Universal Basic Income**: universality, unconditionality and agency. **Oxfam 2018**: the richest 1 per cent got **73 per cent** of the wealth created. Piketty's 'Capital' (2013) is about rising inequality in the **developed** world.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Components of Universal Basic Income", "Universality, unconditionality, agency"], pyqExampleId: "23ba5267-7662-4d51-a514-1304badb7c7d" },
          { cells: ["Deprivation score that makes a household multidimensionally poor", "33.33% or more"], pyqExampleId: "39834b4f-0b70-4af7-ad3a-95d8e57ac320" },
          { cells: ["What Piketty's 'Capital' (2013) analyses", "Rising inequality in the developed world"], pyqExampleId: "50b70348-006a-4935-9ba5-988a68f867b3" },
          { cells: ["Literacy as an indicator of development", "Human resource development"], pyqExampleId: "92c174c6-7e77-4cf2-b3db-ff0a2372524f" },
          { cells: ["Oxfam 2018: share going to the richest 1%", "73%"], pyqExampleId: "0260b61f-cd02-48b2-b82c-bc5b6729a88d" },
          { cells: ["Three dimensions of the MPI", "Health, education, living standards"], pyqExampleId: "041e3ab0-6337-4110-ac6a-21fc172c5284" },
          { cells: ["Introduced the MPI to replace the Human Poverty Index", "Human Development Report 2010"], pyqExampleId: "68ba15ea-cf1b-4a43-90b1-9f45f59e4192" },
          { cells: ["HDI since 2010: mean of the indices", "Geometric mean"], pyqExampleId: "6d3d48d8-f724-429d-9e15-03f90deb2a12" },
          { cells: ["Rajasthan, Kerala, West Bengal, Bihar by human development", "a-i, b-ii, c-iii, d-iv"], pyqExampleId: "d64ffcac-134b-402a-9f4f-d10cfd4d334b" },
          { cells: ["Gender Parity Index in education", "Female GER divided by male GER"], pyqExampleId: "9f8a6823-8871-418e-89c6-d5724c8dfa03" },
        ],
      },
      pyqExampleId: "041e3ab0-6337-4110-ac6a-21fc172c5284",
      selfCheckExample: {
        prompt: "Which dimension is not part of the Multidimensional Poverty Index: health, income, education or living standards?",
        steps: ["The MPI was built to look beyond money.", "It mirrors the HDI's non-income dimensions."],
        answer: "Income.",
      },
      practiceSet: [{ prompt: "Which report introduced the Multidimensional Poverty Index?", answer: "The Human Development Report 2010" }],
      traps: [
        {
          title: "No income in the MPI",
          body: "The MPI's three dimensions are **health, education and living standards**; income is the decoy.",
        },
        {
          title: "Geometric, not arithmetic",
          body: "Since 2010 the **HDI** is a **geometric** mean, so a weak dimension cannot be hidden by a strong one.",
        },
      ],
    },
  ],
};
