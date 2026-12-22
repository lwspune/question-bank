import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_PS_PROJECTS_NOTE: SubtopicNote = {
  subtopicName: "Project Work",
  title: "Project Work",
  oneLineDefinition:
    "Project work is learning by doing: students choose and plan a real task, carry it out through activity, discussion and investigation, and are assessed on the process and their understanding, not on cost or polish.",
  whyItMatters:
    "8 questions, from seven of the eight Paper II sittings (every one except 14 December 2024). The papers ask the steps of the project method and their order, what project work involves and builds, and how to assess a scrapbook or a wallpaper project.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xpspj-steps",
      name: "The project method and its steps",
      intuition:
        "A project is a real job done the way grown-ups do it: decide what you want to find, plan, do it, and then look back at how it went.",
      definition:
        "- The **project method** is learning by doing a purposeful task. It involves **activity, discussion and experiment** (trying things out, collecting data, testing ideas). **Narration** is a teacher-centred telling method and is not part of it.\n" +
        "- The steps run: provide a **situation**, **select** the project, **plan** it, **execute** the plan, **evaluate** it and **record** it. Resources, timelines, budget and division of work are decided in **planning**.\n" +
        "- For a project on a theme, students first **decide the objectives**, then **plan how to collect data**, then **find the specific sources**, and **present the findings** last.\n" +
        "- Project work lets students **go beyond the textbook**, and a **group project** builds collaboration. It is not homework meant to free class time for lectures.\n" +
        "- **Field work, project work and group activities** should form the basis of teaching social science, and projects linked with the **local community** build curiosity.\n" +
        "- Projects on authentic, real-world problems build **critical thinking**, along with content knowledge, creativity and teamwork.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["1. Situation", "The teacher sets up a situation that raises a real question"] },
          { cells: ["2. Selection", "Students choose the project"] },
          { cells: ["3. Planning", "Resources, timeline, budget and division of work are decided"] },
          { cells: ["4. Execution", "Students carry out the plan"] },
          { cells: ["5. Evaluation", "The work is judged against its aims"] },
          { cells: ["6. Recording", "Students write up what they did and found"] },
          {
            cells: ["Activity, discussion and experiment", "Part of the project method; narration is not"],
            pyqExampleId: "69f9a563-6c48-497e-9c1f-2163239e36d6",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["Fieldwork, projects and local community links", "Should form the basis of social science teaching"],
            pyqExampleId: "d330a282-dac1-43ea-9b81-a0a4e3e23743",
            noteAmber: "Paper II, 8 February 2026: both statements are true.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Students doing a project on 'Waste in our locality' have just finished collecting data from households. Which step of the project method comes next, after they finish carrying out their plan?",
        steps: [
          "Collecting the data is part of carrying out the plan, the execution step.",
          "After execution comes evaluation, then recording.",
        ],
        answer: "Evaluation",
      },
      practiceSet: [
        { prompt: "Is narration part of the project method?", answer: "No. It is a teacher-centred telling method." },
        { prompt: "In a project on a theme, what do students decide first?", answer: "The objectives" },
        { prompt: "Should project work be done only at home so that class time is left for lectures?", answer: "No. It is itself a learning process that needs guidance and discussion in school." },
        { prompt: "Name one skill a group project builds.", answer: "Collaboration (teamwork)" },
      ],
      pyqExampleId: "3c34c396-65c0-4a54-8de7-af904c500483",
      traps: [
        {
          title: "Presenting comes last",
          body: "In a sequence item, any order that starts with presenting the findings is wrong. Objectives come first.",
        },
        {
          title: "Not homework to save class time",
          body: "A statement that projects should be done at home to leave more time for teaching is false. The project is the teaching.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpspj-assess",
      name: "Assessing project work",
      intuition:
        "Judge what the child learnt and how she worked, never how much money went into the chart paper.",
      definition:
        "- A **scrapbook** (for example, pictures of the vegetation of different regions) is an effective way to learn. It is assessed on **content, relevance, organisation, understanding and creativity**, never on the **cost** of the materials, which would also be unfair to children from poorer homes.\n" +
        "- A **wallpaper project** is assessed at each stage: how students **select** the topic, how they **present** the subject matter, and how well they answer **follow-up questions after** the presentation.",
      table: {
        columns: ["Project", "Assess on", "Never on"],
        rows: [
          {
            cells: ["Scrapbook", "Content, relevance, organisation, understanding, creativity", "The cost of the materials"],
            pyqExampleId: "de7b02e1-0ebc-4fdf-93f5-4b129bbe8044",
            noteAmber: "Paper II, August 2023: the Assertion is true, the Reason false.",
          },
          { cells: ["Wallpaper project", "Selection of the topic, presentation, answers to follow-up questions", "Questions asked before there is anything to follow up"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher is marking clay models of a village made by her students. One model uses costly bought materials; another, made from waste, shows the village layout correctly and the child explains it well. Which deserves more credit?",
        steps: [
          "A project is judged on content, understanding and creativity.",
          "The cost of materials is never a criterion.",
        ],
        answer: "The model made from waste that shows the layout correctly and is well explained",
      },
      practiceSet: [
        { prompt: "Should a scrapbook be judged by the cost of its materials?", answer: "No. It is judged on content, relevance, organisation, understanding and creativity." },
        { prompt: "Is a scrapbook a good way to learn about the vegetation of different regions?", answer: "Yes. Collecting and arranging pictures is an engaging, hands-on way to learn." },
        { prompt: "Why are follow-up questions useful when assessing a project?", answer: "The answers show how deeply the student has understood the topic." },
        { prompt: "Why is judging projects by cost unfair?", answer: "It disadvantages children from poorer homes and says nothing about learning." },
      ],
      pyqExampleId: "3b67cd8c-e5a8-4e5d-bf37-6a7338804af4",
      traps: [
        {
          title: "Follow-up questions come after",
          body: "Follow-up questions are asked after the presentation, when there is something to follow up. 'Before the presentation' is the wrong statement.",
        },
        {
          title: "Cost is never a criterion",
          body: "Any Reason or option that assesses a scrapbook or model by the cost of its materials is false.",
        },
      ],
    },
  ],
};
