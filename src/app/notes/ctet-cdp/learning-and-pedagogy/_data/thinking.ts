import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_LP_THINKING_NOTE: SubtopicNote = {
  subtopicName: "How Children Think and Learn",
  title: "How Children Think and Learn",
  oneLineDefinition:
    "Children build their own knowledge by linking new ideas to what they already know, so good teaching starts from the concrete and the known, asks for meaning rather than rote, and helps children think about their own thinking.",
  whyItMatters:
    "44 questions: nineteen from Paper I and twenty-five from Paper II, from the August 2023 session to the February 2026 session. The papers ask what constructivism says about learners, what makes learning meaningful rather than rote, the right order and examples for teaching a concept (Bruner's action, image, symbol), and what metacognition and critical thinking look like in a child. Most are easy once you can spot the option that keeps the child active and thinking.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetlpth-constructivism",
      name: "Constructivism: children build knowledge",
      intuition:
        "A child is not an empty pot to be filled. She is a builder who adds each new brick to the wall she already has.",
      definition:
        "- **Constructivism** says learners **actively construct** their own knowledge. New learning **extends and transforms** what they already understand.\n" +
        "- **Prior knowledge** is the base for all new learning, for every child, not only for bright or highly motivated ones. Even a child's wrong idea is a useful starting point.\n" +
        "- Children have a **natural tendency to make sense of the world**. They are curious and want to learn; they do not need rewards or threats to begin.\n" +
        "- Learning is a **process**, not a product. It goes on as the child keeps reorganising her ideas.\n" +
        "- **Social constructivism** (Vygotsky) adds that knowledge is built **with others**, through talk, collaboration and culture. Social interaction helps learning; it never hinders it.\n" +
        "- The views constructivism rejects: **behaviourism** (learning is conditioning through reward and punishment) and the **blank slate** view (the mind passively receives what is written on it).\n" +
        "- Learning that needs old ideas to be **changed or extended** takes **longer**, but it is **remembered longer** than a fact that is simply added on.\n" +
        "- Constructivist teaching leads to **discovery learning**: children find things out for themselves by exploring and handling ideas and materials. The discovery is new to the child, not to the world.",
      table: {
        columns: ["Constructivist idea", "What the wrong option usually says"],
        rows: [
          {
            cells: ["Learners actively construct knowledge", "Learners receive knowledge passively from the teacher or the textbook"],
            pyqExampleId: "6eafd855-2c64-4263-84bb-cf167b73b0ab",
            noteAmber: "Paper II, January 2024: the core principle of constructivist learning theory.",
          },
          {
            cells: ["New learning builds on prior knowledge", "Prior knowledge gets in the way, or matters only for advanced learners"],
            pyqExampleId: "17dfd46a-3a4f-43ba-94e8-3689f6bd7357",
            noteAmber: "Paper II, December 2024 (15 Dec): the role of prior knowledge.",
          },
          {
            cells: ["Learning is a process of making meaning", "Learning is a product to be delivered and tested"],
            pyqExampleId: "61337e6a-164a-48a0-92a2-aeb345f2cf85",
            noteAmber: "Paper I, January 2024: the statement about learning that is not correct.",
          },
          {
            cells: ["Children are naturally curious and want to learn", "Children learn only when rewarded or threatened"],
            pyqExampleId: "154d2108-d92f-4bbb-9ad0-664abd7f52e5",
            noteAmber: "Paper II, August 2023: the statement a constructivist would reject.",
          },
          {
            cells: ["Talk and collaboration help learning", "Social interaction hinders learning"],
            pyqExampleId: "9798278a-616b-4c61-9bb2-0e2d91f86bb0",
            noteAmber: "Paper II, 8 February 2026: the statement about learning that is not correct.",
          },
          {
            cells: ["Children handle materials, explore and experiment", "Children depend only on verbal instructions and lectures"],
            pyqExampleId: "d9c584fb-cf07-46c1-888b-89943753e9ea",
            noteAmber: "Paper I, 7 February 2026: why a constructivist teacher provides plenty of materials.",
          },
          {
            cells: ["Changing old ideas takes long and is remembered long", "Deep change in ideas is quick and soon forgotten"],
            pyqExampleId: "e687739a-62c6-418c-83ef-9b6653be9aec",
            noteAmber: "Paper II, 7 February 2026: content that modifies existing structures takes long to learn and lasts long.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Class 4 teacher says: 'My students come with empty heads. I fill them with facts every day and test them every Friday.' Which two constructivist ideas does she ignore?",
        steps: [
          "She sees children as empty containers. Constructivism says children already bring ideas and build new learning on them.",
          "She treats learning as a product to deliver and test. Constructivism sees learning as an active, ongoing process of making meaning.",
        ],
        answer: "Children build on prior knowledge, and learning is an active process, not a product",
      },
      practiceSet: [
        { prompt: "In social constructivism, does talking and working with others help learning or get in its way?", answer: "It helps: knowledge is built with others." },
        { prompt: "Name the view that sees learning as conditioning through reward and punishment.", answer: "Behaviourism" },
        { prompt: "Which takes longer to learn and is remembered longer: a fact that simply adds to what a child knows, or an idea that makes her change what she knew?", answer: "The idea that makes her change what she knew." },
        { prompt: "In discovery learning, is the discovery new to the world or new to the learner?", answer: "New to the learner." },
      ],
      pyqExampleId: "46a73690-616f-49fd-a442-8ad8a7da892c",
      traps: [
        {
          title: "Prior knowledge is a base, not a hurdle",
          body: "An option may say prior knowledge hinders learning because children bring misconceptions. Wrong: the teacher starts from those ideas and builds on them.",
        },
        {
          title: "Constructivists do not need extrinsic motivation",
          body: "Children are seen as naturally curious. 'Learners need to be extrinsically motivated' is the statement a constructivist rejects.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetlpth-meaningful",
      name: "Meaningful learning, not rote",
      intuition:
        "A fact you understand hooks onto other facts. A fact you only memorised hangs alone and soon falls off.",
      definition:
        "- **Meaningful learning** links new ideas to what the child already knows and to her life, so she can understand, use and transfer them.\n" +
        "- **Rote learning** is memorising without understanding. **Rote rehearsal** (repeating again and again) is the weakest memory technique.\n" +
        "- Helpful memory techniques: **elaborative rehearsal** (linking the new to the known), **concept mapping** and **mnemonics**.\n" +
        "- Memory has three stages: **encoding** (taking in), **storage** and **retrieval** (bringing stored information back to mind). Forgetting and decay are losses of information.\n" +
        "- **Context** matters. Learning cut off from the child's life (decontextualised) stays rote. NCF 2005 asks that school knowledge be **connected to life outside school** and that learning **move away from rote methods**.\n" +
        "- **Authentic tasks** ask children to use their learning in real situations, such as applying a concept to daily life.\n" +
        "- Meaningful learning needs **emotional support** and **chances to do and experiment**. Competition and rivalry, and a rigid standard curriculum, work against it.\n" +
        "- Children learn in meaningful ways when their **own responses and experiences** are heard and valued.\n" +
        "- When children fail, a good teacher first **examines her own teaching**. She never blames the child, her caste or her IQ.",
      authoredExample: {
        prompt:
          "A Class 5 teacher is starting the topic 'Measuring length'. Which first step is best?",
        options: [
          "Give the definition of a metre for the children to copy",
          "Ask the children how they would measure the classroom without a ruler, and let them try with hand spans and steps",
          "Make the children repeat the table of units ten times",
          "Announce a prize for the child who scores highest in the unit test",
        ],
        steps: [
          "Drop the options that keep the child passive or rely on rote: copying a definition (A) and repeating a table (C).",
          "Drop the option that uses competition and a prize as the driver (D).",
          "Keep the option that starts from what children already know and do (B). Hand spans and steps come from their own experience.",
          "Check: in (B) children find out for themselves why a fixed unit is needed, which is meaningful learning.",
        ],
        answer: "(B) Start from children's own experience of measuring and let them try",
      },
      selfCheckExample: {
        prompt:
          "Two children must remember the order of the planets. Asha repeats the list fifty times. Ben makes up a sentence whose words begin with the first letters of the planets. Name each technique and say which supports meaningful recall.",
        steps: [
          "Repeating a list again and again without any link is rote rehearsal.",
          "A sentence built from first letters is a mnemonic: it gives the list a structure that aids recall.",
        ],
        answer: "Asha: rote rehearsal. Ben: a mnemonic, which aids recall",
      },
      practiceSet: [
        { prompt: "Name the memory stage in which stored information is brought back to mind.", answer: "Retrieval" },
        { prompt: "Is using fractions to share rotis equally at home an authentic task or a rote task?", answer: "An authentic task" },
        { prompt: "What does learning cut off from the child's life usually turn into?", answer: "Rote knowledge that is hard to use." },
        { prompt: "Half a class fails a test. What should the teacher examine first?", answer: "Her own teaching methods." },
      ],
      pyqExampleId: "61974cd4-e78b-40e2-a38f-2fbfefe5bd68",
      traps: [
        {
          title: "Rote rehearsal is the odd one out",
          body: "Mnemonics, concept maps and elaborative rehearsal support meaningful learning. When asked which technique is not effective, pick rote rehearsal.",
        },
        {
          title: "Competition is not a route to meaning",
          body: "Options with rivalry, ranking or prizes for the best are common wrong answers. Meaningful learning grows from emotional support and doing.",
        },
        {
          title: "Blame the teaching, not the child",
          body: "Options that blame the child's caste, IQ or home for failure are always wrong. The teacher reflects on her own methods first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetlpth-concepts",
      name: "Teaching a concept: order and examples",
      intuition:
        "Let the child hold the real thing, then see a picture of it, then learn the word for it.",
      definition:
        "- **Jerome Bruner**: children represent ideas in three modes that develop in order: **enactive** (action-based, handling objects), **iconic** (image-based, pictures) and **symbolic** (words and numbers). Teach a concept in the same order.\n" +
        "- **Maxims of teaching**: known to unknown, simple to complex, concrete to abstract, whole to part (the overall idea first, then its details), and experience first, then reasoning.\n" +
        "- Wrong options simply **reverse** a maxim: abstract to concrete, complex to simple, unknown to known, symbol before object.\n" +
        "- **Examples** show the features of a concept; **non-examples** show its boundaries, what the concept is not. Both help. Asking children to produce their **own** examples and non-examples is better still.\n" +
        "- **Familiar examples** make a concept easier. Abstract, complex presentation and a heap of advanced information (cognitive overload) make it harder.\n" +
        "- **Comparing** things (finding similarities and differences) helps children organise information, so they think and remember better.\n" +
        "- **Declarative knowledge** is knowing **that** (facts). **Procedural knowledge** is knowing **how** (steps and processes), so it is process-oriented.\n" +
        "- Memorising a definition word for word does not build a concept.",
      table: {
        columns: ["Do this", "Not this"],
        rows: [
          {
            cells: ["Action, then image, then symbol", "Symbol first, then the picture or the object"],
            pyqExampleId: "046d7695-768b-4ee3-8c7e-77a011c5649e",
            noteAmber: "Paper I, July 2024: action-based, image-based, symbol-based matches children's development.",
          },
          {
            cells: ["Known to unknown", "Unknown first, then the known"],
            pyqExampleId: "6c3e7258-054c-4bc0-9cea-86ac565e5eb0",
            noteAmber: "Paper II, August 2023: 'what is not known first, then the known' is a wrong option; the answer is the whole concept first, then its details.",
          },
          { cells: ["Simple to complex", "Complex to simple"] },
          { cells: ["Concrete to abstract", "Abstract to concrete"] },
          {
            cells: ["Whole to part: the general idea, then its specific details", "Details first, the big picture never"],
            pyqExampleId: "b1b181a1-b71f-4d2b-be7f-492f0bad05ea",
            noteAmber: "Paper I, August 2023: 'generic to specific' is the answer; the other three options are maxims turned backwards.",
          },
          {
            cells: ["Examples and non-examples, including children's own", "Examples only, because non-examples confuse"],
            pyqExampleId: "0fb06efb-f7a1-46a7-a26d-da9c2eef7207",
            noteAmber: "Paper II, August 2023: non-examples do not confuse; they mark the edges of a concept.",
          },
          {
            cells: ["Familiar examples while introducing the concept", "Abstract statements and a heap of advanced information"],
            pyqExampleId: "4e4a72ad-aec2-4985-afc6-c91939d78504",
            noteAmber: "Paper II, 1 March 2026: what makes learning a concept easier.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "To teach 'mammal' to Class 3, a teacher shows a cow, a dog and a bat as examples, and a hen and a fish as non-examples. Why include the hen and the fish?",
        steps: [
          "The examples show the features a mammal has, such as hair and feeding young on milk.",
          "The non-examples show what a mammal is not: a hen has feathers and lays eggs, a fish has scales and gills.",
          "Together they mark the boundary of the concept.",
        ],
        answer: "Non-examples show the edges of the concept, so children see which features matter",
      },
      practiceSet: [
        { prompt: "Put in Bruner's order: symbol-based, action-based, image-based.", answer: "Action-based, image-based, symbol-based" },
        { prompt: "Which is the right maxim: concrete to abstract, or abstract to concrete?", answer: "Concrete to abstract" },
        { prompt: "Knowing how to tie a shoelace is which kind of knowledge?", answer: "Procedural knowledge" },
        { prompt: "Does memorising a definition word for word show that a concept is understood?", answer: "No. It is rote. Understanding shows when a child can give her own examples and non-examples." },
      ],
      pyqExampleId: "bdc13400-ad7a-4c68-b326-352770ef4c82",
      traps: [
        {
          title: "Non-examples help",
          body: "An Assertion-Reason item may say non-examples confuse children. False: they show what the concept is not.",
        },
        {
          title: "Spot the reversal",
          body: "Most wrong options are a maxim turned backwards: abstract to concrete, complex to simple, unknown to known.",
        },
        {
          title: "Declarative is 'knowing that'",
          body: "Procedural knowledge is knowing how, and it is process-oriented. Options that swap the two are wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetlpth-metacognition",
      name: "Metacognition and critical thinking",
      intuition:
        "Metacognition is a child watching her own mind at work: 'I did not understand that line. Let me read it again.'",
      definition:
        "- **Metacognition** is thinking about one's own thinking: **planning**, **monitoring** and **evaluating** one's own learning, and changing the strategy when it is not working.\n" +
        "- It **helps** meaning-making; it never hinders it. It makes learners **strategic and self-motivated**.\n" +
        "- Build it by asking children to **reflect** on how they learn and **evaluate their own progress**. Frequent grades, ready summaries, step-by-step prescriptive instructions and memorising do not build it.\n" +
        "- Good strategies to check understanding: **rereading** and **asking questions to clear doubts**. Pretending to understand and inventing meanings for unknown words do harm.\n" +
        "- **Critical thinking** means thinking independently, **questioning assumptions** and judging evidence. Promote it with **what, why and how questions** and with **reflective thinking**. Rote rehearsal, ready-made answers and discouraging questions kill it.\n" +
        "- The **primary goal of learning** is developing critical thinking, not memorising facts or competing with peers.\n" +
        "- **Experiential learning** is learning by doing and then **reflecting critically** on the experience.",
      table: {
        columns: ["Situation", "What it shows"],
        rows: [
          {
            cells: ["Fiza notices she learns topic Z better because she is interested and attentive", "Metacognition: analysing her own thinking"],
            pyqExampleId: "bfa7e96c-4dcf-4ba1-9176-cfd9b03b67cd",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
          {
            cells: ["Ramesh finds he is not attending in class and moves to the front bench", "Metacognition: monitoring and regulating his own learning"],
            pyqExampleId: "bf43de7b-d234-414e-9bfb-01e04187a5e0",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
          {
            cells: ["A reader slows down and rereads when the meaning is lost", "Metacognition, which supports meaning-making"],
            pyqExampleId: "61933ccb-8b5b-4ad5-851d-96a6f1dc7039",
            noteAmber: "Paper II, 1 March 2026: the Reason that metacognition hinders meaning-making is false.",
          },
          {
            cells: ["Students reflect on how they learnt and judge their own progress", "Building metacognitive skill"],
            pyqExampleId: "15e6bc29-1d92-4499-8fe7-02db622f4f64",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Students are asked what, why and how questions", "Promoting critical thinking"],
            pyqExampleId: "20b24ed6-1a34-4f4a-af4c-e30241d0f34a",
            noteAmber: "Paper I, 8 February 2026.",
          },
          {
            cells: ["Children do an activity, then reflect on it and draw ideas from it", "Experiential learning"],
            pyqExampleId: "d151c8e6-e131-4af4-87de-f543d2788aee",
            noteAmber: "Paper I, August 2023: experiential learning stresses critical reflection.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "During a maths test, Ravi notices that he keeps making mistakes while carrying over, so he decides to check each column twice. What is Ravi using?",
        steps: [
          "He monitors his own work and notices a pattern in his errors.",
          "He changes his strategy to fix it.",
          "Monitoring and regulating one's own thinking is metacognition.",
        ],
        answer: "Metacognition",
      },
      practiceSet: [
        { prompt: "Name the three things a metacognitive learner does with her own learning.", answer: "She plans it, monitors it and evaluates it." },
        { prompt: "Which helps a child understand a hard paragraph: pretending to understand, or asking questions to clear her doubts?", answer: "Asking questions to clear her doubts." },
        { prompt: "Does experiential learning stress rewards or critical reflection?", answer: "Critical reflection." },
        { prompt: "Is the primary goal of learning memorising facts or developing critical thinking?", answer: "Developing critical thinking." },
      ],
      pyqExampleId: "873df92e-cf45-45f6-9fff-441ed11be789",
      traps: [
        {
          title: "Metacognition is not cognition",
          body: "Cognition is the thinking itself; metacognition is thinking about that thinking. Memory is just one cognitive process.",
        },
        {
          title: "Grades do not build metacognition",
          body: "Frequent grades and marks keep the judging with the teacher. Metacognition grows when the child reflects on and evaluates her own learning.",
        },
      ],
    },
  ],
};
