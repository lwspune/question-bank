import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_PM_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Nature of Mathematics and Logical Thinking",
  title: "Nature of Mathematics and Logical Thinking",
  oneLineDefinition:
    "Mathematics is an abstract, ordered subject built by logical reasoning, yet every child can learn it by noticing patterns, making guesses, arguing and proving.",
  whyItMatters:
    "15 questions, from every Paper II sitting: four from August 2023, two from January 2024, four from July 2024, one from 15 December 2024 and four from the three 2026 papers. The papers ask what is and is not true about the nature of mathematics, how a conjecture differs from a theorem and an axiom, what a proof does and which method of proof suits a result, why patterns lead to algebra, the order of van Hiele's levels, and which thinker or Indian mathematician is linked with an idea.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2mpmna-nature",
      name: "What mathematics is like",
      intuition:
        "Mathematics is less a list of rules to copy and more a way of thinking: spotting patterns, reasoning, and finding new routes to an answer.",
      definition:
        "- Mathematics deals with **abstract** ideas: the number 5 or a point is an idea, not an object you can hold.\n" +
        "- It is more abstract and more **hierarchical** than most subjects a child learns at the same age: each new idea rests on earlier ones (decimals need fractions, fractions need division).\n" +
        "- It establishes truth by **deductive reasoning**, step by step from accepted truths, not by experiment as the sciences do.\n" +
        "- **Every child can learn school mathematics.** The belief that it needs a special aptitude is a myth.\n" +
        "- Mathematics is a **way of thinking**: examining patterns, engaging in proofs and choosing strategies for new problems. Reproducing formulae and symbols is mechanical recall, not mathematical thinking.\n" +
        "- **Creativity** in mathematics shows as **divergent thinking**: thinking flexibly, using several strategies, posing one's own questions. **Convergent thinking** moves to one fixed answer by a set route.\n" +
        "- A **closed-ended** problem has exactly one correct answer. An **open-ended** problem has many, and so leaves room for divergent thinking.",
      table: {
        columns: ["Statement about mathematics", "True or false", "Why"],
        rows: [
          {
            cells: ["School mathematics needs a special aptitude", "False", "Every child can learn it"],
            pyqExampleId: "4c0f51b1-b0d9-4ac6-ba63-e5816c8dda0b",
            noteAmber: "August 2023: the statement that is not true about the nature of mathematics.",
          },
          {
            cells: ["Primary concepts of mathematics are abstract", "True", "Numbers and shapes are ideas, not objects"],
          },
          {
            cells: ["Mathematics is a way of thinking", "True", "Children examine patterns, prove, and choose strategies for new problems"],
            pyqExampleId: "887f975d-980a-47ae-9ae1-110241e2ae08",
            noteAmber: "January 2024: which statements show mathematics as a way of thinking.",
          },
          {
            cells: ["Reproducing formulae shows mathematical thinking", "False", "It is mechanical recall"],
          },
          {
            cells: ["Convergent thinking is a sign of creativity", "False", "Creativity is divergent: flexible thinking, many strategies, posing questions"],
            pyqExampleId: "dccb49df-cc21-4508-b49c-b052175c05c4",
            noteAmber: "July 2024: the one that is not an indicator of creativity.",
          },
          {
            cells: ["A task with one fixed answer is closed-ended", "True", "Listing all the whole numbers between two given whole numbers has one answer; listing fractions between two fractions never ends"],
            pyqExampleId: "62fb78c5-8887-45af-8637-f0bfe8b437fb",
            noteAmber: "15 December 2024: picking the closed-ended problem from four tasks.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher asks Class 7: 'Write a number that is a multiple of both 4 and 6.' Is this task closed-ended or open-ended, and which kind of thinking does it invite?",
        steps: [
          "12, 24, 36, 48 and every other multiple of 12 are correct, so the task has many answers.",
          "A task with many correct answers is open-ended, and it invites divergent thinking.",
        ],
        answer: "Open-ended; it invites divergent thinking",
      },
      practiceSet: [
        { prompt: "Does mathematics prove its results by experiment or by deductive reasoning?", answer: "By deductive reasoning." },
        { prompt: "A child finds three different ways to work out 99 + 46. Is she showing convergent or divergent thinking?", answer: "Divergent thinking." },
        { prompt: "True or false: only children with a special talent can learn school mathematics.", answer: "False. Every child can learn it." },
        { prompt: "Why is mathematics called hierarchical?", answer: "Each new idea rests on earlier ones, so the order of learning matters." },
      ],
      pyqExampleId: "dccb49df-cc21-4508-b49c-b052175c05c4",
      traps: [
        {
          title: "Abstract and deductive are true; special aptitude is false",
          body: "When asked what is NOT true about mathematics, the claim that it needs a special aptitude is the answer. Abstract, hierarchical and deductive all describe it correctly.",
        },
        {
          title: "Convergent is not creative",
          body: "Flexible thinking, many strategies and posing questions are signs of creativity. Convergent thinking, aiming at one fixed answer by one route, is not.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2mpmna-reasoning",
      name: "Conjecture, theorem, axiom and proof",
      intuition:
        "A conjecture is a hunch from patterns. A proof turns the hunch into a theorem. An axiom is a starting truth that nobody proves.",
      definition:
        "- A **conjecture** is a statement believed to be true from observed cases but **not yet proved**. One **counter-example** is enough to show a conjecture is false.\n" +
        "- A **theorem** is a statement that has been **proved**.\n" +
        "- An **axiom** (or postulate) is a basic truth **accepted without proof**, the starting point of reasoning.\n" +
        "- A **generalisation** is a rule that holds for **every** case of a kind.\n" +
        "- **Argumentation** is a line of reasoning that shows or explains why a result is true. It is part of a heuristic (discovery) approach, and children of every class can argue and justify.\n" +
        "- A **proof** is a chain of logical reasoning from axioms and earlier results. Intuition may suggest a result; only reasoning proves it. A proof explains **why** a result must be true, reveals connections in mathematics, and lets students check their own reasoning.\n" +
        "- Methods of proof: **direct proof** (from what is given straight to the result), **proof by contradiction** (assume the opposite and reach an impossibility, as in showing \\(\\sqrt{2}\\) is irrational), **mathematical induction** (for a statement about every natural number) and the **contrapositive** (prove 'if not Q, then not P' in place of 'if P, then Q').",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          {
            cells: ["Conjecture", "Believed from patterns, not proved", "Every even number greater than 2 is the sum of two primes (Goldbach)"],
            pyqExampleId: "670da3c5-17ae-4baa-b9b0-f40c71313061",
            noteAmber: "August 2023: what a conjecture is.",
          },
          {
            cells: ["Counter-example", "One case that breaks a claim", "'\\(n^2 + n + 41\\) is always prime' fails at \\(n = 40\\), giving \\(41 \\times 41\\)"],
            pyqExampleId: "690d260f-671b-4b78-bfd0-2cd92dc8df99",
            noteAmber: "August 2023: a claim about the numbers next to multiples of 6, which stays a conjecture.",
          },
          {
            cells: ["Theorem", "A statement that has been proved", "The angles of a triangle add up to 180°"],
          },
          {
            cells: ["Axiom", "Accepted without proof", "A straight line can be drawn through any two points"],
          },
          {
            cells: ["Proof", "Reasoning that shows why a result must be true", "Two odd numbers add to an even number: \\((2m + 1) + (2n + 1) = 2(m + n + 1)\\)"],
            pyqExampleId: "128fd39d-ba29-4450-ad59-1633cb724a30",
            noteAmber: "July 2024: the least appropriate statement about proofs (that they rest on intuition, not reasoning).",
          },
          {
            cells: ["Argumentation", "A line of reasoning explaining why a result holds", "A child explains why two even numbers always add to an even number"],
            pyqExampleId: "20063562-8891-4ea6-9e4f-900687e7422b",
            noteAmber: "August 2023: the true statements about argumentation in a mathematics class.",
          },
          {
            cells: ["Proof by contradiction", "Assume the opposite and reach an impossibility", "There is no largest prime number"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student notices that 1 + 3 = 4, 1 + 3 + 5 = 9 and 1 + 3 + 5 + 7 = 16, and says: 'The sum of the first n odd numbers is \\(n^2\\).' She has not proved it. What is her statement called, and which method of proof suits a statement about every natural number n?",
        steps: [
          "The statement comes from observed cases and has no proof yet, so it is a conjecture.",
          "A statement about every natural number n is proved by mathematical induction.",
        ],
        answer: "A conjecture; mathematical induction",
      },
      practiceSet: [
        { prompt: "What is a statement accepted as true without proof, used as a starting point, called?", answer: "An axiom." },
        { prompt: "How many counter-examples are needed to show a conjecture is false?", answer: "One." },
        { prompt: "Once a conjecture is proved, what does it become?", answer: "A theorem." },
        { prompt: "Is a proof built on intuition or on logical reasoning?", answer: "On logical reasoning. Intuition may only suggest the result." },
      ],
      pyqExampleId: "d9a4f403-d347-4f7a-a44c-2aca8dd346c4",
      traps: [
        {
          title: "'Proved' belongs to the theorem",
          body: "An option that calls a conjecture 'a proposition that has been proved' is describing a theorem. A conjecture is held true for now, without proof.",
        },
        {
          title: "Conjectures belong in every class",
          body: "Options saying conjecturing or argumentation does not help, matters only at the secondary stage, or is too hard to assess for young children are wrong. Guessing and justifying build mathematical thinking from the start.",
        },
        {
          title: "A pattern with a counter-example is still a conjecture",
          body: "If even one case breaks a claim made from a pattern, it cannot be a theorem or a valid generalisation. It is a conjecture that has turned out false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mpmna-patterns",
      name: "Patterns: the road to algebra",
      intuition:
        "When a child says 'it always goes up by 2', she is already doing algebra in words. The letter only writes down what she has seen.",
      definition:
        "- Algebra is the language of **generalisation**: a letter stands for any number, and a rule holds for every case. Working with **patterns** trains children to see and state such rules, which is why patterns are taught before algebra.\n" +
        "- A good pattern task asks children to **continue** the pattern, find a **far term** without drawing it, **describe** the rule in words, and then write it with a letter.\n" +
        "- A number pattern can open more than one idea at once, such as place value and the next power of 10.\n" +
        "- A pattern **uses** the operations children already know. A pattern built on addition practises addition; it does not introduce it.",
      formula: {
        label: "Matchstick rule for squares in a row",
        latex: "\\text{matchsticks for } n \\text{ squares} = 3n + 1",
        symbols: [{ symbol: "n", meaning: "the number of squares joined in a row" }],
      },
      authoredExample: {
        prompt:
          "A Class 6 teacher shows triangles made with matchsticks and joined in a row: 1 triangle uses 3 sticks, 2 triangles use 5 and 3 triangles use 7. What should she ask next so that the pattern leads into algebra?",
        options: [
          "Ask the children to memorise the numbers 3, 5 and 7",
          "Ask how many sticks 10 triangles need, then ask for a rule that works for any number of triangles",
          "Tell them the formula and ask them to copy it",
          "Move on, since patterns are only for fun",
        ],
        steps: [
          "The pattern grows by 2 sticks for each new triangle: 3, 5, 7, 9, and so on.",
          "Asking for 10 triangles makes children use the rule instead of drawing: 3 + 9 × 2 = 21 sticks.",
          "Asking for 'any number of triangles' leads them to state the rule: sticks = \\(2n + 1\\). Check: \\(2 \\times 10 + 1 = 21\\). That rule is a generalisation, the heart of algebra.",
          "Memorising (A) and copying a given formula (C) are rote, and (D) misses the purpose of patterns.",
        ],
        answer: "(B) Ask for a far term, then for a rule for any n: \\(2n + 1\\) sticks",
      },
      selfCheckExample: {
        prompt:
          "A teacher writes 1 × 8 + 1 = 9, 12 × 8 + 2 = 98, 123 × 8 + 3 = 987, and the children predict the next line. Is this pattern a way to introduce multiplication? What does it build?",
        steps: [
          "The next line is 1234 × 8 + 4 = 9872 + 4 = 9876.",
          "Every line uses multiplication, so the children must already know it. The pattern does not introduce multiplication.",
          "It builds spotting a pattern and predicting from it.",
        ],
        answer: "No. It uses multiplication already known; it builds pattern spotting and prediction (next line: 9876)",
      },
      practiceSet: [
        { prompt: "Why are patterns taught before algebra?", answer: "Patterns build generalisation, the core idea of algebra." },
        { prompt: "Write the rule for the number of wheels on n bicycles.", answer: "\\(2n\\)" },
        { prompt: "Using the rule \\(3n + 1\\), how many matchsticks make 6 squares in a row?", answer: "19" },
        { prompt: "In the rule 'matchsticks = \\(3n + 1\\)', what does n stand for?", answer: "Any number of squares in the row." },
      ],
      pyqExampleId: "b4fd597b-680f-4604-8a93-2eb1e7c58d4e",
      traps: [
        {
          title: "The reason is generalisation, not ease",
          body: "Options saying patterns are easier, or make children creative, give side benefits. The reason patterns matter for algebra is that they lead to generalisation.",
        },
        {
          title: "A pattern uses an operation; it does not introduce it",
          body: "A pattern written with addition or multiplication assumes the child can already add or multiply. Pick what the pattern leads to (the next number, the next place value), not the operation it uses.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2mpmna-thinkers",
      name: "Thinkers, van Hiele levels and the discovery method",
      intuition:
        "CTET links each name with one key word: Piaget with schema, Vygotsky with the ZPD, Bruner with modes of representation, the van Hieles with levels of geometric thinking.",
      definition:
        "- The **van Hiele levels** of geometric thinking (Pierre van Hiele and Dina van Hiele-Geldof): children pass through them in order, and teaching must match the child's level.\n" +
        "- **Level 0, Visualisation:** shapes are recognised, named and sorted by how they look as a whole ('it looks like a door, so it is a rectangle').\n" +
        "- **Level 1, Analysis:** shapes are described by their properties (a rectangle has four right angles).\n" +
        "- **Level 2, Informal deduction:** relationships between properties are seen (every square is a rectangle).\n" +
        "- **Level 3, Deduction:** formal proofs. **Level 4, Rigour:** comparing different axiom systems.\n" +
        "- **Inductive (discovery) method:** from many particular cases to a rule, found by the learners themselves. **Deductive method:** from the rule to particular cases. Discovery is learner-centred.",
      table: {
        columns: ["Name", "Key idea", "In a maths class"],
        rows: [
          {
            cells: ["Piaget", "Schema, built by assimilation and accommodation", "A child's mental structure for an idea such as number grows as she meets new cases"],
            pyqExampleId: "026f18aa-8784-4475-89de-b41413863f89",
            noteAmber: "January 2024: the thinker who used the term schema.",
          },
          {
            cells: ["Vygotsky", "Zone of proximal development, scaffolding", "What a child can do with help today, she can do alone tomorrow"],
          },
          {
            cells: ["Bruner", "Enactive, iconic and symbolic modes; the spiral curriculum", "Objects first, then pictures, then symbols"],
          },
          {
            cells: ["The van Hieles", "Levels of geometric thinking", "Look, then properties, then relationships between properties"],
            pyqExampleId: "5d82dea4-993d-4d87-9cd8-af428b57718e",
            noteAmber: "July 2024: putting four steps of geometric thinking in rising order.",
          },
          {
            cells: ["Discovery (inductive) method", "Learners find a rule from many cases", "Children measure the angles of many triangles and find the angle sum"],
            pyqExampleId: "a920ab0c-5e36-43b8-aa08-e4c9d8881b4e",
            noteAmber: "July 2024: children measure and tabulate angles to find a rule.",
          },
          {
            cells: ["Deductive method", "Start from the rule and apply it", "The teacher states the angle sum, then children find a missing angle"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Class 6 child says: 'This shape is a square because it has four equal sides and four right angles, so it is also a rectangle.' Which van Hiele level does the last part of her statement show?",
        steps: [
          "Naming the shape by its sides and angles is Level 1, analysis.",
          "Saying a square is also a rectangle links the properties of two kinds of shape: a relationship between properties.",
          "Relationships between properties belong to Level 2, informal deduction.",
        ],
        answer: "Level 2, informal deduction",
      },
      practiceSet: [
        { prompt: "At which van Hiele level does a child say 'it is a triangle because it looks like a slice of pizza'?", answer: "Level 0, visualisation." },
        { prompt: "Which thinker gave the term schema?", answer: "Piaget." },
        { prompt: "Which method goes from many examples to a rule: inductive or deductive?", answer: "Inductive." },
        { prompt: "Name Bruner's three modes of representation in order.", answer: "Enactive, iconic, symbolic." },
      ],
      pyqExampleId: "5d82dea4-993d-4d87-9cd8-af428b57718e",
      traps: [
        {
          title: "Properties come before relationships",
          body: "A child first sees and sorts shapes by their look, then learns their properties, and only then relates the properties. An order that puts relationships before properties is wrong.",
        },
        {
          title: "Measuring many cases is discovery, not deduction",
          body: "When children find a rule from their own measurements, the method is discovery (inductive). The deductive method starts from the rule.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2mpmna-history",
      name: "Indian mathematicians",
      intuition:
        "One name, one big idea each. That is enough for the paper, and it shows children that mathematics grew through people over time.",
      definition:
        "- Indian mathematicians gave the world place value with zero, rules for working with zero and negative numbers, and much more.\n" +
        "- Telling children these stories shows mathematics as a **human activity** that grew over centuries, part of its cultural value.",
      table: {
        columns: ["Mathematician", "Period", "Known for"],
        rows: [
          {
            cells: ["Baudhayana", "The Vedic period", "The Sulba Sutra rules on squares, rectangles and right triangles"],
          },
          {
            cells: ["Aryabhata", "5th century CE", "The Aryabhatiya: astronomy, place value, and a value of π close to 3.1416"],
          },
          {
            cells: ["Brahmagupta", "7th century CE", "Rules for calculating with zero and negative numbers"],
          },
          {
            cells: ["Mahavira", "9th century CE", "The Ganita Sara Sangraha; a negative number has no square root"],
            pyqExampleId: "0ed388cc-b439-4e78-92d2-cf87a94903d5",
            noteAmber: "7 February 2026: the first Indian mathematician to say a negative number has no square root.",
          },
          {
            cells: ["Bhaskara II", "12th century CE", "Lilavati, a book of arithmetic problems"],
          },
          {
            cells: ["Srinivasa Ramanujan", "1887 to 1920", "Number theory and infinite series; 1729, the taxicab number"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which mathematician wrote Lilavati, and in which century did he live?",
        steps: ["Lilavati is a book of arithmetic problems.", "It was written by Bhaskara II in the 12th century CE."],
        answer: "Bhaskara II, 12th century CE",
      },
      practiceSet: [
        { prompt: "Who wrote the Aryabhatiya?", answer: "Aryabhata." },
        { prompt: "Which mathematician gave rules for calculating with zero in the 7th century?", answer: "Brahmagupta." },
        { prompt: "The number 1729 is linked with which mathematician?", answer: "Srinivasa Ramanujan." },
        { prompt: "Rules on squares and right triangles appear in which ancient texts?", answer: "The Sulba Sutras (Baudhayana)." },
      ],
      pyqExampleId: "0ed388cc-b439-4e78-92d2-cf87a94903d5",
      traps: [
        {
          title: "Mahavira, not Aryabhata, for square roots of negatives",
          body: "Aryabhata is the most famous name, so it tempts. The statement that a negative number has no square root is Mahavira's, in the 9th century.",
        },
      ],
    },
  ],
};
