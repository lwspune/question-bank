import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_TA_EVALUATION_NOTE: SubtopicNote = {
  subtopicName: "Evaluation systems",
  title: "Evaluation systems",
  oneLineDefinition:
    "The types of assessment (by timing, by what a score is compared with, and authentic tasks), the tools that support them (portfolios, rubrics), and the credit and grading terms of the Choice Based Credit System.",
  whyItMatters:
    "9 questions, from eight of the 20 shifts. Four describe a task or a purpose and ask for the type of assessment (authentic three times, ipsative once). Three ask what portfolios and rubrics are and what goes into them, one matches the terms of the Choice Based Credit System, and one asks how artificial intelligence is used in evaluation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ugntaev-types",
      name: "Choosing the type of assessment",
      intuition:
        "Ask three questions of any assessment: when is it done, what is the score compared with, and is the task a real one? The answers name the type.",
      definition:
        "- **By timing**: **diagnostic** assessment comes before teaching and finds learning gaps; **formative** assessment runs during teaching to improve learning; **summative** assessment comes at the end to judge what was learnt.\n" +
        "- **By what the score is compared with**: **norm-referenced** compares a student with other students (ranking); **criterion-referenced** compares with a fixed standard; **ipsative** compares a learner with their own earlier performance.\n" +
        "- **By who assesses**: self-assessment, **peer assessment** (classmates) and teacher assessment.\n" +
        "- **Authentic assessment** asks learners to apply knowledge and skills to realistic tasks such as projects, experiments, case studies and performances. Its key principle is **real-world contexts and tasks**, and the teacher can watch progress while the work develops. Standardised tasks, tests of basic knowledge only, and tests and quizzes alone are conventional assessment.",
      authoredExample: {
        prompt:
          "Name the type of assessment in each: (a) A driving test is passed by completing every set manoeuvre, whatever other candidates do. (b) A university admits applicants by their percentile among all candidates. (c) Students plan and cost a real fund-raising event for their village. (d) Before a new unit, a teacher gives a short test to find what students do not yet know.",
        steps: [
          "(a) The score is compared with a fixed standard: criterion-referenced.",
          "(b) The score is compared with other candidates: norm-referenced.",
          "(c) A realistic task in a real-world context: authentic assessment.",
          "(d) Done before teaching to find gaps: diagnostic assessment.",
        ],
        answer: "(a) Criterion-referenced. (b) Norm-referenced. (c) Authentic. (d) Diagnostic",
      },
      selfCheckExample: {
        prompt:
          "Midway through a unit, a teacher gives a short ungraded quiz to see which students need more help before the unit ends. Which type of assessment is this?",
        steps: [
          "It happens during teaching, not at the end.",
          "Its purpose is to improve learning, not to award a final grade: formative assessment.",
        ],
        answer: "Formative assessment",
      },
      practiceSet: [
        { prompt: "Which type of assessment ranks a student against classmates?", answer: "Norm-referenced assessment" },
        { prompt: "When is summative assessment done?", answer: "At the end of a unit or course." },
        { prompt: "Is a standardised multiple-choice test an example of authentic assessment?", answer: "No. Authentic assessment sets realistic, real-world tasks." },
        { prompt: "Students mark one another's essays with a checklist. What kind of assessment is this?", answer: "Peer assessment" },
      ],
      pyqExampleId: "d6b6297b-064e-4f06-8563-21839a978b6a",
      traps: [
        {
          title: "Real task, real time: authentic",
          body: "A project, presentation or experiment judged while students carry it out is authentic assessment. Summative comes only at the end, and norm-referenced only ranks.",
        },
        {
          title: "Ipsative is me against me",
          body: "Ipsative assessment compares a learner with their own earlier work. Comparing with peers is norm-referenced; comparing with a fixed standard is criterion-referenced.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugntaev-tools",
      name: "Portfolios and rubrics",
      intuition:
        "A portfolio shows growth over time; a rubric makes the judging open and fair. Both are tools of the newer, criterion-based evaluation.",
      definition:
        "- A **portfolio** is a purposeful collection of a student's work in an area, built over time, that shows **growth, self-reflection and achievement**. It holds finished work, drafts, **reflective writing** on the process, and **peer and teacher feedback**. Standardised test scores do not belong in it: a portfolio is an alternative to that kind of assessment.\n" +
        "- A **rubric** is a scoring guide that lists the **criteria** and the **levels of performance** for each. It is a tool for grading against criteria, it makes marking **transparent and fair**, it **reduces** subjectivity, and its standards are explicit, not arbitrary. It is counted among the innovations in evaluation.\n" +
        "- An **analytic rubric** scores each criterion separately; a **holistic rubric** gives one overall score for the whole piece.",
      table: {
        columns: ["Tool", "What it is", "What belongs in it"],
        rows: [
          {
            cells: ["Portfolio", "A collection of a student's work over time", "Finished work, drafts, reflective writing, peer feedback"],
            pyqExampleId: "9bb42451-3001-4429-9bf3-7efbe74dcddd",
            noteAmber: "29 August 2024, Shift 1: an art portfolio leaves out standardised test scores.",
          },
          { cells: ["Analytic rubric", "Scores each criterion separately", "Criteria, levels and a description for each level"] },
          { cells: ["Holistic rubric", "Gives one overall score", "A description for each overall level"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher marks essays with a grid: content out of 4, organisation out of 3 and language out of 3, with a description of what earns each mark. What kind of tool is the grid, and what is the highest total an essay can get?",
        steps: [
          "Criteria with levels and a description for each mark make it a rubric; scoring each criterion separately makes it analytic.",
          "Highest total: 4 + 3 + 3 = 10.",
        ],
        answer: "An analytic rubric; the highest total is 10",
      },
      practiceSet: [
        { prompt: "Does a rubric increase or reduce subjectivity in marking?", answer: "It reduces it." },
        { prompt: "What does a portfolio show that a single test cannot?", answer: "Growth over time, and the student's own reflection on their work." },
        { prompt: "Which kind of rubric gives one overall score?", answer: "A holistic rubric" },
        { prompt: "Name two things a portfolio contains besides finished work.", answer: "Any two of: drafts, reflective writing, peer feedback, teacher feedback." },
      ],
      pyqExampleId: "83277f1b-ea4b-4659-bb7e-f01fceaef687",
      traps: [
        {
          title: "Rubrics are not arbitrary",
          body: "Statements that a rubric increases subjectivity or lets the evaluator set arbitrary standards are false. Its criteria are fixed and shared in advance.",
        },
        {
          title: "Portfolio, not modelling",
          body: "A collection of work showing growth, reflection and achievement is a portfolio. Modelling is a teaching method and a mastery goal is a kind of motive.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugntaev-cbcs",
      name: "Credits and grades (CBCS) and AI in evaluation",
      intuition:
        "A credit measures how much a course weighs; a grade point measures how well it was done. Multiply the two for each course and share the total over the credits.",
      definition:
        "- Under the UGC **Choice Based Credit System (CBCS)**: an **academic year** is two consecutive semesters, one odd and one even; a **course** is a paper taught under a programme, with defined learning objectives and outcomes.\n" +
        "- A **credit** is the unit by which course work is measured, set by the hours of instruction per week: one credit is one hour of lecture or tutorial, or two hours of practical work, each week.\n" +
        "- Letter grades carry **grade points** on a 10-point scale: O (outstanding) 10, A+ 9, A 8, B+ 7, B 6, C 5, P (pass) 4, F (fail) 0.\n" +
        "- **Credit point** = grade point × number of credits for the course. **SGPA** = total credit points of the semester ÷ total credits. **CGPA** is worked out the same way over all semesters.\n" +
        "- **AI in evaluation** is a software system for **automated scoring**. The instructor grades a sample set of responses, the system learns how the instructor grades and builds a computer model from the rules it infers, then scores the rest. It supports the teacher; it is not the final authority on a student's performance.",
      formula: {
        label: "Semester Grade Point Average",
        latex: "\\text{SGPA} = \\dfrac{\\sum C_i \\times G_i}{\\sum C_i}",
        symbols: [
          { symbol: "\\(C_i\\)", meaning: "credits of course i" },
          { symbol: "\\(G_i\\)", meaning: "grade point earned in course i" },
        ],
      },
      authoredExample: {
        prompt:
          "In a semester a student takes three courses: 4 credits with grade A, 3 credits with grade B+, and 3 credits with grade O. Find the SGPA.",
        steps: [
          "Grade points: A is 8, B+ is 7, O is 10.",
          "Credit points: \\(4 \\times 8 = 32\\), \\(3 \\times 7 = 21\\), \\(3 \\times 10 = 30\\). Total \\(32 + 21 + 30 = 83\\).",
          "Total credits: \\(4 + 3 + 3 = 10\\).",
          "SGPA \\(= 83 \\div 10 = 8.3\\).",
        ],
        answer: "SGPA = 8.3",
      },
      selfCheckExample: {
        prompt:
          "A student earns grade point 9 in a 4-credit course and grade point 6 in a 2-credit course. What is each course's credit point, and the SGPA?",
        steps: [
          "Credit points: \\(9 \\times 4 = 36\\) and \\(6 \\times 2 = 12\\).",
          "SGPA \\(= (36 + 12) \\div (4 + 2) = 48 \\div 6 = 8\\).",
        ],
        answer: "36 and 12; SGPA = 8",
      },
      practiceSet: [
        { prompt: "A student earns grade A (grade point 8) in a 2-credit course. What is the credit point?", answer: "16" },
        { prompt: "How many hours of practical work a week make one credit?", answer: "Two hours" },
        { prompt: "What grade point does an O (outstanding) carry on the 10-point scale?", answer: "10" },
        { prompt: "In AI-based evaluation, what does the instructor do first?", answer: "Grades a sample set of responses, from which the system infers the grading rules." },
      ],
      pyqExampleId: "180e86f7-5d27-43c8-b3c6-3a12f8358361",
      traps: [
        {
          title: "Credit is not credit point",
          body: "A credit measures the course work (hours of instruction per week). A credit point is the grade point multiplied by the credits.",
        },
        {
          title: "Divide by credits, not by courses",
          body: "SGPA shares the total credit points over the total credits. Dividing 83 by the 3 courses instead of the 10 credits gives a wrong 27.7.",
        },
        {
          title: "AI is not the final authority",
          body: "AI scores responses by the rules it learns from the instructor. A statement that it is the final authority on a student's performance is false.",
        },
      ],
    },
  ],
};
