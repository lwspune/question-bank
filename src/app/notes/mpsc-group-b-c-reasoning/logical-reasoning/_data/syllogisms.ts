import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LR_SYLLOGISMS_NOTE: SubtopicNote = {
  subtopicName: "Syllogisms, Venn Diagrams and Statements",
  title: "Syllogisms, Venn Diagrams and Statements",
  oneLineDefinition:
    "Decide which conclusions must follow from 'all', 'some' and 'no' statements, pick the Venn diagram that fits three classes, and judge assumptions, conclusions and arguments from a passage.",
  whyItMatters:
    "Thirty questions in the bank: 15 on syllogisms and other deductions, nine on statements, assumptions and arguments, and six on Venn diagrams.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscglrsy-syllogism",
      name: "Syllogisms: what must follow",
      intuition:
        "Draw the statements (विधान) as circles. A conclusion (निष्कर्ष) follows only if it is true in every way the circles can be drawn.",
      definition:
        "- **All A are B:** circle A inside circle B. **Some A are B:** the circles overlap. **No A is B:** the circles are apart.\n" +
        "- A conclusion follows only if no drawing that fits the statements makes it false. Ignore real-world facts: judge only what is written.\n" +
        "- **Safe turn-arounds:** 'Some A are B' gives 'Some B are A'. 'No A is B' gives 'No B is A'. 'All A are B' gives only 'Some B are A', never 'All B are A'.\n" +
        "- **Chains:** All A are B and all B are C give all A are C. Some A are B and all B are C give some A are C.\n" +
        "- **Coded comparisons:** turn each symbol back into >, <, =, ≥ or ≤, join the chain, and check each conclusion.",
      authoredExample: {
        prompt: "Statements: All pens are books. Some books are chairs. Conclusions: I. Some pens are chairs. II. Some chairs are books. Which follow?",
        steps: [
          "Pens sit inside books; chairs overlap books.",
          "The chairs may overlap only the part of books with no pens, so I need not be true.",
          "'Some books are chairs' turns around to 'some chairs are books', so II follows.",
        ],
        answer: "Only II follows.",
      },
      selfCheckExample: {
        prompt: "Statements: All roses are flowers. No flower is a stone. Does 'No rose is a stone' follow?",
        steps: ["Roses sit inside flowers, and flowers are apart from stones.", "So roses are apart from stones too."],
        answer: "Yes, it follows.",
      },
      practiceSet: [
        { prompt: "Statements: All cats are animals. Some animals are black. Does 'Some cats are black' follow?", answer: "No", method: "The black animals may all be outside the cat circle." },
        { prompt: "Statement: Some teachers are singers. Does 'Some singers are teachers' follow?", answer: "Yes", method: "A 'some' statement can always be turned around." },
      ],
      pyqExampleId: "8d8d89b5-f2ac-4c75-8d18-72a4e6e8c4e1",
      traps: [
        {
          title: "Turning 'all' around",
          body: "'All mangoes are fruits' does not give 'all fruits are mangoes'. It gives only 'some fruits are mangoes'.",
        },
        {
          title: "Using what you know about the world",
          body: "If the statement says all fish can fly, a syllogism takes it as true. Judge the conclusions only from the given statements.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrsy-venn",
      name: "Venn diagrams: inside, overlapping or apart",
      intuition: "For each pair of classes, ask: is one fully inside the other, do they share some members, or do they share none?",
      definition:
        "1. Take the classes two at a time and decide: inside, overlapping or apart.\n" +
        "2. Pick the diagram (वेन आकृती) that shows all three pairs correctly.\n" +
        "- Place, country, continent: one inside the next. Doctors, women, singers: three overlapping circles, since one person can be all three.\n" +
        "- **Counting with three sets:** the number in at least one = the three totals − the three 'both' counts + the 'all three' count. Those in none = the whole group − that number.",
      authoredExample: {
        prompt: "Which diagram shows Maharashtra, India and Asia?",
        steps: ["All of Maharashtra is in India, and all of India is in Asia.", "So the circles sit one inside the other: Maharashtra in India in Asia."],
        answer: "Three circles, one inside the next",
      },
      selfCheckExample: {
        prompt: "In a class of 50, 30 students like tea, 25 like coffee and 10 like both. How many like neither?",
        steps: ["At least one drink: 30 + 25 − 10 = 45.", "Neither: 50 − 45 = 5."],
        answer: "5",
      },
      practiceSet: [
        { prompt: "Which diagram shows doctors, women and singers?", answer: "Three overlapping circles", method: "A woman can be a doctor and a singer, and each class has members outside the others." },
      ],
      pyqExampleId: "ba630f38-4037-46e5-80c0-03a967109e48",
      traps: [
        {
          title: "Overlap when one class is inside another",
          body: "Every square is a rhombus, so the square circle sits inside the rhombus circle. Overlap would wrongly show squares that are not rhombuses.",
        },
        {
          title: "Subtracting the 'all three' group",
          body: "In the three-set count, the 'all three' group is added back at the end, because subtracting the three 'both' counts removed it once too often.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrsy-arguments",
      name: "Assumptions, conclusions and arguments",
      intuition:
        "An assumption is what the speaker takes for granted. A conclusion is what must follow. Neither may add facts the passage does not support.",
      definition:
        "- **Assumption:** something unstated without which the statement makes no sense. An advice to 'book early' assumes there may be a rush later.\n" +
        "- **Conclusion:** follows only if the passage forces it. Words such as all, only, never and always usually make a conclusion too strong.\n" +
        "- **Cause and effect:** decide whether one event caused the other, whether both come from a third cause, or whether they are unrelated.\n" +
        "- **Weaken or strengthen:** look for the option that attacks or supports the link between the evidence and the claim, not the claim alone.",
      authoredExample: {
        prompt: "Statement: An advertisement says, 'Book your tickets early to avoid the rush.' Assumptions: (i) There may be a rush later. (ii) People want to avoid a rush. Which are implicit?",
        steps: ["The advice makes sense only if a rush may come later: (i) is assumed.", "It also makes sense only if people care about avoiding it: (ii) is assumed."],
        answer: "Both (i) and (ii)",
      },
      selfCheckExample: {
        prompt: "Statement: The price of petrol has gone up by ₹2 a litre. Conclusion: People will stop using their vehicles. Does it follow?",
        steps: ["A small price rise may make people drive less.", "'Stop using' is far stronger than the passage supports."],
        answer: "No, it does not follow.",
      },
      practiceSet: [
        { prompt: "Event I: Heavy rain fell in the river's catchment area. Event II: The river flooded a nearby village. How are the two events related?", answer: "I is the cause and II is its effect." },
      ],
      pyqExampleId: "89ddc9b4-06a9-4313-82d1-57aa915de7b8",
      traps: [
        {
          title: "A conclusion that goes too far",
          body: "A conclusion with all, only or never needs the passage to say as much. If it only suggests it, the conclusion does not follow.",
        },
        {
          title: "Treating a fact as an assumption",
          body: "An assumption is unstated. Something the statement already says is not an assumption of it.",
        },
      ],
    },
  ],
};
