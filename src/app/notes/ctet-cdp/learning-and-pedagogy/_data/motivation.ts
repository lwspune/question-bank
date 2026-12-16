import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_LP_MOTIVATION_NOTE: SubtopicNote = {
  subtopicName: "Motivation and Learning",
  title: "Motivation and Learning",
  oneLineDefinition:
    "Motivation is what drives a child to learn: from inside (interest, enjoyment) or from outside (rewards, approval), shaped by the goals she sets and by what she blames for her success and failure.",
  whyItMatters:
    "25 questions: eleven from Paper I and fourteen from Paper II, from the August 2023 session to the February 2026 session. The papers ask the difference between intrinsic and extrinsic motivation through everyday examples, mastery and performance goals, how learners explain their success and failure (attribution), and what kind of classroom keeps children wanting to learn.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetlpmo-intrinsic",
      name: "Intrinsic and extrinsic motivation",
      intuition:
        "A child who plays cricket all evening needs no prize for it. That is intrinsic motivation.",
      definition:
        "- **Intrinsic motivation** comes from within: doing a task for its own **interest, enjoyment or satisfaction**.\n" +
        "- **Extrinsic motivation** comes from outside: **rewards, prizes, grades, the approval or praise of others, avoiding punishment**, that is, consequences in the environment. Competing to beat others is also external.\n" +
        "- Teachers raise intrinsic motivation by building the **joy of learning** with interesting, meaningful tasks. Punishment, negative reinforcement, and rewards and prizes all work from outside.\n" +
        "- The two **interact**. A person can feel both at once, and an expected reward can even **weaken** interest in a task, while helpful feedback can strengthen it.",
      table: {
        columns: ["Example", "Type of motivation"],
        rows: [
          {
            cells: ["Playing a musical instrument for the joy of it", "Intrinsic"],
            pyqExampleId: "afd39f9d-8424-4926-aa50-e2cc4f09dd4b",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Dancing in a contest only to win the cash prize", "Extrinsic"],
            pyqExampleId: "0770453d-4934-4911-a381-cbf3b28489e5",
            noteAmber: "Paper II, January 2024.",
          },
          { cells: ["Doing homework to avoid a scolding", "Extrinsic"] },
          { cells: ["Reading about stars because they fascinate her", "Intrinsic"] },
          {
            cells: ["Working for the approval of others", "Extrinsic"],
            pyqExampleId: "851c533c-315a-4f96-9d43-96bee8799b25",
            noteAmber: "Paper I, 8 February 2026: extrinsic comes from the approval of others, intrinsic from personal satisfaction.",
          },
          {
            cells: ["Acting because of consequences in the environment", "Extrinsic"],
            pyqExampleId: "1f23e231-d98e-441c-b660-6d03adae59fd",
            noteAmber: "Paper I, December 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Leela solves extra maths puzzles every evening because she loves the feeling of cracking them. Her brother solves them only because their father pays him ten rupees a puzzle. Name the type of motivation of each.",
        steps: [
          "Leela's drive comes from the activity itself: intrinsic.",
          "Her brother's drive comes from money, a reward outside the activity: extrinsic.",
        ],
        answer: "Leela: intrinsic. Her brother: extrinsic",
      },
      practiceSet: [
        { prompt: "Is a gold-star sticker an intrinsic or an extrinsic motivator?", answer: "Extrinsic" },
        { prompt: "How can a teacher build intrinsic motivation?", answer: "By building the joy of learning through interesting, meaningful tasks." },
        { prompt: "Can a person be motivated intrinsically and extrinsically at the same time?", answer: "Yes. The two interact and can affect each other." },
        { prompt: "Is negative reinforcement a way to raise intrinsic motivation?", answer: "No. It works from outside, so it is extrinsic." },
      ],
      pyqExampleId: "ce63a897-45cb-406e-ab73-4a76dbe859c5",
      traps: [
        {
          title: "Prizes, grades and competition are extrinsic",
          body: "Any motive that depends on a reward, a grade, beating others or avoiding punishment is extrinsic, however eager the child looks.",
        },
        {
          title: "Not mutually exclusive",
          body: "Options saying the two cannot exist together, or never affect each other, are wrong. They interact in complex ways.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetlpmo-goals",
      name: "Mastery and performance goals",
      intuition:
        "One child asks, 'Did I understand it?' Another asks, 'Did I beat Rahul?'",
      definition:
        "- **Mastery (learning) goals**: the learner aims to **understand and improve** her own skill, and measures success against her own earlier performance. Such learners set **realistic, challenging goals**, enjoy learning (**intrinsic motivation**), treat mistakes as part of learning, and hold an **incremental view of ability**: ability grows with effort.\n" +
        "- **Performance-approach goals**: the learner aims to **look able**, get high grades and **beat others**.\n" +
        "- **Performance-avoidance goals**: the learner aims to **avoid looking less able** or foolish in front of peers and teachers.\n" +
        "- Performance goals go with the **entity view** (ability is fixed) and with extrinsic motivation.\n" +
        "- A teacher builds a classroom where motivation is about **understanding and appreciating the process of learning**, not proving one's worth, avoiding shame or competing.",
      table: {
        columns: ["Goal", "The learner wants to", "Example"],
        rows: [
          {
            cells: ["Mastery", "Understand the task and improve her own skill", "Studies hard to understand a topic deeply"],
            pyqExampleId: "9721a500-7047-49ac-868b-1ed41919a36b",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Performance approach", "Look able and do better than others", "Studies hard to get a good grade and beat others"],
            pyqExampleId: "50b539ef-06b5-4d98-8bd9-0fb2e904fd25",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
          {
            cells: ["Performance avoidance", "Avoid looking less able or foolish", "Never asks a question in class for fear of looking stupid"],
            pyqExampleId: "12050dc5-30b2-4330-be8b-ea2393d2da5e",
            noteAmber: "Paper I, 7 February 2026: avoiding the appearance of low ability in front of peers and teachers.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Priya picks the easiest project topic so that she will surely not fail in front of the class. Which goal orientation is this?",
        steps: [
          "Her aim is not to learn or improve, so it is not a mastery goal.",
          "She is not trying to outshine others; she is trying not to look less able.",
        ],
        answer: "Performance-avoidance goal",
      },
      practiceSet: [
        { prompt: "Which view of ability goes with mastery goals: the entity view or the incremental view?", answer: "The incremental view (ability can grow)." },
        { prompt: "A student wants the highest marks in class to show he is the best. Which goal orientation is this?", answer: "Performance-approach" },
        { prompt: "Against whom does a mastery-oriented learner measure her success?", answer: "Against her own earlier performance." },
        { prompt: "What should be the main focus of students' motivation in a healthy classroom?", answer: "Understanding and enjoying the process of learning." },
      ],
      pyqExampleId: "84390c0f-37e6-410a-b824-42584b899e3c",
      traps: [
        {
          title: "Avoidance is still a performance goal",
          body: "Wanting not to look foolish is about how one appears to others, so it is a performance-avoidance goal, not a mastery goal.",
        },
        {
          title: "Mastery is about learning, not approval",
          body: "Options that describe mastery goals as avoiding failure or gaining approval are wrong. Mastery means improving one's own skill and understanding.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetlpmo-attribution",
      name: "Attributions for success and failure",
      intuition:
        "'I failed because I did not practise' leads to more practice. 'I failed because I am no good at maths' leads to giving up.",
      definition:
        "- **Attribution theory** (Bernard Weiner): what a learner believes caused her success or failure shapes her future effort.\n" +
        "- A cause may be **internal** (ability, effort) or **external** (luck, task difficulty, other people). It may be **stable** (ability) or **changeable** (effort, luck). It may be **controllable** (effort) or not (ability, luck).\n" +
        "- **Mastery-oriented** learners credit success to **ability and effort**, and failure to **not enough effort**, which they can fix. So they persist.\n" +
        "- Blaming failure on **low ability** (internal, stable, not controllable) leads to helplessness and giving up.\n" +
        "- **Internal attributions for both success and failure**, with failure put down to effort, lead to persistent effort and better performance.",
      table: {
        columns: ["The student says", "Cause", "Internal or external"],
        rows: [
          {
            cells: ["'I failed because I did not study enough.'", "Effort", "Internal"],
            pyqExampleId: "b1c9bf11-4e8f-4dbb-8a4e-7f07cc87b8ec",
            noteAmber: "Paper I, August 2023: the internal attribution for failure.",
          },
          {
            cells: ["'I just don't have the sense for numbers.'", "Ability", "Internal"],
            pyqExampleId: "476027d7-852b-4f1d-b0a6-bffe8af4f576",
            noteAmber: "Paper I, July 2024: Avi blames a lack of ability.",
          },
          { cells: ["'The paper was too hard.'", "Task difficulty", "External"] },
          { cells: ["'I was unlucky with the questions.'", "Luck", "External"] },
          { cells: ["'The teacher is a tough grader.'", "Other people", "External"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Dev scores low and says, 'I did not revise the last two chapters; next time I will.' Is his attribution internal or external, and will it help him keep trying?",
        steps: [
          "Not revising is about his own effort: an internal cause.",
          "Effort is something he controls, so he can change the result next time.",
        ],
        answer: "Internal and controllable (effort), so he is likely to keep trying",
      },
      practiceSet: [
        { prompt: "Is luck an internal or an external cause?", answer: "External" },
        { prompt: "Which cause is internal and controllable: ability or effort?", answer: "Effort" },
        { prompt: "Which attribution pattern most likely leads to persistent effort?", answer: "Internal attributions for both success and failure, with failure put down to effort." },
        { prompt: "A child says she failed because the teacher dislikes her. Name the cause and say whether it is internal or external.", answer: "Other people; external." },
      ],
      pyqExampleId: "c7d03d3c-5455-4043-a57b-8e60620342b4",
      traps: [
        {
          title: "Blaming ability is the dangerous one",
          body: "'I am just not good at this' is internal but stable and not controllable, so it leads to giving up. Effort is the attribution that keeps a child going.",
        },
        {
          title: "Taking credit but passing blame does not help",
          body: "Internal for success and external for failure feels good but gives no reason to try harder. Persistence comes from internal attributions for both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetlpmo-classroom",
      name: "A classroom that keeps children motivated",
      intuition:
        "Children want to learn where they feel safe, feel they belong, and can see why the work matters.",
      definition:
        "- Every child is naturally curious and capable of learning, so the teacher builds a **meaningful environment** that invites the **active participation of all children**.\n" +
        "- Children are motivated where they feel **safe** and feel they **belong**. Maslow's hierarchy puts safety and belonging below esteem and self-actualisation. **Fear** and **rejection** kill motivation.\n" +
        "- **Moderately difficult** tasks, links to **real life**, and activities that suit children's **needs and interests** raise motivation. Vague goals decided only by the teacher lower it.\n" +
        "- **Frequent criticism** does not make children self-reliant. It lowers confidence and motivation; handle mistakes with encouragement.\n" +
        "- Rewarding **autonomy and initiative** builds a positive **academic self-concept**. Low expectations and punishing initiative damage it.",
      authoredExample: {
        prompt:
          "A Class 7 teacher notices that her students do homework only when she checks it and show no interest in lessons. Which change will raise their motivation most?",
        options: [
          "Announce a class ranking every week",
          "Give heavy punishment for incomplete homework",
          "Let groups choose a local problem, such as water wasted in the school, set goals for it together with her, and study it using the lesson",
          "Make every task very easy so that nobody fails",
        ],
        steps: [
          "Drop the options that work through fear or ranking (A, B). They breed anxiety and performance goals, not interest.",
          "Drop the option that removes all challenge (D). Tasks that are too easy bore children; moderately difficult tasks motivate.",
          "Keep the option that links learning to real life, gives children a say in the goals and makes them active (C).",
          "Check: real-life links, shared goals and a fair challenge build intrinsic motivation.",
        ],
        answer: "(C) Real-life group tasks with goals the children help to set",
      },
      selfCheckExample: {
        prompt:
          "Name two needs a classroom must meet before children feel motivated to learn, and two feelings that destroy motivation.",
        steps: [
          "Children need to feel safe and to feel they belong.",
          "Fear and rejection make them anxious and withdrawn.",
        ],
        answer: "Needs: safety and belonging. Destroyers: fear and rejection",
      },
      practiceSet: [
        { prompt: "Does frequent criticism make children self-reliant?", answer: "No. It lowers confidence and motivation." },
        { prompt: "Which tasks motivate most: very easy, moderately difficult, or far too hard?", answer: "Moderately difficult" },
        { prompt: "How can a primary teacher build a child's academic self-concept?", answer: "By rewarding autonomy and initiative." },
        { prompt: "Are vague goals set only by the teacher good for motivation?", answer: "No. Clear goals that children share in motivate them." },
      ],
      pyqExampleId: "4b80abd7-3ea7-406b-beb9-342f3695e213",
      traps: [
        {
          title: "Criticism is not a teaching tool",
          body: "An Assertion that children learn best when criticised often is false, and so is a Reason that criticism makes them self-reliant.",
        },
        {
          title: "A moderately difficult task is not the harmful one",
          body: "In 'which is detrimental to motivation' items, moderately difficult tasks, links to real life and tasks that suit children's interests all help. The harmful option is vague goals decided only by the teacher.",
        },
      ],
    },
  ],
};
