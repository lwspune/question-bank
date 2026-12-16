import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_LP_PROBLEM_NOTE: SubtopicNote = {
  subtopicName: "Child as a Problem Solver and Scientific Investigator",
  title: "Child as a Problem Solver and Scientific Investigator",
  oneLineDefinition:
    "Children solve problems and investigate the world when they are allowed to guess, test, break problems into parts and think in many directions, and when the teacher helps them past barriers like functional fixedness and mental set.",
  whyItMatters:
    "20 questions: ten from Paper I and ten from Paper II, from the August 2023 session to the February 2026 session. The papers ask which strategies help problem solving (algorithms, heuristics, means-end analysis, analogy, breaking a problem into parts), which barriers hinder it (functional fixedness, response set), how a teacher helps a child who is stuck, and what divergent and critical thinking mean.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetlppr-strategies",
      name: "Problem-solving strategies and barriers",
      intuition:
        "A good problem solver carries many keys and tries them. A poor one keeps pushing the key that worked last time.",
      definition:
        "- **Algorithm**: a step-by-step procedure that guarantees a solution. It suits well-defined problems.\n" +
        "- **Heuristic**: a rule of thumb or shortcut that often works. Heuristics are used for **ill-defined** problems that have no fixed procedure.\n" +
        "- **Means-end analysis** is a heuristic: compare where you are with the goal, and set **sub-goals** to close the gap.\n" +
        "- Other helps: **breaking** a large problem into smaller, manageable parts; **analogical thinking** (using the solution of a similar problem); **verbalisation** (thinking aloud through the steps); **brainstorming**, intuitive guesses and **divergent thinking**.\n" +
        "- Barriers: **functional fixedness** (seeing an object only in its usual use); **response set** or **mental set** (repeating a method that worked before when it does not fit); **fixating on one feature** of a many-sided problem; **overlooking relevant information**; **confirmation bias** (looking only for what supports one's existing beliefs); **belief perseverance** (holding on to a belief despite evidence against it).",
      table: {
        columns: ["Helps problem solving", "Hinders problem solving"],
        rows: [
          {
            cells: ["Algorithms and heuristics", "Functional fixedness"],
            pyqExampleId: "f591013c-246a-466f-bbdf-3aa751fb820d",
            noteAmber: "Paper II, 8 February 2026: the two common strategies are heuristics and algorithms.",
          },
          {
            cells: ["Means-end analysis, for ill-defined problems", "Response set (mental set)"],
            pyqExampleId: "7e447c63-bb03-4218-a30c-8c677bb7f351",
            noteAmber: "Paper I, 8 February 2026: response set hinders problem solving.",
          },
          {
            cells: ["Breaking a big problem into small parts", "Fixating on one feature of a many-sided problem"],
            pyqExampleId: "b1384512-cf74-4d6e-907d-d2d5ba5bcf11",
            noteAmber: "Paper II, 1 March 2026.",
          },
          {
            cells: ["Verbalisation and analogical thinking", "Belief perseverance"],
            pyqExampleId: "e0b57edc-d810-412c-b7ea-b37296755024",
            noteAmber: "Paper II, December 2024 (15 Dec): encourage verbalisation and promote analogical thinking.",
          },
          {
            cells: ["Divergent thinking and brainstorming", "Overlooking relevant information"],
            pyqExampleId: "a37d7ea9-129a-4359-a234-85c587c4d7c4",
            noteAmber: "Paper I, January 2024: problem solving is fostered by divergent thinking.",
          },
          { cells: ["Looking at all the evidence", "Confirmation bias"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Arjun solved ten word problems by adding. The eleventh needs subtraction, but out of habit he adds again. Which barrier is at work?",
        steps: [
          "Arjun repeats a method only because it worked before.",
          "Sticking to an old method when it does not fit the new problem is a response set (mental set).",
        ],
        answer: "Response set (mental set)",
      },
      practiceSet: [
        { prompt: "Which one guarantees a solution: an algorithm or a heuristic?", answer: "An algorithm" },
        { prompt: "Name the heuristic in which you compare the present state with the goal and set sub-goals.", answer: "Means-end analysis" },
        { prompt: "Is confirmation bias a help or a barrier to problem solving?", answer: "A barrier: it looks only for what supports existing beliefs." },
        { prompt: "What is analogical thinking?", answer: "Using the solution of a similar problem solved earlier." },
      ],
      pyqExampleId: "65086b8a-6adb-49ea-bf20-d7ca2310f305",
      traps: [
        {
          title: "An old solution can help or hinder",
          body: "Using a solution that worked on a truly similar problem is analogical thinking and helps. Repeating an old method when it does not fit is response set and hinders.",
        },
        {
          title: "Algorithms and heuristics are strategies",
          body: "Any option that lists algorithms or heuristics as barriers is wrong. The barriers are functional fixedness and response set.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetlppr-guiding",
      name: "Helping a child who is stuck",
      intuition:
        "Give the child a ladder, not a lift: a hint she can climb on, not the answer.",
      definition:
        "- A child grows as a problem solver by **working through difficulty**: guessing, trying, failing and trying again.\n" +
        "- When a child is stuck, **encourage her to keep trying** and give **scaffolding**: a hint, a question, a simpler related case. Never give the ready-made solution, tell her to skip or give up, or punish her.\n" +
        "- Let children **brainstorm** and make **intuitive guesses**. Do not steer them away from difficult problems.\n" +
        "- **Active engagement** means children ask, explore and investigate. Memorising, chasing marks and treating the textbook as the only source of knowledge are passive.\n" +
        "- Children are natural **scientific investigators**. Teach topics like floating and sinking by letting them **predict, test and explain** with the teacher's guidance (guided discovery), not by lecture, video or slides alone.\n" +
        "- A teacher should keep examining her **own attitudes and biases**, which shape how she treats and judges children.",
      authoredExample: {
        prompt:
          "Class 3 is asked: 'Which keeps an ice cube from melting longest: a cloth wrap, a newspaper wrap or no wrap?' A child asks the teacher to just tell them the answer. What should the teacher do?",
        options: [
          "Tell the answer so that time is saved",
          "Ask the children to predict, wrap three ice cubes, check them every ten minutes and explain what they see",
          "Show a video that gives the answer",
          "Ask the children to skip the question because it is not in the book",
        ],
        steps: [
          "Drop the options that take the thinking away from the children: telling the answer (A) and a video that gives it (C).",
          "Drop the option that avoids the problem: skipping it (D).",
          "Keep the option where children predict, test and explain (B). They investigate like scientists while the teacher guides.",
          "If a child gets stuck during the test, the teacher offers a hint or a question, not the answer.",
        ],
        answer: "(B) Let the children predict, test and explain",
      },
      selfCheckExample: {
        prompt:
          "Ten-year-old Ruchi has tried a puzzle three times and wants to give up. Which response builds her problem-solving skill: (a) 'Leave it and try the next one'; (b) 'Here is the answer'; (c) 'What did you try first? What if you start from the end?'",
        steps: [
          "(a) avoids the problem and (b) takes the thinking away.",
          "(c) encourages her to keep going and gives a guiding question, which is scaffolding.",
        ],
        answer: "(c): encourage her and scaffold with a question",
      },
      practiceSet: [
        { prompt: "Should a teacher discourage intuitive guesses?", answer: "No. Guessing and testing is how children investigate." },
        { prompt: "Is giving a struggling child the solution a good way to build her problem-solving skill?", answer: "No. It removes the thinking; give a hint or a question instead." },
        { prompt: "Which approach would a constructivist teacher use to teach floating and sinking: a lecture or guided discovery?", answer: "Guided discovery" },
        { prompt: "Why should a teacher keep examining her own biases?", answer: "Her attitudes shape how she treats and judges children." },
      ],
      pyqExampleId: "40856777-9372-4e01-8a6c-636e40084ac7",
      traps: [
        {
          title: "Ready answers are not help",
          body: "Giving the solution, telling the child to skip, or punishing her are always wrong. Encourage and scaffold.",
        },
        {
          title: "Watching is not discovering",
          body: "Lectures, videos and slide shows deliver information to passive listeners. A constructivist teacher lets children investigate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetlppr-thinking",
      name: "Divergent, convergent and critical thinking",
      intuition:
        "Divergent thinking opens many doors. Convergent thinking walks through the one right door. Critical thinking checks whether the door is real.",
      definition:
        "- **Divergent thinking** produces **many possible answers**. It goes with creativity and helps problem solving.\n" +
        "- **Convergent thinking** narrows down to **one correct answer**.\n" +
        "- Neither kind belongs only to maths or only to language.\n" +
        "- **Critical thinking** means the ability to **question**, to **reflect on oneself**, to **test assumptions** one already holds, and to judge **evidence logically and systematically**. Thinking convergently is not its mark.\n" +
        "- Build critical and creative thinking with **open-ended questions** and tasks that demand **logical reasoning, analysis, synthesis and evaluation**. Mere recall, rote rehearsal, lectures with notes and multiple-choice tests do not build it.",
      table: {
        columns: ["Kind of thinking", "What it does", "How a teacher builds it"],
        rows: [
          {
            cells: ["Divergent", "Finds many possible answers to one question", "Open-ended questions and brainstorming"],
            pyqExampleId: "91790bb5-aac8-4fdc-9bd5-0fed5ecdb071",
            noteAmber: "Paper I, January 2024: divergent thinking encourages many answers; convergent is fixed on one.",
          },
          { cells: ["Convergent", "Finds the one correct answer", "Questions with a single right answer"] },
          {
            cells: ["Critical", "Questions, reflects, tests assumptions and weighs evidence", "Tasks of reasoning, analysis and evaluation"],
            pyqExampleId: "a04ce5bc-dac1-4494-8996-167e23c7517e",
            noteAmber: "Paper II, 1 March 2026: questioning, self-reflection and testing assumptions mark critical thinking.",
          },
          {
            cells: ["Creative", "Makes new ideas and solutions", "Open-ended problems where students find their own solutions"],
            pyqExampleId: "3fe37a32-2e5d-42a9-8d99-60f7e6158823",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A teacher asks: 'In how many ways can you use an old newspaper?' Which kind of thinking does this invite?",
        steps: [
          "The question has no single right answer.",
          "Producing many possible answers is divergent thinking.",
        ],
        answer: "Divergent thinking",
      },
      practiceSet: [
        { prompt: "'What is 7 × 8?' invites which kind of thinking?", answer: "Convergent thinking" },
        { prompt: "How should evidence be treated in critical thinking?", answer: "It should be evaluated logically and systematically, not accepted without analysis." },
        { prompt: "Is the ability to think convergently a mark of critical thinking?", answer: "No. Critical thinking is questioning, self-reflection and testing assumptions." },
        { prompt: "Which kind of thinking helps problem solving by producing many approaches?", answer: "Divergent thinking" },
      ],
      pyqExampleId: "6e91428a-c05c-40b5-af64-ca36ef5fe07a",
      traps: [
        {
          title: "Not a maths-versus-language split",
          body: "Options that tie divergent or convergent thinking to mathematical or verbal ability are wrong.",
        },
        {
          title: "Critical is not convergent",
          body: "Critical thinking questions and tests ideas. Narrowing down to one answer is convergent thinking, a different thing.",
        },
      ],
    },
  ],
};
