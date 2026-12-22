import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_LR_DEDUCTIVE_NOTE: SubtopicNote = {
  subtopicName: "Deductive and inductive reasoning",
  title: "Deductive and inductive reasoning",
  oneLineDefinition:
    "A deductive argument claims that its conclusion follows necessarily; an inductive one claims only that it is probable. Most questions here work the square of opposition and the equivalences of categorical statements.",
  whyItMatters:
    "35 questions, from eighteen of the 20 shifts. Thirteen ask which pairs are contradictory, contrary, subcontrary or subaltern, or what is true and false once one statement is given; eleven ask which statements are logically equivalent. Eight test validity, soundness and the marks of deduction and induction, and three test mood, figure and the rules of the syllogism.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnlrde-validity",
      name: "Deduction, induction, validity and soundness",
      intuition:
        "Validity is about the link, not the facts. A valid argument is one where true premises could never lead to a false conclusion; whether the premises are actually true is a separate question.",
      definition:
        "- A **deductive** argument claims that its conclusion follows **necessarily**: if the premises are true, the conclusion must be true. It is **valid** or **invalid**.\n" +
        "- An **inductive** argument claims only that its conclusion is **probably** true. It is **strong** or **weak**.\n" +
        "- Common deductive patterns: categorical syllogism, hypothetical syllogism, disjunctive syllogism, argument from definition, argument based on mathematics.\n" +
        "- Common inductive patterns: prediction, argument from analogy, generalisation from cases, argument from authority, causal inference.\n" +
        "- A **sound** argument is valid **and** has all true premises, so its conclusion is true.\n" +
        "- **Valid conditional forms:** modus ponens (If P then Q; P; so Q) and modus tollens (If P then Q; not Q; so not P).\n" +
        "- **Invalid conditional forms:** affirming the consequent (If P then Q; Q; so P) and denying the antecedent (If P then Q; not P; so not Q).\n" +
        "- **Hasty generalisation** is a weak induction: a whole class judged from too few cases.",
      table: {
        columns: ["Premises", "Conclusion", "Valid argument possible?", "Invalid argument possible?"],
        rows: [
          { cells: ["All true", "True", "Yes", "Yes"] },
          {
            cells: ["All true", "False", "**No**: this is the one case validity rules out", "Yes"],
            pyqExampleId: "77374d70-c5c4-45e2-8e6d-072f47f427b6",
            noteAmber: "30 August 2024, Shift 2: in a valid argument, true premises cannot give a false conclusion.",
          },
          {
            cells: ["Some false", "True", "Yes", "Yes"],
            pyqExampleId: "62364416-9246-4a4b-b81f-4d302abdc008",
            noteAmber: "29 August 2024, Shift 2: some valid and some invalid arguments have false premises and a true conclusion.",
          },
          { cells: ["Some false", "False", "Yes", "Yes"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which are true? (A) A sound argument can have a false conclusion. (B) An inductive argument claims that its conclusion is probable. (C) A valid argument can have false premises. (D) If an argument's conclusion is true, the argument is valid.",
        steps: [
          "(A) False: sound means valid with all true premises, so the conclusion must be true.",
          "(B) True: probability is the mark of induction.",
          "(C) True: validity does not need true premises.",
          "(D) False: validity depends on the form, not on the conclusion happening to be true.",
        ],
        answer: "(B) and (C) only",
      },
      practiceSet: [
        { prompt: "\"The sun has risen every day so far, so it will rise tomorrow.\" Deductive or inductive?", answer: "Inductive: it predicts what will probably happen." },
        { prompt: "\"If it is a square, it has four sides. It has four sides, so it is a square.\" Name the form.", answer: "Affirming the consequent, which is invalid" },
        { prompt: "\"If the bell rings, class ends. Class has not ended, so the bell has not rung.\" Valid?", answer: "Yes. It is modus tollens." },
        { prompt: "What two things make an argument sound?", answer: "It is valid and all its premises are true." },
      ],
      pyqExampleId: "e9e9eced-a3e6-4880-b38f-aef9633812a1",
      traps: [
        {
          title: "A valid argument does not need true premises",
          body: "'All fish can fly; all sparrows are fish; so all sparrows can fly' is valid. Options saying a valid argument must have true premises, or must have a true conclusion, are false.",
        },
        {
          title: "Probably is induction; necessarily is deduction",
          body: "In a choose-the-statements item on deduction, reject every statement that says 'probably' or 'unlikely'. Those words describe inductive arguments.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnlrde-square",
      name: "The square of opposition",
      intuition:
        "Draw A and E at the top corners, I and O at the bottom. The diagonals are opposites that always split true and false; the top pair can both be false; the bottom pair can both be true.",
      definition:
        "- **Contradictories** differ in both quantity and quality: A and O, E and I. Exactly one is true.\n" +
        "- **Contraries** are the two universals, A and E. They cannot both be true but can both be false.\n" +
        "- **Subcontraries** are the two particulars, I and O. They cannot both be false but can both be true. So if one is false, the other is true.\n" +
        "- **Subalternation** links a universal with the particular of the same quality: A with I, E with O. If the universal is true, the particular is true; if the particular is false, the universal is false.\n" +
        "- The pairs must have the same subject and the same predicate. A statement with the terms swapped is not on the same square.",
      table: {
        columns: ["Relation", "Pairs", "Both true?", "Both false?"],
        rows: [
          {
            cells: ["Contradictory", "A and O; E and I", "No", "No"],
            pyqExampleId: "f3827e51-5e5e-411c-a21a-932ce69e1aa9",
            noteAmber: "27 August 2024, Shift 2: contradictories cannot both be true and cannot both be false.",
          },
          {
            cells: ["Contrary", "A and E", "No", "Yes"],
            pyqExampleId: "1456f261-66f2-44b2-8d3d-14f171c83bc6",
            noteAmber: "21 August 2024, Shift 2: cannot both be true but can both be false.",
          },
          {
            cells: ["Subcontrary", "I and O", "Yes", "No"],
            pyqExampleId: "dd5b499c-a42b-42f5-8e07-de052d669c9d",
            noteAmber: "27 August 2024, Shift 1.",
          },
          {
            cells: ["Subaltern", "A and I; E and O", "Yes", "Yes"],
            pyqExampleId: "d6a6472a-3995-467f-8eb0-125e380781f8",
            noteAmber: "2 September 2024, Shift 1: A with I is the subaltern pair on offer.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Take (A) All poets are dreamers, (B) No poets are dreamers, (C) Some poets are dreamers, (D) Some poets are not dreamers. Which two can both be false but not both be true?",
        steps: [
          "'Cannot both be true, can both be false' describes contraries.",
          "Contraries are the two universals: All poets are dreamers (A) and No poets are dreamers (B).",
        ],
        answer: "(A) and (B)",
      },
      practiceSet: [
        { prompt: "What is the contradictory of \"No birds are reptiles\"?", answer: "Some birds are reptiles" },
        { prompt: "Which relation holds between \"Some cars are red\" and \"Some cars are not red\"?", answer: "Subcontrary" },
        { prompt: "Can two contraries both be false?", answer: "Yes" },
        { prompt: "Which statement is the subaltern of \"No metals are liquids\"?", answer: "Some metals are not liquids" },
      ],
      pyqExampleId: "dd38818f-acda-4dae-b9db-461b290d5beb",
      traps: [
        {
          title: "Contrary and subcontrary are mirror images",
          body: "Contraries cannot both be TRUE; subcontraries cannot both be FALSE. 'If one is true the other must be false' fits contraries; 'if one is false the other must be true' fits subcontraries.",
        },
        {
          title: "Only one pair is offered",
          body: "Both A with O and E with I are contradictory, but the options usually list only one of the pairs. Pick the option that names a correct pair, not one that names every pair.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnlrde-inference",
      name: "Given one statement true or false: what follows",
      intuition:
        "Start from the given statement, go to its contradictory first (always settled), then follow the arrows: truth runs down the sides, falsity runs up, and the rest stays undetermined.",
      definition:
        "- **Step 1:** name the form of the given statement (A, E, I or O) and whether it is true or false.\n" +
        "- **Step 2:** its contradictory always takes the opposite value.\n" +
        "- **Step 3:** if a universal is true, its contrary is false and its subaltern is true. If a particular is false, its subcontrary is true and the universal above it is false.\n" +
        "- **Step 4:** whatever is not fixed by these rules is **undetermined**: a true particular, or a false universal, leaves two of the others open.\n" +
        "- A statement with the terms swapped is settled only through conversion, never by the square itself.",
      table: {
        columns: ["Given", "A (All S are P)", "E (No S are P)", "I (Some S are P)", "O (Some S are not P)"],
        rows: [
          {
            cells: ["A true", "True", "False", "True", "False"],
            pyqExampleId: "a6c60bf7-781f-4a1b-8a66-75b9d6f9e671",
            noteAmber: "2 September 2024, Shift 1.",
          },
          {
            cells: ["E true", "False", "True", "False", "True"],
            pyqExampleId: "3a61fb12-9288-4f22-9559-33c9282118c5",
            noteAmber: "21 August 2024, Shift 2: from a true E, the O is true.",
          },
          {
            cells: ["I true", "Undetermined", "False", "True", "Undetermined"],
            pyqExampleId: "21486220-1259-418b-86a2-5152c584dbab",
            noteAmber: "29 August 2024, Shift 1: from a true I, only the E is sure to be false.",
          },
          { cells: ["O true", "False", "Undetermined", "Undetermined", "True"] },
          { cells: ["A false", "False", "Undetermined", "Undetermined", "True"] },
          { cells: ["E false", "Undetermined", "False", "True", "Undetermined"] },
          { cells: ["I false", "False", "True", "False", "True"] },
          { cells: ["O false", "True", "False", "True", "False"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "\"Some singers are not dancers\" is given as false. Which of these are true: (A) All singers are dancers, (B) No singers are dancers, (C) Some singers are dancers?",
        steps: [
          "The given statement is an O, and it is false.",
          "Its contradictory, the A 'All singers are dancers', is therefore true.",
          "A false O makes the E above it false, so 'No singers are dancers' is false.",
          "A true A makes its subaltern I true, so 'Some singers are dancers' is true.",
        ],
        answer: "(A) and (C)",
      },
      practiceSet: [
        { prompt: "If \"Some clerks are honest\" is false, what is \"No clerks are honest\"?", answer: "True: it is the contradictory." },
        { prompt: "If \"All roads are safe\" is false, what do you know of \"No roads are safe\"?", answer: "Nothing: it is undetermined." },
        { prompt: "If \"No ants are lazy\" is true, what is \"All ants are lazy\"?", answer: "False: it is the contrary." },
        { prompt: "If \"Some fruits are sour\" is true, what is \"Some fruits are not sour\"?", answer: "Undetermined" },
      ],
      pyqExampleId: "6d588b1b-f47d-48c7-a0be-86d41ad95e14",
      traps: [
        {
          title: "A true particular settles only one statement",
          body: "From 'Some S are P' true you know only that 'No S are P' is false. 'All S are P' and 'Some S are not P' stay undetermined, so an option that marks them false is wrong.",
        },
        {
          title: "The converse is not on the square",
          body: "'Some P are not S' is a different statement from 'Some S are not P'. Leave it out of a square-of-opposition answer unless conversion makes it follow (an E or an I converts; an O does not).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnlrde-equivalence",
      name: "Conversion, obversion and contraposition",
      intuition:
        "Two statements are equivalent when each follows from the other. Three moves keep the meaning, but only on the right forms: swapping the terms, flipping the quality with a 'non-', and doing both.",
      definition:
        "- **Conversion** swaps subject and predicate. Valid for **E** (No S are P = No P are S) and **I** (Some S are P = Some P are S). An A converts only **by limitation** (All S are P gives Some P are S, weaker and not equivalent). An O does not convert.\n" +
        "- **Obversion** changes the quality and replaces the predicate by its complement. Valid for all four: All S are P = No S are non-P; No S are P = All S are non-P; Some S are P = Some S are not non-P; Some S are not P = Some S are non-P.\n" +
        "- **Contraposition** replaces the subject by non-P and the predicate by non-S (obvert, convert, obvert). Valid for **A** (All S are P = All non-P are non-S) and **O** (Some S are not P = Some non-P are not non-S). Not valid for E or I.\n" +
        "- **Equivalent** means both ways. A weaker statement that only follows from another (an I from its A, an O from its E) is not equivalent to it.",
      authoredExample: {
        prompt:
          "Which are equivalent? (a) Some players are not coaches. (b) Some players are non-coaches. (c) Some non-coaches are not non-players. (d) Some coaches are not players.",
        steps: [
          "(a) is an O statement. Its obverse is 'Some players are non-coaches', which is (b). So (a) and (b) are equivalent.",
          "Convert (b), an I statement: 'Some non-coaches are players'. Obvert that: 'Some non-coaches are not non-players', which is (c). This is the contrapositive of (a).",
          "(d) swaps the terms of an O statement, and an O does not convert. So (d) is not equivalent.",
        ],
        answer: "(a), (b) and (c)",
      },
      selfCheckExample: {
        prompt:
          "Which are equivalent to \"No reptiles are mammals\"? (a) No mammals are reptiles. (b) All reptiles are non-mammals. (c) All non-mammals are reptiles. (d) Some reptiles are not mammals.",
        steps: [
          "(a) is the converse of an E statement, which is valid: equivalent.",
          "(b) is the obverse: equivalent.",
          "(c) would make every stone and fish a reptile: it does not follow.",
          "(d) follows from the E statement, but it is weaker, so it is not equivalent.",
        ],
        answer: "(a) and (b)",
      },
      practiceSet: [
        { prompt: "What is the obverse of \"All judges are fair\"?", answer: "No judges are non-fair (no judges are unfair)" },
        { prompt: "What is the contrapositive of \"All metals are conductors\"?", answer: "All non-conductors are non-metals" },
        { prompt: "Is \"All doctors are graduates\" equivalent to \"All graduates are doctors\"?", answer: "No. An A statement does not convert simply." },
        { prompt: "What is the converse of \"Some poems are songs\"?", answer: "Some songs are poems (equivalent)" },
      ],
      pyqExampleId: "6828fdf5-49b8-45ee-9c65-9d8792e05971",
      traps: [
        {
          title: "Implied is not equivalent",
          body: "'All S are P' implies 'Some P are S', but the second can be true while the first is false. In a which-are-equivalent item, leave out the statement that is only implied.",
        },
        {
          title: "Which term gets the 'non-'",
          body: "'All non-P are non-S' is the contrapositive of 'All S are P', but 'All non-S are non-P' is not: it is the contrapositive of the converse. Check which term moved where before calling two statements equivalent.",
        },
        {
          title: "An E statement has two equivalents",
          body: "'No S are P' equals both its converse 'No P are S' and its obverse 'All S are non-P'. If both appear among single-answer options, more than one can be right; read the question for which move it wants.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnlrde-syllogism",
      name: "Mood, figure and the rules of the syllogism",
      intuition:
        "A categorical syllogism has three terms, each used twice. Name the terms from the conclusion, read the mood off the three statements, place the middle term to get the figure, then test the rules.",
      definition:
        "- **Major term:** the predicate of the conclusion. **Minor term:** the subject of the conclusion. **Middle term:** the term in both premises and not in the conclusion.\n" +
        "- The **major premise** contains the major term; the **minor premise** contains the minor term.\n" +
        "- **Mood:** the forms of the major premise, minor premise and conclusion in that order, such as AAA or EAE.\n" +
        "- **Figure:** set by where the middle term stands. I: subject of the major premise, predicate of the minor. II: predicate of both. III: subject of both. IV: predicate of the major, subject of the minor.\n" +
        "- **Distribution:** A distributes its subject; E both terms; I neither; O its predicate.\n" +
        "- **Rules:** the middle term must be distributed at least once (else **undistributed middle**). A term distributed in the conclusion must be distributed in its premise (else **illicit major** or **illicit minor**). Two negative premises give no conclusion. A negative premise needs a negative conclusion. Only three terms may appear (else **four terms**).\n" +
        "- Take the modern reading in UGC NET: two universal premises do not give a particular conclusion.",
      authoredExample: {
        prompt: "\"All painters are artists. Some painters are poor. So some poor people are artists.\" Give the mood and figure, and say whether it breaks a rule.",
        steps: [
          "Conclusion: Some poor people are artists. Major term: artists. Minor term: poor people. Middle term: painters.",
          "Major premise 'All painters are artists' is A; minor premise 'Some painters are poor' is I; the conclusion is I. Mood AII.",
          "The middle term is the subject of both premises: Figure III.",
          "The middle term is distributed as the subject of the A premise, and the I conclusion distributes nothing, so no rule is broken.",
        ],
        answer: "AII in Figure III; it is valid.",
      },
      selfCheckExample: {
        prompt: "\"All dogs are animals. No cats are dogs. So no cats are animals.\" Which rule is broken?",
        steps: [
          "Major term: animals (predicate of the conclusion). In the E conclusion it is distributed.",
          "In the major premise 'All dogs are animals', animals is the predicate of an A statement, so it is not distributed.",
          "A major term distributed in the conclusion but not in its premise is the illicit major.",
        ],
        answer: "Illicit major (illicit process of the major term)",
      },
      practiceSet: [
        { prompt: "Which term is the predicate of the conclusion?", answer: "The major term" },
        { prompt: "In which figure is the middle term the predicate of both premises?", answer: "Figure II" },
        { prompt: "\"No A are B. No B are C.\" What conclusion follows?", answer: "None: two negative premises give no conclusion." },
        { prompt: "Which terms does an O statement distribute?", answer: "Only its predicate" },
      ],
      pyqExampleId: "ce95d9c6-cc66-4417-8dd0-8ad17bf2d77f",
      traps: [
        {
          title: "The minor term is not the predicate",
          body: "The predicate of the conclusion is the major term and its subject is the minor term. A statement calling the predicate of the conclusion the minor term is false.",
        },
        {
          title: "Middle term as the predicate of two affirmatives",
          body: "'All cats are mammals; all dogs are mammals; so all dogs are cats' fails because 'mammals' is the predicate of two affirmatives and is never distributed: undistributed middle, not illicit minor.",
        },
      ],
    },
  ],
};
