import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_PS_CLASSROOM_NOTE: SubtopicNote = {
  subtopicName: "Classroom Processes, Activities and Discourse",
  title: "Classroom Processes, Activities and Discourse",
  oneLineDefinition:
    "A good social science class picks the method that fits the topic, keeps children seeing, doing and talking, and runs like a small democracy where every child can question, disagree and be heard.",
  whyItMatters:
    "45 questions, from all eight Paper II sittings, August 2023 to 1 March 2026: the biggest page of this chapter. The papers ask which method or material suits a topic (demonstration, case study, role play, a documentary, models and maps), which chart shows what, the 5E lesson and other constructivist ideas, and how a teacher runs a democratic, inclusive classroom where children question, debate and challenge stereotypes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2xpscl-methods",
      name: "Choosing the method and material for a topic",
      intuition:
        "First ask what the topic needs: something to see, something to do, or something to feel. Then pick the method that gives exactly that to every child.",
      definition:
        "- Match the method to the topic. A **process** to see: a **demonstration** or a working model. A **procedure** to experience: a **simulation or role play** (a class election, a mock court). **Feeling for other lives**: a film, a documentary or a story. A concept through **one person's story**: a **case study**. **Spatial** content: maps, a globe, an atlas, models.\n" +
        "- Prefer methods where children **see, do and talk**: activities, discussion, technology and multimedia. Lectures, dictated notes, reading the textbook alone and memorising lists make the subject dull and passive.\n" +
        "- Pick what **every child can use within the lesson**. A discussion of the textbook's own pictures beats a museum trip the whole class cannot make.\n" +
        "- When something cannot be seen (an institution of the past such as the Pallava sabhas), use **audio-visual material** and link the idea to the children's own experience, such as how work is divided in the school.\n" +
        "- A visit has a **learning objective**, such as seeing how a court works and talking to the people there. Creating fear or awe is never an objective.\n" +
        "- A **globe** shows the true shape of the earth as a whole; **maps and an atlas** show its parts in detail. To read a map, children first learn **direction, scale and symbols**, and where the place lies.\n" +
        "- **Dialectic approach**: knowledge is built through **dialogue** and questioning between teacher and students.\n" +
        "- Methods that take children **beyond the textbook**: project work, questioning and demonstration. A lecture usually stays inside it.",
      authoredExample: {
        prompt:
          "A Class 6 teacher wants children to understand what the scale of a map means. Which is the best way?",
        options: [
          "Ask children to copy the definition of scale from the book",
          "Let children measure the classroom and draw it on paper with 1 cm standing for 1 m",
          "Show a world map and read out its scale",
          "Give a written test on scale the next day",
        ],
        steps: [
          "Ask what the topic needs: scale is the idea that a real distance is drawn smaller in a fixed ratio. Children grasp it best by doing it.",
          "Drop the options where children only copy, listen or are tested (A, C, D).",
          "Measuring the room and drawing it to a chosen scale makes every child shrink real distances in a fixed ratio herself (B).",
        ],
        answer: "(B) Let children measure the classroom and draw it to scale",
      },
      selfCheckExample: {
        prompt:
          "A teacher wants Class 8 to understand how a law is debated. She sets up a mock Parliament in which some children speak for the ruling party, some for the opposition, and the class votes. Which method is she using?",
        steps: [
          "The children act out the roles of members in a real procedure.",
          "Acting out a real procedure is a simulation or role play.",
        ],
        answer: "Simulation, or role play",
      },
      practiceSet: [
        { prompt: "Which teaching material shows the true shape of the earth as a whole?", answer: "A globe" },
        { prompt: "Name a method that takes students beyond the textbook to collect information from people and places.", answer: "Project work" },
        { prompt: "What is the dialectic approach to teaching?", answer: "Using dialogue and questioning between teacher and students as the main way knowledge is built." },
        { prompt: "Should a visit to a district court aim to make students afraid of the law?", answer: "No. It aims to show how a court works and to let students talk to the people who work there." },
      ],
      pyqExampleId: "c2ac2fdb-a472-42be-9ae9-d26b8e977d9f",
      traps: [
        {
          title: "Show, do and talk beats tell",
          body: "Lectures, textbook reading alone, summaries of the textbook on slides and memorising facts are the usual wrong options. Pick the option where children see, act out or discuss.",
        },
        {
          title: "Practical, and for every child",
          body: "A real tour of a vanished institution is impossible, and a trip the whole class cannot make is not the best answer. A classroom resource every child can use wins.",
        },
        {
          title: "The aim is learning, never fear",
          body: "Objectives such as 'scare students' or 'create awe of the system' are wrong in any visit or lesson.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpscl-charts",
      name: "Charts, concept maps, the blackboard and wall displays",
      intuition:
        "A chart is a picture of how ideas are arranged: in time, in steps, in branches, as causes or as numbers.",
      definition:
        "- Each kind of chart suits one kind of content (see the table).\n" +
        "- **Concept mapping** links new concepts with what learners already know, which makes the content simpler. A concept map is usually arranged as a hierarchy, but it shows **many relationships**, including cross-links between branches.\n" +
        "- During a discussion, the **blackboard** is used to **arrange children's responses around concepts, themes and issues**. Writing every word, writing only the 'bright' children's answers, or writing nothing are all wrong.\n" +
        "- **Wall displays**, such as the Fundamental Rights and Duties written on the classroom wall, teach mainly through **observation**: children see them every day.",
      table: {
        columns: ["Chart", "What it shows best"],
        rows: [
          { cells: ["Narration chart", "Historical development over time"] },
          { cells: ["Relationship chart", "Cause-and-effect relationships"] },
          { cells: ["Flow chart", "The steps of a process, in order"] },
          { cells: ["Tabulation chart", "Data in the form of a table"] },
          {
            cells: ["Tree chart", "A hierarchy: an era's wars, revolutions and movements branching from one heading"],
            pyqExampleId: "dbcff7c3-9385-4564-b4bd-8dfa32068493",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Concept map", "New concepts linked to known ones, with many relationships"],
            pyqExampleId: "4753965b-2571-4fed-a420-d450547f6ecc",
            noteAmber: "Paper II, December 2024 (15 Dec): the Assertion is true; the Reason, that it shows no multiple relationships, is false.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher wants to show the order in which raw cotton becomes cloth: picking, ginning, spinning, weaving and dyeing. Which chart should she use?",
        steps: [
          "The content is a set of steps in a fixed order.",
          "Steps of a process are shown by a flow chart.",
        ],
        answer: "A flow chart",
      },
      practiceSet: [
        { prompt: "Which chart shows the events of an era branching out from one main heading?", answer: "A tree chart" },
        { prompt: "Does a concept map show only one line of relationship between concepts?", answer: "No. It shows many relationships, including cross-links." },
        { prompt: "How should a teacher use the blackboard during a group discussion?", answer: "By arranging the children's responses around concepts, themes and issues." },
        { prompt: "The Fundamental Rights are written on the classroom wall. Through what do children mainly learn them?", answer: "Through observation: they see them every day." },
      ],
      pyqExampleId: "0afd7a17-d971-4e93-9427-199c93847963",
      traps: [
        {
          title: "Concept maps show many links",
          body: "A statement that a concept map 'does not show multiple relationships' is false, even though the map is usually drawn as a hierarchy.",
        },
        {
          title: "The blackboard organises, it does not record everything",
          body: "Options to note only bright students' answers, to write every word, or to listen without recording are wrong. Group the ideas into themes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpscl-constructivist",
      name: "Constructivist ideas and the 5E lesson",
      intuition:
        "Children build social science in their own heads by doing, talking and thinking. The teacher plans the steps; the children do the building.",
      definition:
        "- In social science, as in other subjects, learners **construct their own knowledge** through **active engagement of body and mind**.\n" +
        "- **Meaningful learning** is a generative process of making meaning, not the storage and retrieval of information. **Thinking, language (spoken or signed) and doing** are closely intertwined. **Challenging tasks** promote it; recall tasks, easy tasks and a 'culture of quizzing' do not.\n" +
        "- Learning is **continuous**, and it happens outside the school too: at home, in the community, in daily life.\n" +
        "- A constructivist teacher gives chances to **explore the social world**, gives resources to **experiment and discover**, and lets learners **reflect on social issues**. She uses activities because she believes they help children understand, not to finish a lesson plan or please the head teacher.\n" +
        "- **Deductive approach**: the teacher states a rule, and students apply it to cases. **Inductive approach**: students study examples and find the rule themselves.\n" +
        "- The **5E model** runs Engage, Explore, Explain, Elaborate, Evaluate (see the table).\n" +
        "- Cooperative learning and collaborative learning are two different methods of group learning.",
      table: {
        columns: ["Step of the 5E model", "What happens"],
        rows: [
          { cells: ["1. Engage", "Draw out what children already know and raise interest"] },
          { cells: ["2. Explore", "Children investigate through an activity"] },
          { cells: ["3. Explain", "Children explain what they found; the teacher clarifies the concept"] },
          { cells: ["4. Elaborate", "Children apply the idea to new situations"] },
          { cells: ["5. Evaluate", "Check understanding"] },
          {
            cells: ["Rule first, then cases", "Deductive approach"],
            pyqExampleId: "925be693-fc8d-41bd-8a7a-b3ff768e3487",
            noteAmber: "Paper II, 1 March 2026: the teacher states how temperature falls with height, then students solve problems.",
          },
          {
            cells: ["Meaningful learning is storage and retrieval of information", "False: it is a generative process of making meaning"],
            pyqExampleId: "1c32a7f1-89f8-497c-8580-bcaddbe7d55b",
            noteAmber: "Paper II, 7 February 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher shows photographs of houses from Rajasthan, Kerala, Assam and Kashmir and asks what each roof and wall suggests about the weather there. The children work out that houses are built to suit the climate. Is this an inductive or a deductive approach?",
        steps: [
          "The children start from particular examples, the photographs.",
          "They find the general rule themselves.",
          "Going from examples to a rule is induction.",
        ],
        answer: "Inductive",
      },
      practiceSet: [
        { prompt: "In which step of the 5E model do children apply the idea to new situations?", answer: "Elaborate" },
        { prompt: "Can learning take place outside the school premises?", answer: "Yes. Children learn at home, in the community and in daily life." },
        { prompt: "Which kind of task promotes meaningful learning: recall-based, easy, or challenging?", answer: "Challenging tasks" },
        { prompt: "What does active engagement mean?", answer: "Engagement of both body and mind." },
      ],
      pyqExampleId: "b2a17bbb-3238-4f1b-87c3-25bf7b1dd536",
      traps: [
        {
          title: "Engage comes first, Evaluate last",
          body: "Sequences that start with Explore, Explain or Evaluate are wrong. Engage, Explore, Explain, Elaborate, Evaluate.",
        },
        {
          title: "Storage and retrieval is not meaningful learning",
          body: "A statement calling meaningful learning 'storage and retrieval of information' is false. Making meaning is.",
        },
        {
          title: "Never keep children away from social issues",
          body: "In a 'which should NOT be the teacher's task' item, the answer is the option that stops learners from reflecting on social issues.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2xpscl-democratic",
      name: "A democratic and inclusive classroom",
      intuition:
        "Democracy is learnt by living it. A class where children may ask, disagree and be heard teaches democracy better than any chapter on it.",
      definition:
        "- Democracy and equity are taught **both as knowledge and through the classroom process**: equal voice, fair rules, shared decisions. Class rules framed by the children with everyone's consent make a good introduction to democracy.\n" +
        "- **Encourage questions**; it also helps quiet, introvert children open up. Let **varied opinions be voiced and debated**. A class where children may not ask questions cannot build equity or democracy.\n" +
        "- A **debate** aims at seeing an issue from several perspectives, wide participation and supporting claims with evidence. Winning at any cost is never a goal. A **conflict resolution** approach suits a topic like problems of democracy.\n" +
        "- On **sensitive issues** such as gender and caste: encourage speaking up, teach listening to others, build **trust**. Disagreement is handled with respect, not banned. Help children **challenge gender stereotypes** in everyday life.\n" +
        "- Appreciating **diversity** means being sensitive and respectful about other cultures and reflecting on one's own **prejudices**; slogans are not enough. Teach concepts through the **lived experiences** of individuals and communities, because generalised notions about differences can breed bias.\n" +
        "- **Inclusive resources**: stories and photos of people from many communities and regions, and examples from the children's surroundings.\n" +
        "- For a group task on diversity, form **heterogeneous random groups** (for example through a game), never groups by marks or friendship.\n" +
        "- A **positive climate**: confidence in children's ability, emphasis on completing work well, accepting genuine excuses. Comparing one child or class with another harms it.\n" +
        "- **Current affairs** in class sensitise children to issues, build critical thinking and link everyday events to the topics. Entertainment is not the reason.",
      authoredExample: {
        prompt:
          "In a lesson on work and gender, a boy laughs when a girl says she wants to be a pilot. What is the best response from the teacher?",
        options: [
          "Send the boy out of the class",
          "Ignore the remark and continue with the lesson",
          "Ask the class who can become a pilot, share examples of women pilots, and help the children question the idea that some jobs are only for boys",
          "Advise the girl to choose a job more suitable for girls",
        ],
        steps: [
          "The remark shows a gender stereotype, so it is a chance to teach, not to punish or ignore.",
          "Drop the punishing option (A) and the one that lets the stereotype pass (B).",
          "Drop the option that repeats the stereotype (D).",
          "Option C opens a discussion and lets the children test the stereotype against real examples, so it is the best response.",
        ],
        answer: "(C) Discuss and help the children question the stereotype",
      },
      selfCheckExample: {
        prompt:
          "For a project on 'Festivals of India', a teacher makes groups by asking children to pick numbered chits from a box, so each group gets children from different backgrounds. Is this a good way to form groups?",
        steps: [
          "The chits form groups at random, so nobody is labelled.",
          "Each group is mixed, so children meet different backgrounds and views.",
        ],
        answer: "Yes. Heterogeneous random groups suit a task on diversity",
      },
      practiceSet: [
        { prompt: "Does comparing one student with another in assessment help create a positive classroom?", answer: "No. It creates anxiety and unhealthy competition." },
        { prompt: "Give two reasons for discussing current affairs in a social science class.", answer: "Any two of: it sensitises students to issues, builds critical thinking, links everyday events to the subject's topics." },
        { prompt: "Should a teacher discussing caste discrimination stop all disagreement in class?", answer: "No. Disagreement is handled with respect in a climate of trust." },
        { prompt: "Is reciting slogans about unity enough for children to appreciate India's diversity?", answer: "No. They need respect for other cultures and reflection on their own prejudices." },
      ],
      pyqExampleId: "e14de008-063f-43e7-a170-519b298a5d32",
      traps: [
        {
          title: "Winning at any cost is never a goal",
          body: "In a debate item, the 'not desirable' goal is competition and winning at any cost. Perspectives, participation and evidence are the real goals.",
        },
        {
          title: "Do not ban disagreement",
          body: "Options such as 'non-acceptance of conflicts in the classroom' are wrong. Trust, speaking up and listening are right.",
        },
        {
          title: "Slogans and dominant views exclude",
          body: "Reciting slogans, teaching only dominant views and accepting only textbook answers look harmless but leave many children out.",
        },
        {
          title: "Both knowledge and practice",
          body: "Democracy and equity are taught as knowledge AND through the classroom process. 'Only' either one is wrong.",
        },
      ],
    },
  ],
};
