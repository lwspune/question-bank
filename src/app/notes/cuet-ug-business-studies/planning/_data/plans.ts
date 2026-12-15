import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_PL_PLANS_NOTE: SubtopicNote = {
  subtopicName: "Types of Plans and Standing Plans",
  title: "Types of Plans and Standing Plans",
  oneLineDefinition:
    "The eight types of plans, from objectives and strategy to rules and budgets, and how single-use plans differ from standing plans.",
  whyItMatters:
    "This page has 8 questions from 2023, 2025 and 2026, 7 EASY and 1 MODERATE. Five of the 2023 questions came from one case, each asking you to name a type of plan from a line of it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetspl-goals",
      name: "Objectives, strategy, programme and budget",
      intuition:
        "Some plans state what is to be achieved, some say how to get there given the market, and some put a whole project or its figures on paper.",
      definition:
        "- **Objective:** the end result the organisation aims at, stated in **measurable** terms, such as a sales target or a rate of return.\n" +
        "- **Strategy:** a **comprehensive plan** for accomplishing objectives that takes the **business environment** into account; it decides long-term objectives, the course of action and the allocation of resources.\n" +
        "- **Programme:** a **detailed statement about a project** that outlines the objectives, policies, procedures, rules and budget, together with the **human and physical resources** required.\n" +
        "- **Budget:** a statement of expected results **expressed in numerical terms**: a plan that **quantifies future facts and figures**. It also works as a control device.",
      table: {
        columns: ["Plan", "What it states"],
        rows: [
          { cells: ["Objective", "The measurable end result"] },
          { cells: ["Strategy", "The overall plan, shaped by the environment"] },
          { cells: ["Programme", "A whole project with its resources"] },
          { cells: ["Budget", "Expected results in numbers"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company estimates next year's sales at ₹50 lakh and its expenses at ₹42 lakh. Which type of plan is this?",
        steps: ["The plan puts expected results in numbers."],
        answer: "A budget",
      },
      practiceSet: [
        { prompt: "Which plan takes the business environment into account?", answer: "Strategy" },
        { prompt: "Which plan lists a project's human and physical resources?", answer: "Programme" },
        { prompt: "Besides being a plan, what else is a budget used for?", answer: "As a control device" },
      ],
      pyqExampleId: "20e3179d-12f9-408c-b28a-6f4b3487d1c9",
      traps: [
        {
          title: "Strategy looks outward",
          body: "A strategy is shaped by the business environment, such as competition, laws and pollution concerns, not just by the firm's own wishes.",
        },
        {
          title: "A budget is a plan in numbers",
          body: "A budget is not merely a record of past figures; it states expected future results in numbers.",
        },
        {
          title: "A budget also controls",
          body: "Because it fixes figures in advance, a budget later serves as the yardstick for controlling.",
        },
        {
          title: "Strategy has three parts",
          body: "A strategy decides long-term objectives, the course of action and how resources will be allocated.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetspl-standing",
      name: "Policy, procedure, method and rule",
      intuition:
        "Some plans are made once and used again and again for routine matters. They range from broad guides to thinking down to rules that leave no choice at all.",
      definition:
        "- **Single-use plans** are made for a one-time event or project: **programmes, budgets and projects**. **Standing plans** are made once and used repeatedly, modified from time to time: **policies, procedures, methods and rules**.\n" +
        "- **Policy:** a general statement that **guides thinking** and sets the **broad parameters** within which a manager may function, such as a recruitment policy.\n" +
        "- **Procedure:** routine steps on **how to carry out an activity**, in **chronological order**; it sets out the exact manner in which a particular activity is to be done.\n" +
        "- **Method:** a standing plan for carrying out a task, chosen to suit the task.\n" +
        "- **Rule:** a **specific statement** of what is to be done or not done, allowing **no flexibility or discretion**, such as \"no smoking\".",
      table: {
        columns: ["Standing plan", "Room for judgement"],
        rows: [
          { cells: ["Policy", "Wide: a broad guide"] },
          { cells: ["Procedure", "Little: fixed steps in order"] },
          { cells: ["Rule", "None"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company states that it will fill senior posts by promotion from within wherever possible. Which type of plan is this?",
        steps: ["It guides managers' thinking but leaves them room to decide."],
        answer: "A policy",
      },
      practiceSet: [
        { prompt: "Is a rule flexible?", answer: "No, it allows no flexibility or discretion" },
        { prompt: "Name two single-use plans.", answer: "Any two of: programme, budget, project" },
        { prompt: "In what order are the steps of a procedure set out?", answer: "In chronological order" },
      ],
      pyqExampleId: "0330532d-ccef-4535-b219-734806af135c",
      traps: [
        {
          title: "Policy guides, rule commands",
          body: "A policy leaves managers room to use judgement; a rule leaves none.",
        },
        {
          title: "Standing does not mean never changed",
          body: "A standing plan is made once and used again and again, but it is modified from time to time as needs change.",
        },
        {
          title: "Budgets are single-use",
          body: "A budget is made for one period and then replaced, so it is a single-use plan, not a standing one.",
        },
        {
          title: "Rules carry a penalty",
          body: "Because a rule allows no discretion, breaking it usually brings a penalty, which is not true of a policy.",
        },
      ],
    },
  ],
};
