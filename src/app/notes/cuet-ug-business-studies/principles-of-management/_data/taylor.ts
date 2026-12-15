import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_PM_TAYLOR_NOTE: SubtopicNote = {
  subtopicName: "Taylor's Principles and Techniques",
  title: "Taylor's Principles and Techniques",
  oneLineDefinition:
    "F.W. Taylor's scientific management: its four principles and its techniques, from functional foremanship to the differential piece wage system.",
  whyItMatters:
    "This page has 7 questions, all EASY, from every year 2023 to 2026. Two are on Taylor's principles and five on his techniques of scientific management.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetspm-principles",
      name: "Taylor's principles of scientific management",
      intuition:
        "F.W. Taylor, an American engineer, studied work on the shop floor and argued that every job has one best way of doing it, found by study rather than by habit.",
      definition:
        "- **Scientific management** means knowing exactly what you want people to do, and seeing that they do it in the best and cheapest way.\n" +
        "- **Science, not rule of thumb:** replace habit and guesswork with methods found by scientific inquiry.\n" +
        "- **Harmony, not discord:** management and workers should see each other as partners, not as rivals; this needs a **mental revolution** in both.\n" +
        "- **Cooperation, not individualism:** management and workers should work together, with management rewarding workers' suggestions.\n" +
        "- **Development of each and every person to his or her greatest efficiency and prosperity:** scientific selection and training of workers.",
      table: {
        columns: ["Principle", "Replaces"],
        rows: [
          { cells: ["Science, not rule of thumb", "Guesswork and habit"] },
          { cells: ["Harmony, not discord", "Conflict between management and workers"] },
          { cells: ["Cooperation, not individualism", "Each side going its own way"] },
          { cells: ["Development of each person", "Untrained workers in the wrong jobs"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company selects workers by tests and trains them so each can work at his or her best. Which of Taylor's principles is this?",
        steps: ["The focus is on each worker's growth."],
        answer: "Development of each and every person to his or her greatest efficiency and prosperity",
      },
      practiceSet: [
        { prompt: "What did Taylor call the change of attitude needed in management and workers?", answer: "A mental revolution" },
        { prompt: "Which principle replaces guesswork with study?", answer: "Science, not rule of thumb" },
        { prompt: "At which level did Taylor study work: top management or the shop floor?", answer: "The shop floor" },
      ],
      pyqExampleId: "7ad677f8-6590-443a-a960-3561b672925e",
      traps: [
        {
          title: "Taylor and Fayol differ in focus",
          body: "Taylor worked from the shop floor up, on workers' efficiency; Fayol from the top down, on the whole organisation.",
        },
        {
          title: "Scientific selection, then training",
          body: "Developing each person starts with choosing workers for jobs that suit them, and then training them.",
        },
        {
          title: "A change of attitude",
          body: "Taylor's mental revolution asks both management and workers to change their attitude, not workers alone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetspm-techniques",
      name: "Techniques of scientific management",
      intuition:
        "Taylor's principles become practice through techniques: ways of studying each job, setting standards for it, and paying for performance.",
      definition:
        "- **Functional foremanship:** the single foreman is replaced by **eight** foremen, four in the planning department and four on the production side, each in charge of one aspect of the work.\n" +
        "- **Standardisation and simplification of work:** standardisation sets standards for every business activity: process, raw material, time, product, machinery, methods and working conditions. Simplification removes unnecessary varieties, sizes and dimensions.\n" +
        "- **Method study:** finds the one best way of doing a job, to minimise cost and maximise quality and customer satisfaction.\n" +
        "- **Motion study:** studies movements such as lifting, putting objects, sitting and changing positions, to remove needless ones.\n" +
        "- **Time study:** fixes the standard time for a well-defined job.\n" +
        "- **Fatigue study:** fixes the amount and frequency of rest intervals.\n" +
        "- **Differential piece wage system:** workers who reach the standard output are paid at a higher rate per piece than those who do not.",
      table: {
        columns: ["Technique", "What it fixes"],
        rows: [
          { cells: ["Method study", "The best way to do a job"] },
          { cells: ["Motion study", "Which movements are needed"] },
          { cells: ["Time study", "The standard time for a job"] },
          { cells: ["Fatigue study", "Rest intervals"] },
          { cells: ["Differential piece wage", "Higher pay for meeting the standard"] },
        ],
      },
      selfCheckExample: {
        prompt: "A factory works out how long and how often workers on a heavy job should rest. Which technique is this?",
        steps: ["The study concerns rest intervals."],
        answer: "Fatigue study",
      },
      practiceSet: [
        { prompt: "How many foremen replace one under functional foremanship?", answer: "Eight" },
        { prompt: "Which technique fixes the standard time for a job?", answer: "Time study" },
        { prompt: "Is remuneration of employees one of Taylor's techniques?", answer: "No, it is one of Fayol's principles" },
      ],
      pyqExampleId: "763e9791-0f8b-43d0-92fa-1e28419a3a7c",
      traps: [
        {
          title: "Differential pay rewards the standard",
          body: "The differential piece wage system pays a higher rate to workers who reach the standard output, to reward efficiency.",
        },
        {
          title: "Fatigue study sets rest",
          body: "Fatigue study decides rest intervals; it does not fix the time a job should take, which is time study.",
        },
        {
          title: "Motion study removes movements",
          body: "Motion study looks at the body movements in a job and cuts out the unnecessary ones.",
        },
        {
          title: "Fayol's principles are not Taylor's techniques",
          body: "Lists of Taylor's techniques sometimes slip in one of Fayol's fourteen principles; keep the two lists apart.",
        },
      ],
    },
  ],
};
