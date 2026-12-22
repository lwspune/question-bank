import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RSY_NOLINK_NOTE: SubtopicNote = {
  subtopicName: "Groups With No Definite Link",
  title: "Groups With No Definite Link",
  oneLineDefinition:
    "Statements that never tie two groups together, so no conclusion joining those groups can follow, and pairs of conclusions where exactly one must be true.",
  whyItMatters:
    "Twenty-two questions in the bank, 21 EASY and one MODERATE. Here the shared group sits in a place that breaks the chain, so the conclusion joining the two outer groups never follows. The only conclusions that can follow are the statements turned round.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrursynl-samegroup",
      name: "Two groups placed in the same group",
      intuition:
        "All A are C and All B are C put A and B inside one big circle C, but they may sit in different corners of it and never meet. Being in the same big group does not make two groups share a member.",
      definition:
        "- **Two Alls into one group:** All A are C and All B are C give nothing about A and B. Some C are A and Some C are B still follow.\n" +
        "- **A Some and an All into one group:** Some A are C and All B are C give nothing about A and B. Some C are B and Some C are A still follow.\n" +
        "- **Two Somes into one group:** Some A are C and Some B are C give nothing about A and B.\n" +
        "- All B are C never gives All C are B.\n" +
        "- **Fast route:** if the shared group is the LAST word of both statements, the other two groups are not linked. Strike every conclusion that joins them, then check only the turned-round forms.",
      authoredExample: {
        prompt:
          "Statements: All sailors are swimmers. All divers are swimmers. Conclusions: I. No sailor is a diver. II. All swimmers are divers. Which conclusions follow?",
        steps: [
          "Swimmers is the last word of both statements, so sailors and divers are not linked.",
          "I: sailors and divers may overlap or may not. I does not follow.",
          "II: All divers are swimmers gives only Some swimmers are divers. II does not follow.",
        ],
        answer: "Neither I nor II",
      },
      selfCheckExample: {
        prompt:
          "Statements: Some walls are fences. All gates are fences. Conclusions: I. Some walls are gates. II. Some fences are gates. Which conclusions follow?",
        steps: [
          "I: fences is the last word of both statements, so walls and gates are not linked. I does not follow.",
          "II: All gates are fences, turned round, gives Some fences are gates. II follows.",
        ],
        answer: "Only II",
      },
      practiceSet: [
        {
          prompt: "Statements: All pans are utensils. All pots are utensils. Does \"Some pans are pots\" follow?",
          answer: "No",
        },
        {
          prompt: "Statements: All pans are utensils. All pots are utensils. Does \"Some utensils are pots\" follow?",
          answer: "Yes",
        },
        {
          prompt: "Statements: Some comets are bright objects. Some planets are bright objects. Does \"Some comets are planets\" follow?",
          answer: "No",
        },
        {
          prompt: "Statements: All violins are string instruments. All guitars are string instruments. Does \"All string instruments are guitars\" follow?",
          answer: "No",
        },
      ],
      pyqExampleId: "a2970ad5-7605-4909-a058-a0870b72cc48",
      traps: [
        {
          title: "Linking two groups through a shared last group",
          body:
            "All sailors are swimmers and all divers are swimmers do not make any sailor a diver. Two groups inside the same big group may never meet, so Some sailors are divers does not follow.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursynl-allsome",
      name: "An All or a Some followed by a Some",
      intuition:
        "All A are B and Some B are C: the Bs that are C might be exactly the Bs outside A. A Some in the second link leaves the chain open at that point, so A and C are not tied.",
      definition:
        "- **All then Some:** All A are B and Some B are C give nothing about A and C. Some B are A and Some C are B still follow.\n" +
        "- **Some then Some:** Some A are B and Some B are C give nothing about A and C.\n" +
        "- Neither pattern gives All C are B, All B are A, or No A is C.\n" +
        "- A conclusion that denies a member the statements say two groups share is false: Some A are B makes No B is A false.\n" +
        "- **Fast route:** a Some in the second statement breaks the chain. Strike every conclusion that joins the two outer groups; what can still follow is a statement turned round.",
      authoredExample: {
        prompt:
          "Statements: All parrots are pets. Some pets are talkers. Conclusions: I. Some parrots are talkers. II. Some talkers are pets. Which conclusions follow?",
        steps: [
          "The second statement is a Some, so the chain from parrots to talkers is broken.",
          "I: the pets that talk may all be pets that are not parrots. I does not follow.",
          "II: Some pets are talkers, turned round, gives Some talkers are pets. II follows.",
        ],
        answer: "Only II",
      },
      selfCheckExample: {
        prompt:
          "Statements: Some songs are hymns. Some hymns are chants. Conclusions: I. No song is a chant. II. Some chants are hymns. Which conclusions follow?",
        steps: [
          "I: two Some statements give nothing about songs and chants; they may overlap. I does not follow.",
          "II: Some hymns are chants, turned round, gives Some chants are hymns. II follows.",
        ],
        answer: "Only II",
      },
      practiceSet: [
        {
          prompt: "Statements: All rafts are boats. Some boats are yachts. Does \"Some rafts are yachts\" follow?",
          answer: "No",
        },
        {
          prompt: "Statements: All rafts are boats. Some boats are yachts. Does \"Some boats are rafts\" follow?",
          answer: "Yes",
        },
        {
          prompt: "Statements: Some globes are maps. Some maps are posters. Does \"Some globes are posters\" follow?",
          answer: "No",
        },
        {
          prompt: "Statement: Some globes are maps. Does \"No map is a globe\" follow?",
          answer: "No: it is false.",
        },
      ],
      pyqExampleId: "69cccefc-5626-4a85-99e0-0f564a7b0014",
      traps: [
        {
          title: "Chaining through a Some",
          body:
            "All A are B with Some B are C looks like a chain but is not one. The Bs that are C may lie outside A, so Some A are C does not follow.",
        },
        {
          title: "Writing No against a Some statement",
          body:
            "If the statements say some phones are radios, then No radio is a phone is false. A No conclusion between two groups the statements already join never follows.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursynl-pair",
      name: "Either-or pairs with no either option",
      intuition:
        "Some A are C and No A is C cannot both be false: in every picture the two groups either share a member or do not. So when neither is certain alone, one of the two is still true, and the options decide how to mark it.",
      definition:
        "- **A pair** is two conclusions about the same two groups, one a Some and the other a No (Some A are C with No A is C, or Some C are A with No A is C, since both turn round). All A are C with Some A are not C is a pair too.\n" +
        "- First check each conclusion alone. If one follows for certain, mark it alone: the pair rule is not needed.\n" +
        "- If neither follows alone and an option says Either I or II follows, choose it.\n" +
        "- Every syllogism question in this bank offers only Only I, Only II, Both and Neither. With no either option, the answer to an unsettled pair is Neither.\n" +
        "- Some A are C with Some A are not C is NOT a pair: both can be true together.\n" +
        "- **Fast route:** spot the pair when you read the conclusions. Test one of them; if it is not certain, the other cannot be certain either, and the answer here is Neither.",
      authoredExample: {
        prompt:
          "Statements: Some medals are trophies. Some trophies are shields. Conclusions: I. No medal is a shield. II. Some shields are medals. Options: Only I, Only II, Both, Neither. Which is the answer?",
        steps: [
          "Two Some statements give nothing about medals and shields, so neither conclusion is certain alone.",
          "II turned round is Some medals are shields, so I and II are a Some and a No about the same two groups: a pair.",
          "No option says either, so the answer is Neither.",
        ],
        answer: "Neither I nor II",
      },
      selfCheckExample: {
        prompt:
          "Statements: Some owls are hunters. All hunters are fliers. Conclusions: I. Some owls are fliers. II. No owl is a flier. Options: Only I, Only II, Both, Neither. Which is the answer?",
        steps: [
          "I and II form a pair, so check each alone first.",
          "The owls that are hunters are fliers, so I follows for certain, and II is false.",
        ],
        answer: "Only I",
      },
      practiceSet: [
        {
          prompt: "Are the conclusions \"Some A are C\" and \"No A is C\" an either-or pair?",
          answer: "Yes",
        },
        {
          prompt: "Are the conclusions \"Some A are C\" and \"Some A are not C\" an either-or pair?",
          answer: "No: both can be true together.",
        },
        {
          prompt:
            "Two conclusions form an either-or pair, neither is certain alone, and the options are Only I, Only II, Both and Neither. Which is the answer?",
          answer: "Neither",
        },
        {
          prompt: "Are the conclusions \"Some C are A\" and \"No A is C\" an either-or pair?",
          answer: "Yes: Some C are A turns round to Some A are C.",
        },
      ],
      pyqExampleId: "d57ce2ce-2155-4d96-8d65-147b97153bf4",
      traps: [
        {
          title: "Using the pair rule when one conclusion is certain",
          body:
            "If Some A are C follows for certain, mark that conclusion alone. The either-or reading is only for a pair where neither conclusion is settled by the statements.",
        },
        {
          title: "Calling Some and Some not a pair",
          body:
            "Some students are runners and some students are not runners can both be true at once. Only a Some with a No (or an All with a Some not) about the same groups makes a pair.",
        },
      ],
    },
  ],
};
