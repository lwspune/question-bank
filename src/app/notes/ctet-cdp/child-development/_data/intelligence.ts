import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_CD_INTELLIGENCE_NOTE: SubtopicNote = {
  subtopicName: "Intelligence and Multi-Dimensional Intelligence",
  title: "Intelligence and Multiple Intelligences",
  oneLineDefinition:
    "Howard Gardner said intelligence is not one general ability but several separate ones, such as linguistic, logical-mathematical, spatial and interpersonal, and each child has a different mix that can grow.",
  whyItMatters:
    "11 questions: five from Paper I and six from Paper II, asked in 2023, 2024 and 2026. The papers ask you to match a person or a task to one of Gardner's intelligences (a scientist, a sculptor, a philosopher, a child who classifies leaves), and to pick the view of intelligence that respects diversity: many kinds, open to change, not a tool for ranking children.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetcdin-gardner-eight",
      name: "Gardner's eight intelligences",
      intuition:
        "A poet, a dancer, a scientist and a counsellor are all clever, but clever in different ways. Gardner gave each way its own name.",
      definition:
        "- **Howard Gardner** proposed the theory of **multiple intelligences** (1983). He criticised the idea of a single **general intelligence** ('g'), which **Charles Spearman** had put forward.\n" +
        "- Gardner named **eight** intelligences: linguistic, logical-mathematical, spatial, musical, bodily-kinesthetic, interpersonal, intrapersonal and naturalist (the naturalist one was added later than the first seven).\n" +
        "- The intelligences are **relatively independent**: a child can be strong in one and weaker in another.\n" +
        "- **Interpersonal** means understanding **other people**: their moods, feelings and intentions. **Intrapersonal** means understanding **oneself**. The papers swap these two to trap you.",
      table: {
        columns: ["Intelligence", "What the person is good at", "Typical person"],
        rows: [
          { cells: ["Linguistic", "Words, reading, writing, speaking", "Poet, writer, journalist"] },
          {
            cells: ["Logical-mathematical", "Reasoning, numbers, patterns, testing ideas", "Scientist, mathematician"],
            pyqExampleId: "93293072-ec1d-45ec-83fa-2cb669256d30",
            noteAmber: "Paper I, December 2024: a scientist is logical-mathematical.",
          },
          {
            cells: ["Spatial", "Picturing shapes and space in the mind", "Sculptor, navigator, architect"],
            pyqExampleId: "6ce7091d-3cc7-41bb-b728-c9f834968c17",
            noteAmber: "Paper I, August 2023: a philosopher is intrapersonal and a sculptor is spatial.",
          },
          {
            cells: ["Musical", "Rhythm, pitch, melody; performing or composing", "Composer, singer, instrument player"],
            pyqExampleId: "eede65b0-71e8-494e-9be5-0a023dcf2fba",
            noteAmber: "Paper I, January 2024: musical goes with performance or composition.",
          },
          { cells: ["Bodily-kinesthetic", "Using the body and hands with skill", "Dancer, athlete, sculptor"] },
          {
            cells: ["Interpersonal", "Understanding other people's moods and feelings", "Teacher, counsellor, leader"],
          },
          { cells: ["Intrapersonal", "Deep knowledge of one's own thoughts and feelings", "Philosopher"] },
          {
            cells: ["Naturalist", "Recognising and classifying things in nature", "Botanist, farmer"],
            pyqExampleId: "dbf43805-a543-4e5e-b534-064e7c113095",
            noteAmber: "Paper II, July 2024: classifying objects in the environment builds naturalist intelligence.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Meena keeps a diary, knows exactly why she feels upset, and plans how to handle her own anger. Her friend Arjun can picture a building from its plan and finds his way in a new town after one look at the map. Which intelligence does each show most?",
        steps: [
          "Meena understands her own feelings and plans her own behaviour: that is knowledge of oneself.",
          "Arjun pictures shapes and space in his mind: that is spatial ability.",
        ],
        answer: "Meena: intrapersonal. Arjun: spatial.",
      },
      practiceSet: [
        {
          prompt: "Who criticised the idea of a single general intelligence and proposed multiple intelligences?",
          answer: "Howard Gardner",
        },
        {
          prompt: "A child who sorts leaves, insects and stones into groups is using which of Gardner's intelligences?",
          answer: "Naturalist",
        },
        {
          prompt: "Which intelligence does a dancer or an athlete show most?",
          answer: "Bodily-kinesthetic",
        },
        {
          prompt: "Which psychologist proposed general intelligence, 'g'?",
          answer: "Charles Spearman",
        },
      ],
      pyqExampleId: "2dd942a8-ef7b-494b-b8bd-12f38cab36d2",
      traps: [
        {
          title: "Inter means others, intra means self",
          body: "Understanding and relating to other people is interpersonal. Knowing your own mind is intrapersonal. An option that pairs 'understanding others' with intrapersonal is wrong.",
        },
        {
          title: "A sculptor can be spatial or bodily-kinesthetic",
          body: "A sculptor uses both spatial and bodily-kinesthetic ability. Read the other blank first: if the scientist must be logical-mathematical, choose the option that fits both blanks.",
        },
        {
          title: "Not every term is Gardner's",
          body: "'Transductive' is a word from Piaget's pre-operational stage, not one of Gardner's intelligences. An option with an unknown intelligence is out at once.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdin-views-of-intelligence",
      name: "What multiple intelligences mean for the classroom",
      intuition:
        "If intelligence has many forms and can grow, then every child has strengths to build on, and one test score cannot say who a child is.",
      definition:
        "- Intelligence is **multi-dimensional**: children differ in their abilities in **different domains**.\n" +
        "- Intelligence is shaped by **both heredity and environment**, so it can be **nurtured** and the profile **changes over time**.\n" +
        "- An **IQ test is not the only measure** of intelligence. Using one score to label or rank children goes against respect for diversity.\n" +
        "- Tests and long observation are for **understanding each child's strengths and needs** and planning support, **not** for comparing children.",
      table: {
        columns: ["Claim about intelligence", "True or false", "Why"],
        rows: [
          {
            cells: ["Intelligence can be split into many kinds", "True", "Gardner's central idea"],
            pyqExampleId: "484b2260-9ec7-400a-aa31-9078fa4d4959",
          },
          {
            cells: ["Intelligences can change over time", "True", "Each can grow with experience and good teaching"],
            pyqExampleId: "9e3ebefb-e631-4ed4-8130-3dc79eac8f7a",
          },
          {
            cells: ["Intelligence is fixed at birth and cannot be nurtured", "False", "Heredity and environment both shape it"],
            pyqExampleId: "5073630c-f6b9-4ba6-b909-24caeb6569cf",
            noteAmber: "Paper II, 7 February 2026: both the Assertion (tests are for comparing children) and the Reason (intelligence is innate) are false.",
          },
          {
            cells: ["IQ tests are the only measure of intelligence", "False", "One score narrows intelligence and leads to labels"],
            pyqExampleId: "a586bd8d-1aea-406f-9c74-fe2289eb316a",
          },
          {
            cells: ["Everyone understands the world in the same way", "False", "People differ in how they process the world"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A school gives every Class 4 child an intelligence test and plans to put the low scorers in a separate section. What is wrong with this plan, going by the multiple-intelligences view?",
        steps: [
          "One test measures only a few kinds of ability, so it misses a child's other strengths.",
          "Intelligence can grow, so a score today does not fix what a child can do later.",
          "The test should be used to understand each child and plan support, not to sort and label children.",
        ],
        answer: "It ranks and labels children on one score; the result should guide support for each child instead.",
      },
      practiceSet: [
        {
          prompt: "Is intelligence shaped by heredity, by environment, or by both?",
          answer: "By both",
        },
        {
          prompt: "Which view of intelligence supports respect for diversity among learners: a single fixed ability, or many abilities that can change?",
          answer: "Many abilities that can change over time",
        },
        {
          prompt: "What should intelligence tests and observation be used for in school?",
          answer: "To understand each child's strengths and needs and plan support, not to compare children",
        },
        {
          prompt: "True or false: a high score in one intelligence means a high score in all the others.",
          answer: "False: the intelligences are relatively independent",
        },
      ],
      pyqExampleId: "bd60ea5d-03cf-4149-8d0b-bc8e068059bf",
      traps: [
        {
          title: "Options that rank or label are wrong",
          body: "Any option saying intelligence tests are for comparing children, or that an IQ score is the only measure, goes against the multiple-intelligences view. Intelligence is assessed to support a child, not to rank one.",
        },
        {
          title: "Children do not all take in the world the same way",
          body: "A statement that everyone understands the world in the same way is false. People differ in how they take in and make sense of the world, so a teacher offers more than one way into a lesson.",
        },
        {
          title: "Gardner does not claim precise prediction",
          body: "Options such as 'intelligence predicts academic success' or 'can be measured and predicted precisely' describe the single-score view that Gardner rejected.",
        },
      ],
    },
  ],
};
