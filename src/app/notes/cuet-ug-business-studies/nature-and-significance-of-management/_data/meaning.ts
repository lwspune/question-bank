import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_NM_MEANING_NOTE: SubtopicNote = {
  subtopicName: "What Management Is",
  title: "What Management Is",
  oneLineDefinition:
    "Management as a process of getting things done effectively and efficiently, its features and importance, its objectives, and whether it is a science, an art or a profession.",
  whyItMatters:
    "This page has 8 questions, 7 of them EASY, from 2024, 2025 and 2026. Four are on the meaning, features and importance of management, one on its objectives, and three on management as science, art and profession.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsnm-features",
      name: "Meaning, features and importance",
      intuition:
        "Every organisation, from a school to a factory, has goals and people working towards them. Management is what keeps their work pointed at those goals without waste.",
      definition:
        "- **Management** is the process of getting things done with the aim of achieving goals **effectively** and **efficiently**.\n" +
        "- **Effectiveness** is doing the right task, completing activities and achieving goals: it is about the end result.\n" +
        "- **Efficiency** is doing the task correctly at the least cost: it is about the use of resources.\n" +
        "- **Features:** management is **goal oriented**; **all pervasive** (every kind and level of organisation); **multidimensional** (management of work, people and operations); **continuous**; a **group activity**; **dynamic** (it adapts to a changing environment); **intangible** (seen only in its results).\n" +
        "- **Importance:** it helps in achieving group goals; increases efficiency (lower costs, higher productivity); creates a dynamic organisation; helps achieve personal objectives; helps in the development of society.",
      table: {
        columns: ["Feature", "Meaning"],
        rows: [
          { cells: ["Goal oriented", "Every activity is aimed at the organisation's end result"] },
          { cells: ["All pervasive", "Found in every kind of organisation and at every level"] },
          { cells: ["Multidimensional", "Covers work, people and operations"] },
          { cells: ["Continuous", "A never-ending series of functions"] },
          { cells: ["Dynamic", "Adapts the organisation to its changing environment"] },
          { cells: ["Intangible", "Not seen, but felt in its results"] },
        ],
      },
      selfCheckExample: {
        prompt: "A school, a hospital and a cricket team all need managing. Which feature of management does this show?",
        steps: ["Ask how widely management is found."],
        answer: "Management is all pervasive",
      },
      practiceSet: [
        { prompt: "Finishing a task on time, whatever the cost, shows effectiveness or efficiency?", answer: "Effectiveness" },
        { prompt: "Name the three dimensions of management.", answer: "Management of work, of people and of operations" },
        { prompt: "Management helps employees meet their own needs. Which point of importance is this?", answer: "It helps in achieving personal objectives" },
      ],
      pyqExampleId: "70d0c8c6-d9f8-466e-9dfb-fec9255421ca",
      traps: [
        {
          title: "Effective is not efficient",
          body: "A task finished on time at a huge cost is effective but not efficient. Management aims at both.",
        },
        {
          title: "Management is a group activity",
          body: "An organisation is a group of people with different needs, and management works through all of them, not through one person.",
        },
        {
          title: "Multidimensional means three areas",
          body: "The dimensions are work, people and operations; they are not the levels of management.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsnm-objectives",
      name: "Objectives of management",
      intuition:
        "A business serves three sets of people at once: itself, the society around it, and the people who work in it. Management has objectives for each.",
      definition:
        "- **Organisational objectives:** **survival**, **profit** and **growth** of the business.\n" +
        "- **Social objectives:** creating benefit for society: using environment-friendly methods of production, giving employment, especially to the disadvantaged, and providing basic amenities.\n" +
        "- **Personal objectives:** meeting the needs of employees: competitive salaries and good working conditions, and recognition among peers.",
      table: {
        columns: ["Objective", "For whom", "Examples"],
        rows: [
          { cells: ["Organisational", "The business", "Survival, profit, growth"] },
          { cells: ["Social", "Society", "Clean production, jobs, amenities"] },
          { cells: ["Personal", "Employees", "Fair pay, recognition"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company opens a second factory to enlarge its market share. Which objective is it pursuing?",
        steps: ["The benefit goes to the business itself."],
        answer: "An organisational objective (growth)",
      },
      practiceSet: [
        { prompt: "Name the three organisational objectives.", answer: "Survival, profit and growth" },
        { prompt: "A firm gives its staff a pay rise and an award scheme. Which objective?", answer: "Personal objectives" },
        { prompt: "Which objective is the most basic for any business?", answer: "Survival" },
      ],
      pyqExampleId: "6fb30a03-daec-489b-85bd-63598de7e021",
      traps: [
        {
          title: "Growth is organisational",
          body: "Growth is one of the three organisational objectives, alongside survival and profit; it is not a separate kind of objective.",
        },
        {
          title: "Personal means the employees'",
          body: "Personal objectives are those of the people working in the organisation, not of the owners alone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsnm-nature",
      name: "Management as science, art and profession",
      intuition:
        "Management has principles that can be studied, like a science, but using them well takes personal skill, like an art. Whether it is a profession like law or medicine is a closer question.",
      definition:
        "- **Science:** a systematic body of knowledge, principles based on experiment, universal validity. Management's principles are not as exact as those of physics, so it is an **inexact science**.\n" +
        "- **Art:** existence of theoretical knowledge, personalised application, based on practice and creativity. Every manager applies the same principles in an individual way.\n" +
        "- So management is **both a science and an art**.\n" +
        "- **Profession:** a well-defined body of knowledge, restricted entry by examination or degree, a professional association, an ethical code, and a service motive.\n" +
        "- Management meets some of these tests but not all, so it is not a full profession in the way medicine or law is.",
      table: {
        columns: ["Test", "Features"],
        rows: [
          { cells: ["Science", "Systematic knowledge, experiment, universal validity"] },
          { cells: ["Art", "Theoretical knowledge, personal application, practice and creativity"] },
          { cells: ["Profession", "Body of knowledge, restricted entry, association, ethical code, service motive"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two managers read the same book of principles but handle their teams in very different ways. Which side of management does this show?",
        steps: ["The difference lies in how each applies the knowledge."],
        answer: "Management as an art (personalised application)",
      },
      practiceSet: [
        { prompt: "Is management an exact or an inexact science?", answer: "An inexact science" },
        { prompt: "Is existence of theoretical knowledge a feature of art or of profession?", answer: "Art" },
        { prompt: "Name two features of a profession.", answer: "Any two of: well-defined body of knowledge, restricted entry, professional association, ethical code, service motive" },
      ],
      pyqExampleId: "f7d2b193-c488-40bb-92de-9c83f04aac09",
      traps: [
        {
          title: "An inexact science",
          body: "Management's principles deal with people, so their results are not as predictable as the laws of physics.",
        },
        {
          title: "Theory belongs to art too",
          body: "Existence of theoretical knowledge is listed as a feature of art, not of a profession.",
        },
      ],
    },
  ],
};
