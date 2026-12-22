import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_PL_GRAMMAR_NOTE: SubtopicNote = {
  subtopicName: "Role of Grammar",
  title: "Role of Grammar",
  oneLineDefinition:
    "Grammar helps learners combine words into meaningful, accurate sentences; it is best taught in context and inductively, so that knowing about a rule (declarative knowledge) turns into using it (procedural knowledge).",
  whyItMatters:
    "18 questions, all from Paper II, from August 2023 to 1 March 2026: two from 2023, seven from the four 2024 papers and nine from the three 2026 papers, six of them from 1 March 2026 alone. The papers ask how to help a child who keeps making tense errors, what functional grammar, the inductive method and consciousness raising are, how declarative knowledge differs from procedural knowledge, and which branch of linguistics deals with sentence structure and which with meaning.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2eplgr-context",
      name: "Teaching grammar in context",
      intuition:
        "A rule learnt by heart is like a key kept in a drawer. A rule used in real talk is a key in the hand.",
      definition:
        "- Grammar gives learners a pathway to **combine words into meaningful, communicative expressions**. Its chief contribution is **accuracy**; fluency grows through use.\n" +
        "- **Functional grammar** means teaching grammar **in and through context**, not rules in isolation.\n" +
        "- **Inductive method**: start from examples and let learners work out the rule (objects named first, then the word 'noun' and its definition). The **deductive** method states the rule first, then gives examples.\n" +
        "- **Consciousness raising**: introduce the item in context, help learners **notice** it, use it in real life, and draw attention to its form by **discovery**.\n" +
        "- Grammar teaching serves communication: learners need the forms relevant to their task, linked to real contexts. Demanding command of **every aspect of every grammar point** goes against this aim. Error correction is not always the teacher's first job.\n" +
        "- A task can call for a grammar form naturally: a leaflet on saving energy needs **positive imperatives** ('Switch off the fan').\n" +
        "- A child who keeps making tense errors needs **real-life situations and many examples** where tenses are used, with special attention, never scolding, rule-copying or memorising.",
      authoredExample: {
        prompt:
          "Sameer of Class VII keeps mixing up 'is' and 'are'. What should his teacher do?",
        options: [
          "Ask Sameer to write the rule for 'is' and 'are' twenty times",
          "Scold him in front of the class so that he remembers",
          "Give the class a picture of a busy market to describe ('The shop is open. The children are playing.') and gently guide Sameer while he speaks",
          "Make him learn the definitions of singular and plural nouns",
        ],
        steps: [
          "Drop B: scolding builds fear, not grammar.",
          "Drop A and D: copying and memorising rules are mechanical and do not build use.",
          "Keep C: the picture gives a real context where 'is' and 'are' are needed, the whole class practises, and Sameer gets support without being singled out.",
        ],
        answer: "(C) Use the forms in a real context and guide him",
      },
      selfCheckExample: {
        prompt:
          "A teacher writes on the board: 'I have finished my lunch. She has gone home. They have seen the film.' She asks learners what the sentences have in common and how they are formed, and only then names the present perfect tense. Which method is this?",
        steps: [
          "The teacher begins with examples.",
          "The learners work out the pattern before the rule is named.",
          "Moving from examples to the rule is the inductive method.",
        ],
        answer: "The inductive method",
      },
      practiceSet: [
        { prompt: "What does teaching grammar chiefly improve: fluency or accuracy?", answer: "Accuracy" },
        { prompt: "Functional grammar is taught in or through what?", answer: "Context" },
        { prompt: "Which grammar form will a leaflet of safety rules naturally make learners use?", answer: "Positive imperatives" },
        { prompt: "Is the deductive method rule first or examples first?", answer: "Rule first, then examples" },
      ],
      pyqExampleId: "c00294ce-c543-4a70-a562-dcce7280cb2a",
      traps: [
        {
          title: "Ten times in the notebook never works",
          body: "Writing rules or tenses again and again, memorising rules and scolding are always wrong answers. Meaningful use with many examples is right.",
        },
        {
          title: "Mastery of every point is not the goal",
          body: "If grammar serves communication, learners need what the task needs. 'Command over every aspect of each grammar point' is the option that is not in tune.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplgr-knowledge",
      name: "Declarative and procedural knowledge",
      intuition:
        "Knowing that a bicycle stays up when you pedal is declarative. Riding it without falling is procedural.",
      definition:
        "- **Declarative knowledge** is **knowing about** language: being able to state and describe a rule, for example how the past perfect is formed, and apply it in limited, controlled practice.\n" +
        "- **Procedural knowledge** is **knowing how**: actually **using** the grammatical form correctly in speech and writing.\n" +
        "- A learner can know a rule well and still fail to use it. Then she has declarative knowledge without procedural knowledge.",
      table: {
        columns: ["Feature", "Declarative", "Procedural"],
        rows: [
          {
            cells: ["Also called", "Knowing that, knowing about", "Knowing how"],
            pyqExampleId: "b21e2cd3-bf3f-4534-9589-6215ce0de7fb",
            noteAmber: "Paper II, December 2024 (14 Dec): 'knowing about language' is declarative knowledge.",
          },
          {
            cells: ["Shows as", "Stating and describing the rule", "Using the form in real communication"],
            pyqExampleId: "a8abdd10-e396-4e2c-a3ce-e57c1109f3e7",
            noteAmber: "Paper II, January 2024: procedural knowledge is knowing how to do the grammatical item.",
          },
          {
            cells: ["Example", "Can explain the past perfect", "Uses the past perfect while telling a story"],
            pyqExampleId: "c92c284b-fcd8-4786-a77b-abef3d0890a5",
            noteAmber: "Paper II, December 2024 (14 Dec): knows the rules but cannot use them in context.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Kabir can recite every rule for using 'a' and 'an', but in his essays he writes 'a apple' and 'an book'. Which knowledge does he have, and which does he lack?",
        steps: [
          "Reciting the rules is knowing about the form: declarative knowledge.",
          "Using the form correctly in writing is knowing how: procedural knowledge, which he lacks.",
        ],
        answer: "He has declarative knowledge but lacks procedural knowledge.",
      },
      practiceSet: [
        { prompt: "Is 'knowing how to do the grammatical item' declarative or procedural?", answer: "Procedural knowledge" },
        { prompt: "Describing a form and applying it only in limited practice is which knowledge?", answer: "Declarative knowledge" },
        { prompt: "Which phrase sums up declarative knowledge: 'knowing that' or 'knowing how'?", answer: "Knowing that" },
        { prompt: "A learner uses the passive voice correctly while writing a news report. Which knowledge does this show?", answer: "Procedural knowledge" },
      ],
      pyqExampleId: "c8dbc179-f543-44d7-8bb7-6bfaf2e318ff",
      traps: [
        {
          title: "A grammar book gives declarative knowledge",
          body: "Learning rules to reproduce them, or understanding a form from a grammar book, is still knowing about. Only using the form is procedural.",
        },
        {
          title: "Know and use together means procedural",
          body: "An option that says 'knowing what a form is and using it' describes procedural knowledge, because it includes use.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplgr-levels",
      name: "Levels of language: syntax, semantics and morphology",
      intuition:
        "Sounds build words, words build sentences, and all of it carries meaning. Each level has its own branch of study.",
      definition:
        "- **Phonetics** studies speech sounds; **phonology** the sound system of a language.\n" +
        "- **Morphology** studies the structure of words (play, play-ed, play-er).\n" +
        "- **Syntax** is the system of rules for arranging words into meaningful **phrases and sentences**.\n" +
        "- **Semantics** studies **meaning**, including words that have more than one meaning.",
      table: {
        columns: ["Branch", "Studies", "Example"],
        rows: [
          { cells: ["Phonetics", "Speech sounds", "How 'th' in 'think' is made"] },
          { cells: ["Morphology", "Structure of words", "'unhappiness' = un + happy + ness"] },
          { cells: ["Syntax", "Word order in phrases and sentences", "'The dog chased the cat', not 'Dog the cat the chased'"] },
          {
            cells: ["Semantics", "Meaning", "'bank' of a river and a 'bank' for money"],
            pyqExampleId: "d3750690-4c75-43a6-9f1e-2521ba5c7b36",
            noteAmber: "Paper II, 1 March 2026: words with more than one meaning belong to semantics.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A learner asks why 'unkind' means 'not kind' and how 'un' changes words. Which branch of language study answers her?",
        steps: [
          "She is asking about the parts that make up a word.",
          "The structure of words is morphology.",
        ],
        answer: "Morphology",
      },
      practiceSet: [
        { prompt: "Which branch deals with the aspects of meaning in language?", answer: "Semantics" },
        { prompt: "Which branch studies speech sounds?", answer: "Phonetics" },
        { prompt: "Does morphology study word structure or sentence structure?", answer: "Word structure" },
        { prompt: "'Is going she school to' is wrong because it breaks the rules of which level?", answer: "Syntax" },
      ],
      pyqExampleId: "42cbd163-2387-4496-92a1-10f2ab2beb0f",
      traps: [
        {
          title: "Sentence structure is syntax, not morphology",
          body: "Morphology stops at the word. The arrangement of words into phrases and sentences is syntax.",
        },
      ],
    },
  ],
};
