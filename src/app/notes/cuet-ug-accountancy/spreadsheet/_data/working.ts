import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_SP_WORKING_NOTE: SubtopicNote = {
  subtopicName: "Working with a Spreadsheet",
  title: "Working with a Spreadsheet",
  oneLineDefinition:
    "Cells, ranges and the three kinds of cell reference, the arguments of financial functions, freezing a formula with Paste Special, and making a chart.",
  whyItMatters:
    "This page has 6 questions, 4 of them EASY and 4 from 2026. Two are on cells and references, two on financial functions and Paste Special, and two on charts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetasp-cells",
      name: "Cells, ranges and references",
      intuition:
        "A worksheet is a grid of cells, each named by its column letter and row number. Formulas point at cells, and how a reference behaves when the formula is copied decides whether the copy still points at the right place.",
      definition:
        "- A **cell** is where a row meets a column; its **address** is the column letter and row number, such as B4. The **active cell** is the one selected.\n" +
        "- The **formula bar** shows the contents of the active cell, including any formula behind the value.\n" +
        "- A **range** is a block of cells named by its upper-left and lower-right cells, such as A1:C5.\n" +
        "- A **relative reference** (A1), the default, changes to suit the new place when a formula is copied.\n" +
        "- An **absolute reference** ($A$1) stays fixed on one cell when copied.\n" +
        "- A **mixed reference** ($A1 or A$1) holds only the column or only the row constant.",
      table: {
        columns: ["Reference", "Written", "When copied"],
        rows: [
          { cells: ["Relative", "A1", "Both column and row change"] },
          { cells: ["Absolute", "$A$1", "Neither changes"] },
          { cells: ["Mixed", "$A1 or A$1", "Only the part without $ changes"] },
        ],
      },
      selfCheckExample: {
        prompt: "The formula =A2*B2 in C2 is copied to C3. What does it become?",
        steps: ["Both references are relative, so they move down one row."],
        answer: "=A3*B3",
      },
      practiceSet: [
        { prompt: "Which reference stays on the same cell when a formula is copied?", answer: "Absolute reference" },
        { prompt: "In $C7, which part is fixed?", answer: "The column C" },
        { prompt: "How is the block from A1 to D9 written as a range?", answer: "A1:D9" },
      ],
      pyqExampleId: "729faee9-96bd-4b59-b3e3-4751bf5a45dc",
      traps: [
        {
          title: "The $ fixes what follows it",
          body: "In $A1 the column is fixed and the row moves; in A$1 the row is fixed and the column moves.",
        },
        {
          title: "Relative is the default",
          body: "A reference typed without any $ sign is relative and will shift when the formula is copied.",
        },
        {
          title: "A range names two corners",
          body: "A range is written with its upper-left and lower-right cells joined by a colon, not by listing every cell.",
        },
        {
          title: "Fix the rate cell",
          body: "When many rows use one rate kept in a single cell, that cell needs an absolute reference, or the copies point at empty cells.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetasp-functions",
      name: "Financial functions and Paste Special",
      intuition:
        "Spreadsheets have ready-made functions for loans and investments, each taking a set of arguments. Paste Special lets a formula's answer be kept as a plain value.",
      definition:
        "- Financial functions such as **PMT**, **PV** and **FV** work on a loan or an investment, for example PMT(Rate, Nper, PV, FV, Type).\n" +
        "- **Rate** is the interest rate per period; **PV** is the present value (the loan amount); **FV** is the future value wanted at the end; **Type** says whether payments fall at the start (1) or end (0) of each period.\n" +
        "- **PMT** gives the payment per period; it shows as a negative number because it is money paid out.\n" +
        "- **Freezing a formula** with Paste Special replaces it with its result: select the cells with the formula; copy them (Home tab, Copy); open Paste, Paste Special; choose **Values** and click OK.",
      table: {
        columns: ["Function", "Gives"],
        rows: [
          { cells: ["PMT", "The payment per period"] },
          { cells: ["PV", "The present value"] },
          { cells: ["FV", "The future value"] },
        ],
      },
      selfCheckExample: {
        prompt: "A loan carries 12% interest a year and is repaid monthly. What Rate goes into PMT?",
        steps: ["Rate is per period, and each period is a month."],
        answer: "12% ÷ 12 = 1% a month",
      },
      practiceSet: [
        { prompt: "Which argument holds the loan amount?", answer: "PV" },
        { prompt: "In Paste Special, which option keeps only a formula's result?", answer: "Values" },
        { prompt: "Why does PMT show a negative figure?", answer: "It is a payment going out" },
      ],
      pyqExampleId: "3e000f3a-9844-4f38-88d6-18b80f4c4950",
      traps: [
        {
          title: "Rate per period",
          body: "For monthly payments, divide the yearly rate by 12; putting the yearly rate in gives a payment far too large.",
        },
        {
          title: "Copy before Paste Special",
          body: "Paste Special works on what has been copied, so the formula cells must be selected and copied first.",
        },
        {
          title: "Values stop updating",
          body: "Once a formula is pasted as a value, it no longer changes when the cells it used change.",
        },
        {
          title: "Type 1 means the start",
          body: "Type 1 puts each payment at the start of the period; leaving it out or giving 0 puts it at the end.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetasp-charts",
      name: "Charts",
      intuition:
        "A chart turns a table of numbers into a picture, so a trend or a share can be seen at once. It is built from data already on the worksheet.",
      definition:
        "- Steps in making a chart: **enter the data** with proper row and column titles; **create a basic chart** from the chart types offered; **change the layout or style**; **move or resize** it; **save** it.\n" +
        "- **Column** and **bar** charts compare amounts; a **line** chart shows a trend over time; a **pie** chart shows parts of a whole; a **scatter** chart shows how two variables move together.\n" +
        "- A chart has a **title**, a **legend** naming each data series, and labels for its values.\n" +
        "- A chart is linked to its data: change the numbers in the worksheet and the chart changes too.",
      table: {
        columns: ["Chart", "Best for"],
        rows: [
          { cells: ["Column or bar", "Comparing amounts"] },
          { cells: ["Line", "A trend over time"] },
          { cells: ["Pie", "Parts of a whole"] },
          { cells: ["Scatter", "Two variables together"] },
        ],
      },
      selfCheckExample: {
        prompt: "A firm wants to show what share of its expenses goes to each department. Which chart suits?",
        steps: ["The departments' shares make up one whole."],
        answer: "A pie chart",
      },
      practiceSet: [
        { prompt: "What must be done before a chart can be created?", answer: "Enter the data with row and column titles" },
        { prompt: "Which chart shows monthly sales rising over a year?", answer: "A line chart" },
        { prompt: "What names each data series on a chart?", answer: "The legend" },
      ],
      pyqExampleId: "92672330-6dbb-43e5-b251-3367749e0c1e",
      traps: [
        {
          title: "Data first",
          body: "A chart is made from worksheet data, so the data and its titles must be entered before the chart.",
        },
        {
          title: "Save comes last",
          body: "Style, layout, size and position are settled first; the finished chart is saved at the end.",
        },
        {
          title: "Pie for parts of a whole",
          body: "A pie chart shows shares of one total; it is the wrong choice for comparing changes over time.",
        },
        {
          title: "The chart follows the data",
          body: "Editing a figure in the worksheet changes the chart at once; there is no need to draw it again.",
        },
      ],
    },
  ],
};
