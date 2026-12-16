import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_CD_THEORISTS_NOTE: SubtopicNote = {
  subtopicName: "Piaget, Kohlberg and Vygotsky",
  title: "Piaget, Kohlberg and Vygotsky",
  oneLineDefinition:
    "Piaget's four stages and how schemas change, Vygotsky's zone of proximal development, scaffolding and social view of learning, and Kohlberg's levels of moral reasoning with Gilligan's critique.",
  whyItMatters:
    "84 questions: forty-one from Paper I and forty-three from Paper II, the most asked page of Child Development and Pedagogy. Every sitting has them: twelve in August 2023, twelve in January 2024, nine in July 2024, nineteen in December 2024 and thirty-two in the February 2026 session. The papers ask you to name a Piaget stage from a child's words, tell assimilation from accommodation, pick the scaffolding move, match a moral reason to Kohlberg's stage, and say which idea belongs to which theorist.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetcdth-piaget-stages",
      name: "Piaget's four stages of cognitive development",
      intuition:
        "Piaget saw children as little scientists whose thinking changes in kind, not just in amount, as they grow. Each stage is a new way of thinking.",
      definition:
        "- Piaget described **four stages**, each **qualitatively different**: a different kind of thinking, not just more knowledge. Every child passes through them in the **same fixed order**, and he saw this order as **universal**. The ages are rough guides.\n" +
        "- **Sensorimotor (birth to about 2 years):** the baby learns through the senses and movement. The big gains are **object permanence** (a hidden toy still exists) and **deferred imitation** (copying an action seen some time earlier).\n" +
        "- **Pre-operational (about 2 to 7 years):** **symbolic thought** appears, in language and **pretend play**. It lets the child hold objects and events in the mind, and later thinking and problem solving build on it.\n" +
        "- Pre-operational limits: **animism** (lifeless things are alive or act on purpose), **egocentrism** (cannot see from another person's view), **centration** (fixes on one feature and ignores the rest), **irreversibility** (cannot undo an action in the mind) and **transductive reasoning** (two events that happen together are taken as cause and effect). Do not confuse transduction with sound **cause-and-effect** reasoning, which links an effect to its real cause: the plant drooped because it got no water.\n" +
        "- **Concrete operational (about 7 to 11 years):** logical thinking about real, concrete things: **conservation**, **reversibility**, **decentration** (attending to several features at once), **classification**, **seriation** and **class inclusion** (seeing that a smaller class sits inside a larger one: all roses are flowers, and Pune is a part of Maharashtra).\n" +
        "- **Formal operational (about 11 years onwards):** **abstract** and **hypothetico-deductive** thinking. The learner forms hypotheses and tests them in the mind, and uses symbols for symbols (x for an unknown number), so algebra becomes possible.",
      table: {
        columns: ["Stage", "Age (about)", "Key gains", "Signs to spot"],
        rows: [
          {
            cells: ["Sensorimotor", "Birth to 2 years", "Object permanence, deferred imitation", "Learns by touching, mouthing and moving"],
            pyqExampleId: "3666a9c4-0cfa-4ba0-bcc7-0e9a4f83a181",
            noteAmber: "Paper I, December 2024: object permanence and deferred imitation are the two sensorimotor milestones.",
          },
          {
            cells: ["Pre-operational", "2 to 7 years", "Symbolic thought, language, pretend play", "Animism, egocentrism, centration, irreversibility, transductive reasoning"],
            pyqExampleId: "5e78dd0a-98a1-44a9-b4fb-9cc3ad8bfa72",
            noteAmber: "Paper I, August 2023: a button is 'alive' because it holds a shirt together. That is animism.",
          },
          {
            cells: ["Concrete operational", "7 to 11 years", "Conservation, reversibility, decentration, classification, seriation, class inclusion", "Logic works only on real, concrete things"],
            pyqExampleId: "9ce4d230-42d0-474f-9d7b-952b4cfabedb",
            noteAmber: "Paper I, January 2024: decentring is what concrete thinking adds to pre-operational thinking.",
          },
          {
            cells: ["Formal operational", "11 years onwards", "Abstract and hypothetical reasoning, symbols for symbols", "Thinks up hypotheses and tests them in the mind"],
            pyqExampleId: "62972396-f0cf-4d93-ad79-6c26569c5418",
            noteAmber: "Paper II, January 2024: letting x stand for a number, the base of algebra, is formal operational.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Six-year-old Kabir watches his teacher pour juice from a short, wide glass into a tall, thin glass. He says the tall glass now has more juice. Which stage is Kabir in, and which limit of thinking does this show?",
        steps: [
          "Kabir judges by the height of the juice alone and ignores the width of the glass. Fixing on one feature is centration.",
          "Because of centration he cannot conserve the amount of juice. This is typical of children from about 2 to 7 years.",
        ],
        answer: "Pre-operational stage; centration, so he cannot yet conserve",
      },
      practiceSet: [
        { prompt: "A baby searches for a ball after it rolls under a sofa. Which sensorimotor achievement is this?", answer: "Object permanence" },
        { prompt: "A child knows that if 7 plus 3 makes 10, then 10 take away 3 makes 7. Which ability is this, and at which stage does it appear?", answer: "Reversibility, in the concrete operational stage" },
        { prompt: "A boy says the moon follows his bus because it wants to come home with him. Which feature of pre-operational thought is this?", answer: "Animism" },
        { prompt: "At which stage can a student reason about a situation that does not exist, such as what would happen if there were no gravity?", answer: "The formal operational stage (about 11 years onwards)" },
      ],
      pyqExampleId: "3b1b58f7-e6ae-497e-9d47-23d6f46c6b02",
      traps: [
        {
          title: "Animism is not transductive reasoning",
          body: "Animism gives life or intentions to lifeless things: 'the rope got me out on purpose'. Transductive reasoning links two events that came together as cause and effect: 'I have not had my nap, so it is not afternoon'. Both belong to the pre-operational stage.",
        },
        {
          title: "Conservation, classification and seriation are concrete operational",
          body: "An option that gives the pre-operational child classification, seriation, conservation or reversibility is wrong. Pre-operational thinking is marked by symbolic play and animism.",
        },
        {
          title: "Four stages, not three levels or eight stages",
          body: "Four qualitatively different stages is Piaget. Three levels is Kohlberg's moral theory, and eight stages of conflict is Erikson.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdth-piaget-processes",
      name: "Piaget's processes: schema, assimilation, accommodation, equilibration",
      intuition:
        "A child's mind is a set of mental files. A new experience either fits an old file, or makes the child change a file or open a new one.",
      definition:
        "- A **schema** is an organised pattern of thought or action: the **basic building block** of knowing. For Piaget, **intelligence is adaptation**, changing schemas to fit the world.\n" +
        "- **Assimilation** is fitting a new experience into an **existing** schema without changing it: a child who knows 'dog' calls a new breed a dog too.\n" +
        "- **Accommodation** is **changing** a schema, or **making a new one**, when the experience does not fit: a child who called every four-legged animal 'dog' makes a new schema for 'cow'.\n" +
        "- When an experience does not fit, the child feels **disequilibrium**, an uneasy mismatch. The child restores balance through **adaptation** (assimilation and accommodation). This drive towards balance is **equilibration**.\n" +
        "- Piaget named four **factors of cognitive change**: **biological maturation, activity, social experience and equilibration**. Cultural tools are Vygotsky's idea, not one of these.\n" +
        "- He was a **constructivist**: the child **builds knowledge** by acting on the world. Knowledge is not poured in, and it is not simply inborn. Development comes from maturation and experience **together**, never heredity alone.\n" +
        "- Children think **qualitatively differently** from adults. They are not miniature adults who only know less.\n" +
        "- **For the classroom:** match teaching to the child's **stage and readiness**, let children explore and act on materials, value the **process of thinking** over the final answer, and move from simple to complex. What a child can learn depends on the schemas she already has.\n" +
        "- **The main criticism:** Piaget gave too little weight to **culture and social interaction**.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          {
            cells: ["Schema", "An organised pattern of thought or action, the building block of knowing", "A child's idea of 'bird': has wings and flies"],
            pyqExampleId: "d165eb70-c179-4deb-8c5b-bd3178b560a0",
            noteAmber: "Paper I, 1 March 2026: intelligence is the ability to change schemas, the basic building blocks.",
          },
          { cells: ["Assimilation", "Fitting a new experience into an existing schema", "A child who knows cats calls a tiger a 'big cat'"] },
          { cells: ["Accommodation", "Changing a schema or creating a new one", "A child learns a whale is not a fish and makes a new group for it"] },
          {
            cells: ["Disequilibrium", "The mismatch felt when a new experience does not fit", "A child is puzzled that a heavy iron ship floats"],
            pyqExampleId: "2aae40b8-0133-4195-a260-9a7c9e84c351",
            noteAmber: "Paper II, 15 December 2024: the child feels disequilibrium and resorts to adaptation.",
          },
          {
            cells: ["Adaptation", "Assimilation plus accommodation: changing schemas to fit the environment", "The puzzled child forms a new idea of why things float"],
            pyqExampleId: "1ed8868a-fdcd-4e3c-9590-5ab3c2ecf42c",
            noteAmber: "Paper II, 8 February 2026: cognitive development is adaptation by changing one's schemas.",
          },
          {
            cells: ["Factors of change", "Maturation, activity, social experience, equilibration", "A child handles blocks and sand as her body and brain mature"],
            pyqExampleId: "201ace91-b84e-4518-99f3-247184e9d97e",
            noteAmber: "Paper II, 15 December 2024: cultural tools is the one factor Piaget did not propose.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Meher knows that a bat flies, so she calls it a bird. Her teacher shows that bats feed their young on milk, and Meher makes a new group, 'flying animals that are not birds'. Name the two processes, in order.",
        steps: [
          "Calling the bat a bird fits it into a schema Meher already has. That is assimilation.",
          "Making a new group changes her schemas to fit the new fact. That is accommodation.",
        ],
        answer: "Assimilation first, then accommodation",
      },
      practiceSet: [
        { prompt: "What did Piaget call the basic building blocks of thinking?", answer: "Schemas" },
        { prompt: "Which of these is not one of Piaget's factors of cognitive change: maturation, activity, cultural tools, equilibration?", answer: "Cultural tools, which is a Vygotsky idea" },
        { prompt: "What does a child feel when a new experience does not fit any of her schemas?", answer: "Disequilibrium, which she resolves by adaptation" },
        { prompt: "For Piaget, how does a child's thinking differ from an adult's?", answer: "It differs in kind (qualitatively), not just in how much the child knows" },
      ],
      pyqExampleId: "e3b66b77-58da-4d46-915c-e37c54c74bd3",
      traps: [
        {
          title: "Assimilation keeps the schema, accommodation changes it",
          body: "If the child fits the new thing into what she already knows, it is assimilation. If she has to change her idea or make a new one, it is accommodation.",
        },
        {
          title: "Cultural tools and the more knowledgeable other are Vygotsky's",
          body: "An option that gives Piaget cultural tools, the more knowledgeable other or knowledge co-constructed with others is wrong. Piaget's child builds knowledge through her own activity.",
        },
        {
          title: "Not heredity alone",
          body: "Piaget saw development as maturation and experience working together. A statement that learning depends solely on heredity is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetcdth-vygotsky-zpd",
      name: "Vygotsky's zone of proximal development and scaffolding",
      intuition:
        "What a child can do with help today, she can do alone tomorrow. Teach in that gap.",
      definition:
        "- The **zone of proximal development (ZPD)** is the gap between what a child can do **alone** and what the child can do **with help** from a more knowledgeable other. It shows the child's **potential**, not only her present ability.\n" +
        "- The **more knowledgeable other (MKO)** can be a teacher, a parent or **a more capable peer**.\n" +
        "- **Scaffolding** is **temporary, adjusted support** inside the ZPD: hints, cues, prompts, questions, breaking a task into small steps, a half-solved example. The less the child can do, the more help she gets; as she does more, the help is **reduced** and then withdrawn.\n" +
        "- Set work **just beyond** the present level, **with support**. A task the child can already do alone teaches little; a task far beyond her, or no help at all, only frustrates.\n" +
        "- Teacher moves that follow: **group work** with mixed abilities, **reciprocal teaching** (teacher and students take turns leading a discussion), guided discussion, and support matched to each child's level.",
      authoredExample: {
        prompt:
          "In a Class 4 lesson on telling time, Nisha reads full hours on her own but gets stuck on 'quarter past'. What should the teacher do, following Vygotsky?",
        steps: [
          "Find what Nisha does alone: she reads full hours. That is her present level.",
          "Find what she could do with help: 'quarter past' builds on full hours, so it lies in her zone of proximal development.",
          "Give temporary help: turn the minute hand with her, point to a quarter of the clock face, ask 'How many minutes is a quarter of an hour?'",
          "Reduce the help: next time, ask only one question; after that, let her read the clock alone.",
          "Reject the other moves: telling her the answer, moving her to an easier sheet, or leaving her to struggle alone all miss the zone.",
        ],
        answer: "Guide her on 'quarter past' with hints and questions, then withdraw the help as she manages alone: scaffolding in her ZPD.",
      },
      selfCheckExample: {
        prompt:
          "Arjun, a Class 7 student, solves one-step equations alone but not two-step ones. Which task sits in his zone of proximal development?",
        options: [
          "One-step equations, worked alone",
          "Two-step equations, with a partner who explains the first step",
          "Quadratic equations, worked alone",
          "Copying solved two-step equations from the board",
        ],
        steps: [
          "One-step equations he can already do alone, so they lie below the zone.",
          "Quadratic equations are far beyond him, and copying gives no real support.",
          "Two-step equations are just beyond his level, and the partner supplies the help.",
        ],
        answer: "(B) Two-step equations, with a partner who explains the first step",
      },
      practiceSet: [
        { prompt: "Who can be a more knowledgeable other in Vygotsky's theory?", answer: "A teacher, a parent or a more capable peer" },
        { prompt: "What happens to scaffolding as a learner becomes more able?", answer: "It is reduced and then withdrawn" },
        { prompt: "Name the method in which the teacher and students take turns leading a discussion of a text.", answer: "Reciprocal teaching" },
        { prompt: "Is giving every student exactly the same level of challenge a Vygotskian approach?", answer: "No. Each child's zone differs, so challenge and support are matched to each child" },
      ],
      pyqExampleId: "9436c01a-aecb-4ca4-9f0f-4216eeff4acf",
      traps: [
        {
          title: "Scaffolding is not doing the task for the child",
          body: "Giving the answer so the group can move on removes the learning. Scaffolding gives just enough help for the child to do the step herself.",
        },
        {
          title: "Not only what the child can do alone",
          body: "Options that teach only what the child can already do independently, or leave her to struggle on her own, ignore the ZPD. Vygotsky aims teaching at what the child can do with help.",
        },
        {
          title: "Scaffolding helps learning",
          body: "An assertion that scaffolding hinders learning is false. Well-timed, temporary support lets a child reach what she could not do alone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdth-vygotsky-social",
      name: "Vygotsky's social view: language, culture, and how he differs from Piaget",
      intuition:
        "For Vygotsky, thinking starts between people and then moves inside the child. Talk comes first; thought in the head follows.",
      definition:
        "- **Social origin of thought:** every higher mental ability appears first **between people** and then **inside the child**, through **internalisation**. Development comes from **social interaction**: it is a **collaborative** process, not a lone activity.\n" +
        "- **Cultural tools** (psychological tools) such as **language**, number systems and writing carry a culture's knowledge. Mastering them is the essence of cognitive development.\n" +
        "- **Language and thought:** language **shapes and guides** thinking. Young children talk aloud to themselves (**private speech**) to plan and control what they do; it later turns into silent **inner speech**. Private speech is a sign of **self-regulation**, not of immaturity or delay.\n" +
        "- **In the classroom:** dialogue, discussion, **peer collaboration**, thinking aloud, and bringing children's cultural knowledge into lessons. Constant competition works against his ideas.\n" +
        "- **Piaget and Vygotsky agree** that the child is **active** and **constructs meaning**. They differ on language, culture, stages and the role of other people.\n" +
        "- **The criticism of Vygotsky:** he gave too little weight to **biological and genetic** factors.",
      table: {
        columns: ["Question", "Piaget", "Vygotsky"],
        rows: [
          {
            cells: ["How is knowledge built?", "The child acts on objects and ideas, like a little scientist", "The child builds it with others, then makes it her own"],
            pyqExampleId: "661f2b84-57cb-49e5-817e-b0583c68e2f7",
            noteAmber: "Paper II, 15 December 2024: Piaget's child is active with ideas, Vygotsky's child is active in social settings.",
          },
          {
            cells: ["Language and thought", "Thought comes first; language reflects it", "Language shapes and drives thought, through private speech"],
            pyqExampleId: "45592488-a86c-40b3-a7b3-2df5d49ff5fd",
            noteAmber: "Paper II, August 2023: the two differ on how language influences thinking.",
          },
          {
            cells: ["Role of other people", "Social experience is one of four factors", "Central: the more knowledgeable other and peers"],
            pyqExampleId: "8ad49c8e-19f9-44a3-b3cd-886fc6cdc448",
            noteAmber: "Paper I, August 2023: peer collaboration builds conceptual abilities.",
          },
          {
            cells: ["Culture", "Given little weight", "Central, through cultural tools such as language"],
            pyqExampleId: "80a5ad3f-8960-465e-8a11-250fe19e6ee6",
            noteAmber: "Paper II, 7 February 2026: the critique of Piaget is that he did not consider culture enough.",
          },
          { cells: ["Stages", "Four universal stages", "No fixed universal stages"] },
          {
            cells: ["Common ground", "The child is active and makes meaning", "The child is active and makes meaning"],
            pyqExampleId: "548387ba-5707-4034-bafe-3ca87ce0cbe3",
            noteAmber: "Paper II, 7 February 2026: both see children as involved in meaning making.",
          },
          {
            cells: ["Main criticism", "Overlooked culture and social context", "Overlooked biology and genetics"],
            pyqExampleId: "2acdb68d-07ca-46cf-a07b-9ecd53bca8f2",
            noteAmber: "Paper I, 1 March 2026: Vygotsky is criticised for overlooking genetics and biology.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "While doing a jigsaw puzzle, five-year-old Rohan mutters, 'This blue piece... no, it goes at the top.' His mother worries that talking to himself is a problem. What would Vygotsky say?",
        steps: [
          "Talking aloud to oneself while working is private speech.",
          "Children use it to plan and guide what they do, so it helps them regulate their own thinking.",
          "Over time it goes silent and becomes inner speech.",
        ],
        answer: "It is private speech, a healthy tool for self-regulation that will turn into inner speech",
      },
      practiceSet: [
        { prompt: "In Vygotsky's theory, where does a higher mental ability appear first?", answer: "Between people, in social interaction; only then inside the child" },
        { prompt: "Give two examples of cultural tools.", answer: "Any two: language, a number system, writing" },
        { prompt: "On what do Piaget and Vygotsky agree?", answer: "Children are active learners who construct meaning" },
        { prompt: "Name two classroom practices that follow Vygotsky's social view of learning.", answer: "Any two: dialogue and discussion, peer collaboration or group work, thinking aloud, bringing children's cultural knowledge into lessons" },
      ],
      pyqExampleId: "e28770ab-3db7-4315-9c1f-7b2720ec8ffa",
      traps: [
        {
          title: "Do not give Vygotsky's ideas to Piaget",
          body: "The more knowledgeable other, scaffolding, cultural tools and learning through social interaction are Vygotsky's. An Assertion and Reason pair whose Reason credits them to Piaget has a false Reason.",
        },
        {
          title: "Private speech is not a delay",
          body: "Options calling self-talk a sign of immaturity or developmental delay are wrong. For Vygotsky it is how a child guides her own thinking.",
        },
        {
          title: "What the two share",
          body: "Their common ground is the active child who constructs meaning. Stage-like progression is Piaget's alone, and the strong role of culture and language is Vygotsky's alone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdth-kohlberg-stages",
      name: "Kohlberg's three levels and six stages",
      intuition:
        "Kohlberg listened to why a child calls an act right or wrong. The reason, not the yes or no, shows the stage.",
      definition:
        "- Kohlberg described **three levels**, each with **two stages**: six stages in all, passed through in a **fixed order**.\n" +
        "- **Pre-conventional level:** right and wrong are judged by **consequences to oneself**. Stage 1, **punishment and obedience**: wrong is whatever gets punished. Stage 2, **instrumental purpose and exchange**: right is what serves my own interest, a fair deal ('you help me, I help you'). Very young children's reasoning here is self-centred, and they do not yet fully understand rules set by others and society.\n" +
        "- **Conventional level:** right is living up to the **expectations of family and society**. Stage 3, **good boy, good girl**: being seen as good, 'what will people think of me?'. Stage 4, **law and order** (social concern and conscience): keep the law, do your duty, maintain social order.\n" +
        "- **Post-conventional level:** right rests on **principles**. Stage 5, **social contract and individual rights**: laws are agreements that can be changed when they fail people, with an eye on the greatest good for the greatest number. Stage 6, **universal ethical principles**: one's conscience and universal principles of justice.\n" +
        "- The movement is from judging an act by its **consequences** to understanding that **rules and laws are flexible** and can be changed.",
      table: {
        columns: ["Level", "Stage", "Right and wrong decided by"],
        rows: [
          {
            cells: ["Pre-conventional", "1. Punishment and obedience", "Avoiding punishment"],
            pyqExampleId: "e2a9d935-7ae3-4c61-a5af-b4da2f99d07d",
            noteAmber: "Paper II, 7 February 2026: punishment and obedience is paired with avoiding bad consequences.",
          },
          {
            cells: ["Pre-conventional", "2. Instrumental purpose and exchange", "Own benefit; an equal exchange of favours"],
            pyqExampleId: "0ca7af4f-26c7-4a89-974b-9bc85fcc4d6d",
            noteAmber: "Paper I, January 2024: seeing one's own benefit is the second stage of the first level.",
          },
          {
            cells: ["Conventional", "3. Good boy, good girl", "Approval of others: what will people think of me?"],
            pyqExampleId: "408d3a76-018d-4b62-a204-31d4863e49c5",
            noteAmber: "Paper I, December 2024: 'what do people think of me' is the conventional level.",
          },
          {
            cells: ["Conventional", "4. Law and order", "Keeping laws and doing one's duty to society"],
            pyqExampleId: "0f2a9fa4-364a-4881-8d78-639097ba5bf8",
            noteAmber: "Paper II, January 2024: reasoning around the ethics of law is conventional morality.",
          },
          { cells: ["Post-conventional", "5. Social contract and individual rights", "Laws as agreements that can change to serve people"] },
          { cells: ["Post-conventional", "6. Universal ethical principles", "Conscience and universal principles of justice"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Asked why she does not copy in a test, Class 8 student Tanvi says, 'It is against the school rules, and everyone must obey the rules.' Which level and stage is she at?",
        steps: [
          "She does not mention punishment or her own gain, so she is past the pre-conventional level.",
          "She reasons from keeping the rules of her community, which is the law and order orientation.",
          "Law and order is stage 4, the second stage of the conventional level.",
        ],
        answer: "Conventional level, stage 4 (law and order)",
      },
      practiceSet: [
        { prompt: "A child says, 'I will share my tiffin with Raju only if he lends me his cycle.' Which stage is this?", answer: "Stage 2, instrumental purpose and exchange (pre-conventional level)" },
        { prompt: "Which level is driven by the question 'What will people think of me?'", answer: "The conventional level (stage 3, good boy, good girl)" },
        { prompt: "How many stages does Kohlberg's theory have, and in how many levels?", answer: "Six stages in three levels" },
        { prompt: "A citizen says an unfair law should be changed because laws exist to protect people's rights. Which level is this?", answer: "Post-conventional (stage 5, social contract and individual rights)" },
      ],
      pyqExampleId: "a7a8b0c2-2ad5-4863-ace2-d7d3ab8e198f",
      traps: [
        {
          title: "These are not Kohlberg's levels",
          body: "Heteronomous and autonomous morality are Piaget's terms. Pre-operational is a Piaget cognitive stage. 'Formal conventional', 'post-operational' and 'non-conventional' are not Kohlberg's levels either. Kohlberg's levels are pre-conventional, conventional and post-conventional.",
        },
        {
          title: "Punishment is stage 1, exchange is stage 2",
          body: "'I will be punished' is stage 1. 'I do this because I get something back' is stage 2. Both are pre-conventional, so read the reason closely before choosing the stage.",
        },
        {
          title: "Upholding justice for all is not law and order",
          body: "Law and order means keeping the existing rules. Principles of justice for humanity belong to the post-conventional level.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdth-kohlberg-critique",
      name: "Kohlberg's method, his claims, and Gilligan's critique",
      intuition:
        "Kohlberg told stories with a hard choice and asked what the character should do, and why. Carol Gilligan asked whose voice those stories left out.",
      definition:
        "- **Method:** Kohlberg posed **moral dilemmas**, stories in which two values clash. The best known is the **Heinz dilemma**: should a man steal a drug he cannot afford to save his dying wife? He **interviewed** children and adults and analysed the **reasoning** behind each answer.\n" +
        "- The stage is read from the **reasoning**, not from whether the person says yes or no, and not from the person's age.\n" +
        "- **His claims:** moral reasoning develops **progressively in stages**, in a **fixed sequence**. The stages are **qualitatively different**, so development is **discontinuous**, not one smooth line. He held the sequence to be **universal**.\n" +
        "- Do not mix this up with the principle that development is continuous (Principles of Development page). That principle says change never stops and no exact day marks a new period; a question about Kohlberg's own claim takes his stage view.\n" +
        "- **Gilligan's critique:** Carol Gilligan argued, from a **feminist perspective**, that Kohlberg built his theory on studies of **boys** and treated justice as the highest form of reasoning. Girls and women more often reason from care and relationships, which his scale scored as less mature. She proposed an **ethics of care**.\n" +
        "- The theory is also criticised for overlooking **cultural differences** in moral reasoning.",
      table: {
        columns: ["Point", "What to remember"],
        rows: [
          {
            cells: ["Method", "Moral dilemmas such as the Heinz dilemma, with interviews about the reasoning"],
            pyqExampleId: "c60ed01d-756b-4d58-a2d1-ec1104cceec5",
            noteAmber: "Paper II, July 2024: Kohlberg posed moral dilemmas and analysed the responses.",
          },
          { cells: ["What decides the stage", "The reasoning behind the answer, not the answer and not the age"] },
          {
            cells: ["Nature of development", "Stages in a fixed order, so discontinuous"],
            pyqExampleId: "d5f30810-2312-4c98-8cda-f67eb03e3a54",
            noteAmber: "Paper I, December 2024: Kohlberg argued that moral development occurs progressively in stages.",
          },
          {
            cells: ["Gilligan's critique", "Feminist: built on boys and on justice, so women's reasoning looked less mature"],
            pyqExampleId: "4b1fd7b3-ffb0-42a2-8e11-831ad7ac7f37",
            noteAmber: "Paper I, August 2023: Gilligan critiqued Kohlberg from a feminist perspective.",
          },
          {
            cells: ["Ethics of care", "Gilligan's idea: morality of relationships and responsibility to others"],
            pyqExampleId: "4ed30c18-3b43-4ed6-a65e-4ac4f8a9e493",
            noteAmber: "Paper II, January 2024: the ethics of care and the feminist view are the centre of her critique.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Two Class 7 students hear the Heinz dilemma. Kunal says Heinz should not steal because he would go to jail. Lata says Heinz should not steal because stealing breaks the law and society depends on its laws. Are they at the same stage?",
        steps: [
          "Both say 'should not', but Kohlberg reads the stage from the reason.",
          "Kunal's reason is fear of punishment: stage 1, pre-conventional.",
          "Lata's reason is keeping the law for society's sake: stage 4, conventional.",
        ],
        answer: "No. Same answer, different stages: Kunal is at stage 1 and Lata at stage 4",
      },
      practiceSet: [
        { prompt: "What did Kohlberg use the Heinz dilemma to study?", answer: "Moral reasoning: the stage of a person's moral development" },
        { prompt: "Whose critique of Kohlberg rests on an 'ethics of care'?", answer: "Carol Gilligan's" },
        { prompt: "In Kohlberg's theory, is a person's moral stage decided by her age?", answer: "No. It is read from the reasoning behind her answer" },
        { prompt: "Besides gender, which differences is Kohlberg's theory criticised for overlooking?", answer: "Cultural differences in moral reasoning" },
      ],
      pyqExampleId: "80f90564-86a0-4c04-9546-19673f309c65",
      traps: [
        {
          title: "Gender differences were Gilligan's point, not Kohlberg's",
          body: "Kohlberg did not argue that moral reasoning differs by gender or culture. His critics say he ignored those differences.",
        },
        {
          title: "Dilemmas and interviews, not experiments or play",
          body: "Kohlberg studied reasoning about moral dilemmas. Watching children play games of marbles was how Piaget studied moral judgement.",
        },
        {
          title: "Stages, not a continuous line",
          body: "A reason saying Kohlberg saw moral development as continuous is false. He described distinct stages.",
        },
      ],
    },
  ],
};
