import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_PS_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Nature and Structure of Science",
  title: "Nature and Structure of Science",
  oneLineDefinition:
    "Science is a human, collective and changing way of knowing: its ideas rest on evidence, stay open to revision, and come from many routes rather than one fixed method.",
  whyItMatters:
    "23 questions, all from Paper II, with at least one in each of its eight papers from August 2023 to 1 March 2026, and nine from the three 2026 papers. The papers ask which feature of science a story shows (tentative, collective, serendipitous), whether there is one scientific method, what scepticism and open-mindedness mean, and how facts, hypotheses, laws, theories and models differ, often as Assertion-Reason items.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2spsna-features",
      name: "What a story shows about science",
      intuition:
        "Every story from the history of science is a lesson about science itself. Ask what happened in the story: an old idea fell, many people worked together, or a lucky accident led to a find.",
      definition:
        "- Science is **tentative**: an idea is accepted on the best evidence we have today and is changed when better evidence or a better explanation comes.\n" +
        "- A very big change of accepted thinking is a **paradigm shift**, as when the earth-centred picture of the sky gave way to the sun-centred one.\n" +
        "- Science is a **collective enterprise** and is **dynamic**: many people, often over many years, build on one another's work.\n" +
        "- Discovery can be **serendipitous**: a lucky accident, noticed by an alert mind.\n" +
        "- Science is **socially and culturally embedded**: what people ask and accept is shaped by their society.\n" +
        "- Science is **not a definitive, closed body of truth**. Socio-scientific issues such as GM food show science working with evidence, doubt and debate.\n" +
        "- **Scientists are ordinary people** of every background. Pictures of scientists as always serious, odd or lost are stereotypes.",
      table: {
        columns: ["Feature", "What it means", "Example the papers use"],
        rows: [
          {
            cells: ["Tentative", "Knowledge changes when better evidence comes", "Bohr's model of the atom replacing the earlier model"],
            pyqExampleId: "43091de7-86b1-4524-bd85-f8be62df2f69",
            noteAmber: "Paper II, 15 December 2024: the Bohr excerpt shows that science is tentative.",
          },
          {
            cells: ["Paradigm shift", "A whole accepted theory is replaced by a new one", "Earth-centred to sun-centred picture of the sky"],
            pyqExampleId: "09cdf570-f202-454e-99b5-15574bb0e5ce",
            noteAmber: "Paper II, 15 December 2024: theories may be discarded in light of new evidence, which is why science has paradigm shifts.",
          },
          {
            cells: ["Collective and dynamic", "Many people build on earlier work over time", "Many tried the electric bulb before Edison"],
            pyqExampleId: "5aca1695-5ef9-4dec-bfed-3fd02cbd3429",
            noteAmber: "Paper II, 15 December 2024: science is dynamic and a collective enterprise.",
          },
          { cells: ["Serendipitous", "A find made by a lucky accident", "Becquerel's photographic plate fogged without sunlight"] },
          {
            cells: ["Open, not definitive", "Science weighs evidence and doubt; it is not a closed set of final truths", "Debating GM food in class"],
            pyqExampleId: "536ab114-d5f1-4537-93d2-8c5ec8636d2e",
            noteAmber: "Paper II, August 2023: socio-scientific issues do not show science as a definitive discipline.",
          },
          {
            cells: ["Done by ordinary people", "Anyone, of any background, can do science", "Scientists are like any other person"],
            pyqExampleId: "09802e3f-2344-4b81-9116-8759096ff0e7",
            noteAmber: "Paper II, 1 March 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "For about 75 years Pluto was taught as the ninth planet. In 2006 astronomers decided it is a dwarf planet. Which feature of science does this show?",
        steps: [
          "Something accepted for a long time was changed.",
          "It changed because new findings about the outer solar system made scientists rethink what a planet is.",
        ],
        answer: "Science is tentative: its ideas change with new evidence",
      },
      practiceSet: [
        { prompt: "A teacher says many people worked on steam engines before James Watt improved them. Which feature of science does her remark show?", answer: "Science is a collective enterprise, built over time (dynamic)." },
        { prompt: "Alexander Fleming saw mould killing bacteria on a dish left on his bench while he was away, and so found penicillin. What kind of discovery is this?", answer: "Serendipitous: a lucky accident noticed by an alert mind." },
        { prompt: "Is science a fixed and final body of truths?", answer: "No. It is tentative and open to revision." },
        { prompt: "A child draws every scientist as an old man in a white coat. What idea should the teacher build?", answer: "Scientists are ordinary people of every kind, and anyone, including the child, can do science." },
      ],
      pyqExampleId: "ee37679f-2c26-434a-a72f-065e6dda1bd8",
      traps: [
        {
          title: "Tentative does not mean weak",
          body: "Tentative means open to change with evidence, not guesswork. When an excerpt shows an old idea replaced by a better one, pick 'tentative', not 'value-neutral', 'interdisciplinary' or 'progresses by following the scientific method'.",
        },
        {
          title: "Pick what the story shows",
          body: "Several options may be true of science in general. Choose only the feature the excerpt shows: an idea replaced is tentative, many workers is collective, a chance find is serendipitous.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2spsna-method",
      name: "No single method, and the scientific attitude",
      intuition:
        "A detective does not follow one fixed list of steps. She goes back, rethinks and tries again, and she believes only what the evidence shows. So does a scientist.",
      definition:
        "- There is **no single, universal scientific method**. Scientists observe, experiment, model and study in the field; they **repeat steps and change their order**. The scientific method still gives a **logical approach** to a problem, but it makes **no aesthetic or value judgement**.\n" +
        "- The **procedure** used affects the **results**, and the **social context** of the investigator can shape the questions and conclusions.\n" +
        "- **Data** are the raw observations; **evidence** is data used to support a claim.\n" +
        "- **Scepticism**: judging any claim, however famous its source, by **objective, empirical evidence**. It is not distrust of other scientists.\n" +
        "- **Open-mindedness**: also considering ideas that go **against one's own**, and changing one's mind when the evidence demands.\n" +
        "- **Science as inquiry**: the learner asks a question, changes one factor at a time, observes and draws a conclusion.\n" +
        "- NCF 2005: at the **upper primary** stage children learn science principles through familiar experiences and hands-on activities; **systematic experimentation** to discover and verify theoretical principles belongs to the **secondary** stage.",
      table: {
        columns: ["Statement", "True or false", "Why"],
        rows: [
          { cells: ["One scientific method is the sure and only way to discovery", "False", "Scientists use many approaches"] },
          {
            cells: ["Scientific ideas are not affected by cultural context", "False", "Science is done by people within a society"],
            pyqExampleId: "d1f5b119-8dbd-4141-87be-d3d87cdb676b",
            noteAmber: "Paper II, 14 December 2024: there is no single scientific method.",
          },
          {
            cells: ["Data and evidence are the same", "False", "Evidence is data used to support a claim"],
            pyqExampleId: "c4d66991-140b-47bc-9e42-9e88730c3b2f",
            noteAmber: "Paper II, July 2024: social context may influence conclusions; there is no universal method.",
          },
          {
            cells: ["Scepticism means judging a claim on objective evidence", "True", "No claim is accepted without evidence"],
            pyqExampleId: "8f337a66-356d-45a9-bc64-e134f1b2e9b5",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["An open-minded scientist considers ideas against her own", "True", "She is ready to change her view"],
            pyqExampleId: "0bf5536a-1f79-46ca-b9b6-64b6216956d4",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["Exploring what affects the germination of gram seeds is science as inquiry", "True", "Learners vary factors and conclude"],
            pyqExampleId: "9b1c589d-3a56-45e1-ac45-250fdc914f80",
            noteAmber: "Paper II, July 2024: classifying plants or listing uses of a tree is not inquiry.",
          },
          {
            cells: ["Systematic experimentation to verify theory starts at upper primary", "False", "NCF 2005 places it at the secondary stage"],
            pyqExampleId: "d4874dd5-efb0-41a3-9233-061e3e1b4b94",
            noteAmber: "Paper II, 7 February 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student says: 'Scientific scepticism means that scientists do not trust one another.' How should the teacher correct her?",
        steps: [
          "Scepticism is about claims, not people.",
          "It means accepting a claim only when objective evidence supports it, whoever makes the claim.",
        ],
        answer: "Scepticism means judging every claim by evidence, not distrusting other scientists",
      },
      practiceSet: [
        { prompt: "A scientist changes her view after a reliable new experiment goes against it. Which attitude does she show?", answer: "Open-mindedness" },
        { prompt: "Are data and evidence the same thing?", answer: "No. Data are the raw observations; evidence is data used to support a claim." },
        { prompt: "Must every investigation follow the same steps in the same order?", answer: "No. Steps may be repeated and taken in any order." },
        { prompt: "At which stage does NCF 2005 bring in systematic experimentation to discover and verify theoretical principles?", answer: "The secondary stage" },
      ],
      pyqExampleId: "13b4d2ee-5731-459f-8222-ead294bc7047",
      traps: [
        {
          title: "'Only' and 'surely' mark the wrong idea",
          body: "Any statement that one fixed method is the sure or only way to discovery goes against today's view of science. There are many routes, including chance and creative thinking.",
        },
        {
          title: "Scepticism is not distrust",
          body: "Options such as 'scientists do not trust the findings of other scientists' misread scepticism. It means asking for evidence before accepting a claim.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2spsna-laws",
      name: "Fact, hypothesis, law, theory and model",
      intuition:
        "A law tells you what happens. A theory tells you why it happens. Neither turns into the other.",
      definition:
        "- A **fact** is an observation that has been confirmed again and again and is accepted as true.\n" +
        "- A **hypothesis** is a **tentative, testable explanation** based on what is already known. It is framed **before** the test and guides it.\n" +
        "- A **law** is a generalisation that **describes** a regular relationship between observable things: **what** happens.\n" +
        "- A **theory** **explains why** it happens. A good theory explains **many observations with few assumptions**, as Newton's theory of gravitation explains falling bodies, the Moon's motion and the tides.\n" +
        "- A good theory must be **falsifiable**: it makes predictions that an observation could prove wrong, and one reliable observation against its predictions is enough to show it wrong.\n" +
        "- Hypotheses, theories and laws are **different kinds of knowledge, not steps of a ladder**. Laws are not absolute either: Newton's laws do not hold at very high speeds.\n" +
        "- A **model** keeps the main features of a system and leaves out the rest, so it is **simpler to study** and can be used to test hypotheses.",
      table: {
        columns: ["Term", "What it is", "Wrong idea to reject"],
        rows: [
          {
            cells: ["Fact", "An observation confirmed again and again", "A law is a theory found true many times"],
            pyqExampleId: "1a5f3d6f-d75e-45e1-86cd-d7554bdc039c",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Hypothesis", "A tentative explanation based on what is known", "A broad explanation firmly supported by evidence"],
            pyqExampleId: "5ec09670-afc8-414e-b3bf-788853fe8c4c",
            noteAmber: "Paper II, 1 March 2026.",
          },
          {
            cells: ["Law", "Describes relationships between observable phenomena", "Laws are formed from theories and cannot be challenged"],
            pyqExampleId: "6ffc767f-d44a-47c3-bc60-711495a8eda4",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["Theory", "Explains why; the best explain much with few assumptions", "Laws are old and theories are new"],
            pyqExampleId: "6abe71da-5ef0-4bbf-966d-8eceb4916741",
            noteAmber: "Paper II, 14 December 2024: laws are generalisations, theories are explanations.",
          },
          {
            cells: ["Falsifiable theory", "Could be proved wrong by an observation", "A good theory must be non-falsifiable"],
            pyqExampleId: "ffd4b784-503f-4b07-856d-1a61e0e5096f",
            noteAmber: "Paper II, 1 March 2026.",
          },
          {
            cells: ["Model", "A simplified version of a real system", "Models cannot test a hypothesis"],
            pyqExampleId: "068d61ae-3592-4f41-bed8-576dafaf0c22",
            noteAmber: "Paper II, 15 December 2024: models are simpler to analyse than the real system.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Boyle's law says that, at a fixed temperature, the volume of a gas goes down when its pressure goes up. The kinetic theory says gas pressure comes from molecules hitting the walls of the container. Which one describes and which one explains?",
        steps: [
          "Boyle's law states a pattern between two things we can measure, pressure and volume: it describes.",
          "The kinetic theory gives the reason for the pattern: it explains.",
        ],
        answer: "Boyle's law describes; the kinetic theory explains",
      },
      practiceSet: [
        { prompt: "Can a theory become a law if it is confirmed many times?", answer: "No. Theories and laws are different kinds of knowledge." },
        { prompt: "Is a scientific law absolute and beyond change?", answer: "No. Laws can be revised or limited by new evidence." },
        { prompt: "Is a hypothesis framed before or after the test?", answer: "Before. It guides the test." },
        { prompt: "Why do teachers and scientists use a globe to study the earth?", answer: "A model keeps the main features and leaves out the rest, so it is simpler to study." },
      ],
      pyqExampleId: "e936c6fd-65b0-4cb1-bb42-85b72dedb6a3",
      traps: [
        {
          title: "No ladder from hypothesis to law",
          body: "The statement 'hypotheses become theories, which become laws' is false. A law describes, a theory explains, and confirmation never turns one into the other.",
        },
        {
          title: "Non-falsifiable is a flaw",
          body: "A theory that no observation could ever contradict is not scientific. Pick 'falsifiable' as the mark of a good theory.",
        },
        {
          title: "What makes a theory excellent",
          body: "A theory is not excellent because it is mathematical, old or based on many experiments. It is excellent when it explains many observations with few assumptions.",
        },
      ],
    },
  ],
};
