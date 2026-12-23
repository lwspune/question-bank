import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_PS_PROBLEMS_NOTE: SubtopicNote = {
  subtopicName: "Problems of Teaching Science",
  title: "Problems of Teaching Science",
  oneLineDefinition:
    "The everyday problems of teaching science are children's firmly held alternative conceptions, abstract starts to new topics, gender stereotypes, and a teacher who stops growing, and each has a known remedy.",
  whyItMatters:
    "11 questions, all from Paper II: two from January 2024, two from July 2024, three from December 2024, one from 7 February 2026, two from 8 February 2026 and one from 1 March 2026. The papers ask what alternative conceptions are like, how to find them before teaching and how to change one, how to introduce a topic at the upper primary stage, what gender-responsive science teaching involves, and what helps a science teacher's professional development.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2spspr-conceptions",
      name: "Alternative conceptions",
      intuition:
        "Children do not come to class empty. They bring their own ideas about the world, built from what they have seen, and those ideas do not leave easily.",
      definition:
        "- An **alternative conception** is an idea a child holds that differs from the scientific idea.\n" +
        "- Its features: it is **stable** and **resistant to change**; it is **formed from observable, everyday experience**; similar ideas appear in children of many ages and places, following a **similar pattern**; it is often **domain specific** (ideas about force, about heat, about living things).\n" +
        "- It **does use cause and effect reasoning**, usually simple: one cause leading to one effect.\n" +
        "- It is **not easy to modify**. Changing it needs planned experiences that challenge it.\n" +
        "- To spot one, compare the statement with the accepted science. A correct statement, however technical, is not an alternative conception.",
      table: {
        columns: ["Alternative conception", "Scientific idea"],
        rows: [
          {
            cells: ["A carbon atom is black", "Colour belongs to the bulk material, not to a single atom"],
            pyqExampleId: "98940279-7feb-4694-b214-a9a10754b785",
            noteAmber: "Paper II, 15 December 2024: 'allotropes of carbon have the same atomic number' is the correct idea, not an alternative conception.",
          },
          { cells: ["A chemical bond is a line between two atoms", "The line is only a symbol for the bond in a drawing"] },
          { cells: ["Oxidation means only adding oxygen", "Oxidation also includes the removal of hydrogen"] },
          { cells: ["A moving ball needs a push all the time to keep moving", "It slows down and stops because friction acts on it"] },
          {
            cells: ["Children's ideas are easy to change", "They are stable and resistant to change"],
            pyqExampleId: "479c65f3-486c-4516-a236-05503f97751e",
            noteAmber: "Paper II, 14 December 2024: stable, from observable events, similar pattern, domain specific.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which is an alternative conception: (a) 'Sound needs a medium to travel' or (b) 'Sound can travel through empty space'?",
        steps: [
          "Sound travels through solids, liquids and gases, and cannot travel through a vacuum.",
          "So (a) is the scientific idea, and (b) differs from it.",
        ],
        answer: "(b) 'Sound can travel through empty space'",
      },
      practiceSet: [
        { prompt: "Are children's alternative conceptions easy to change?", answer: "No. They are stable and resistant to change." },
        { prompt: "Where do alternative conceptions mostly come from?", answer: "From children's everyday observation and experience." },
        { prompt: "Do alternative conceptions show cause and effect reasoning?", answer: "Yes, usually simple reasoning in which one cause leads to one effect." },
        { prompt: "A child says the Sun moves around the Earth because she sees it rise and set. Is this an alternative conception?", answer: "Yes. It comes from what she observes but differs from the scientific idea." },
      ],
      pyqExampleId: "8a47bd7a-88ae-4134-aea1-681ab9cb2cdb",
      traps: [
        {
          title: "They are not easy to modify",
          body: "In 'which are true' lists about children's ideas, strike out 'easy to modify'. Stable, from observation, similar pattern and domain specific stay.",
        },
        {
          title: "They do show reasoning",
          body: "'Alternative conceptions show no cause and effect reasoning' is false. The child is reasoning, from her own experience, to a different conclusion.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2spspr-introducing",
      name: "Starting a topic from children's lives",
      intuition:
        "Begin where the child already is. A new idea sticks when it hangs on something she has seen, felt or wondered about.",
      definition:
        "- Introduce a topic through an **authentic, familiar context** that raises questions: a real object, a real document, an event children have seen.\n" +
        "- At the **upper primary** stage avoid ideas beyond the stage (valence electrons, electronic configuration) and avoid starting with **definitions, lists or symbols**, which make learning abstract and rote.\n" +
        "- Keep the start **focused**: a discussion that is too wide (all common diseases) loses the topic (deficiency diseases).\n" +
        "- Examples: everyday changes such as rusting, curdling of milk, burning and cooking for chemical reactions; a doctor's prescription for supplements for deficiency diseases.",
      authoredExample: {
        prompt:
          "A teacher is introducing 'friction' to Class 8. Which start suits the upper primary stage best?",
        options: [
          "Define friction and write its types on the board",
          "Ask children why we slip on a wet floor or a banana peel, and why shoe soles have grooves, and discuss their answers",
          "Explain the forces acting on a block with a diagram",
          "Give a list of uses of friction to copy",
        ],
        steps: [
          "Drop the options that start from a definition, a diagram or a list (A, C, D): they are abstract and teacher-centred.",
          "Keep the option that begins with experiences every child has had (B). Slipping and gripping raise the question the lesson answers.",
        ],
        answer: "(B) Start from slipping and the grooves on shoe soles",
      },
      selfCheckExample: {
        prompt:
          "Which start suits 'sources of food' in Class 6 better: a list of food sources written on the board, or asking children what they ate yesterday and where each item came from?",
        steps: [
          "The list hands over facts ready-made.",
          "Yesterday's meals are the children's own experience and lead them to plant and animal sources themselves.",
        ],
        answer: "Asking children what they ate and where it came from",
      },
      practiceSet: [
        { prompt: "Are valence electrons a suitable start for chemical reactions in Class 7?", answer: "No. They are beyond the upper primary stage." },
        { prompt: "Why is a doctor's prescription for iron tablets a good start for 'deficiency diseases'?", answer: "It is a real-life context that makes children ask why the medicine is needed." },
        { prompt: "Why is a discussion on all common diseases a weak start for 'deficiency diseases'?", answer: "It is too wide and loses the focus on deficiency." },
        { prompt: "What should the first step of a new science topic connect to?", answer: "Children's own experience." },
      ],
      pyqExampleId: "f7797ed4-5483-4fa6-a6cd-936dac5765ae",
      traps: [
        {
          title: "Definitions first is the transmission trap",
          body: "Options that begin with 'define', 'explain' or 'list' look orderly but start from the teacher, not the child. Choose the real-life start.",
        },
        {
          title: "Watch the stage",
          body: "Content from the secondary stage (electronic configuration, valence electrons) is never the right way into an upper primary topic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2spspr-equity",
      name: "Gender-fair teaching and the teacher's own growth",
      intuition:
        "Science belongs to every child. And a teacher who keeps learning brings new science into her class.",
      definition:
        "- A **gender-responsive** science class uses **gender-sensitive language** (it does not assume scientists or doctors are men) and engages students in **examining stereotypes** such as 'girls are not good at physics'.\n" +
        "- Making **separate groups of boys and girls** reinforces the very divide the teacher wants to remove.\n" +
        "- Achievement in STEM is **not decided by gender**. Gaps come from stereotypes, expectations and unequal opportunity, and problem-solving strategies differ from person to person, not by gender.\n" +
        "- **Professional development** means growing beyond what one already teaches: visits to **planetariums, industries and science museums**, science hobbies such as **robotics and electronics**, and **meeting teachers** of nearby schools. Reading again only the textbook content one teaches adds little.",
      table: {
        columns: ["Practice or claim", "Right or wrong"],
        rows: [
          { cells: ["Using gender-sensitive language", "Right"] },
          { cells: ["Getting students to examine stereotypes", "Right"] },
          { cells: ["Making separate groups of boys and girls", "Wrong: it reinforces the divide"] },
          {
            cells: ["Achievement in STEM is decided by gender", "Wrong: gaps come from stereotypes and opportunity"],
            pyqExampleId: "9d286c00-7ffe-4b3f-8df6-7b0b59fce5c8",
            noteAmber: "Paper II, 14 December 2024: both the Assertion and the Reason are false.",
          },
          {
            cells: ["Only reading the textbook content one teaches, for professional growth", "Wrong: it adds little that is new"],
            pyqExampleId: "5490837f-2f40-493b-a234-0cec72279ea9",
            noteAmber: "Paper II, 8 February 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "In every practical, a teacher asks the boys to set up the apparatus and the girls to write the record. What should she change?",
        steps: [
          "The roles follow a gender stereotype: boys handle, girls write.",
          "Every child should handle apparatus and every child should record.",
        ],
        answer: "Rotate the roles so that all children do both, and talk with the class about the stereotype",
      },
      practiceSet: [
        { prompt: "Does reading only the textbook content a teacher already teaches help her professional growth much?", answer: "No. Growth needs new knowledge and experience." },
        { prompt: "Give one example of gender-sensitive language in a science class.", answer: "Talking of scientists and doctors as women and men alike, with examples of women scientists, instead of assuming they are men." },
        { prompt: "Name two activities that help a science teacher's professional development.", answer: "Any two of: visits to planetariums, industries or museums; hobbies such as robotics; meeting teachers of nearby schools." },
        { prompt: "Do problem-solving strategies differ by gender?", answer: "No. They differ from person to person." },
      ],
      pyqExampleId: "8b69ee99-58bf-407f-9ed6-17c635453f01",
      traps: [
        {
          title: "Separate groups reinforce the divide",
          body: "Gender-based groups sound fair but keep boys and girls apart. Any option set that includes them is wrong for gender-responsive teaching.",
        },
        {
          title: "Gaps come from society, not ability",
          body: "Statements that gender decides achievement in science or maths are false. Choose the option that rejects them.",
        },
      ],
    },
  ],
};
