import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_RA_MEANING_NOTE: SubtopicNote = {
  subtopicName: "Meaning, types and characteristics of research",
  title: "Meaning, types and characteristics of research",
  oneLineDefinition:
    "Research is a systematic, controlled search for new knowledge; how a study links theory to data, and what it holds to be real and knowable, decides its type.",
  whyItMatters:
    "5 questions, from five of the 20 shifts. Three ask how theory relates to research (deductive or inductive) and which epistemology goes with quantitative or qualitative research. Two ask for the main preoccupations of quantitative researchers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnramn-paradigms",
      name: "Deduction, induction and research paradigms",
      intuition:
        "Deduction goes from a theory down to the data; induction climbs from the data up to a theory.",
      definition:
        "- **Research** is a systematic, logical and empirical search for knowledge, carried out with control and open to repetition by others.\n" +
        "- **Types of research:** **fundamental** (adds to theory) and **applied** (solves a practical problem); **descriptive** (describes things as they are) and **analytical** (evaluates facts already available); **exploratory** (opens up a new problem); **empirical** (rests on observation or experiment) and **conceptual** (works with ideas and theory).\n" +
        "- **Deductive approach:** theory comes first; hypotheses are drawn from it and tested against data.\n" +
        "- **Inductive approach:** observation comes first; theory is the **outcome** of research.\n" +
        "- **Epistemology** asks what counts as valid knowledge. **Positivism** studies society with the methods of natural science (the orientation of quantitative research); **interpretivism** seeks the meanings people give to their actions (the orientation of qualitative research).\n" +
        "- **Ontology** asks what social reality is. **Objectivism** treats it as existing apart from the people in it; **constructionism** treats it as made and remade by them.",
      table: {
        columns: ["Term", "Meaning", "Usual strategy"],
        rows: [
          { cells: ["Deductive approach", "Theory first, then tested on data", "Quantitative"] },
          {
            cells: ["Inductive approach", "Data first; theory is the outcome", "Qualitative"],
            pyqExampleId: "1d2bb3d6-2786-4ebb-9cef-7609c18083b1",
            noteAmber: "21 August 2024, Shift 1: theory as an outcome of research means induction.",
          },
          {
            cells: ["Positivism", "Society studied like the natural world, by objective measurement", "Quantitative"],
            pyqExampleId: "6042164d-9253-494d-a485-808868233b83",
            noteAmber: "21 August 2024, Shift 2.",
          },
          { cells: ["Interpretivism", "Understanding the meanings people give to action", "Qualitative"] },
          { cells: ["Objectivism", "Social reality exists apart from people (an ontology)", "Quantitative"] },
          { cells: ["Constructionism", "Social reality is built by people (an ontology)", "Qualitative"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A sociologist starts from the theory that unemployment weakens family ties, draws a hypothesis from it and tests it with survey data from 2,000 homes. Name the approach and the epistemology behind it.",
        steps: [
          "Theory comes first and is then tested: the approach is deductive.",
          "Objective measurement and testing on numbers is the positivist position.",
        ],
        answer: "Deductive approach; positivism",
      },
      practiceSet: [
        { prompt: "Which ontology holds that social reality is built by the people in it?", answer: "Constructionism" },
        { prompt: "What question does epistemology ask?", answer: "What counts as valid knowledge." },
        { prompt: "Research done to solve an immediate practical problem is of which type?", answer: "Applied research" },
        { prompt: "In which approach is theory the starting point of research?", answer: "The deductive approach" },
      ],
      pyqExampleId: "d4b5b791-1f4e-4f4c-8d7c-510366b11274",
      traps: [
        {
          title: "Objectivism is an ontology",
          body: "Positivism and interpretivism are epistemologies; objectivism and constructionism are ontologies. For 'epistemological orientation' of qualitative research the answer is interpretivism, not objectivism or constructionism.",
        },
        {
          title: "Inductivism and deductivism are not epistemologies",
          body: "They describe the link between theory and data. Offered as the epistemology of a strategy, they are distractors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnramn-quantitative",
      name: "What quantitative researchers care about",
      intuition:
        "Quantitative researchers want to measure it, explain its cause, show it holds beyond the sample, and let others repeat it.",
      definition:
        "- The four main preoccupations of quantitative researchers are **measurement**, **causality**, **generalization** and **replication**.\n" +
        "- **Description** and **emphasis on context**, **process** and **flexibility** are preoccupations of qualitative researchers, so they are the wrong items in a quantitative list.",
      table: {
        columns: ["Preoccupation", "What it means"],
        rows: [
          {
            cells: ["Measurement", "Turning concepts into variables that can be measured"],
            pyqExampleId: "7eec8c53-b824-42ca-a43b-3fc0b07f1b3d",
            noteAmber: "3 September 2024, Shift 1: measurement, causality and replication, not context.",
          },
          { cells: ["Causality", "Explaining why things are as they are: cause and effect"] },
          { cells: ["Generalization", "Showing that findings from a sample hold for the population"] },
          { cells: ["Replication", "Making the study repeatable, so others can check it"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A study scores the stress of 500 nurses on a scale, tests whether night shifts raise stress, and claims the result holds for all nurses in the state. Which three preoccupations does it show?",
        steps: [
          "Scoring stress on a scale is measurement.",
          "Testing whether night shifts raise stress is causality.",
          "Claiming the result for all nurses in the state is generalization.",
        ],
        answer: "Measurement, causality and generalization",
      },
      practiceSet: [
        { prompt: "Another researcher repeats a study to check its findings. Which preoccupation does this serve?", answer: "Replication" },
        { prompt: "Is emphasis on context a preoccupation of quantitative researchers?", answer: "No. It belongs to qualitative researchers." },
        { prompt: "Which preoccupation is about cause and effect?", answer: "Causality" },
        { prompt: "Is flexibility a quantitative preoccupation?", answer: "No. Flexibility and limited structure are qualitative." },
      ],
      pyqExampleId: "989d3d8b-8244-4910-b85d-9019ff1a12dc",
      traps: [
        {
          title: "Description belongs to the other list",
          body: "Description, context and process are what qualitative researchers stress. In a list of quantitative preoccupations, pick measurement, causality, generalization and replication.",
        },
      ],
    },
  ],
};
