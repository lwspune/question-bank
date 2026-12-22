import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_TA_METHODS_NOTE: SubtopicNote = {
  subtopicName: "Methods of teaching",
  title: "Methods of teaching",
  oneLineDefinition:
    "Teacher-centred and learner-centred approaches, the modern methods the paper describes in classroom situations (flipped classroom, inquiry, cognitive apprenticeship, KWL), and the types of teaching from micro to co-teaching.",
  whyItMatters:
    "12 questions, from eleven of the 20 shifts. Two describe a flipped classroom and ask its name. The others ask for the features of the learner-centred approach, which methods are not modern or ICT based, the aims of questioning, the founder of the project method, the phases of inquiry-based learning, cognitive apprenticeship, the KWL chart, deliberate practice, the types of teaching (macro, micro, station, co-operative) and the teacher's dilemmas in constructivist teaching.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugntame-approaches",
      name: "Teacher-centred and learner-centred approaches",
      intuition:
        "Ask who is doing the thinking. If it is mostly the teacher, the approach is teacher-centred; if the learners question, explore and decide, it is learner-centred.",
      definition:
        "- A **teacher-centred** approach stresses knowledge; the teacher decides the subject matter and every learner gets the same exposure. Lecture, chalk and talk, and recitation and memorisation are traditional, teacher-centred methods that need no technology.\n" +
        "- A **learner-centred** approach stresses skills, is built on the learner's needs, settles the subject matter cooperatively and allows varied exposure. Flipped classrooms, mind maps and gamification are modern methods, usually supported by ICT.\n" +
        "- The **question-answer technique** aims to test knowledge, locate difficulties and promote thinking and originality. Questioning to frighten learners or shake their confidence is never a proper aim.\n" +
        "- The **project method** was developed by **William H. Kilpatrick** (1918) from **John Dewey's** idea of learning by doing. Other methods and their founders: heuristic method (H.E. Armstrong), Dalton plan (Helen Parkhurst), programmed instruction (B.F. Skinner), kindergarten (Froebel).\n" +
        "- **Constructivism in practice** (Windschitl) brings four kinds of dilemma: conceptual, pedagogical, cultural and political. The **pedagogical** ones: deeper knowledge of the subject, managing discussion and group work, honouring students' own thinking while staying faithful to accepted ideas of the discipline, and mastering facilitation. Accountability to stakeholders is a **political** dilemma.",
      table: {
        columns: ["Point", "Teacher-centred", "Learner-centred"],
        rows: [
          { cells: ["Emphasis", "Knowledge", "Skills and abilities"] },
          { cells: ["Subject matter", "Decided by the teacher", "Decided cooperatively with learners"] },
          { cells: ["Exposure", "Uniform for all", "Varied, to suit each learner"] },
          { cells: ["Teacher's role", "Main source of knowledge", "Facilitator and guide"] },
          {
            cells: ["Typical methods", "Lecture, chalk and talk, recitation", "Project, discussion, flipped classroom, gamification"],
            pyqExampleId: "52d54755-25d2-465c-a9aa-1447fa317968",
            noteAmber: "23 August 2024, Shift 2: recitation and chalk and talk were the two not modern or ICT based.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which two of these are modern, ICT-supported methods? (a) Podcast lessons for revision. (b) Dictating notes for students to copy. (c) A quiz game the class plays on their phones. (d) Reciting tables aloud until learnt.",
        steps: [
          "(b) and (d) are traditional, teacher-centred methods that need no technology.",
          "(a) uses recorded audio and (c) brings game elements through an app: both modern and ICT based.",
        ],
        answer: "(a) and (c)",
      },
      practiceSet: [
        { prompt: "Who developed the project method, and in which year?", answer: "William H. Kilpatrick, in 1918, building on John Dewey's ideas." },
        { prompt: "Which method is linked with H.E. Armstrong?", answer: "The heuristic method" },
        { prompt: "In a learner-centred approach, who decides the subject matter?", answer: "The teacher and the learners together." },
        { prompt: "Is locating a learner's difficulty a proper aim of the question-answer technique?", answer: "Yes. Testing knowledge, locating difficulty and promoting thinking are its aims." },
      ],
      pyqExampleId: "ae22da88-375a-4457-9543-9672596a89f9",
      traps: [
        {
          title: "Dewey when Kilpatrick is missing",
          body: "Kilpatrick developed the project method, but the options may leave him out. Then pick John Dewey, whose philosophy it rests on, not Crow and Crow or Robert Mager.",
        },
        {
          title: "Political, not pedagogical",
          body: "Among constructivist dilemmas, confronting accountability with stakeholders in the school community is political. The other four in the usual list are pedagogical.",
        },
        {
          title: "Chalk and talk is not ICT",
          body: "When asked which methods are NOT modern or ICT based, pick the traditional pair: recitation and memorisation, and chalk and talk.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugntame-modern",
      name: "Naming the method in a classroom situation",
      intuition:
        "These items describe what a teacher does and ask for the method's name. Find the one feature that defines it: where the content is met, who guides whom, or what the learner records.",
      definition:
        "- **Flipped classroom**: learners meet new content at home (usually a recorded video), and class time is used for hands-on work, discussion and problem solving.\n" +
        "- **Inquiry-based learning** (Pedaste and colleagues) runs in five phases: **orientation** (the topic and curiosity), **conceptualization** (questions or hypotheses), **investigation** (exploring and analysing data), **conclusion**, and **discussion** (communicating and reflecting).\n" +
        "- **Cognitive apprenticeship** (Collins, Brown and Newman): a less experienced learner gains knowledge and skill under an expert, who models, coaches and slowly withdraws support (scaffolding and fading).\n" +
        "- **KWL chart**: learners write what they **Know**, what they **Want** to know, and, afterwards, what they have **Learned**. It makes them think about their own thinking, so it builds metacognition.\n" +
        "- **Deliberate practice** (Ericsson): a task of the right difficulty, informative feedback, enough chances to repeat and chances to correct errors. A task that is too easy or too hard defeats it.\n" +
        "- **Synchronous** learning happens live, at the same time for all; **asynchronous** learning happens at each learner's own time.",
      authoredExample: {
        prompt:
          "A geography teacher asks: 'Why is our town hotter than the village nearby?' Students suggest possible reasons, measure the temperature at both places for a week, decide what their readings show, and then present and debate their findings. Name the approach and the phase of each step.",
        steps: [
          "Raising the question and the class's curiosity is orientation.",
          "Suggesting possible reasons is framing hypotheses: conceptualization.",
          "Measuring temperatures for a week is investigation.",
          "Deciding what the readings show is the conclusion.",
          "Presenting and debating the findings is discussion. Five phases in this order mark inquiry-based learning.",
        ],
        answer: "Inquiry-based learning: orientation, conceptualization, investigation, conclusion, discussion",
      },
      selfCheckExample: {
        prompt:
          "A trainee surgeon first watches an expert operate, then operates while the expert guides each step, and the expert steps back a little more every week. Which model of learning is this?",
        steps: [
          "A novice learns under an expert: an apprenticeship.",
          "The expert models, coaches and then withdraws support (fading), applied to thinking and skill.",
        ],
        answer: "Cognitive apprenticeship",
      },
      practiceSet: [
        { prompt: "What do the three letters of a KWL chart stand for?", answer: "What I Know, what I Want to know, what I have Learned." },
        { prompt: "Which phase of inquiry-based learning comes just after orientation?", answer: "Conceptualization" },
        { prompt: "Is a task far too easy for the learner suitable for deliberate practice?", answer: "No. The task must sit just beyond the learner's present skill." },
        { prompt: "Students watch a recorded lecture whenever they like, with no live session. Is this synchronous or asynchronous learning?", answer: "Asynchronous" },
      ],
      pyqExampleId: "fa87182a-31b3-4363-a0ed-8f5f9aa910c7",
      traps: [
        {
          title: "Flipped, not asynchronous",
          body: "A video at home followed by active work in class is a flipped classroom. 'Asynchronous learning' describes only the home part, so it is not the best answer.",
        },
        {
          title: "Collaborative is not the defining feature",
          body: "The class activity in a flipped lesson may be collaborative or problem based, but what defines it is swapping home study and class time.",
        },
        {
          title: "KWL is for metacognition",
          body: "When a teacher wants students to think about their own thinking, the answer is the KWL chart, not overlearning, rote learning or an algorithm.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugntame-types",
      name: "Types of teaching: macro, micro and co-teaching",
      intuition:
        "Macro teaching is an ordinary full lesson; micro teaching shrinks the lesson to train one skill; co-teaching puts two teachers in one class.",
      definition:
        "- **Macro teaching**: one teacher instructs the whole class at one time, for a full period.\n" +
        "- **Micro teaching**: a scaled-down training technique in pre-service teacher education, first developed at **Stanford University** (1961). A trainee teaches a small group (5 to 10 pupils) for 5 to 10 minutes, practising **one skill** at a time.\n" +
        "- The **micro teaching cycle**: plan, teach, feedback, replan, reteach, re-feedback. In the Indian model the timings are teach 6 minutes, feedback 6, replan 12, reteach 6 and re-feedback 6.\n" +
        "- **Co-teaching (cooperative teaching)**: two teachers work with one class together. Its models include **station teaching** (content divided among teachers, students rotate between them), **parallel teaching** (the class split in two, each teacher teaching the same lesson to one half), **one teach, one assist** and **team teaching**.",
      table: {
        columns: ["Type", "What it is"],
        rows: [
          { cells: ["Macro teaching", "Whole-class teaching by one teacher for a full period"] },
          { cells: ["Micro teaching", "Training in one skill with a small group for a few minutes"] },
          { cells: ["Station teaching", "Teachers divide the content; students move from one to the next"] },
          { cells: ["Parallel teaching", "The class is split and each teacher teaches the same lesson to one half"] },
          { cells: ["Co-operative teaching", "Two teachers work on one class together"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In the Indian model of micro teaching, the steps take: teach 6 minutes, feedback 6, replan 12, reteach 6, re-feedback 6. How long is one full cycle, and how long is the part before the replan begins?",
        steps: [
          "Full cycle: 6 + 6 + 12 + 6 + 6 = 36 minutes.",
          "Before the replan come teach and feedback: 6 + 6 = 12 minutes.",
        ],
        answer: "36 minutes in all; 12 minutes before the replan",
      },
      practiceSet: [
        { prompt: "Where was micro teaching first developed?", answer: "At Stanford University, in 1961" },
        { prompt: "Two teachers split the class into halves and each teaches the same lesson to one half. Which co-teaching model is this?", answer: "Parallel teaching" },
        { prompt: "In station teaching, who moves from place to place?", answer: "The students, from one teacher's station to the next." },
        { prompt: "Does micro teaching practise many teaching skills at once?", answer: "No. It trains one skill at a time." },
      ],
      pyqExampleId: "9c7ef446-a59f-4b4c-bad3-27a54e85ab3b",
      traps: [
        {
          title: "Station or parallel",
          body: "In station teaching the content is divided and the students rotate. In parallel teaching the class is divided and each half gets the same lesson.",
        },
        {
          title: "Micro is training",
          body: "Micro teaching belongs to pre-service teacher education. Teaching the whole class for a full period is macro teaching.",
        },
      ],
    },
  ],
};
