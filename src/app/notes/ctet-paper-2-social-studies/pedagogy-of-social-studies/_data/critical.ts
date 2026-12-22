import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_PS_CRITICAL_NOTE: SubtopicNote = {
  subtopicName: "Developing Critical Thinking",
  title: "Developing Critical Thinking",
  oneLineDefinition:
    "Critical thinking means asking why, weighing evidence and different views, and reaching a reasoned judgement, so the teacher sets open questions and tasks that make children reason instead of recall.",
  whyItMatters:
    "14 questions, from seven of the eight Paper II sittings (every one except 8 February 2026). Most give a list of questions or activities and ask which ones build critical thinking, so the skill is telling a 'why, examine, justify' question from a 'name, list, describe' one. Others ask why critical thinking matters and which sources suit a project.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2xpscr-questions",
      name: "Telling a critical-thinking question from a recall question",
      intuition:
        "If a child can answer by copying one line from the book, the question tests memory. If she has to give reasons of her own, it tests thinking.",
      definition:
        "- **Critical thinking** is questioning, analysing, weighing evidence, comparing viewpoints and forming a reasoned judgement. In social science it prepares students for **higher-order thinking** and **problem solving**. Passing exams, guessing answers and memorising more easily are not its purpose.\n" +
        "- A **critical-thinking question** asks **why** or **how**; asks students to **examine, discuss, justify, or agree or disagree with reasons**; often links the topic to a **real social issue**; and is **open-ended** or **exploratory**, with no single fixed answer.\n" +
        "- A **recall question** asks to **name, list, define, describe the features of, say when, where or how many**. Differentiating textbook facts is also a lower-order task.\n" +
        "- **Open-ended** and **exploratory** questions build critical thinking; **convergent** questions build logical reasoning towards one answer; **closed-ended** questions do the least.\n" +
        "- To build **social awareness and critical thinking together**, link the topic to an issue students know and ask them to take a position and support it with reasons.\n" +
        "- A student's own question can show critical thinking: noticing that luxury cars and beggars are seen at the same traffic signal and asking why. A question that blames the poor repeats a stereotype.",
      authoredExample: {
        prompt:
          "In a lesson on transport, which question will best develop critical thinking?",
        options: [
          "Name two seaports on the west coast of India.",
          "List three means of land transport.",
          "A new highway will cut through a village's farmland. Should it be built? Give reasons for your view.",
          "Define transport.",
        ],
        steps: [
          "Look at the command word in each question: name, list and define ask only for recall (A, B, D).",
          "Option C has no single answer: students must weigh the benefit of the road against the loss of farmland and take a reasoned position.",
          "Weighing two sides and justifying a view is critical thinking.",
        ],
        answer: "(C) The highway question, which asks for a reasoned position",
      },
      selfCheckExample: {
        prompt:
          "Which of these builds critical thinking: (i) 'In which year did the first passenger train run in India?' or (ii) 'Did the railways help the British more than they helped Indians? Give reasons.'?",
        steps: [
          "(i) asks for a single fact to be recalled.",
          "(ii) asks students to judge a claim and support the judgement with reasons.",
        ],
        answer: "(ii), because it asks for a reasoned judgement",
      },
      practiceSet: [
        { prompt: "Is 'Describe the features of the Thar desert' a critical-thinking question?", answer: "No. It asks for features from the book, which is recall." },
        { prompt: "Name two kinds of questions that build critical thinking.", answer: "Open-ended questions and exploratory questions." },
        { prompt: "Give two reasons why critical thinking is important in social science.", answer: "It prepares students for higher-order thinking and builds problem-solving ability." },
        { prompt: "A student asks, 'Why can't poor people just work harder?' Does this show a critical look at poverty?", answer: "No. It blames the poor and repeats a stereotype instead of asking about the causes of inequality." },
      ],
      pyqExampleId: "0ebd1879-b76d-499f-a462-4f16ed7190be",
      traps: [
        {
          title: "Check the command word",
          body: "Name, list, define, describe and 'what is' point to recall. Why, examine, justify, discuss and 'do you agree' point to critical thinking. In a list item, any option holding a recall question is usually out.",
        },
        {
          title: "Not for exams, guessing or memory",
          body: "Options saying critical thinking helps students pass exams, guess answers or memorise more easily are wrong. Rote memorisation is what it moves away from.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpscr-activities",
      name: "Activities and sources that build critical thinking",
      intuition:
        "Thinking starts when children meet two sides of a story and must decide for themselves which holds up better.",
      definition:
        "- Activities that build critical thinking make students **observe, gather evidence, compare viewpoints and ask why**.\n" +
        "- **Media**: discuss whether a government can stop certain news from being aired and why it might do so; compare how different newspapers report the same issue.\n" +
        "- **Data**: show figures, such as how many girls attend school, and ask what effect this may have, for example on their job opportunities.\n" +
        "- **Projects**: use several reliable sources and compare them: the textbook, library books, more than one website, and what the teacher explains. Forwarded messages on social media are often unverified, so they are not set as sources.\n" +
        "- A social science question can have **different shades of answers**, at times even opposite ones. So the teacher gives up preaching and opens discussion.\n" +
        "- Passive tasks do not build critical thinking: reading only a summary, copying from the Internet, memorising lists, writing slogans.",
      table: {
        columns: ["Activity", "Builds critical thinking?"],
        rows: [
          {
            cells: ["Observe how much leisure time men and women have, and think about why", "Yes: observation and asking why"],
            pyqExampleId: "70b561c4-4ba4-4c6c-856c-958f50bc096e",
            noteAmber: "Paper II, August 2023: writing slogans on equality was the activity left out.",
          },
          { cells: ["Write slogans on equality between men and women", "No: it repeats a message without inquiry"] },
          { cells: ["Compare how different newspapers report the same issue", "Yes: comparing perspectives"] },
          {
            cells: ["Use the textbook, library books, more than one website and the teacher's input for a project", "Yes: comparing reliable sources"],
            pyqExampleId: "e529b91a-29a1-40be-8667-56a5a7120d13",
            noteAmber: "Paper II, 1 March 2026: a project on Shivaji; messages on social networking apps were left out.",
          },
          { cells: ["Copy and paste information from the Internet", "No: passive, no judgement"] },
          {
            cells: ["Accept that a question may have opposite answers", "Yes: so the teacher stops preaching"],
            pyqExampleId: "c707eea6-f97a-4289-9ead-ace07d3c7e89",
            noteAmber: "Paper II, 7 February 2026: both statements are true, but the Reason does not explain the Assertion.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher asks students to check whether a claim they saw online about the age of a local fort is true, using two websites and a library book. Does this build critical thinking?",
        steps: [
          "Students must compare several sources.",
          "They judge which evidence holds up and reach their own conclusion.",
        ],
        answer: "Yes. Comparing sources and judging evidence is critical thinking",
      },
      practiceSet: [
        { prompt: "Does writing slogans about equality help students think critically about women's work?", answer: "No. It repeats a message; it involves no investigation." },
        { prompt: "Why are forwarded social media messages poor sources for a school project?", answer: "They are often unverified." },
        { prompt: "Can a social science question have two opposite answers that can both be defended?", answer: "Yes. Different shades of answers are part of the subject." },
        { prompt: "Name one passive task that does not build critical thinking.", answer: "Any one of: reading only a summary, copying from the Internet, memorising a list of concepts." },
      ],
      pyqExampleId: "be2f4292-4893-42f5-bc3a-df2bfc7fd1b1",
      traps: [
        {
          title: "Awareness is not inquiry",
          body: "Slogans and posters spread a message, but they do not make children question or investigate. Pick the activity that makes them observe, compare or ask why.",
        },
        {
          title: "True, but not the explanation",
          body: "In Assertion-Reason items here, check the direction. 'Many possible answers' is the reason a teacher should stop preaching, not the other way round.",
        },
      ],
    },
  ],
};
