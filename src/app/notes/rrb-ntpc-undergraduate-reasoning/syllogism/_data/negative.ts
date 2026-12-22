import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RSY_NEGATIVE_NOTE: SubtopicNote = {
  subtopicName: "Negative Statements",
  title: "Negative Statements",
  oneLineDefinition:
    "What follows when one of the two statements is a No statement: which group it keeps out, and what it leaves open.",
  whyItMatters:
    "Fifteen questions in the bank, every one of them EASY. In each, an All or a Some statement is joined to a No statement, and the first check is always the same: which group does the No statement name, the bigger one or the smaller one inside it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrursyng-allno",
      name: "An All statement joined to a No",
      intuition:
        "All A are B puts circle A inside circle B. If No B is C, circle C stays away from all of B, so it stays away from A too. If the No touches only A, it keeps C away from that inner part of B and says nothing about the rest.",
      definition:
        "- **No on the bigger group:** All A are B and No B is C give No A is C (and No C is A). No C is B means the same as No B is C.\n" +
        "- **No on the smaller group:** All A are B and No A is C give only Some B are not C (the Bs that are A). They do not give No B is C.\n" +
        "- A conclusion that says the opposite of a statement, such as Some C are B when No B is C, is false and does not follow.\n" +
        "- **Fast route:** ask which group the No statement names. The bigger group B: everything inside it is kept out, so No A is C. The smaller group A: only part of B is kept out, so Some B are not C.",
      authoredExample: {
        prompt:
          "Statements: All lanterns are lights. No shadow is a light. Conclusions: I. No shadow is a lantern. II. All lights are lanterns. Which conclusions follow?",
        steps: [
          "No shadow is a light names the bigger group, lights, so shadows stay away from every lantern too.",
          "I: No shadow is a lantern. I follows.",
          "II: lights may include things that are not lanterns. II does not follow.",
        ],
        answer: "Only I",
      },
      selfCheckExample: {
        prompt:
          "Statements: All sparrows are birds. No sparrow is a giant. Conclusions: I. Some birds are not giants. II. No bird is a giant. Which conclusions follow?",
        steps: [
          "The No names the smaller group, sparrows, so it keeps giants away from only that part of birds.",
          "I: the birds that are sparrows are not giants. I follows.",
          "II: birds outside sparrows may be giants. II does not follow.",
        ],
        answer: "Only I",
      },
      practiceSet: [
        {
          prompt: "Statements: All mangoes are crops. No crop is a weed. What follows about mangoes and weeds?",
          answer: "No mango is a weed",
        },
        {
          prompt: "Statements: All mangoes are crops. No mango is a weed. Does \"No crop is a weed\" follow?",
          answer: "No: only Some crops are not weeds follows.",
        },
        {
          prompt: "Statements: All spoons are cutlery. No cutlery is a gadget. Does \"Some gadgets are spoons\" follow?",
          answer: "No: no spoon is a gadget.",
        },
        {
          prompt: "Statements: All grapes are berries. No pebble is a berry. Does \"No pebble is a grape\" follow?",
          answer: "Yes",
        },
      ],
      pyqExampleId: "7fc3957f-e67e-48fd-8ece-310e4e228b95",
      traps: [
        {
          title: "Spreading a No from the inner group to the outer",
          body:
            "All A are B and No A is C keep C away from A only. The part of B outside A may hold Cs, so No B is C does not follow; only Some B are not C does.",
        },
        {
          title: "Marking the opposite of a sure conclusion as possible",
          body:
            "When No A is C follows, the conclusion Some A are C (or Some C are A) is false, not merely uncertain. It never follows, whatever the options suggest.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursyng-someno",
      name: "A Some statement joined to a No",
      intuition:
        "Some A are B puts a few As inside B. If no B is a C, those few As cannot be C. The other As, outside B, may or may not be C, so the only sure result is about the few.",
      definition:
        "- **The rule:** Some A are B and No B is C give Some A are not C.\n" +
        "- They do not give No A is C (the As outside B may be C), and they do not give Some A are C.\n" +
        "- A Some ... are not statement cannot be turned round: Some A are not C never gives Some C are not A.\n" +
        "- If the No names the first group instead (Some A are B and No A is C), the result is Some B are not C: the Bs that are A are kept out.\n" +
        "- **Fast route:** a Some that points into the No group gives one Some ... are not conclusion, about the first group of the Some statement, and nothing more. The other usual winner is the Some statement turned round.",
      authoredExample: {
        prompt:
          "Statements: Some poems are songs. No song is a speech. Conclusions: I. Some speeches are not poems. II. Some poems are not speeches. Which conclusions follow?",
        steps: [
          "The poems that are songs cannot be speeches, so Some poems are not speeches. II follows.",
          "I: a Some ... are not statement does not turn round; every speech might be a poem outside the songs. I does not follow.",
        ],
        answer: "Only II",
      },
      selfCheckExample: {
        prompt:
          "Statements: Some ladders are steps. No step is a slide. Conclusions: I. Some ladders are slides. II. Some steps are ladders. Which conclusions follow?",
        steps: [
          "I: the ladders outside steps may or may not be slides, so I is not certain. I does not follow.",
          "II: Some ladders are steps, turned round, gives Some steps are ladders. II follows.",
        ],
        answer: "Only II",
      },
      practiceSet: [
        {
          prompt: "Statements: Some plates are dishes. No dish is a tray. What follows about plates and trays?",
          answer: "Some plates are not trays",
        },
        {
          prompt: "Statements: Some plates are dishes. No dish is a tray. Does \"No plate is a tray\" follow?",
          answer: "No",
        },
        {
          prompt: "Can the statement \"Some A are not B\" be turned round into \"Some B are not A\"?",
          answer: "No",
        },
        {
          prompt: "Statements: Some coins are medals. No coin is a note. Does \"Some medals are not notes\" follow?",
          answer: "Yes: the medals that are coins are not notes.",
        },
      ],
      pyqExampleId: "67afce47-b0d6-4ec5-aa54-a8767ec1ffab",
      traps: [
        {
          title: "Turning a Some ... are not statement round",
          body:
            "Some boys are not singers does not tell you that some singers are not boys: every singer may be a boy. Only Some, All and No statements turn round.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursyng-unsettled",
      name: "What a No statement leaves open",
      intuition:
        "A No statement draws a wall around one group. Anything on the far side of the wall that the statements do not mention may or may not touch the groups beyond it, and a conclusion about that region is only possible.",
      definition:
        "- **The open region:** with All A are B and No A is C, the part of B outside A may or may not be C. So Some C are B is only possible, and All B are C is false.\n" +
        "- A conclusion that is true in some pictures of the statements and false in others does not follow.\n" +
        "- **Two No statements** (No A is B and No B is C) give no conclusion at all about A and C.\n" +
        "- **Fast route:** for each conclusion, try to draw the statements so that the conclusion is false. If you can, it does not follow. Draw the open region empty once and full once, and the answer is plain.",
      authoredExample: {
        prompt:
          "Statements: All ponds are water bodies. No pond is a desert. Conclusions: I. Some deserts are water bodies. II. No water body is a desert. Which conclusions follow?",
        steps: [
          "The wall is around ponds only. The water bodies outside ponds are the open region.",
          "I: draw no desert in the open region and I is false. I does not follow.",
          "II: draw a desert in the open region and II is false. II does not follow.",
        ],
        answer: "Neither I nor II",
      },
      selfCheckExample: {
        prompt:
          "Statements: No lake is a hill. No hill is a river. Conclusions: I. No lake is a river. II. Some rivers are not lakes. Which conclusions follow?",
        steps: [
          "Two No statements say nothing about lakes and rivers.",
          "I: lakes and rivers may overlap. I does not follow.",
          "II: every river may be a lake. II does not follow.",
        ],
        answer: "Neither I nor II",
      },
      practiceSet: [
        {
          prompt: "Statements: All keys are metal pieces. No key is a lock. Does \"Some locks are metal pieces\" follow?",
          answer: "No: it is only possible.",
        },
        {
          prompt: "Statements: All keys are metal pieces. No key is a lock. Does \"Some metal pieces are not locks\" follow?",
          answer: "Yes: the metal pieces that are keys are not locks.",
        },
        {
          prompt: "Do the statements \"No A is B\" and \"No B is C\" give any conclusion about A and C?",
          answer: "No",
        },
        {
          prompt: "A conclusion is true in some pictures that fit the statements and false in others. Does it follow?",
          answer: "No",
        },
      ],
      pyqExampleId: "81f4e696-32a4-4890-9bf5-0d70110cfcf9",
      traps: [
        {
          title: "Taking possible for certain",
          body:
            "That some deserts could be water bodies is not the same as some deserts being water bodies. A conclusion follows only when no picture of the statements can make it false.",
        },
        {
          title: "Joining two No statements",
          body:
            "No cat is a parrot and no parrot is a horse say nothing about cats and horses. Two negative statements never give a conclusion.",
        },
      ],
    },
  ],
};
