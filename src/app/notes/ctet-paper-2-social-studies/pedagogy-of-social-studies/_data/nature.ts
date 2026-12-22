import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_PS_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Concept and Nature of Social Studies",
  title: "Concept and Nature of Social Studies",
  oneLineDefinition:
    "Social science is an evidence-based study of people and society that stays open to many readings, crosses subject boundaries, and aims to build thinking, skills and values, not memory alone.",
  whyItMatters:
    "27 questions, from all eight Paper II sittings, August 2023 to 1 March 2026. The papers ask what kind of subject social science is (evidence-based, open to more than one interpretation, interdisciplinary, plural), what NCF 2005 changed (Civics to Political Science, local experience, justice and dignity), and which aims and objectives belong to the subject. Most are Assertion-Reason items or pairs of statements, so learn the false statements as well as the true ones.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xpsna-nature",
      name: "What kind of subject social science is",
      intuition:
        "Social science studies people: how they live, decide, earn and remember. People differ, so the subject works from evidence and still meets more than one point of view.",
      definition:
        "- Social science is **evidence-based, empirical and verifiable**. Its claims rest on sources, data and field observation that others can check.\n" +
        "- The same event can have **multiple interpretations**, because human actions carry values and points of view. Evidence and many readings go together; they do not cancel each other.\n" +
        "- It is a **dynamic** subject that invites **debate and discussion**. Its content and its readings change over time.\n" +
        "- Social facts cannot be shut away from popular feeling the way a laboratory shuts out the outside world. So the social sciences built **their own methods** to handle facts objectively and systematically.\n" +
        "- It is **interdisciplinary**. History, geography, political science and economics are linked, and their boundaries are opened up so that one event can be studied from several sides. At the primary stage it is taught in an **integrated** way, through Environmental Studies.\n" +
        "- It respects **plurality**: many perspectives, regions, communities, genders and classes. Showing the plurality of people in a community gives a true portrayal of it, never a label or a judgement.\n" +
        "- It is linked with the **arts**. Paintings, sculptures and old artefacts are evidence about societies.\n" +
        "- The natural sciences are **not superior** to the social sciences, and social science is not a subject for weak students. It gives the social, cultural and analytical skills needed in an interdependent world.",
      table: {
        columns: ["Statement in the paper", "True or false, and why"],
        rows: [
          {
            cells: ["Social science is evidence-based and verifiable, and it often gives more than one interpretation of an event", "Both true: evidence and many readings go together"],
            pyqExampleId: "b427ce9b-26f6-4fe6-8626-24cfa43f53dc",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Social science has a strong link with the arts", "True: paintings, sculptures and artefacts are evidence about societies"],
            pyqExampleId: "e8a64b3a-2f46-4edc-8d2e-b97a684f7e4a",
            noteAmber: "Paper II, August 2023: the Reason explains the Assertion.",
          },
          {
            cells: ["The social sciences have their own methods for handling facts objectively", "True, because social facts cannot be insulated from popular sentiment"],
            pyqExampleId: "5d5372f9-caa3-4ff1-9b28-323a6273edcf",
            noteAmber: "Paper II, July 2024: the Reason explains the Assertion.",
          },
          {
            cells: ["Plurality means including many perspectives and viewpoints", "True: one ideology or excluding views is the opposite"],
            pyqExampleId: "5fcab295-caeb-4839-8106-ef4c3c75c579",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["The natural sciences are superior and are for bright students", "False: the NCF rejects this belief"],
            pyqExampleId: "a181b285-2e10-4e93-89f9-1dab1671e08f",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["Primary classes should use an interdisciplinary approach", "True: it shows the integrated nature of social knowledge"],
            pyqExampleId: "06be0eb2-904d-4b4b-89a3-3ccb35a6fe49",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Two books describe the revolt of 1857 differently: one calls it a sepoy mutiny, the other a first war of independence. A student says this proves social science is not based on evidence. Is she right?",
        steps: [
          "Both writers use sources such as letters, reports and records, so both rest on evidence.",
          "They read the same evidence from different points of view.",
          "Many interpretations of one event are part of the nature of social science.",
        ],
        answer: "No. Social science is evidence-based and still allows more than one interpretation",
      },
      practiceSet: [
        { prompt: "Through which subject are social science themes taught at the primary stage?", answer: "Environmental Studies, in an integrated way." },
        { prompt: "Is a painting from the Mughal period a source for social science?", answer: "Yes. Paintings, sculptures and artefacts are evidence about societies." },
        { prompt: "A student says science is for bright students and social science for the rest. Is this true?", answer: "No. The natural sciences are not superior; social science builds social, cultural and analytical skills." },
        { prompt: "Why did the social sciences develop their own methods for handling facts?", answer: "Because social facts cannot be kept apart from popular feeling as in a laboratory, so special methods keep the study objective and systematic." },
      ],
      pyqExampleId: "086a5668-6e08-41f3-bef5-4df7fd638132",
      traps: [
        {
          title: "Many readings do not mean no evidence",
          body: "When a pair of statements says social science is evidence-based AND gives many interpretations, both are true. Do not pick the option that makes them clash.",
        },
        {
          title: "Wide, not narrow",
          body: "Statements that call its scope narrow, fit only for primary classes, or limited to individual relations are false. It is dynamic, wide and taught at every stage.",
        },
        {
          title: "Plurality is not labelling",
          body: "Showing many kinds of people in a community helps portray it truly. Options about judging, oversimplifying or labelling a community are the opposite of the aim.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpsna-ncf",
      name: "What NCF 2005 changed in social science",
      intuition:
        "NCF 2005 asked social science to stop being a list of facts to memorise and to become a way of asking questions about the child's own society.",
      definition:
        "- Social Studies entered the official curriculum of modern India with Gandhiji's **Basic Education** scheme, and the **Secondary Education Commission** gave it recognition at the all India level.\n" +
        "- **Civics** came into Indian school curricula in the **colonial period**, against a background of growing 'disloyalty' to the British Raj, so it stressed obedience and loyalty. NCF 2005 recommended **Political Science** in its place, so that the subject deals with the issues of **contemporary India**.\n" +
        "- Political Science should look at the **processes** that produce structures of power and domination and at how social forces **contest** them. It sees **civil society** as the sphere where more informed, receptive and responsible citizens are formed.\n" +
        "- Teaching should move away from too much stress on **development** and a narrow **utilitarian** view, towards **justice, equality and dignity**: a shift from utilitarianism to **egalitarianism**.\n" +
        "- Syllabi start from **local perceptions** and the child's lived experience, and the textbooks turn sets of facts into **processes of social inquiry**. The epistemic shift is towards a **gender-just** view, away from a patriarchal one.\n" +
        "- **Stages:** at the primary stage, Environmental Studies; from the **upper primary** stage, social science is a separate subject with its own textbooks, drawn from history, geography, political science (social and political life) and economics.",
      table: {
        columns: ["Point", "What NCF 2005 says"],
        rows: [
          {
            cells: ["Civics to Political Science", "Civics was colonial and stressed loyalty; Political Science looks at contemporary India"],
            pyqExampleId: "dbab9033-0aaa-48d0-8886-37f725e5ac93",
            noteAmber: "Paper II, August 2023: the Reason explains the Assertion.",
          },
          {
            cells: ["Political Science", "Studies structures of domination, their contestation, and civil society as the place where citizens are formed"],
            pyqExampleId: "0378adc2-9b04-4c29-a4d7-d3ca3e362e11",
            noteAmber: "Paper II, 8 February 2026: both statements are true.",
          },
          {
            cells: ["Drafting the syllabus", "Includes local perceptions; not utilitarian, not more instructive textbooks"],
            pyqExampleId: "db6ebb87-0514-4d96-80ce-c4655f977b7d",
            noteAmber: "Paper II, 7 February 2026.",
          },
          {
            cells: ["When social science becomes its own subject", "The upper primary stage"],
            pyqExampleId: "0051fc32-1636-4a24-aa4d-6e57b8732b67",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Focus of teaching", "From development and utility to justice, equality and dignity"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Before reading a chapter on gender, a Class 7 teacher asks children to list who does which work in their own homes and to talk about why. Which NCF 2005 idea is she following?",
        steps: [
          "She starts from the children's own lives, not from a list of facts.",
          "The children then ask questions about what they found.",
          "Starting from lived experience and turning facts into inquiry is what NCF 2005 asks.",
        ],
        answer: "Starting from lived experience and local perceptions, and turning facts into social inquiry",
      },
      practiceSet: [
        { prompt: "In which period did Civics enter Indian school curricula, and what did it stress?", answer: "The colonial period; it stressed obedience and loyalty to the British Raj." },
        { prompt: "Which subject did NCF 2005 recommend in place of Civics?", answer: "Political Science" },
        { prompt: "From which stage is social science taught as a separate subject with its own textbooks?", answer: "The upper primary stage" },
        { prompt: "Which body gave Social Studies recognition as a subject at the all India level?", answer: "The Secondary Education Commission" },
      ],
      pyqExampleId: "0e3ed55d-3db2-448a-bda9-b80301883e72",
      traps: [
        {
          title: "Gender-just, not patriarchal",
          body: "An option naming an epistemic shift 'towards a patriarchal nationalist frame' states the shift backwards. NCF 2005 moves towards a gender-just view.",
        },
        {
          title: "Not more utility, not more instruction",
          body: "Options such as focusing on utilitarian aspects or writing more instructive textbooks go against NCF 2005. Local perception and inquiry are its base.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpsna-aims",
      name: "Aims and objectives of teaching social science",
      intuition:
        "Ask of every aim: will it help the child think, do or care? If it is only about remembering or obeying, it is not a social science aim.",
      definition:
        "- Social science helps learners **understand contemporary society**. It gives them the **knowledge, skills and attitudes** needed for self-development and for being an effective member of society.\n" +
        "- It matters from the **elementary stage**: it sensitises children to social issues and builds **respect for difference and diversity**.\n" +
        "- Objectives are of three kinds: **knowledge and understanding** (know the continents, understand other cultures), **skill** (draw or read a map), and **attitude or value** (respect for diversity).\n" +
        "- Objectives of history: show how the past is **reconstructed from sources**, appreciate the skills and knowledge of early societies, and identify **archaeological evidence** and draw deductions from it. Memorising every date, place and person is **not** an objective.\n" +
        "- **Values can be taught.** Social studies teaches many of them, but no single subject teaches all basic values; they grow across the whole curriculum and school life. Children build values by practising them: discipline, proper behaviour, and democratic ways in class.\n" +
        "- The teacher accepts each child as an **active learner**. Conditioning children to give 'desired responses', controlling free expression or pushing ambition are not aims. Teaching social science is a **professional activity**, not passing on facts or coaching for memory.",
      table: {
        columns: ["Objective", "Kind of objective"],
        rows: [
          {
            cells: ["To develop an ability to draw a map", "Skill"],
            pyqExampleId: "54f38114-bf48-42ef-8635-326602357e5a",
            noteAmber: "Paper II, January 2024: the skill-based objective.",
          },
          { cells: ["To understand the cultures of people in different societies", "Understanding"] },
          { cells: ["To acquire knowledge of the continents", "Knowledge"] },
          { cells: ["To develop respect for difference and diversity", "Attitude or value"] },
          {
            cells: ["Social studies alone can teach all basic values", "False: values are built across the curriculum"],
            pyqExampleId: "3d524bc8-9907-422a-8c04-80147577aa0b",
            noteAmber: "Paper II, July 2024: the Assertion is true, the Reason false.",
          },
          {
            cells: ["Accepting the student as an active learner", "An aim of the teacher"],
            pyqExampleId: "1b7164ec-6337-4a9a-91fe-aedc12e76991",
            noteAmber: "Paper II, 1 March 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher writes the objective: 'Students will be able to mark five rivers of India on an outline map.' Is this a knowledge, a skill or a value objective?",
        steps: [
          "The student has to do something with her hands and eyes: work on a map.",
          "An objective about doing a task is a skill objective.",
        ],
        answer: "A skill objective",
      },
      practiceSet: [
        { prompt: "Can values be taught?", answer: "Yes, through stories, discussion, example and the life of the school." },
        { prompt: "Why is social studies important at the elementary stage?", answer: "It sensitises children to social issues and builds respect for difference and diversity." },
        { prompt: "Which is an aim of a social science teacher: controlling free expression, or accepting the child as an active learner?", answer: "Accepting the child as an active learner." },
        { prompt: "Is teaching social science a personal activity or a professional activity?", answer: "A professional activity" },
      ],
      pyqExampleId: "2cbee99a-d7e9-4b7d-8d08-c81ebfeabadc",
      traps: [
        {
          title: "Remembering every date is rote",
          body: "An objective asking children to remember all the dates, places and persons in the book is rote learning. Sources, evidence and deductions are the objectives of history.",
        },
        {
          title: "Many values, not all values",
          body: "'Values can be taught' is true. 'Social studies alone teaches all basic values' is false.",
        },
        {
          title: "Active learner, not conditioned responder",
          body: "Options about making students respond to desired situations or controlling expression for discipline describe conditioning, not the aims of social science.",
        },
      ],
    },
  ],
};
