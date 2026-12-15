import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_CO_PROCESS_NOTE: SubtopicNote = {
  subtopicName: "Controlling Process and Techniques",
  title: "Controlling Process and Techniques",
  oneLineDefinition:
    "The five steps of controlling, critical point control and management by exception, and the traditional and modern techniques of control.",
  whyItMatters:
    "This page has 6 questions from every year 2023 to 2026, 5 EASY and 1 MODERATE. Two ask the order of the controlling steps, and three are on techniques.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsco-steps",
      name: "The controlling process",
      intuition:
        "Controlling is a loop: decide what good performance looks like, see what actually happened, find the gap, find why, and fix it.",
      definition:
        "- **1. Setting performance standards:** standards are the benchmarks against which performance is measured; they can be **quantitative** (cost, units, time) or **qualitative** (goodwill, morale).\n" +
        "- **2. Measurement of actual performance:** performance is measured in the same units as the standards.\n" +
        "- **3. Comparing actual performance with standards:** this shows any **deviation**.\n" +
        "- **4. Analysing deviations:** finding the deviations that matter and their causes.\n" +
        "- **5. Taking corrective action:** putting the situation right, for example by training workers or revising the standards.\n" +
        "- **Standards by functional area:** marketing uses sales volume, sales expense and advertising expenditure; human resource management uses labour turnover, labour relations and absenteeism; production uses quantity, quality and cost; finance and accounting uses flow of capital, capital expenditure, inventories and liquidity.",
      table: {
        columns: ["Step", "Name"],
        rows: [
          { cells: ["1", "Setting performance standards"] },
          { cells: ["2", "Measuring actual performance"] },
          { cells: ["3", "Comparing with standards"] },
          { cells: ["4", "Analysing deviations"] },
          { cells: ["5", "Taking corrective action"] },
        ],
      },
      selfCheckExample: {
        prompt: "A manager finds that output fell short of the standard because a machine kept breaking down, and arranges for its repair. Which step is the repair?",
        steps: ["The cause is known; the problem is now being put right."],
        answer: "Taking corrective action",
      },
      practiceSet: [
        { prompt: "Which step of controlling reveals the deviation?", answer: "Comparing actual performance with standards" },
        { prompt: "Name one qualitative standard.", answer: "Goodwill or employee morale" },
        { prompt: "Which functional area is judged by labour turnover and absenteeism?", answer: "Human resource management" },
      ],
      pyqExampleId: "04cbef06-c886-46f5-9741-50fac7d54080",
      traps: [
        {
          title: "Standards can be qualitative",
          body: "Not every standard is a number; goodwill and morale are qualitative standards, though harder to measure.",
        },
        {
          title: "Same units as the standard",
          body: "Performance must be measured in the same units as the standard, or the two cannot be compared.",
        },
        {
          title: "Corrective action may change the standard",
          body: "If the standard itself was unrealistic, the corrective action is to revise the standard, not to push the workers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsco-techniques",
      name: "Critical point control and techniques of control",
      intuition:
        "A manager cannot watch everything, so control focuses on what matters most and on what goes badly wrong. Techniques of control range from simple observation to modern analysis of returns.",
      definition:
        "- **Critical point control:** attention is focused on **key result areas** that are critical to success, since a small change there matters more than a big change elsewhere.\n" +
        "- **Management by exception:** only **significant deviations** beyond the permissible limit are brought to the notice of management; small ones are handled lower down.\n" +
        "- **Traditional techniques:** personal observation, **statistical reports**, **breakeven analysis** and budgetary control. The **breakeven point** is the sales volume at which there is **no profit, no loss**.\n" +
        "- **Modern techniques:** **return on investment**, **ratio analysis**, **responsibility accounting**, **management audit**, and **PERT and CPM** (network techniques for planning and controlling the time and cost of a project).",
      table: {
        columns: ["Traditional", "Modern"],
        rows: [
          { cells: ["Personal observation", "Return on investment"] },
          { cells: ["Statistical reports", "Ratio analysis"] },
          { cells: ["Breakeven analysis", "Responsibility accounting"] },
          { cells: ["Budgetary control", "Management audit"] },
          { cells: ["", "PERT and CPM"] },
        ],
      },
      selfCheckExample: {
        prompt: "A store manager is told about a shortage in the till only when it exceeds the limit allowed for counting errors. Which principle of control is this?",
        steps: ["Only deviations beyond a set limit reach the manager."],
        answer: "Management by exception",
      },
      practiceSet: [
        { prompt: "Is budgetary control a traditional or a modern technique?", answer: "Traditional" },
        { prompt: "Which technique fixes responsibility for costs and revenues on each department?", answer: "Responsibility accounting" },
        { prompt: "What are the areas focused on under critical point control called?", answer: "Key result areas" },
      ],
      pyqExampleId: "67424a21-bbfd-4260-8339-73cbfb32268a",
      traps: [
        {
          title: "Critical point versus exception",
          body: "Critical point control picks the important areas to watch; management by exception picks the large deviations to report.",
        },
        {
          title: "Ratio analysis is modern",
          body: "Ratio analysis is a modern technique of control, even though ratios are an old accounting tool.",
        },
        {
          title: "PERT and CPM control time and cost",
          body: "PERT and CPM are used for projects, to plan and control the time and cost of each activity.",
        },
        {
          title: "Management audit checks the managers",
          body: "Management audit reviews how well management itself is working, not the firm's accounts.",
        },
      ],
    },
  ],
};
