import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IE_POVERTY_NOTE: SubtopicNote = {
  subtopicName: "Poverty: Measures, Lines and Estimates",
  title: "Poverty: Measures, Lines and Estimates",
  oneLineDefinition:
    "Absolute and relative poverty, the head count, the poverty gap and multidimensional poverty, and how India's committees from Ojha to Tendulkar and Rangarajan drew the line and counted the poor.",
  whyItMatters:
    "Twenty-one questions in the bank: nine on the kinds and measures of poverty, twelve on poverty lines, estimates and causes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsiepo-measures",
      name: "Kinds and measures of poverty",
      intuition: "The head count says how many are poor; the poverty gap (दारिद्र्य तफावत) says how far below the line they are.",
      definition:
        "- **Absolute poverty** (निरपेक्ष दारिद्र्य): lacking the minimum income for life's minimum needs. **Relative poverty** (सापेक्ष दारिद्र्य): the lower group when two income groups are compared.\n" +
        "- The **poverty gap** is a better measure than the head count because it shows the **total income shortfall**; **Datt and Ravallion** use it to show how much income would end poverty. The **total poverty gap** is the income needed to lift everyone up to the line.\n" +
        "- **Multidimensional poverty**: a household is poor at a deprivation score of **33.3 per cent** or more, and **vulnerable** between **20 and 33.3 per cent**.\n" +
        "- Excessive income inequality is **asymmetry**: a handful hold unlimited money.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Deprivation score that makes a household multidimensionally poor", "33.3% or more"], pyqExampleId: "6e50bc36-699e-4240-a6f0-26eff5b26f9c" },
          { cells: ["Datt and Ravallion: why the Poverty Gap Index", "To show the income needed to end poverty"], pyqExampleId: "d00bb0f4-9d2d-4fe1-a4f8-4b4f31bd0b86" },
          { cells: ["Why the poverty gap beats the head count", "It shows the total income shortfall"], pyqExampleId: "a51d5bbc-80ea-474f-b7c9-3ebf71b4d3d9" },
          { cells: ["Score at which a household is vulnerable", "Above 20% but below 33.3%"], pyqExampleId: "f1d5e4b5-6e06-4bc3-b7d6-a79f6a3ef435" },
          { cells: ["The Total Poverty Gap measures", "Income needed to raise everyone to the line"], pyqExampleId: "5565fdd6-62b4-4479-a668-11728e4f50ac" },
          { cells: ["'Absence of minimum income for minimum needs'", "Absolute poverty"], pyqExampleId: "52c82243-a66e-4d69-a4da-ba1adc731a70" },
          { cells: ["What relative poverty depends on", "Comparing two income groups"], pyqExampleId: "fd6000fb-f10e-409e-aa38-2967701c399b" },
          { cells: ["Extreme concentration of income in a few hands", "Asymmetry"], pyqExampleId: "85fb5cb0-e711-4ab6-b489-a79479875238" },
        ],
      },
      pyqExampleId: "a51d5bbc-80ea-474f-b7c9-3ebf71b4d3d9",
      selfCheckExample: {
        prompt: "Why is the poverty gap a better measure than the head count ratio?",
        steps: ["The head count only counts people under the line.", "It cannot tell how far below the line they are."],
        answer: "Because it shows the total income shortfall that must be made up to remove poverty.",
      },
      practiceSet: [{ prompt: "Between what deprivation scores is a household 'vulnerable' to multidimensional poverty?", answer: "Above 20 per cent and below 33.3 per cent" }],
      traps: [
        {
          title: "Relative means comparison",
          body: "Calorie needs and basic needs describe **absolute** poverty; **relative** poverty is only about comparing groups.",
        },
        {
          title: "Two thresholds",
          body: "**33.3 per cent** makes a household poor; **20 per cent** makes it vulnerable.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsiepo-estimates",
      name: "Poverty lines, estimates and causes",
      intuition: "Each committee changed what the poverty line (दारिद्र्य रेषा) was built on: spending, calories, or a basket of needs.",
      definition:
        "- **P. D. Ojha** (1960-61): per capita **monthly consumption expenditure**. Planning Commission estimates showed poverty concentrated in major states, urban poverty falling faster, and it accepted the **Lakdawala** method.\n" +
        "- **Tendulkar** (Expert Group, 2009): included spending on **education and health**; deprivation covers food, shelter, clothing, health and education. Poor in **2004-05**: **41.8 per cent rural**, **25.7 per cent urban**.\n" +
        "- **Rangarajan** (2014): **₹47 a day urban**, **₹32 rural** for 2011-12.\n" +
        "- Causes: dependence on **agriculture** and too few **manufacturing** jobs; **inflation** and low saving add to it. Anti-poverty plans need both **self-employment and wage employment**.\n" +
        "- The **trickle-down theory** is questioned by India's experience of fast growth after 2005.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Correct per Tendulkar: calories; poverty = hunger; basket changed; education and health", "Only the last"], pyqExampleId: "05fa5e92-2b88-46c6-bf13-6ea84c9ee813" },
          { cells: ["Planning Commission estimates: four statements", "All correct"], pyqExampleId: "757f20cc-248a-464c-9013-f9376fd35544" },
          { cells: ["Basis of the P. D. Ojha poverty line", "Per capita monthly consumption expenditure"], pyqExampleId: "793aaae8-4046-4641-85a7-4ab32e12ea27" },
          { cells: ["Rangarajan line, urban and rural, 2011-12", "₹47 and ₹32 a day"], pyqExampleId: "92196d94-4c7a-4972-bc6c-2e70b3fed104" },
          { cells: ["Tendulkar's basic needs: food, shelter, clothing, health, education", "All five"], pyqExampleId: "56ab1941-4162-4e47-80dc-41ce2253fff5" },
          { cells: ["Tendulkar estimate, rural and urban poor, 2004-05", "41.8% and 25.7%"], pyqExampleId: "387046cb-a493-4098-902d-d871e7636d5d" },
          { cells: ["Not responsible for poverty", "Government spending and deficit financing"], pyqExampleId: "5002ce43-b505-497e-a576-469252eb329d" },
          { cells: ["Why combine self-employment and wage employment", "All four reasons"], pyqExampleId: "a539ad40-01b5-4a72-b078-e234d013cc94" },
          { cells: ["Reasons poverty persists after 70 years", "Farm dependence and few factory jobs"], pyqExampleId: "b24af6fc-f7cf-4bec-aee4-7de2e5b01cc3" },
          { cells: ["Trickle-down applies precisely; fast growth questions it", "Only the second"], pyqExampleId: "75684a7e-ed0c-4418-be1e-7bf73cf2aca3" },
        ],
      },
      pyqExampleId: "387046cb-a493-4098-902d-d871e7636d5d",
      selfCheckExample: {
        prompt: "What did the Tendulkar Committee add to the poverty basket?",
        steps: ["It moved away from a pure calorie norm.", "It counted private spending on two services."],
        answer: "Spending on education and health.",
      },
      practiceSet: [{ prompt: "What was the Rangarajan poverty line for urban areas in 2011-12?", answer: "₹47 per person a day" }],
      traps: [
        {
          title: "Urban first here",
          body: "This question puts **urban first**: ₹47 and ₹32. Read which area the blank asks for.",
        },
        {
          title: "Poverty is not hunger",
          body: "Tendulkar treated poverty as wider than hunger; 'poverty and hunger are the same' is false.",
        },
      ],
    },
  ],
};
