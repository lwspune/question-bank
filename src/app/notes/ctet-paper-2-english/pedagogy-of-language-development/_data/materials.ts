import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_PL_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Teaching-Learning Materials",
  title: "Teaching-Learning Materials",
  oneLineDefinition:
    "Language materials work best when they come from real life (realia and authentic texts), engage many senses, suit the learners' level and needs, and carry the pedagogy in their tasks; literary texts are for enjoyment and thinking, not for grammar drills.",
  whyItMatters:
    "17 questions, all from Paper II, across the eight sittings from August 2023 to 1 March 2026: four from 2023, eight from the four 2024 papers and five from the three 2026 papers. The papers ask what realia and authentic materials are, why teaching aids are used and how to choose them, what is not a classroom resource, and what literary texts are for.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2eplma-authentic",
      name: "Realia and authentic materials",
      intuition:
        "A real train ticket teaches more English about travel than a drawing of one, because it is the language people actually use.",
      definition:
        "- **Realia**: real, everyday **objects** brought into class to teach language (spoons, plates, fruit, coins).\n" +
        "- **Authentic materials**: texts made for **real-life use**, not for teaching: newspapers, menu cards, train tickets, timetables, advertisements. Using them makes teaching **realistic and useful**.\n" +
        "- Anything brought in to give input for a task counts as **material**, even a person (a hawker the class describes).\n" +
        "- **Classroom resources** for language: a classroom library, a reading corner, a word wall. **Classroom procedures** (routines for managing the class) are not a learning resource.\n" +
        "- A **film with captions** linked to a lesson builds listening strategies and **active viewing**, and motivates learners to use authentic material.",
      table: {
        columns: ["Material", "Kind", "Why it helps"],
        rows: [
          {
            cells: ["Kitchen spoons, plates and pans", "Realia", "Words are linked to real things"],
            pyqExampleId: "e2489e39-3a23-4d31-b452-3f10ca85d725",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Newspapers, menu cards, train tickets", "Authentic materials", "Language as people really use it"],
            pyqExampleId: "51664eb8-2618-40c2-8036-7088ab91a2b3",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["A hawker the class describes", "Material (live input)", "Real input for a writing task"],
            pyqExampleId: "547d1326-9199-47d8-8204-8a044ccd9b2f",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
          {
            cells: ["Word wall, reading corner, class library", "Classroom resources", "Print that learners use every day"],
            pyqExampleId: "218b8ba8-4038-4658-abfe-f88afcb3afca",
            noteAmber: "Paper II, August 2023: classroom procedures are NOT a resource.",
          },
          {
            cells: ["A captioned film of a textbook story", "Audio-visual authentic material", "Listening strategies and active viewing"],
            pyqExampleId: "ca97c232-a1ee-4a05-9f8a-2a11026deb44",
            noteAmber: "Paper II, August 2023.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher brings a bus timetable and a cinema ticket to a Class VII lesson on telling time. What kind of materials are these?",
        steps: [
          "They were made for real-life use, not for teaching English.",
          "Texts from real life are authentic materials.",
        ],
        answer: "Authentic materials",
      },
      practiceSet: [
        { prompt: "What are everyday objects used to teach language called?", answer: "Realia" },
        { prompt: "Is a classroom routine for handing in work a language resource?", answer: "No. It is a classroom procedure for managing the class." },
        { prompt: "Why does a teacher bring real coins and fruit into a language class?", answer: "Realia link new words to the real things they name." },
        { prompt: "What does a captioned film linked to a lesson encourage?", answer: "Listening strategies, active viewing and use of authentic material." },
      ],
      pyqExampleId: "aec93a14-84a6-4d8b-9119-6aaadd36dba7",
      traps: [
        {
          title: "Authentic means from real life",
          body: "Material is authentic because it was made for real communication, not because a teacher, an authority or a child produced it.",
        },
        {
          title: "Realia is the precise word",
          body: "'Teaching materials' and 'teaching aids' are broad terms. Everyday objects used for language teaching are realia.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2eplma-aids",
      name: "Choosing and using teaching aids",
      intuition:
        "An aid earns its place only if it helps children learn more. A pretty chart that teaches nothing is just decoration.",
      definition:
        "- Teaching aids aim at **optimising learners' learning outcomes**; engaging learners and drawing attention are the means.\n" +
        "- Audio-visual aids and physical activities **use the maximum number of senses** to enhance learning.\n" +
        "- A good aid **has educational value**, is **child-centred**, **suits the topic** and is **simple and easy to use**.\n" +
        "- When selecting books and resources, think of the learners' **level**, their **learning needs and the languages they know**, and how **adaptable** the material is. Packing in **conceptual complexity and density** is not a goal.\n" +
        "- To monitor how learners use materials: **observation, feedback sessions and written reports**.\n" +
        "- **Padlet** allows synchronous and asynchronous online teaching. A textbook and television are one-way.\n" +
        "- **Pedagogical realisation of materials**: the pedagogy is **built into** the materials, so a teacher using them is led to teach that way.\n" +
        "- Inputs: **content-oriented** (information), **language-oriented** (vocabulary, pronunciation, grammar), **process-oriented** (how the activity is carried out).",
      authoredExample: {
        prompt:
          "A Class VI teacher is choosing an aid for a lesson on fruits and their colours. Which one should she pick?",
        options: [
          "A large, attractive poster of world capitals that is already on the wall",
          "A basket of real fruits that children can touch, smell, name and describe",
          "A long video with a narrator speaking very fast",
          "A thick reference book on botany",
        ],
        steps: [
          "Check each aid against the rules: educational value, child-centred, suits the topic, simple to use.",
          "The poster (A) does not suit the topic.",
          "The fast video (C) and the botany book (D) are too hard for Class VI and not child-centred.",
          "Real fruits (B) suit the topic, are simple and use many senses.",
        ],
        answer: "(B) A basket of real fruits",
      },
      selfCheckExample: {
        prompt:
          "A teacher wants learners to post their ideas on a shared online board, some during the class and some later from home. Which tool suits her need: a textbook, a television or Padlet?",
        steps: [
          "She needs a tool where learners can post both at the same time and at their own pace.",
          "Padlet allows synchronous and asynchronous online work; a textbook and a television do not.",
        ],
        answer: "Padlet",
      },
      practiceSet: [
        { prompt: "What is the main aim of using teaching aids?", answer: "To optimise learners' learning outcomes." },
        { prompt: "Name three ways to monitor how learners use materials.", answer: "Observation, feedback sessions and written reports." },
        { prompt: "What does 'pedagogical realisation of materials' mean?", answer: "The pedagogy is built into the materials, so the teacher adopts it by using them." },
        { prompt: "Content-oriented language inputs focus on what?", answer: "Information" },
      ],
      pyqExampleId: "e2aa640d-3a04-4bf7-9f2a-c1d65fdeed68",
      traps: [
        {
          title: "Aids are not for the teacher's rest",
          body: "Options saying aids give the teacher relief, divert attention or mainly help assessment are wrong. Aids use many senses to deepen learning.",
        },
        {
          title: "Means against aim",
          body: "Engaging learners and drawing attention are how aids work. Their aim is better learning outcomes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplma-literature",
      name: "Literary texts and genres",
      intuition:
        "A story or poem is a window to enjoy and think through, not a box of grammar examples.",
      definition:
        "- Literary texts in the language class are for **appreciation and enjoyment**, as **cultural input**, and to build **critical thinking and reflection**. Using them **to teach grammar** is not their purpose.\n" +
        "- A **fable** is a short story with **animals** as main characters and an **explicit moral** (Aesop's Fables, the Panchatantra).",
      table: {
        columns: ["Genre", "What marks it"],
        rows: [
          {
            cells: ["Fable", "Animal characters and a stated moral"],
            pyqExampleId: "2a0506a6-a5c8-4565-bc89-43b2c3b8fbf5",
            noteAmber: "Paper II, July 2024.",
          },
          { cells: ["Fantasy", "Imaginary worlds and events"] },
          { cells: ["Science fiction", "Stories built on imagined science and technology"] },
          { cells: ["Travelogue", "An account of travel"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a short story, a clever crow drops pebbles into a pot to raise the water, and the story ends: 'Where there is a will, there is a way.' What genre is it?",
        steps: [
          "The main character is an animal.",
          "The story ends with a stated moral.",
          "That makes it a fable.",
        ],
        answer: "A fable",
      },
      practiceSet: [
        { prompt: "What two features mark a fable?", answer: "Animals as the main characters and a stated moral." },
        { prompt: "Which ancient Indian collection of animal stories with morals is a classic set of fables?", answer: "The Panchatantra" },
        { prompt: "What is an account of a journey called?", answer: "A travelogue" },
        { prompt: "Stories built on imagined science and technology belong to which genre?", answer: "Science fiction" },
      ],
      pyqExampleId: "1c8a73f2-2b8e-4eca-87c1-d02f61ab7161",
      traps: [
        {
          title: "Literature is not a grammar workbook",
          body: "Statements that literary texts or poems are for teaching grammar are the ones not to endorse.",
        },
      ],
    },
  ],
};
