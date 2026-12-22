import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_TA_LEARNERS_NOTE: SubtopicNote = {
  subtopicName: "Learners' characteristics",
  title: "Learners' characteristics",
  oneLineDefinition:
    "How learners remember and forget, carry learning from one task to another, regulate their own learning, differ in style, and think at each stage of development.",
  whyItMatters:
    "34 questions, from every one of the 20 shifts: the biggest page in the chapter. Memory leads with fourteen items (short-term and long-term memory, Baddeley's working memory, amnesia, repression and interference). Then come metacognition and self-regulated learning with seven, transfer of learning and learning styles (Kolb, Myers-Briggs, Jackson) with five each, and single items on Vygotsky, adolescence and biases in decision making.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugntale-memory",
      name: "Memory: stores, kinds and forgetting",
      intuition:
        "Information passes from the senses to a small, busy short-term store and, if it is worked on, into a vast long-term store. Most memory questions ask which store, which kind, or which direction of forgetting.",
      definition:
        "- **Sensory memory** holds what we see (iconic) or hear (echoic) for about a second.\n" +
        "- **Short-term memory** holds a few items for a few seconds. **Rehearsal** keeps them alive; when rehearsal stops they fade. **Memory span** is the number of items (such as digits) a person can repeat back without error after one presentation.\n" +
        "- **Working memory** (Baddeley) has a **central executive** and two helpers: the **phonological loop** (sounds and words) and the **visuospatial sketchpad** (images, positions, movement). An **episodic buffer** was added later.\n" +
        "- **Long-term memory** has two branches. **Explicit (declarative)**: facts and events we can put into words, split into **episodic** (the where and when of our own experiences) and **semantic** (general knowledge). **Implicit (non-declarative)**: **procedural** memory (skills), **priming** and **classical conditioning** effects.\n" +
        "- **Consolidation** fixes a memory in long-term memory: mostly within hours, though it can go on for years. **Recall** brings information back with nothing in view; **recognition** picks it out when it is shown.\n" +
        "- **Forgetting**: in **proactive** interference old learning disturbs the recall of new learning; in **retroactive** interference new learning disturbs the recall of old. **Repression** (Freud) is motivated forgetting of painful or threatening events.\n" +
        "- **Amnesia**: **retrograde** is loss of memory for events before the onset; **anterograde** is the inability to remember what is learnt after the onset.",
      table: {
        columns: ["Term", "What it means"],
        rows: [
          {
            cells: ["Short-term memory", "A few items for seconds, kept by rehearsal and lost when rehearsal stops"],
            pyqExampleId: "4793c14a-c0ab-4e09-a45a-72179431e9e8",
            noteAmber: "21 August 2024, Shift 2: repeating a phone number while dialling, then forgetting it.",
          },
          {
            cells: ["Memory span", "How many items can be repeated back without error after one presentation"],
            pyqExampleId: "ab4af51b-88bb-4010-90c2-d0bf62cba5bd",
            noteAmber: "21 August 2024, Shift 1.",
          },
          {
            cells: ["Phonological loop", "Holds sounds and words; busy when a word is repeated aloud"],
            pyqExampleId: "b3e45f2f-b11a-4e41-ae27-b4e801b0c231",
            noteAmber: "29 August 2024, Shift 1: rapidly repeating 'See-Saw'.",
          },
          {
            cells: ["Visuospatial sketchpad", "Holds images, positions and patterns of movement"],
            pyqExampleId: "7ccfb05f-c1e9-4cad-b19b-a9259112d184",
            noteAmber: "28 August 2024, Shift 2: pressing keys in a clockwise pattern.",
          },
          {
            cells: ["Semantic memory", "General knowledge and facts, such as who wrote a book"],
            pyqExampleId: "bc12fb8c-27a4-4fa1-b3d2-f4cfec16cd8c",
            noteAmber: "27 August 2024, Shift 1.",
          },
          {
            cells: ["Implicit memory", "Procedural skills, priming and classical conditioning effects"],
            pyqExampleId: "1d1b6f7e-65cd-4607-91fe-975a2c4c0ee2",
            noteAmber: "4 September 2024, Shift 1: all five listed items were kinds of long-term memory.",
          },
          {
            cells: ["Consolidation", "Fixing information in long-term memory, mostly within hours"],
            pyqExampleId: "99fcf415-69fc-4781-a413-cf1b61dc6bb9",
            noteAmber: "29 August 2024, Shift 2.",
          },
          {
            cells: ["Recall", "Bringing information back with nothing in view"],
            pyqExampleId: "7ee018d0-913a-43bc-97c8-c0a9abbea793",
            noteAmber: "4 September 2024, Shift 2: listing groceries while sitting at home.",
          },
          {
            cells: ["Proactive interference", "Old learning disturbs the recall of new learning"],
            pyqExampleId: "8fe36122-7e8e-4ccd-92ac-7d462da34774",
            noteAmber: "4 September 2024, Shift 2.",
          },
          { cells: ["Retroactive interference", "New learning disturbs the recall of old learning"] },
          {
            cells: ["Repression", "Motivated forgetting of a painful or threatening event"],
            pyqExampleId: "56b43127-98b6-4da5-aac2-0e17de17d7ff",
            noteAmber: "3 September 2024, Shift 2: knowing something embarrassing happened but not what.",
          },
          {
            cells: ["Retrograde amnesia", "Loss of memory for events before the onset"],
            pyqExampleId: "2ca98658-288f-4834-8217-97083b024a53",
            noteAmber: "30 August 2024, Shift 1.",
          },
          {
            cells: ["Anterograde amnesia", "Cannot remember what is learnt after the onset"],
            pyqExampleId: "ceb8eda4-9340-4066-b1c1-7628e5f49c2f",
            noteAmber: "28 August 2024, Shift 1.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Arun learnt French last year. This term, while learning Spanish, French words keep coming to mind instead of the Spanish ones. A month later he finds he can no longer recall many French words. Name the interference in each case.",
        steps: [
          "First case: the old learning (French) disturbs the new (Spanish). Old works forward: proactive interference.",
          "Second case: the new learning (Spanish) disturbs the recall of the old (French). New works backward: retroactive interference.",
        ],
        answer: "Proactive, then retroactive",
      },
      practiceSet: [
        { prompt: "Which part of Baddeley's model holds the picture of the route from your home to the station?", answer: "The visuospatial sketchpad" },
        { prompt: "Is knowing how to swim declarative or procedural memory?", answer: "Procedural (implicit) memory" },
        { prompt: "Does choosing the right answer from four printed options need recall or recognition?", answer: "Recognition, because the answer is in view." },
        { prompt: "Remembering your own first day at college uses which kind of long-term memory?", answer: "Episodic memory" },
      ],
      pyqExampleId: "a2e1f707-bb14-4326-8823-77f9019bd36d",
      traps: [
        {
          title: "Name the direction",
          body: "Ask which learning does the disturbing. Old disturbing new is proactive; new disturbing old is retroactive. Options pair them the wrong way round.",
        },
        {
          title: "Retrograde looks back",
          body: "Retrograde amnesia loses the past before the onset; anterograde amnesia cannot store anything new after it. The phonological loop and the visuospatial sketchpad, offered beside them, are parts of working memory, not amnesia.",
        },
        {
          title: "Repression is motivated",
          body: "Only repression pushes a painful or embarrassing memory out of awareness because of the feeling attached to it. Interference and amnesia have no motive.",
        },
        {
          title: "Not in Baddeley's model",
          body: "Bounded rationality and metacognition appear as options in working memory items. Neither is a part of the model.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugntale-transfer",
      name: "Transfer of learning",
      intuition:
        "Transfer asks what earlier learning does to new learning: it can help, hinder or do nothing, in a similar or a very different setting, with or without conscious effort.",
      definition:
        "- **Positive transfer**: earlier learning makes new learning easier. **Negative transfer**: it makes new learning harder. **Zero transfer**: it has no effect either way, because the two tasks share almost nothing.\n" +
        "- **Near transfer** is use in a closely similar situation; **far transfer** is use in a very different one. These describe how alike the two situations are.\n" +
        "- Salomon and Perkins describe two routes. **Low-road transfer** is automatic and almost unconscious, with well-practised skills. **High-road transfer** is conscious and effortful: the learner deliberately abstracts a principle and applies it.\n" +
        "- High-road transfer is **forward-reaching** when the learner abstracts a principle while learning, with future use in mind, and **backward-reaching** when the learner, facing a new problem, reaches back to something learnt before.",
      table: {
        columns: ["Kind", "Meaning", "Example"],
        rows: [
          {
            cells: ["Positive", "Earlier learning helps new learning", "Algebra helps with calculus"],
            pyqExampleId: "be63c68a-d167-4a96-9ed1-b55d7c88e2a9",
            noteAmber: "3 September 2024, Shift 1.",
          },
          {
            cells: ["Negative", "Earlier learning hinders new learning", "French gets in the way of Spanish"],
            pyqExampleId: "942d7815-cb62-4015-b266-0c0b499ed430",
            noteAmber: "29 August 2024, Shift 2 asked which were NOT positive: the three cases of hindrance.",
          },
          {
            cells: ["Zero", "No effect either way", "Carpentry and painting"],
            pyqExampleId: "03681e39-fa41-4c21-a212-b3cbb9fa3079",
            noteAmber: "28 August 2024, Shift 1.",
          },
          { cells: ["Near", "Use in a closely similar situation", "One programming language to a similar one"] },
          { cells: ["Far", "Use in a very different situation", "Classroom geometry used in an architect's office"] },
          { cells: ["Low-road", "Automatic, with well-practised skills", "Driving a hired car without thinking"] },
          {
            cells: ["High-road", "Conscious, effortful abstraction of a principle", "Applying a principle of economics to a family budget"],
            pyqExampleId: "13c3294a-a4a7-4215-bc36-89d57b5e8311",
            noteAmber: "2 September 2024, Shift 2.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A nurse trained on one brand of blood-pressure machine moves to a new ward and uses a slightly different brand without having to think about it. Name the kind of transfer on each of the three scales: help or hinder, near or far, low-road or high-road.",
        steps: [
          "Her earlier training makes the new machine easy: positive transfer.",
          "The two machines are closely alike: near transfer.",
          "She does it automatically, from a well-practised skill: low-road transfer.",
        ],
        answer: "Positive, near and low-road transfer",
      },
      practiceSet: [
        { prompt: "Typing for years on one keyboard layout makes a new layout slower to learn. Which kind of transfer is this?", answer: "Negative transfer" },
        { prompt: "Who described low-road and high-road transfer?", answer: "Salomon and Perkins" },
        { prompt: "While studying statistics, a scholar notes how each method could help her own research later. Which kind of high-road transfer is this?", answer: "Forward-reaching transfer" },
        { prompt: "Does zero transfer mean the first learning hindered the second?", answer: "No. It means no effect either way; hindrance is negative transfer." },
      ],
      pyqExampleId: "a46f4940-1f80-4655-aac7-da9df5748844",
      traps: [
        {
          title: "Two different scales",
          body: "Near and far describe how alike the situations are. Low-road and high-road describe how much conscious effort the transfer takes. 'Conscious and effortful' is always high-road, never far.",
        },
        {
          title: "Read the NOT",
          body: "When an item asks which are NOT positive transfer, pick the cases where old learning makes the new task harder. Those are negative transfer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugntale-self",
      name: "Metacognition and self-regulated learning",
      intuition:
        "A learner who can watch and steer their own learning learns faster. Metacognition is the steering; the self-regulated learning cycle is the route it follows.",
      definition:
        "- **Metacognition** is thinking about one's own thinking. It is **higher-order knowledge**: it decides how the other kinds of knowledge are used, and so how well and how quickly students learn. Knowing which **learning strategies and tactics** to use is **metacognitive knowledge**.\n" +
        "- The three metacognitive skills that regulate thinking are **planning**, **monitoring** and **evaluating**.\n" +
        "- The **cycle of self-regulated learning** runs: **analyse the task**, **set goals**, **devise plans**, **enact tactics and strategies**, then **regulate learning** (monitor and adjust), which feeds the next cycle.\n" +
        "- A **self-directed learner** has intrinsic motivation, chooses personal goals, keeps self-discipline, can assess their own work and has metacognitive skills.\n" +
        "- **Self-efficacy** (Bandura) is the belief that one can master a situation and produce positive outcomes. **Self-esteem** is one's overall sense of worth. **Self-concept** is one's picture of oneself: strengths, weaknesses and how one thinks others see one. What a person feels about others is not part of it.",
      authoredExample: {
        prompt:
          "Before her viva, Meena (a) finds out what the examiners usually ask, (b) decides she must be able to explain every chapter in two minutes, (c) draws up a two-week timetable, (d) records herself answering aloud each evening, and (e) notices two weak chapters and changes her timetable. Name the phase of the self-regulated learning cycle at each step.",
        steps: [
          "(a) Working out what the viva demands is analysing the task.",
          "(b) 'Every chapter in two minutes' is a goal: setting goals.",
          "(c) A timetable is a plan: devising plans.",
          "(d) Answering aloud is a study tactic in action: enacting tactics and strategies.",
          "(e) Spotting weak chapters and changing course is regulating learning, which starts the next round.",
        ],
        answer: "Analyse the task, set goals, devise plans, enact tactics and strategies, regulate learning",
      },
      selfCheckExample: {
        prompt:
          "Ravi is sure he can clear the exam if he works steadily, yet he thinks poorly of himself as a person. Is his self-efficacy high or low? His self-esteem?",
        steps: [
          "Self-efficacy is belief in mastering a particular task: he believes he can clear the exam, so it is high.",
          "Self-esteem is his overall sense of worth: he thinks poorly of himself, so it is low.",
        ],
        answer: "Self-efficacy high, self-esteem low",
      },
      practiceSet: [
        { prompt: "Define metacognition in a few words.", answer: "Thinking about one's own thinking." },
        { prompt: "What kind of motivation drives a self-directed learner?", answer: "Intrinsic motivation" },
        { prompt: "Is what I feel about my classmates part of my self-concept?", answer: "No. That is an attitude to others; self-concept is my picture of myself." },
        { prompt: "Who defined self-efficacy?", answer: "Albert Bandura" },
      ],
      pyqExampleId: "2d822663-556e-4426-8a89-8c9a7ccc8e26",
      traps: [
        {
          title: "Planning, monitoring, evaluating",
          body: "These are the three metacognitive skills. Presenting and sequencing are planted beside them and are not part of the set.",
        },
        {
          title: "Analyse before setting goals",
          body: "In the ordering item the cycle starts by analysing the task, not by setting goals. Goals can only be set once the task is understood, and regulating learning comes last.",
        },
        {
          title: "Strategy use is metacognitive",
          body: "Choosing learning strategies and tactics reflects metacognitive knowledge. Overlearning and rote learning are kinds of practice, not knowledge about one's thinking.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugntale-styles",
      name: "Learning styles",
      intuition:
        "A learning style is HOW someone prefers to learn, never WHAT they learn. Each model sorts learners on a few preferences.",
      definition:
        "- A **learning style** is the characteristic way a learner learns: their strengths and preferences in taking in and responding to stimuli, a fairly stable pattern brought to any new learning. It is not the content learnt.\n" +
        "- **Kolb**: learning moves through concrete experience, reflective observation, abstract conceptualization and active experimentation. Each style is strong in two of these (table).\n" +
        "- **Myers-Briggs** preferences: **extravert** learners draw energy from outside stimulation and interaction; **intuitors** look for patterns and relationships and guess from context; **thinkers** decide impersonally by analysis and logic; **judging** learners want the essentials, act quickly and dislike ambiguity.\n" +
        "- **Jackson's hybrid model**: the **sensation seeker** is drawn to new, challenging activities; the **goal oriented achiever** sets hard, specific goals with confidence; the **emotionally intelligent achiever** learns from mistakes in a detached, scientific way; the **conscientious achiever** is responsible and rational, exploring the world to reach positive goals.\n" +
        "- **Kagan's** dimension: a **reflective** learner takes more time and attends to accuracy; an **impulsive** learner answers fast and makes more errors.",
      table: {
        columns: ["Kolb style", "Strong in", "Typical learner"],
        rows: [
          { cells: ["Diverger", "Concrete experience and reflective observation", "Imaginative, sees many viewpoints, interested in people"] },
          { cells: ["Assimilator", "Abstract conceptualization and reflective observation", "Builds theoretical models, logical, inductive, less interested in people"] },
          { cells: ["Converger", "Abstract conceptualization and active experimentation", "Practical problem solver who applies ideas"] },
          { cells: ["Accommodator", "Concrete experience and active experimentation", "Hands-on, intuitive, takes risks, adapts to new situations"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "On a field trip, Arjun tries every new activity at once and works things out by trial and error, while Sana stands back, watches and builds a tidy theory of what she saw. Which Kolb style does each show?",
        steps: [
          "Arjun seeks new experiences and acts on them, taking risks: concrete experience plus active experimentation, the accommodator.",
          "Sana observes and builds a theoretical model: reflective observation plus abstract conceptualization, the assimilator.",
        ],
        answer: "Arjun: accommodator. Sana: assimilator",
      },
      practiceSet: [
        { prompt: "A learner answers quickly and makes many mistakes. Which style is this on Kagan's dimension?", answer: "Impulsive" },
        { prompt: "Which Myers-Briggs preference looks for patterns and reads meaning from context?", answer: "Intuition (the intuitors)" },
        { prompt: "Does a learning style describe what a student learns?", answer: "No. It describes how the student learns." },
        { prompt: "In Jackson's model, which learner sets hard, specific goals and is confident of reaching them?", answer: "The goal oriented achiever" },
      ],
      pyqExampleId: "5435e01c-5f5d-4115-bb73-92342c047132",
      traps: [
        {
          title: "Diverger and converger",
          body: "The diverger is the imaginative, people-minded learner; the converger is the practical problem solver. Match by the two strengths in the table, not by the sound of the name.",
        },
        {
          title: "Judging is not judgemental",
          body: "In Myers-Briggs, a judging learner wants closure, acts quickly and dislikes ambiguity. It says nothing about criticising others.",
        },
        {
          title: "How, not what",
          body: "'It is what the learner learns' is the one false statement about learning styles. How a learner learns, their preferences, and a stable pattern for new learning are all true.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugntale-thinking",
      name: "Development, the ZPD and biases in thinking",
      intuition:
        "What a learner can think about depends on their stage of growth and the help at hand, and even mature thinkers lean on biases when they decide.",
      definition:
        "- **Adolescence** is Piaget's **formal operational** stage (from about 11 years). The mind can handle **abstraction**, understands more deeply, **generalises** from facts and **solves problems** by forming and testing hypotheses. Reviewing hopes and aspirations belongs to emotional and social growth, not to mental growth.\n" +
        "- Vygotsky's **zone of proximal development (ZPD)** is the gap between what a learner can do alone and what they can do with guidance from a teacher or a more capable peer. Support given within it is **scaffolding**.\n" +
        "- **Decision making** is evaluating alternatives and choosing among them. Common biases: **confirmation bias** (seeking information that supports our ideas), **belief perseverance** (holding a belief against contrary evidence), **overconfidence bias** (more confidence than the odds justify).\n" +
        "- **Bounded rationality** (Herbert Simon): real decisions are limited by the information, time and mental capacity at hand.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Decision making", "Evaluating alternatives and choosing among them"] },
          { cells: ["Confirmation bias", "Searching for and using information that supports our ideas"] },
          { cells: ["Belief perseverance", "Holding on to a belief in the face of contrary evidence"] },
          { cells: ["Overconfidence bias", "More confidence in a judgement than the probabilities justify"] },
          {
            cells: ["Zone of proximal development", "What a learner can do with help but not yet alone"],
            pyqExampleId: "b6ea619d-a548-4cd2-a294-ca7800552e54",
            noteAmber: "2 September 2024, Shift 1: a Class 1 child draws a circle only with the teacher's help.",
          },
          {
            cells: ["Formal operational stage", "Abstract thinking, generalising and hypothesis testing in adolescence"],
            pyqExampleId: "690d51b3-88b1-4b59-ac8b-8683e3b826f9",
            noteAmber: "3 September 2024, Shift 2.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A principal who believes uniforms improve discipline reads only the reports that agree with her. When a large survey later finds no link, she still holds the belief. Name the bias at each stage.",
        steps: [
          "Reading only the reports that agree is seeking supporting information: confirmation bias.",
          "Keeping the belief after contrary evidence is belief perseverance.",
        ],
        answer: "Confirmation bias, then belief perseverance",
      },
      practiceSet: [
        { prompt: "A child can finish a jigsaw only when an older sister gives hints. In which zone does the jigsaw lie for the child?", answer: "The zone of proximal development" },
        { prompt: "At about what age does Piaget's formal operational stage begin?", answer: "About 11 years" },
        { prompt: "Is reviewing one's hopes and aspirations a feature of an adolescent's mental development?", answer: "No. It belongs to emotional and social development." },
        { prompt: "What is the name for feeling more certain of a judgement than the odds justify?", answer: "Overconfidence bias" },
      ],
      pyqExampleId: "58b6da83-9ae0-4e36-b112-049ef37cda33",
      traps: [
        {
          title: "Mental means cognitive",
          body: "For 'mental development of adolescents', keep abstraction, understanding, generalising and problem solving. Drop hopes and aspirations, which are emotional.",
        },
        {
          title: "Seeking versus clinging",
          body: "Confirmation bias is about which information you look for; belief perseverance is refusing to drop a belief once the evidence is against it.",
        },
      ],
    },
  ],
};
