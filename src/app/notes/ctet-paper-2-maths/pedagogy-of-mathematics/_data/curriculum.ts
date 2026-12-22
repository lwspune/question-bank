import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_PM_CURRICULUM_NOTE: SubtopicNote = {
  subtopicName: "Place of Mathematics in the Curriculum",
  title: "Place of Mathematics in the Curriculum",
  oneLineDefinition:
    "NCF 2005 wants school mathematics to build the child's power to think, so the curriculum moves from concrete to abstract, returns to ideas in a spiral, teaches topics in a sensible order and links mathematics with life and other subjects.",
  whyItMatters:
    "13 questions, from every Paper II sitting: one from August 2023, one from January 2024, two from July 2024, three from December 2024 and six from the three 2026 papers. The papers ask NCF 2005's narrow and higher aims, which processes matter most and least, the values of mathematics, the spiral curriculum and the order of topics, what a good textbook looks like, and why a teacher links a topic with sport, history, art or language.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2mpmcu-aims",
      name: "NCF 2005: aims and values of mathematics",
      intuition:
        "Numeracy is the floor, not the ceiling. NCF 2005 wants children to think mathematically, not only to calculate.",
      definition:
        "- NCF 2005 names the main goal of school mathematics as the **mathematisation of the child's thinking**: clarity of thought, and following assumptions to their logical conclusion.\n" +
        "- The **narrow aim** is to develop **useful capabilities**, mainly those of **numeracy**: numbers, number operations, measurement, decimals and percentages. Routine skills such as solving a standard equation or naming a shape belong here too.\n" +
        "- The **higher aim** is to develop the child's resources to **think and reason mathematically**, to handle abstraction, and the **ability and attitude to formulate and solve problems**.\n" +
        "- NCF 2005 wants children to **enjoy** mathematics rather than fear it, to learn more than formulae and mechanical procedures, to see mathematics as something to **talk about and communicate**, to pose and solve meaningful problems, and to **use abstractions to perceive relationships**.\n" +
        "- In arithmetic and algebra the skills that matter are **looking for patterns** and **seeing relationships** between numbers. Memorising identities, drilling notation and learning short-cuts matter least.\n" +
        "- **Values of mathematics:** **utilitarian** (practical use in daily life and in jobs), **disciplinary** (training the mind in reasoning, accuracy and order), **cultural** (part of human heritage) and **aesthetic** (the beauty of pattern and symmetry).",
      table: {
        columns: ["Idea", "Where it belongs", "Example"],
        rows: [
          {
            cells: ["Numeracy and routine calculation", "Narrow aim", "Adding fractions, finding 10% of a price"],
            pyqExampleId: "fd71874c-a67b-4aad-9337-41a9159e9597",
            noteAmber: "1 March 2026: the one that is not a narrow aim (a problem-solving attitude belongs to the higher aim).",
          },
          {
            cells: ["Reasoning and a problem-solving attitude", "Higher aim", "Explaining why a method works, posing a new problem"],
          },
          {
            cells: ["Short-cuts and tricks", "The least important process", "A quick trick for squaring numbers that end in 5"],
            pyqExampleId: "70201d2d-e0cd-420b-bae4-4322c6ba4fab",
            noteAmber: "July 2024: the process NCF 2005 rates least important.",
          },
          {
            cells: ["Patterns and relationships between numbers", "Key skills in arithmetic and algebra", "Seeing why 6 × 7 and 7 × 6 give the same product"],
            pyqExampleId: "48b5e4cc-409e-41d3-b4f4-49eb7c13b717",
            noteAmber: "7 February 2026: the skills NCF 2005 names for arithmetic and algebra.",
          },
          {
            cells: ["Use in jobs and daily life", "Utilitarian value", "Banking, shop-keeping, tailoring"],
            pyqExampleId: "7cfd7263-857f-4b43-b744-1418ec8bfda4",
            noteAmber: "14 December 2024: the value shown by occupations that need mathematics.",
          },
          {
            cells: ["Training the mind in order and accuracy", "Disciplinary value", "Following an argument step by step"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Teacher P wants Class 8 to 'learn the tables by heart and finish sums quickly'. Teacher Q wants them to 'explain why their method works and make up problems of their own'. Which aim of NCF 2005 does each teacher serve?",
        steps: [
          "Tables and quick sums are useful numeracy skills: the narrow aim.",
          "Explaining methods and posing problems is thinking and reasoning mathematically: the higher aim.",
        ],
        answer: "P: the narrow aim. Q: the higher aim",
      },
      practiceSet: [
        { prompt: "What does NCF 2005 call the main goal of school mathematics?", answer: "The mathematisation of the child's thinking." },
        { prompt: "Using mathematics to plan a family budget shows which value of mathematics?", answer: "Its utilitarian value." },
        { prompt: "Is developing numeracy a narrow aim or a higher aim?", answer: "A narrow aim." },
        { prompt: "Name the two skills NCF 2005 wants arithmetic and algebra to build.", answer: "Looking for patterns, and seeing relationships between numbers." },
      ],
      pyqExampleId: "fd71874c-a67b-4aad-9337-41a9159e9597",
      traps: [
        {
          title: "A problem-solving attitude is the higher aim",
          body: "Numeracy, solving equations and naming shapes are useful capabilities, so they sit in the narrow aim. The attitude and ability to solve problems is the higher aim.",
        },
        {
          title: "Short-cuts and memorised identities are the odd ones out",
          body: "Solving daily problems, knowing when a technique applies, generalising, looking for patterns: all matter. Short-cuts, memorising identities and drilling notation are the least important.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mpmcu-sequence",
      name: "Order of topics and the spiral curriculum",
      intuition:
        "Teach what a new idea is built from before the new idea itself, then come back to it in a later class and go deeper.",
      definition:
        "- A **spiral curriculum** (Bruner's idea, which NCF 2005 follows) brings a concept back in later classes at **greater depth**, each time **briefly revisiting** what was learnt before. A **linear** curriculum teaches a topic once and leaves it.\n" +
        "- **Order of topics:** teach the idea a new topic is built from first. Fractions before decimals (a decimal is a fraction with denominator 10, 100 or 1000), fractions before rational numbers, addition before subtraction, ratio and proportion before percentage (a percentage is a ratio out of 100).\n" +
        "- **Fit to the stage:** the upper primary (Classes 6 to 8) number system covers integers, fractions, decimals, rational numbers, exponents and powers, squares and square roots, cubes and cube roots. Complex numbers come only in Class 11.",
      authoredExample: {
        prompt:
          "A school is planning algebra across Classes 6 to 8. Which plan follows the spiral approach?",
        options: [
          "Teach all of algebra in Class 6 and none later",
          "Introduce simple equations in Class 7, then in Class 8 revisit them briefly and move on to equations with the variable on both sides",
          "Repeat the same Class 6 algebra exercises in Class 7 and Class 8",
          "Teach a new, unrelated topic in each class",
        ],
        steps: [
          "A spiral needs two things: the topic comes back, and it comes back deeper, building on what came before.",
          "Plan (A) teaches the topic once: that is linear. Plan (C) repeats without adding depth. Plan (D) has no link between classes.",
          "Plan (B) revisits simple equations and then takes them further: that is the spiral.",
        ],
        answer: "(B) Revisit the topic briefly and take it deeper",
      },
      selfCheckExample: {
        prompt: "Put these in the order they should be taught: percentage, fractions, ratio and proportion.",
        steps: [
          "A ratio is a comparison that is written like a fraction, so fractions come first.",
          "A percentage is a ratio with 100, so ratio and proportion come before percentage.",
        ],
        answer: "Fractions, then ratio and proportion, then percentage",
      },
      practiceSet: [
        { prompt: "Should decimals be taught before fractions or after them?", answer: "After: a decimal is a fraction with denominator 10, 100 or 1000." },
        { prompt: "Is a curriculum that teaches each topic once and never returns to it spiral or linear?", answer: "Linear." },
        { prompt: "Are complex numbers part of the upper primary number system?", answer: "No. They come in Class 11." },
        { prompt: "Which comes first: fractions or rational numbers?", answer: "Fractions." },
      ],
      pyqExampleId: "72c07b42-8b84-4354-a8cf-15551146ebf0",
      traps: [
        {
          title: "Repetition is not a spiral",
          body: "'Concepts repeated at each grade' sounds spiral but adds no depth. The spiral revisits briefly AND rises in difficulty.",
        },
        {
          title: "Decimals rest on fractions",
          body: "When asked which sequence is wrong, 'decimals before fractions' is the usual answer. Each topic follows the idea it is built from.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2mpmcu-textbook",
      name: "A good mathematics textbook",
      intuition:
        "A good textbook is a guide for doing mathematics, not a book of finished answers.",
      definition:
        "- It presents concepts from **concrete to abstract** and from simple to complex.\n" +
        "- It uses **simple, clear language** that children can read on their own, not highly technical language.\n" +
        "- Its examples come from **children's daily life**.\n" +
        "- It has **varied exercises**, including open-ended and challenging ones, not a long run of the same type.\n" +
        "- It has solved examples **and** problems, activities and puzzles for children to try themselves. A book of solved examples only leaves nothing to explore.\n" +
        "- It is not too thick or heavy.",
      table: {
        columns: ["Feature", "Good textbook", "Poor textbook"],
        rows: [
          {
            cells: ["Order", "Concrete to abstract, simple to complex", "Complex to simple"],
            pyqExampleId: "a27fe0f2-24d3-4b81-8e01-de9451ca90e5",
            noteAmber: "14 December 2024: the most appropriate feature of a textbook at the elementary level.",
          },
          { cells: ["Language", "Simple and clear", "Highly precise and technical"] },
          { cells: ["Exercises", "Varied, with open-ended problems", "Many questions of the same kind"] },
          { cells: ["Examples", "From children's daily life", "Far from their life"] },
          {
            cells: ["Content", "Solved examples plus problems and activities to try", "Solved examples only"],
            pyqExampleId: "32ec6d0d-ecee-49df-ba80-71f578f51ea1",
            noteAmber: "August 2023: the statement about mathematics textbooks that is not correct.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A new Class 7 book opens the chapter on integers with 'An integer is any element of the set {..., −2, −1, 0, 1, 2, ...}' and then gives forty sums of exactly the same type. Name two features it gets wrong.",
        steps: [
          "It starts with an abstract definition. It should begin from something concrete, such as temperatures below zero or floors below the ground.",
          "Forty sums of one type is repetitive practice. Exercises should be varied.",
        ],
        answer: "It starts abstract instead of concrete, and its exercises are not varied",
      },
      practiceSet: [
        { prompt: "Should an elementary maths textbook move from concrete to abstract or from abstract to concrete?", answer: "From concrete to abstract." },
        { prompt: "Is a textbook of solved examples only a good textbook?", answer: "No. Children need problems to try themselves." },
        { prompt: "What kind of language suits a Class 6 maths textbook?", answer: "Simple, clear language." },
        { prompt: "Where should a textbook's examples come from?", answer: "From children's daily life." },
      ],
      pyqExampleId: "a27fe0f2-24d3-4b81-8e01-de9451ca90e5",
      traps: [
        {
          title: "Technical is not the same as clear",
          body: "'Language must be highly precise and technical' sounds rigorous but shuts children out. Simple, clear language is the feature to pick.",
        },
        {
          title: "More of the same is not good practice",
          body: "'A lot of similar questions to practise' is a wrong option. Varied exercises build understanding; repeated ones build only routine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mpmcu-connections",
      name: "Linking mathematics with life and other subjects",
      intuition:
        "Mathematics lives inside buildings, games, art and words. A task that crosses a subject line shows children where it lives.",
      definition:
        "- NCF 2005 asks that school knowledge be **connected to life outside school** and that mathematics be linked with other subjects.\n" +
        "- An **inter-disciplinary** task joins mathematics with another subject: symmetry in the letters of one's name (language), shapes in a monument (history and art), patterns in a rangoli (art).\n" +
        "- NEP 2020 recommends **experiential learning**, including **art-integrated** and **sports-integrated** pedagogy. Games, including many **indigenous** games, make learning joyful and carry real mathematics: counting, scores, distances, the shape of the field.\n" +
        "- When asked the **reason** for an activity, pick the option that names its **learning purpose** (a connection made, a concept applied), never fun, a break from routine or 'the board says so'.\n" +
        "- When asked what an activity does **not** aim at, test each option against what the children actually do. Enlarging or reducing a figure on a square grid uses ratio, fractions and geometry and gives a figure of the same shape (similar), never one of the same size (congruent).",
      authoredExample: {
        prompt:
          "After teaching data handling, a Class 7 teacher asks the children to record the runs scored in each over of a school cricket match and draw a bar graph. What is the most appropriate reason?",
        options: [
          "Cricket is popular, so the children will enjoy the period",
          "It links data handling with a sport the children know and gives them real data to organise and show",
          "The syllabus is over, so there is free time",
          "The board has made a sport compulsory in every period",
        ],
        steps: [
          "Ask what the children learn: they collect real data, organise it by over and represent it as a bar graph.",
          "Drop the options about enjoyment (A) and free time (C): neither is a learning purpose. Drop (D): no such rule exists.",
          "Keep (B): it joins mathematics with sport and applies the concept to real data.",
        ],
        answer: "(B) It connects data handling with real data from a sport",
      },
      selfCheckExample: {
        prompt:
          "Which task is inter-disciplinary? (i) Find the area of a rectangle 5 cm by 3 cm. (ii) Read a short poem, count how many of its words have exactly three letters, and show the counts for each line in a bar graph.",
        steps: [
          "Task (i) stays inside mathematics.",
          "Task (ii) uses a poem (language) and counting with a bar graph (mathematics), so it joins two subjects.",
        ],
        answer: "Task (ii)",
      },
      practiceSet: [
        { prompt: "Which NEP 2020 pedagogy uses games such as kho-kho to teach?", answer: "Sports-integrated pedagogy." },
        { prompt: "A teacher asks children to find the lines of symmetry in a rangoli pattern. Which two subjects does this join?", answer: "Mathematics and art." },
        { prompt: "Is 'it is a break from routine' a good reason for a maths field trip?", answer: "No. The reason must be a learning purpose." },
        { prompt: "An enlarged copy of a figure has the same shape but a different size. Is it similar or congruent to the original?", answer: "Similar." },
      ],
      pyqExampleId: "9f1c2395-8063-425e-9a52-cb25aee3ba6c",
      traps: [
        {
          title: "Fun is not the reason",
          body: "Options that justify a trip or a game by enjoyment, free time or a rule from a board are wrong. The right option names the connection the activity builds.",
        },
        {
          title: "Games are worth the time",
          body: "Options saying sports cannot teach mathematics, or are too time-consuming, go against NEP 2020. Joyful learning and indigenous games are the correct points.",
        },
      ],
    },
  ],
};
