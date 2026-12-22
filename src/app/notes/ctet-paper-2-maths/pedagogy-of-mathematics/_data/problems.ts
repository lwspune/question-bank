import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_PM_PROBLEMS_NOTE: SubtopicNote = {
  subtopicName: "Problems of Teaching",
  title: "Problems of Teaching",
  oneLineDefinition:
    "Most problems in teaching mathematics ease when the children do the thinking: through a learner-centred method, a material that carries the concept, and an activity whose purpose the teacher is clear about.",
  whyItMatters:
    "11 questions: two from August 2023, two from January 2024, four from December 2024 and three from the 2026 papers. The papers ask which method is teacher-centred, what the project method is, what makes a mathematics classroom effective, which material suits a concept or a visually challenged child, what a concept map does, and what a given classroom activity is really meant to teach.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2mpmpr-methods",
      name: "Teaching methods: who does the thinking",
      intuition:
        "Ask one question of every method: is the teacher talking, or are the children thinking?",
      definition:
        "- **Teacher-centred:** the **lecture method**. The teacher explains and the children listen. It covers content quickly but keeps children passive.\n" +
        "- **Learner-centred:** group discussion, problem solving, the **heuristic** (discovery) method, in which the child finds things out like a discoverer, and the **project method**.\n" +
        "- The **project method** (W. H. Kilpatrick, building on John Dewey's learning by doing): children plan and carry out a real task, such as a survey of how classmates come to school or a budget for a class picnic. It is **learning by doing**, makes the learner a **discoverer**, and gives the learner the central role.\n" +
        "- An **effective mathematics classroom** lets children solve a problem in **more than one way**, talk and work in groups, and builds on their **existing capabilities**. Copying problems just like the teacher's, or teaching every child in the same way, does not.\n" +
        "- Good teaching **motivates** every learner to develop what she can already do. It never singles out low performers.",
      table: {
        columns: ["Method", "Centred on", "What the children do"],
        rows: [
          {
            cells: ["Lecture", "The teacher", "Listen and take notes"],
            pyqExampleId: "a54d888e-1e48-4345-8abe-bb08db9b12ee",
            noteAmber: "14 December 2024: the teacher-centred method.",
          },
          { cells: ["Group discussion", "The learners", "Talk through ideas and methods together"] },
          { cells: ["Problem solving", "The learners", "Work out unfamiliar problems"] },
          { cells: ["Heuristic (discovery)", "The learners", "Find rules out for themselves"] },
          {
            cells: ["Project", "The learners", "Plan and carry out a real task, learning by doing"],
            pyqExampleId: "e219bf24-dadf-4f96-84a1-de1b810b998e",
            noteAmber: "8 February 2026: the correct statements about the project method.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher asks Class 7 to find 25% of 80 in as many ways as they can. Children share 80 ÷ 4, 0.25 × 80 and 'half of half of 80'. Which feature of an effective mathematics classroom is this?",
        steps: [
          "All three routes give 20: 80 ÷ 4 = 20, 0.25 × 80 = 20, half of 80 is 40 and half of 40 is 20.",
          "The class is solving one problem in several ways, which builds flexible thinking.",
        ],
        answer: "Solving a problem in multiple ways",
      },
      practiceSet: [
        { prompt: "Is the lecture method teacher-centred or learner-centred?", answer: "Teacher-centred." },
        { prompt: "Which method is based on learning by doing through a real task?", answer: "The project method." },
        { prompt: "In the heuristic method, what role does the learner play?", answer: "A discoverer who finds things out for herself." },
        { prompt: "Should a teacher seat low performers in the front row to single them out?", answer: "No. She builds on every child's existing capabilities." },
      ],
      pyqExampleId: "e219bf24-dadf-4f96-84a1-de1b810b998e",
      traps: [
        {
          title: "Projects are not 'always deduction'",
          body: "A project moves through investigation, data and discovery. Options saying the learner's role is minimal, or that the method is always deductive, are wrong.",
        },
        {
          title: "Imitation is not effective teaching",
          body: "'Students solve problems just like the ones the teacher solved' is a tempting wrong option. Effective classrooms ask for many ways, not one copied way.",
        },
        {
          title: "Only the gaps, or the same for all: both wrong",
          body: "Addressing only learning gaps ignores strengths, and one approach for every child ignores differences. Build on what each child can already do.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2mpmpr-materials",
      name: "Teaching-learning materials",
      intuition:
        "Each material is built for an idea. Match the tool to the concept, and to the child who will use it.",
      definition:
        "- Choose a material that carries the **structure** of the concept. For **integers** use something with a zero point and movement both ways: stairs, a lift going above and below the ground floor, a thermometer, the **number line**. Plain chart paper carries no such structure.\n" +
        "- For **visually challenged** learners use tactile and audio aids: **Taylor's abacus** (Taylor's arithmetic frame, worked by touch), Braille, and a computer with **screen-reading** software. Visual tools such as GeoGebra or a spreadsheet grid do not suit them.\n" +
        "- A **concept map** breaks a concept into its **sub-concepts**, with **arrows** showing which idea is needed before which. It can also **diagnose** where a child's understanding breaks down, and it is quick enough to use often.",
      table: {
        columns: ["Material", "Best for"],
        rows: [
          {
            cells: ["Geoboard", "Shapes, perimeter, area and polygons, made with rubber bands on pegs"],
            pyqExampleId: "a2064f78-9d59-4902-9fa7-66864d277767",
            noteAmber: "8 February 2026: the material to introduce shapes, perimeter, area and polygons.",
          },
          { cells: ["Cuisenaire rods", "Number, operations and fractions, through rods of different lengths"] },
          { cells: ["Tangram", "Seven pieces that make many shapes; area and spatial sense"] },
          { cells: ["Tower of Hanoi", "A puzzle for logical thinking and patterns"] },
          {
            cells: ["Taylor's abacus", "Arithmetic by touch for visually challenged learners"],
            pyqExampleId: "848d67b6-3224-40c2-b073-7bf422263f79",
            noteAmber: "January 2024: the resources that suit visually challenged students.",
          },
          {
            cells: ["Number line, stairs, a lift", "Integers and adding integers"],
            pyqExampleId: "dce88de9-04fd-43c6-8d45-d29fba4923c6",
            noteAmber: "14 December 2024: the least useful aid for adding integers (chart paper).",
          },
          {
            cells: ["Concept map", "Showing sub-concepts and prerequisites; diagnosing gaps"],
            pyqExampleId: "c1247496-4ca3-4add-ac0b-618d5f519b9c",
            noteAmber: "August 2023: the essential features of a concept map.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher wants Class 6 to see that a 3 by 4 rectangle and a 2 by 6 rectangle have the same area but different perimeters. Which material from the table suits this best, and what will the children find?",
        steps: [
          "On a geoboard children can stretch both rectangles with bands, count the unit squares inside and the units around the edge.",
          "Area: 3 × 4 = 12 and 2 × 6 = 12 square units.",
          "Perimeter: 2 × (3 + 4) = 14 and 2 × (2 + 6) = 16 units.",
        ],
        answer: "A geoboard; both have area 12, but the perimeters are 14 and 16",
      },
      practiceSet: [
        { prompt: "Which device lets a visually challenged child do arithmetic by touch?", answer: "Taylor's abacus." },
        { prompt: "Name two real-life models for adding integers.", answer: "Stairs and a lift (a thermometer works too)." },
        { prompt: "Can a concept map be used to diagnose learning difficulties?", answer: "Yes." },
        { prompt: "Which material uses rods of different lengths for number work?", answer: "Cuisenaire rods." },
      ],
      pyqExampleId: "a2064f78-9d59-4902-9fa7-66864d277767",
      traps: [
        {
          title: "Visual tools do not help children who cannot see",
          body: "GeoGebra and spreadsheets are screen-based and visual. For a visually challenged child pick touch (Taylor's abacus) or sound (a computer with a screen reader).",
        },
        {
          title: "Concept maps are diagnostic, and quick",
          body: "Options saying a concept map cannot diagnose difficulties, or is too slow to use often, are false. Its parts are sub-concepts and arrows for prerequisites.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mpmpr-activity",
      name: "Reading the purpose of an activity",
      intuition:
        "Look at what the children actually do. The purpose of an activity is whatever that doing teaches.",
      definition:
        "- To find the **aim** of an activity, list what the children **do** (toss, measure, cut, tabulate, compare) and ask what that teaches.\n" +
        "- To find what is **not** an aim, test each option against the task. If each child works alone, group work is not its aim; if no new idea appears, 'introducing' a concept is not.\n" +
        "- **Experimental probability** is found from trials actually done. Introduce it by letting children do the trials and record the results (tossing a coin or throwing a die many times), not by a definition on the board.\n" +
        "- Data in **class intervals** (heights, weights, numbers in each hour) is shown by a **histogram**. A **bar graph** shows separate categories, and a **line graph** shows a quantity measured at points of time, such as the temperature at each hour.\n" +
        "- An open activity with many answers builds **creativity** and **analytical** thinking, and lets the teacher **assess** what children understand.",
      formula: {
        label: "Experimental probability",
        latex: "P(E) = \\frac{\\text{number of times } E \\text{ happens}}{\\text{total number of trials}}",
        symbols: [{ symbol: "E", meaning: "the event, such as getting a head" }],
      },
      authoredExample: {
        prompt:
          "A teacher asks each Class 8 child to throw a die 30 times and record how often a 6 comes up. The class then pools its results. What is the most appropriate aim?",
        options: [
          "To introduce experimental probability from the children's own data",
          "To practise drawing bar graphs",
          "To prove a theorem of probability",
          "To keep the children busy",
        ],
        steps: [
          "What the children do: carry out trials and record how often an event happens.",
          "That is exactly what experimental probability measures. A child who gets 6 five times has \\(P = \\frac{5}{30} = \\frac{1}{6}\\).",
          "Pooling many children's results usually brings the class figure close to \\(\\frac{1}{6}\\), which the children see for themselves.",
          "No graph is drawn (B), nothing is proved (C), and (D) is no aim at all.",
        ],
        answer: "(A) To introduce experimental probability from the children's own data",
      },
      selfCheckExample: {
        prompt:
          "Which graph should children draw for (i) the weights of 40 students grouped as 30 to 35 kg, 35 to 40 kg and so on, and (ii) the number of students who like each of five sports?",
        steps: [
          "(i) The weights are continuous data in class intervals: a histogram.",
          "(ii) The five sports are separate categories: a bar graph.",
        ],
        answer: "(i) A histogram. (ii) A bar graph",
      },
      practiceSet: [
        { prompt: "A coin is tossed 50 times and shows heads 27 times. What is the experimental probability of a head?", answer: "\\(\\frac{27}{50} = 0.54\\)" },
        { prompt: "Should experimental probability be introduced by a definition on the board or by children doing trials?", answer: "By children doing trials and recording results." },
        { prompt: "Which graph shows continuous data in class intervals?", answer: "A histogram." },
        { prompt: "Children are asked to make as many different shapes as they can with 8 matchsticks. Name two abilities this builds.", answer: "Creativity and analytical thinking." },
      ],
      pyqExampleId: "920ec896-cc99-4cd8-a9fa-5332af3d9023",
      traps: [
        {
          title: "The aim follows the doing",
          body: "An option can sound worthy (group work, introducing a concept) and still not be what the task does. If the children never work together, group work is not the aim.",
        },
        {
          title: "Do it, then define it",
          body: "Defining experimental probability on the board, listing examples or jumping to textbook problems are teacher-led. The best start is children doing the trials.",
        },
      ],
    },
  ],
};
