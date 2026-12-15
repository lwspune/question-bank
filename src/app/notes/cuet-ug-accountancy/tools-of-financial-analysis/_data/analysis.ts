import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_TF_ANALYSIS_NOTE: SubtopicNote = {
  subtopicName: "Analysing Financial Statements",
  title: "Analysing Financial Statements",
  oneLineDefinition:
    "What financial statement analysis is, what it is for and where it falls short, and the tools used: comparative and common size statements, ratios and cash flow analysis.",
  whyItMatters:
    "This page has 7 questions, 6 of them EASY, from every year 2023 to 2026. Two are on the meaning and limits of analysis; five on the tools, most of them on horizontal and vertical analysis.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetatf-analysis",
      name: "Financial statement analysis and its limits",
      intuition:
        "Financial statements give figures; analysis turns them into judgements. By studying past and present positions, it helps owners, lenders and managers estimate what lies ahead.",
      definition:
        "- **Financial statement analysis** is a judgemental process that studies the current and past financial positions and results of a business, mainly to make the best possible estimates and predictions about its future.\n" +
        "- **Objectives:** judge profitability and solvency; judge the ability to meet obligations; compare with other years and other firms; give information to stakeholders such as investors, lenders and management.\n" +
        "- **Limitations:** the statements are historical and record past events; they ignore **qualitative** facts such as the quality of management; firms using different accounting methods are hard to compare; figures may be shaped by personal judgement and by **window dressing**; analysis gives signals, not decisions.",
      table: {
        columns: ["Users", "What they look for"],
        rows: [
          { cells: ["Investors", "Profitability and growth"] },
          { cells: ["Lenders", "Solvency and ability to repay"] },
          { cells: ["Management", "Efficiency and control"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two firms value inventory by different methods. Why does this limit comparing their statements?",
        steps: ["Different methods give different figures for the same facts."],
        answer: "Their figures are not prepared on the same basis, so they are not directly comparable",
      },
      practiceSet: [
        { prompt: "Is financial statement analysis purely arithmetic?", answer: "No, it is a judgemental process" },
        { prompt: "Name one qualitative factor the statements leave out.", answer: "The quality of management (or staff morale, reputation)" },
        { prompt: "Which user is most interested in solvency?", answer: "Lenders" },
      ],
      pyqExampleId: "a01c6bcb-9ee7-418d-9d24-77ad2950c27a",
      traps: [
        {
          title: "Analysis needs judgement",
          body: "The ratios and percentages are only a start; what they mean for the business has to be judged.",
        },
        {
          title: "Past data, future use",
          body: "The statements record the past, but the main purpose of analysing them is to estimate the future.",
        },
        {
          title: "Numbers miss qualities",
          body: "Management skill, staff relations and reputation do not appear in the statements, so analysis cannot capture them.",
        },
        {
          title: "Window dressing misleads",
          body: "Statements arranged to look better than the facts give a falsely good result when analysed.",
        },
        {
          title: "Signals, not decisions",
          body: "Analysis points to strengths and problems; the decisions still rest on people who weigh other facts too.",
        },
        {
          title: "Like with like",
          body: "Comparing firms is fair only when they follow the same accounting policies and periods.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetatf-tools",
      name: "Tools of analysis",
      intuition:
        "Statements can be compared across years, or each item can be compared with a total of its own year. Each tool looks at the same figures from a different side.",
      definition:
        "- **Comparative statements** put the figures of two or more years side by side, with the absolute and percentage change in each item.\n" +
        "- **Common size statements** show each item as a percentage of a common base in the same year: **vertical analysis**.\n" +
        "- In a common size Statement of Profit and Loss the base is **revenue from operations**; in a common size Balance Sheet it is **total assets** (or total equity and liabilities).\n" +
        "- Common size statements help in **intra-firm** comparison over years and **inter-firm** comparison.\n" +
        "- **Trend analysis** uses the data of past years: each year's figure is shown as a percentage of a **base year**, so the percentage change in selected items over time can be seen.\n" +
        "- **Ratio analysis** relates one item to another; **cash flow analysis** studies the movement of cash.",
      table: {
        columns: ["Tool", "What it compares"],
        rows: [
          { cells: ["Comparative statements", "The same items in two or more years, side by side"] },
          { cells: ["Common size statements (vertical analysis)", "Each item with a total of the same year"] },
          { cells: ["Trend analysis", "Each year's figure with a base year"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a common size Balance Sheet, inventories are ₹45,000 and total assets ₹3,00,000. What percentage is shown for inventories?",
        steps: ["Each Balance Sheet item is a percentage of total assets."],
        answer: "15%",
      },
      practiceSet: [
        { prompt: "Which tool is called vertical analysis?", answer: "Common size statements" },
        { prompt: "What is the base of a common size Statement of Profit and Loss?", answer: "Revenue from operations" },
        { prompt: "Can common size statements be used to compare two different firms?", answer: "Yes" },
      ],
      pyqExampleId: "b2f6fdb2-069c-4e76-91de-116224f3a031",
      traps: [
        {
          title: "Trend needs a base year",
          body: "In trend analysis every year's figure is a percentage of the base year's figure, not of the year before.",
        },
        {
          title: "Trend needs several years",
          body: "A trend shows only over a run of years; two years give a comparison, not a trend.",
        },
        {
          title: "The base depends on the statement",
          body: "Profit and Loss items are a percentage of revenue from operations; Balance Sheet items a percentage of total assets.",
        },
        {
          title: "Both changes are shown",
          body: "A comparative statement shows the absolute change in rupees as well as the percentage change.",
        },
        {
          title: "Ratios relate two items",
          body: "Ratio analysis does not restate a whole statement; it relates one figure to another.",
        },
        {
          title: "Common size works across firms",
          body: "Because each item is a percentage, common size statements let firms of very different sizes be compared.",
        },
      ],
    },
  ],
};
