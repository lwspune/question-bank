import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_FV_QUESTIONNAIRE_NOTE: SubtopicNote = {
  subtopicName: "Questionnaire and Report Writing",
  title: "Questionnaire and Report Writing: Asking Well, Recording Well",
  oneLineDefinition:
    "A questionnaire is a set of planned questions prepared in school before a field visit to collect information from people at the place, and the field visit report is written afterwards from the observations noted.",
  whyItMatters:
    "Seven questions, five of them from board papers: a questionnaire for a sugar factory (2020) and for a factory (2024), matching 'field visit' with 'questionnaire' (2022 and 2025), and the questionnaire as the item to carry for collecting information (2024). The questionnaire is the field visit's own tool, so it is the board's favourite match and fill in the blank.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyfv-questionnaire",
      name: "Preparing a questionnaire",
      intuition:
        "If every student asks the Talathi whatever comes to mind, nobody gets the same facts. A questionnaire fixes the questions in advance, so the answers can be noted and compared.",
      definition:
        "**In the book's visit:** the students prepared a questionnaire **in school** and used it at the **Talathi office in Alibag**. Their questions covered:\n" +
        "- the types of crops and soil types\n" +
        "- the cultivation of fruits and other cash crops\n" +
        "- how land revenue is collected in the office\n" +
        "- the land under irrigation and watershed programmes\n" +
        "- the other occupations in the village\n\n" +
        "**How to write one in the exam:**\n" +
        "- Give it a title naming the place (\"Questionnaire for a visit to a sugar factory\").\n" +
        "- Write **eight to ten numbered questions**, short and clear, each asking one thing.\n" +
        "- Arrange them under headings: the place itself, what comes in, what goes on there, the people who work there, what goes out, problems.\n" +
        "- Ask questions that bring facts (\"How many workers are employed?\"), not just yes or no.",
      table: {
        columns: ["Heading", "Sample questions for a factory"],
        rows: [
          { cells: ["The place", "When was the factory established, and who owns it?"], pyqExampleId: "7877a108-4aa3-4a1d-b0d2-0682318493f2", noteAmber: "Board 2024 asked for a questionnaire for a factory; 2020 for a sugar factory." },
          { cells: ["Raw material", "Which raw materials are used, and from where do they come?"], pyqExampleId: "d9538319-36bb-4b71-be9b-8734ffdbe790" },
          { cells: ["Production", "What is produced here, and how much each day?"] },
          { cells: ["Workers", "How many workers are employed, and are they local?"] },
          { cells: ["Power and water", "What source of power is used, and where does the water come from?"] },
          { cells: ["Transport and market", "How do goods go out, and where are they sold?"] },
          { cells: ["Problems", "What difficulties does the factory face, and how is its waste disposed of?"] },
          { cells: ["The tool to carry", "A questionnaire, to collect information"], pyqExampleId: "b28cadba-9508-4d98-ba0e-09eea6fef512", noteAmber: "Board 2024 asked this as a fill in the blank." },
          { cells: ["Matched with 'Field visit'", "Sample questionnaire, or Questionnaire"], pyqExampleId: "54b29b0a-8b8b-4853-bf25-7fbc47f25b2c", noteAmber: "Board 2022 and 2025 asked this match." },
        ],
      },
      pyqExampleId: "b28cadba-9508-4d98-ba0e-09eea6fef512",
      selfCheckExample: {
        prompt: "Write four questions you would ask at a weather station on a field visit.",
        steps: [
          "Start with the place: its name and location.",
          "Then what is done there: the elements measured and the instruments used.",
          "Then what goes out: how the forecast reaches the people.",
        ],
        answer: "Where is this weather station located? Which weather elements are recorded here? Which instruments are used? How does the forecast reach the people?",
      },
      practiceSet: [
        { prompt: "At which office did the students in the book use their questionnaire?", answer: "The Talathi office at Alibag" },
        { prompt: "Name three things the students asked the Talathi about.", answer: "Any three: types of crops, soil types, fruits and other cash crops, how land revenue is collected, land under irrigation, watershed programmes, other occupations in the village" },
        { prompt: "Write two questions for a visit to a dairy, one about the place and one about the people who work there.", answer: "For example: When was this dairy started? How many people work here?" },
      ],
      traps: [
        {
          title: "Questionnaire, not tourist place",
          body: "In the match the columns, 'Field visit' goes with **questionnaire**. A tourist place is where you may go, but the questionnaire is the tool that belongs to a field visit.",
        },
        {
          title: "Three questions do not make a questionnaire",
          body: "A detailed answer wants **eight to ten** numbered questions about the place named. Questions that only allow yes or no, or that could be asked anywhere, earn little.",
        },
        {
          title: "Prepared before, not made up on the spot",
          body: "The book's students prepared the questionnaire **in school**, before the visit. Writing \"we will ask questions there\" misses the point of a questionnaire.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyfv-report",
      name: "Writing the field visit report",
      intuition:
        "The notes you scribble on the bus are raw material. The report turns them into an ordered account that someone who was not there can follow.",
      definition:
        "At the end of the book's visit, the students **discussed the important points to compile their field visit report**. A report is written from the observations noted in the notebook, under the **seven points** (relief, water bodies, vegetation, soil, agriculture, human settlement, settlement patterns).\n\n" +
        "**A report in the exam has these parts:**\n" +
        "- **Introduction:** the place, the date, who went, the means of transport and the aim.\n" +
        "- **Route:** the places on the way, in order.\n" +
        "- **Observations:** the seven points, place by place, with the changes you noticed.\n" +
        "- **Information collected:** what the questionnaire and the people told you; the occupations seen.\n" +
        "- **Photographs:** of physical features, vegetation, structures and landforms.\n" +
        "- **Conclusion:** what the visit taught about the region.",
      table: {
        columns: ["Stop on the book's route", "What a report would record"],
        rows: [
          { cells: ["Naldurg to Solapur", "Undulating land; dry deciduous trees; pulses; linear settlements of mud and wood houses"], pyqExampleId: "aceae92d-c5bf-405d-a64b-17a726d7eea6" },
          { cells: ["Solapur city", "High population density; multi-storeyed brick houses; shopping malls and big restaurants"] },
          { cells: ["Indapur", "Backwaters of the Ujani dam on the Bhima, used for drinking water, power, fishing and irrigation"] },
          { cells: ["Sinhagad", "Rugged hills; basalt rock; paddy fields; a hill fort; the Devtake tank"] },
          { cells: ["Bhor (Khandala) ghat", "Dense forest of broad-leaved teak; deciduous trees; vanrais and devrais"] },
          { cells: ["Western coastal plains", "Paddy fields and industrial estates; humid air; heavy rainfall, so rice is the major crop"] },
          { cells: ["Alibag", "Talathi office visit; beach; Kolaba sea fort on a wave-cut platform; fishing, agriculture and tourism"] },
        ],
      },
      pyqExampleId: "aceae92d-c5bf-405d-a64b-17a726d7eea6",
      selfCheckExample: {
        prompt: "List the six parts of a field visit report in order.",
        steps: [
          "Begin with who went where, how and why.",
          "Then the route and the observations under the seven points.",
          "Then the information collected and the photographs, and end with a conclusion.",
        ],
        answer: "Introduction, route, observations, information collected, photographs, conclusion.",
      },
      practiceSet: [
        { prompt: "On the basis of which points is a field visit report written?", answer: "Relief, water bodies, vegetation, soil, agriculture, human settlement and settlement patterns" },
        { prompt: "What kind of photographs should be clicked on a field visit?", answer: "Of physical features, vegetation, structures and landforms of the region" },
        { prompt: "Name the occupations the students found at Alibag.", answer: "Fishing and agriculture (primary occupations), and tourism" },
      ],
      traps: [
        {
          title: "A report is not a diary of meals",
          body: "Breakfast at Solapur and the night halt are part of the plan, but a report is marked on **observations**: relief, water, vegetation, soil, crops and settlements, place by place.",
        },
      ],
    },
  ],
};
