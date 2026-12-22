import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_LR_ARGUMENTS_NOTE: SubtopicNote = {
  subtopicName: "Structure of arguments",
  title: "Structure of arguments",
  oneLineDefinition:
    "An argument is a set of statements in which some (the premises) are offered as reasons for another (the conclusion); its terms have connotation and denotation, and its mistakes have names.",
  whyItMatters:
    "39 questions, from all 20 shifts, always among the first four of a shift's five logic questions. Nineteen name a fallacy or match fallacies to Copi's families, and the whole and its parts (composition and division) is the favourite. Nine arrange terms by connotation or denotation, six read the square of opposition and five pick out premise, conclusion and non-arguments.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnlrar-argument",
      name: "Statements, premises, conclusions and non-arguments",
      intuition:
        "Find the claim the speaker wants you to accept: that is the conclusion. Whatever is offered as a reason for it is a premise. If nothing is being proved, it is not an argument.",
      definition:
        "- A **statement** (proposition) is a sentence that is either true or false. Questions, commands and exclamations are not statements.\n" +
        "- An **argument** is a group of statements in which the **premises** are offered as reasons to accept the **conclusion**.\n" +
        "- **Conclusion indicators:** therefore, so, hence, thus, accordingly, consequently, it follows that.\n" +
        "- **Premise indicators:** because, since, for, as, given that, the reason is that.\n" +
        "- The conclusion can stand first, last or in the middle; the indicator words, not the order, tell you which is which.\n" +
        "- An **explanation** gives the cause of a fact that everyone already accepts; it is a non-argument even when it uses 'because'.\n" +
        "- An **illustration** gives examples to show what a claim means, and a report or a description simply states facts. Neither proves anything.\n" +
        "- **Truth and falsity** belong to statements; **validity and invalidity** belong to arguments.",
      table: {
        columns: ["Part", "What it is", "Signal"],
        rows: [
          {
            cells: ["Statement", "A sentence that is true or false", "Can be asserted or denied"],
            pyqExampleId: "41457cf6-2372-41d1-921a-e7b886380b9b",
            noteAmber: "22 August 2024, Shift 1: statement, premise, conclusion and argument matched to their descriptions.",
          },
          {
            cells: ["Premise", "A reason offered for accepting another statement", "because, since, for, given that"],
            pyqExampleId: "ed58d65e-cda9-4597-b298-d3f369ecc711",
            noteAmber: "23 August 2024, Shift 1: what follows 'because' is the premise, even when it comes last.",
          },
          { cells: ["Conclusion", "The statement the premises are meant to support", "therefore, so, hence, accordingly"] },
          { cells: ["Argument", "Premises offered together to support a conclusion", "At least one premise and one conclusion"] },
          {
            cells: ["Explanation", "The cause of a fact already accepted", "'because' after a fact nobody doubts"],
            pyqExampleId: "4d477d63-9b09-4bdd-8e6a-9df66b231f5d",
            noteAmber: "23 August 2024, Shift 2: a non-argument that is an explanation.",
          },
          { cells: ["Illustration", "Examples showing what a claim means", "for example, such as"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "\"The library should stay open till midnight, since most students study late and the reading rooms are full every evening.\" Name the conclusion and the premises, and say whether this is an argument.",
        steps: [
          "'Since' is a premise indicator, so what follows it is offered as reasons.",
          "Premises: most students study late; the reading rooms are full every evening.",
          "The claim they support, that the library should stay open till midnight, is the conclusion.",
          "Reasons are offered for a claim that is open to doubt, so it is an argument.",
        ],
        answer: "Conclusion: the library should stay open till midnight. Premises: the two facts after 'since'. It is an argument.",
      },
      practiceSet: [
        { prompt: "Is \"Close the door\" a statement in logic?", answer: "No. A command is neither true nor false." },
        { prompt: "\"The milk went sour because it was left out all night.\" Argument or explanation?", answer: "An explanation: it gives the cause of an accepted fact." },
        { prompt: "Which word in \"Prices rose; consequently, sales fell\" marks the conclusion?", answer: "Consequently" },
        { prompt: "Can a single statement be valid?", answer: "No. Validity belongs to arguments; a statement is true or false." },
      ],
      pyqExampleId: "644d6ee1-9d10-412c-afb8-d1ab8f76a354",
      traps: [
        {
          title: "'Because' does not always mark a premise",
          body: "When the fact before 'because' is already accepted, the sentence explains why it happened rather than proving that it happened. Ask whether anyone doubts the claim: if not, it is an explanation, a non-argument.",
        },
        {
          title: "The conclusion need not come last",
          body: "A word like 'accordingly' or 'therefore' marks the conclusion wherever it stands. In a match-the-list or choose-the-statements item, check each label against the indicator words, not against the order of the sentences.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnlrar-terms",
      name: "Connotation and denotation of terms",
      intuition:
        "A narrower word carries more qualities and covers fewer things. 'Dog' says more than 'animal' but names fewer creatures.",
      definition:
        "- **Connotation** (also called **intension**) is the set of qualities a term implies.\n" +
        "- **Denotation** (also called **extension**) is the class of things the term applies to.\n" +
        "- **Inverse variation:** as you move from a general term to a more specific one, connotation increases and denotation decreases.\n" +
        "- **Increasing connotation** therefore runs general to specific; **increasing denotation** runs specific to general.\n" +
        "- A more **abstract** (more general) term has the wider extension.\n" +
        "- A term is **meaningful** if it has a connotation, even when nothing exists in its denotation: 'unicorn' has an intension and no extension.",
      formula: {
        label: "Inverse variation of connotation and denotation",
        latex: "\\text{more connotation} \\;\\Longleftrightarrow\\; \\text{less denotation}",
      },
      authoredExample: {
        prompt: "Arrange in order of decreasing denotation: (A) Chair (B) Furniture (C) Rocking chair (D) Object.",
        steps: [
          "Decreasing denotation means from the widest class to the narrowest.",
          "Object covers everything, including furniture. Furniture includes chairs. A rocking chair is one kind of chair.",
          "So the order is Object, Furniture, Chair, Rocking chair.",
        ],
        answer: "D, B, A, C",
      },
      selfCheckExample: {
        prompt: "Arrange in order of increasing connotation: (A) Bird (B) Living being (C) Parrot (D) Animal.",
        steps: [
          "Increasing connotation means adding qualities, so go from the most general term to the most specific.",
          "Living being is the most general; an animal is a living being; a bird is an animal; a parrot is a bird.",
          "So the order is Living being, Animal, Bird, Parrot.",
        ],
        answer: "B, D, A, C",
      },
      practiceSet: [
        { prompt: "Which has the greater denotation: 'river' or 'Ganga'?", answer: "River" },
        { prompt: "Which has the greater connotation: 'vehicle' or 'bus'?", answer: "Bus" },
        { prompt: "Arrange in increasing denotation: Rose, Plant, Flower.", answer: "Rose, Flower, Plant" },
        { prompt: "Does 'mermaid' have connotation?", answer: "Yes. It has qualities it implies, though nothing exists in its denotation." },
      ],
      pyqExampleId: "badc47b4-9732-4b0c-b229-1c176eecd540",
      traps: [
        {
          title: "Decreasing connotation is the reverse of decreasing denotation",
          body: "Decreasing connotation starts from the MOST specific term; decreasing denotation starts from the most general. Many options simply give the other order, so decide first which end the list starts from.",
        },
        {
          title: "Abstractness follows extension",
          body: "In order of increasing abstractness, put the narrowest term first and the widest last: steel, alloy, metal, mineral. More abstract means more general, not more qualities.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnlrar-forms",
      name: "The four categorical forms: A, E, I and O",
      intuition:
        "Every categorical statement says that all, none or some of one class (the subject) is or is not in another class (the predicate). That gives exactly four forms, and each form decides which terms it is talking about in full.",
      definition:
        "- **A** (universal affirmative): All S are P. **E** (universal negative): No S are P.\n" +
        "- **I** (particular affirmative): Some S are P. **O** (particular negative): Some S are not P.\n" +
        "- A term is **distributed** when the statement speaks of every member of its class. Universal statements distribute their subject; negative statements distribute their predicate.\n" +
        "- On the square, **contradictories** (A and O, E and I) always differ in truth; **contraries** (A and E) cannot both be true; **subcontraries** (I and O) cannot both be false; and in **subalternation** (A to I, E to O) truth passes down and falsity passes up.\n" +
        "- The Deductive and inductive reasoning page drills the square and the equivalences (conversion, obversion, contraposition) in full.",
      table: {
        columns: ["Form", "Pattern", "Quantity and quality", "Terms distributed"],
        rows: [
          {
            cells: ["A", "All S are P", "Universal affirmative", "Subject only"],
            pyqExampleId: "90ec62cd-7857-4832-ace0-d325314a05b2",
            noteAmber: "28 August 2024, Shift 2: A and E with the same terms are the contraries.",
          },
          { cells: ["E", "No S are P", "Universal negative", "Subject and predicate"] },
          { cells: ["I", "Some S are P", "Particular affirmative", "Neither"] },
          {
            cells: ["O", "Some S are not P", "Particular negative", "Predicate only"],
            pyqExampleId: "25712773-abf7-4785-b5eb-c90092b3a328",
            noteAmber: "28 August 2024, Shift 2: if the A statement is false, only its contradictory O is sure to be true.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "\"No teachers are lazy\" is given as true. Name its form, its contradictory and its contrary, and say what you know about each.",
        steps: [
          "'No S are P' is the E form.",
          "Its contradictory is the I statement 'Some teachers are lazy', so that is false.",
          "Its contrary is the A statement 'All teachers are lazy'. Contraries cannot both be true, so that is false too.",
        ],
        answer: "E form; 'Some teachers are lazy' (I) is false; 'All teachers are lazy' (A) is false.",
      },
      practiceSet: [
        { prompt: "Which form is \"Some trains are not late\"?", answer: "O, the particular negative" },
        { prompt: "Which terms does an E statement distribute?", answer: "Both the subject and the predicate" },
        { prompt: "What is the contradictory of \"All lawyers are honest\"?", answer: "Some lawyers are not honest" },
        { prompt: "Which pair cannot both be false: I and O, or A and E?", answer: "I and O, the subcontraries" },
      ],
      pyqExampleId: "902b2fef-edf5-4952-9451-12e4f92e0af4",
      traps: [
        {
          title: "Neither true together nor false together means contradictory",
          body: "Contraries (A and E) can both be false, so they do not fit 'cannot both be false'. Only the pairs A and O, and E and I, always split one true and one false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnlrar-wholeparts",
      name: "Composition and division: the whole and its parts",
      intuition:
        "A wall made of light bricks can still be heavy, and a rich club can have poor members. A quality does not always travel between a whole and its parts, but some do: everything made of matter has mass, all the way down.",
      definition:
        "- **Composition:** arguing that what is true of the parts (or the members) must be true of the whole (or the group).\n" +
        "- **Division:** arguing that what is true of the whole (or the group taken together) must be true of each part (or member).\n" +
        "- Both are fallacies only when the quality does **not** carry over. Weight, cost, rarity and 'almost disappeared' do not carry; having mass or being made of matter does.\n" +
        "- So a whole-to-part argument such as 'this table has mass, so its atoms have mass' is **not** fallacious.\n" +
        "- In Copi's grouping, composition and division are fallacies of **ambiguity**.\n" +
        "- **Method:** (1) find the direction, parts to whole or whole to parts; (2) ask whether the quality really passes in that direction; (3) only if it does not, name the fallacy.",
      authoredExample: {
        prompt: "\"Each brick in this wall weighs less than three kilograms, so the wall weighs less than three kilograms.\" Which fallacy, if any, is committed?",
        steps: [
          "Direction: from the parts (each brick) to the whole (the wall).",
          "Does the quality carry over? No: many light bricks together are heavy.",
          "Reasoning from the parts to the whole with a quality that does not carry over is composition.",
        ],
        answer: "Fallacy of composition",
      },
      selfCheckExample: {
        prompt: "\"The orchestra gave a brilliant performance, so every violinist in it must be brilliant.\" Name the fallacy, if any.",
        steps: [
          "Direction: from the whole (the orchestra) to its members (each violinist).",
          "A brilliant performance by the group does not make each player brilliant, so the quality does not carry over.",
          "Whole to part with a quality that does not divide down is division.",
        ],
        answer: "Fallacy of division",
      },
      practiceSet: [
        { prompt: "\"Every part of this engine is made of steel, so the engine is made of steel.\" Fallacious?", answer: "No. Being made of steel carries from the parts to the whole." },
        { prompt: "\"Each player is excellent, so the team must be excellent.\" Which fallacy?", answer: "Composition" },
        { prompt: "\"India is a rich country, so every Indian is rich.\" Which fallacy?", answer: "Division" },
        { prompt: "In Copi's families, where do composition and division belong?", answer: "Fallacies of ambiguity" },
      ],
      pyqExampleId: "9b66f7b6-cc07-43e8-a723-12413807e811",
      traps: [
        {
          title: "Not every whole-to-part argument is division",
          body: "Two 2024 shifts gave 'it has mass, so its parts have mass' and the right answer was that no fallacy is committed. Before naming composition or division, check whether the quality does carry over.",
        },
        {
          title: "More of a good thing is composition",
          body: "'One tablet helps, so two will help twice as much' carries a property of one unit over to a larger whole. Read it as composition, not as hasty generalisation: no sample of cases is being generalised.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnlrar-fallacies",
      name: "Informal fallacies by name and family",
      intuition:
        "Each informal fallacy is a way an argument looks persuasive without giving a good reason. Name the trick, then place it in one of Copi's four families: relevance, defective induction, presumption or ambiguity.",
      definition:
        "- **Relevance:** the premises have nothing to do with the truth of the conclusion (feelings, attacks on the person, side issues).\n" +
        "- **Defective induction:** the premises are relevant but far too weak (too few cases, an unqualified authority, a lack of proof treated as proof).\n" +
        "- **Presumption:** a premise quietly assumes what it should prove, or assumes something unproved.\n" +
        "- **Ambiguity:** a word or phrase shifts its meaning, or a quality is wrongly moved between whole and part.\n" +
        "- **Formal fallacies** are faults of form, not content: **affirming the consequent** (If P then Q; Q; so P) and **denying the antecedent** (If P then Q; not P; so not Q) are invalid.",
      table: {
        columns: ["Fallacy", "The mistake", "Family"],
        rows: [
          { cells: ["Appeal to emotion", "Stirs feelings instead of giving reasons", "Relevance"] },
          { cells: ["Argument against the person (ad hominem)", "Attacks the arguer, the arguer's motive, or the arguer's own conduct (tu quoque)", "Relevance"] },
          { cells: ["Red herring", "Raises an irrelevant issue, then claims the first one is settled", "Relevance"] },
          { cells: ["Strawman", "Distorts the opponent's claim to make it easier to attack", "Relevance"] },
          {
            cells: ["Appeal to ignorance", "Takes a lack of proof against a claim as proof for it", "Defective induction"],
            pyqExampleId: "4c86d540-6ef3-4af0-ba08-5908852ffbe0",
            noteAmber: "27 August 2024, Shift 2: nobody has disproved psychic powers, so they exist.",
          },
          {
            cells: ["Appeal to inappropriate authority", "Cites someone with no expertise in the matter", "Defective induction"],
            pyqExampleId: "61e5f5a8-9a99-44d0-b6c4-5efff1d3686d",
            noteAmber: "2 September 2024, Shift 1: a film actor quoted on whether astrology is a science.",
          },
          { cells: ["Hasty generalisation", "Judges a whole class from too few or untypical cases", "Defective induction"] },
          {
            cells: ["False cause", "Takes a mere sequence or link for cause and effect", "Defective induction"],
            pyqExampleId: "90609f20-83ce-4757-a4ea-0c3f8350dbab",
            noteAmber: "30 August 2024, Shift 1: false cause, appeal to emotion, complex question and composition matched to their families.",
          },
          {
            cells: ["Begging the question", "Assumes in a premise the very thing to be proved", "Presumption"],
            pyqExampleId: "a4dd6a60-b1f3-487f-bc0a-7feacd362899",
            noteAmber: "3 September 2024, Shift 2.",
          },
          { cells: ["Complex question", "Asks a question that assumes an unproved answer", "Presumption"] },
          {
            cells: ["False dichotomy (false alternatives)", "Offers two choices as the only ones when there are more", "Presumption"],
            pyqExampleId: "e772f56a-b6b5-4dc7-b931-9bd772481987",
            noteAmber: "22 August 2024, Shift 2: false alternatives is the one that is NOT a fallacy of relevance.",
          },
          { cells: ["Equivocation", "Uses a key word in two senses in one argument", "Ambiguity"] },
        ],
      },
      selfCheckExample: {
        prompt: "\"You cannot trust Dr Rao's report on air pollution: he drives a large car himself.\" Name the fallacy and its family.",
        steps: [
          "The reply does not touch the evidence in the report.",
          "It points at the arguer's own conduct instead: that is the tu quoque form of the argument against the person.",
          "Attacks on the person are fallacies of relevance.",
        ],
        answer: "Argument against the person (tu quoque); a fallacy of relevance",
      },
      practiceSet: [
        { prompt: "\"Either you support every new road or you want the city to stay poor.\" Which fallacy?", answer: "False dichotomy (false alternatives)" },
        { prompt: "\"Have you stopped copying in exams?\" Which fallacy does this question commit?", answer: "Complex question" },
        { prompt: "\"If it rained, the road is wet. The road is wet, so it rained.\" Which fallacy?", answer: "Affirming the consequent" },
        { prompt: "In Copi's families, where does hasty generalisation belong?", answer: "Defective induction" },
      ],
      pyqExampleId: "8b12f090-a236-42d4-be37-3248953d2b57",
      traps: [
        {
          title: "Restating the conclusion is begging the question",
          body: "'The law is just because it is fair' gives no new evidence: the reason only repeats the claim in other words. When the only reason offered already contains the conclusion, the answer is begging the question, not equivocation.",
        },
        {
          title: "The family is part of the answer",
          body: "Match-the-list items pair fallacies with relevance, defective induction, presumption and ambiguity. Argument from ignorance, inappropriate authority and false cause go to defective induction; begging the question and complex question to presumption; composition and division to ambiguity.",
        },
        {
          title: "Affirming the consequent can sit among informal fallacies",
          body: "When an option list mixes named fallacies, check the form first: 'If P then Q; Q; therefore P' is affirming the consequent, however reasonable the story sounds.",
        },
      ],
    },
  ],
};
