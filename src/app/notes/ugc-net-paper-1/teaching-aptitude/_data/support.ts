import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_TA_SUPPORT_NOTE: SubtopicNote = {
  subtopicName: "Teaching support systems",
  title: "Teaching support systems",
  oneLineDefinition:
    "The resources that support teaching: the traditional chalk-and-textbook system, the kinds of classroom resources, and the online tools for polls, quizzes, videos, presentations, whiteboards and course management.",
  whyItMatters:
    "21 questions, from eighteen of the 20 shifts. Nineteen of them are about online tools, set as match-the-list or choose-the-tools items: seven on live polls and quizzes (Mentimeter, Poll Everywhere, Slido, Kahoot), eight on tools that make videos, presentations, whiteboards and interactive content, and four on learning management systems and other platforms. The other two ask about the traditional support system and the four kinds of classroom resources.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugntasu-polling",
      name: "Tools for live polls, quizzes and revision",
      intuition:
        "Group the tools by the one job each does. If the job is 'collect answers from the class right now', the answer is a polling tool, never a video or design program.",
      definition:
        "- **Live polling** tools collect answers from an audience and show the results at once: **Mentimeter** (polls, quizzes and word clouds, for example before and after a session), **Poll Everywhere**, **Slido** and **Strawpoll**.\n" +
        "- **SurveyMonkey** builds surveys and collects responses online; it is usually listed with the polling tools.\n" +
        "- **Quiz tools** with immediate feedback: **Kahoot** (game-based quizzes) and **Google Forms** (set up as a self-marking quiz).\n" +
        "- **Quizlet** is built around digital flashcards and study sets. **Padlet** is a collaborative digital bulletin board.\n" +
        "- A **rubric** is not software but a scoring guide of criteria and levels: it gives criteria-based assessment and feedback.\n" +
        "- Not polling tools: **Camtasia** (screen recording and video editing), **Adobe Illustrator** (vector graphics), **Flipgrid** (video discussion), **Labster** (virtual science labs).",
      table: {
        columns: ["Tool", "What it does"],
        rows: [
          {
            cells: ["Mentimeter", "Live polls, quizzes and word clouds during a session"],
            pyqExampleId: "9ac23941-befc-484b-a0e2-08ea06f08be2",
            noteAmber: "3 September 2024, Shift 1: pre- and post-session polls.",
          },
          {
            cells: ["Poll Everywhere", "Real-time polling of an audience"],
            pyqExampleId: "b82b48d8-ca6b-4708-9f52-66bd9178851d",
            noteAmber: "28 August 2024, Shift 1: matched with Labster, Google Earth and Kahoot.",
          },
          { cells: ["Slido", "Live polls and audience questions"] },
          {
            cells: ["Strawpoll", "Quick online polls"],
            pyqExampleId: "30d87c20-a7eb-41e0-9aba-a962e2bacaa7",
            noteAmber: "3 September 2024, Shift 2: every tool except Camtasia could poll.",
          },
          {
            cells: ["SurveyMonkey", "Online surveys and their responses"],
            pyqExampleId: "028d78f9-39f8-4746-90ea-7f0239ac04d1",
            noteAmber: "30 August 2024, Shift 2: listed with the polling tools, Labster left out.",
          },
          {
            cells: ["Kahoot", "Game-based quizzes with instant right-or-wrong feedback"],
            pyqExampleId: "abd1c141-4d3b-4bfc-96db-aba801ebab64",
            noteAmber: "4 September 2024, Shift 2: Google Forms and Kahoot for a formative quiz.",
          },
          { cells: ["Google Forms", "Forms and self-marking quizzes"] },
          {
            cells: ["Quizlet", "Interactive flashcards and study sets"],
            pyqExampleId: "6bf5773a-c1ba-4b2c-925a-ed5344ccc809",
            noteAmber: "2 September 2024, Shift 2: matched with Padlet, rubrics and Mentimeter.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A lecturer wants three things: (a) a quick show-of-hands vote from the class during an online lecture, (b) a set of flashcards students can revise from at home, (c) a quiz that marks itself and shows each student the right answers. Name one suitable tool for each.",
        steps: [
          "(a) A live vote needs a polling tool: Mentimeter, Poll Everywhere, Slido or Strawpoll.",
          "(b) Flashcards and study sets are what Quizlet is built for.",
          "(c) A self-marking quiz with feedback: Google Forms or Kahoot.",
        ],
        answer: "(a) Mentimeter (or Slido, Strawpoll). (b) Quizlet. (c) Google Forms (or Kahoot)",
      },
      practiceSet: [
        { prompt: "Which tool is built around digital flashcards?", answer: "Quizlet" },
        { prompt: "Name two tools for live polls during a lecture.", answer: "Any two of Mentimeter, Poll Everywhere, Slido and Strawpoll." },
        { prompt: "Can Camtasia run a live poll?", answer: "No. It records the screen and edits video." },
        { prompt: "What does a rubric give the teacher?", answer: "Criteria-based assessment and feedback." },
      ],
      pyqExampleId: "52981bc8-312b-43f5-a648-2fd07907ce0d",
      traps: [
        {
          title: "Strike out the non-pollers first",
          body: "Camtasia, Adobe Illustrator, Flipgrid and Labster appear in every polling item. Cross them off, then pick the option that keeps all the polling tools.",
        },
        {
          title: "Labster is a lab",
          body: "Labster gives virtual science laboratories and simulations. It is never the answer for polls, quizzes or mind maps.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugntasu-creation",
      name: "Tools for videos, presentations and whiteboards",
      intuition:
        "Each tool makes one kind of thing: a video, a presentation, a shared board, a mind map or a lab. Name the thing the teacher wants to make, and the tool follows.",
      definition:
        "- **Video**: **Camtasia** records the screen and edits video; **Plotagon** turns a typed script into an animated video; **EDpuzzle** lets a teacher crop a video, record a voice-over and embed questions that students answer as they watch; **Flipgrid** (now Flip) collects short student video responses.\n" +
        "- **Presentations and lessons**: **Prezi** (a zoomable canvas, good for interactive timelines), **Canva** (attractive designs with embedded video) and **Book Creator** (interactive digital books).\n" +
        "- **Interactive whiteboards**: **Jamboard**, **Stormboard** and **Conceptboard**, on which a teacher builds lessons, writes over documents and works with students in real time. **Miro** is a similar online whiteboard for collaboration.\n" +
        "- **Others**: **MindMeister** (mind maps linking concepts and ideas), **H5P** (a free, open-source, JavaScript-based framework for interactive content inside an existing CMS or LMS), **Labster** (virtual science labs), **Google Earth** (virtual field trips), **Audacity** (recording and editing audio), **Adobe Illustrator** (static vector graphics), **Evernote** (notes), **GitHub** (storing and sharing code).",
      table: {
        columns: ["Tool", "Kind", "What it does"],
        rows: [
          {
            cells: ["Camtasia", "Video", "Records the screen and edits the video for sharing"],
            pyqExampleId: "3689dbf0-dfb7-4a28-929f-dd5344f32970",
            noteAmber: "27 August 2024, Shift 2: recording a demonstration of Newton's laws.",
          },
          {
            cells: ["Plotagon", "Video", "Makes animated videos from a typed script"],
            pyqExampleId: "03f81264-d7d4-4e87-ab32-276c33b58496",
            noteAmber: "28 August 2024, Shift 2: matched with MindMeister, GitHub and Mentimeter.",
          },
          {
            cells: ["EDpuzzle", "Video", "Embeds questions in a video that students answer while watching"],
            pyqExampleId: "f61c4ade-c630-4346-ac6d-3fdeab0e0673",
            noteAmber: "29 August 2024, Shift 1.",
          },
          {
            cells: ["Prezi", "Presentation", "Zoomable canvas for interactive, multimedia timelines"],
            pyqExampleId: "16501e5b-8070-4332-81e7-af08926e5096",
            noteAmber: "21 August 2024, Shift 1: a timeline of art movements.",
          },
          {
            cells: ["Canva, Book Creator", "Presentation", "Attractive lessons and digital books with embedded video"],
            pyqExampleId: "91a71a11-e15a-4dd1-a689-0d2162f0b275",
            noteAmber: "27 August 2024, Shift 1.",
          },
          {
            cells: ["Jamboard, Stormboard, Conceptboard", "Whiteboard", "Build lessons, annotate and collaborate in real time"],
            pyqExampleId: "10ff17c0-7f58-469b-adc6-8497326c8ff1",
            noteAmber: "21 August 2024, Shift 2.",
          },
          { cells: ["MindMeister", "Mind map", "Links concepts, ideas and information"] },
          {
            cells: ["H5P", "Content framework", "Free, open-source interactive content inside a CMS or LMS"],
            pyqExampleId: "51795a1c-7aae-49d3-8235-2e7ca2b6786e",
            noteAmber: "2 September 2024, Shift 1.",
          },
          { cells: ["Labster", "Virtual lab", "Science laboratory simulations"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A chemistry teacher wants (a) to record her screen while she solves a problem and then trim the recording, (b) to let students try a titration in a virtual laboratory, (c) a class mind map linking the ideas of the chapter. Name one tool for each.",
        steps: [
          "(a) Screen recording plus editing: Camtasia.",
          "(b) Virtual science labs: Labster.",
          "(c) Mind maps: MindMeister.",
        ],
        answer: "(a) Camtasia. (b) Labster. (c) MindMeister",
      },
      practiceSet: [
        { prompt: "Which tool turns a typed script into an animated video?", answer: "Plotagon" },
        { prompt: "Is H5P free, and is it open source?", answer: "Yes to both. It is a free, open-source framework based on JavaScript." },
        { prompt: "Name one interactive whiteboard tool.", answer: "Jamboard, Stormboard, Conceptboard or Miro." },
        { prompt: "Which tool builds interactive digital books?", answer: "Book Creator" },
      ],
      pyqExampleId: "1e7ba066-7c66-47cd-aed7-5995626660b8",
      traps: [
        {
          title: "Video tools are not whiteboards",
          body: "Camtasia records and edits video and Plotagon animates scripts. Neither is an interactive whiteboard, though both are offered in whiteboard items.",
        },
        {
          title: "Prezi, not Illustrator, for a timeline",
          body: "An interactive, multimedia timeline needs Prezi's zoomable canvas. Adobe Illustrator draws static graphics and Google Forms makes quizzes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugntasu-platforms",
      name: "Learning management systems and other platforms",
      intuition:
        "A learning management system is the course's home: readings, quizzes, forums and grades in one place. Every other platform does one narrower job.",
      definition:
        "- A **Learning Management System (LMS)** is a platform for creating, delivering and managing course content, assignments, quizzes, discussion forums and grades. Examples: **Moodle** (open source), **Canvas**, **Blackboard Learn**, **Schoology** and **Edmodo**.\n" +
        "- **Zoom** is video conferencing for live classes; it is not an LMS. **Strawpoll** makes polls; it is not an LMS either.\n" +
        "- Other platforms the paper names: **Virbela** (a virtual reality, 3D campus), **Audacity** (recording audio for podcasts), **Trello** (boards and cards for group projects and tasks), **Hootsuite** (managing and analysing social media campaigns), **GitHub Classroom** (setting and managing coding assignments) and **Flipgrid** (recording short videos with effects and sharing them in groups).",
      table: {
        columns: ["Kind of tool", "Examples", "Used for"],
        rows: [
          {
            cells: ["Learning management system", "Moodle, Canvas, Blackboard Learn, Schoology, Edmodo", "Course content, readings, quizzes, forums and grades"],
            pyqExampleId: "6e3330c4-c2e0-4e7e-9d51-73da48cd8356",
            noteAmber: "29 August 2024, Shift 2: every platform except Zoom.",
          },
          { cells: ["Video conferencing", "Zoom", "Live online classes and meetings"] },
          {
            cells: ["Virtual reality", "Virbela", "A virtual 3D campus"],
            pyqExampleId: "16377af7-56aa-442f-bf63-13ab6e04c025",
            noteAmber: "3 September 2024, Shift 1: matched with Canvas, Zoom and Audacity.",
          },
          { cells: ["Podcast", "Audacity", "Recording and editing audio"] },
          {
            cells: ["Project management", "Trello", "Group projects and tasks"],
            pyqExampleId: "98a8a3cf-a855-4122-8f9c-aeb9ae869eb8",
            noteAmber: "30 August 2024, Shift 1: matched with Hootsuite, GitHub Classroom and Flipgrid.",
          },
          { cells: ["Social media management", "Hootsuite", "Scheduling and analysing campaigns"] },
          { cells: ["Coding", "GitHub Classroom", "Setting and managing coding assignments"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A college wants one place for weekly readings, a quiz bank, discussion forums and grades, and a separate tool for its live lectures. Which kind of tool does each need? Give one example of each.",
        steps: [
          "Readings, quizzes, forums and grades in one place: a learning management system, such as Moodle or Canvas.",
          "Live lectures: video conferencing, such as Zoom.",
        ],
        answer: "An LMS (Moodle) for the course; video conferencing (Zoom) for live lectures",
      },
      practiceSet: [
        { prompt: "Is Zoom a learning management system?", answer: "No. It is a video-conferencing tool." },
        { prompt: "Which platform named in the paper gives a virtual 3D campus?", answer: "Virbela" },
        { prompt: "A teacher wants student groups to track their project tasks on boards and cards. Which tool fits?", answer: "Trello" },
        { prompt: "Which tool records and edits audio for a podcast?", answer: "Audacity" },
      ],
      pyqExampleId: "e861a69c-baae-49cf-bcbb-2723b715a166",
      traps: [
        {
          title: "Zoom is not an LMS",
          body: "In every LMS item, Zoom and Strawpoll are the ones to drop. Moodle, Canvas, Blackboard Learn, Schoology and Edmodo stay.",
        },
        {
          title: "GitHub or GitHub Classroom",
          body: "GitHub stores and shares code for people working together; GitHub Classroom is the version for setting and managing coding assignments. Match by the word 'assignments'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugntasu-resources",
      name: "The traditional support system and kinds of resources",
      intuition:
        "Some resources can be bought and counted, others live in how a school works and what its teachers believe. The traditional system leans almost wholly on the first kind.",
      definition:
        "- The **traditional (teacher-centred) support system**, also called **'back to basics'**: the teacher controls the class and teaches with chalk and blackboard; charts, maps and textbooks are the main resources, with handouts made by the teacher.\n" +
        "- Self-learning tools that make the student responsible, and virtual labs, belong to learner-centred and ICT-based support, not to the traditional system.\n" +
        "- Classroom resources are sorted into four kinds: **simple**, **compound**, **complex** and **abstract** (table).",
      table: {
        columns: ["Kind of resource", "Meaning", "Example"],
        rows: [
          { cells: ["Simple", "Physical; can be bought, adjusted and measured", "Textbooks, blackboard, chalk"] },
          { cells: ["Compound", "Two or more resources used together", "Smaller classes combined with technology"] },
          { cells: ["Complex", "Hard to see and measure; set in relationships and practices", "Teacher accountability, decision making"] },
          { cells: ["Abstract", "Cannot be bought, measured or adjusted easily", "Instructional approaches, teaching philosophies"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Sort each into simple, complex or abstract: (a) a set of science models bought for the lab, (b) a staff culture of planning lessons together, (c) the school's belief in activity-based teaching.",
        steps: [
          "(a) Physical and can be bought: simple.",
          "(b) Exists in relationships and practice, hard to measure: complex.",
          "(c) A philosophy of teaching, which cannot easily be bought or adjusted: abstract.",
        ],
        answer: "(a) Simple. (b) Complex. (c) Abstract",
      },
      practiceSet: [
        { prompt: "Is a blackboard a simple or a complex resource?", answer: "Simple" },
        { prompt: "What is the traditional teaching method also called?", answer: "The 'back to basics' system" },
        { prompt: "Do virtual labs belong to the traditional support system?", answer: "No. They are ICT-based support." },
        { prompt: "In the traditional system, who is responsible for controlling the class?", answer: "The teacher" },
      ],
      pyqExampleId: "1e749da1-92e7-4d7d-ad0c-7cef1e43d75a",
      traps: [
        {
          title: "Self-learning is not traditional",
          body: "Statements that make the student responsible for self-learning tools, or that bring in virtual labs, are false for the traditional system.",
        },
        {
          title: "Complex or abstract",
          body: "A complex resource exists in practice but is hard to measure (teacher accountability). An abstract one cannot easily be bought, measured or adjusted (a teaching philosophy).",
        },
      ],
    },
  ],
};
