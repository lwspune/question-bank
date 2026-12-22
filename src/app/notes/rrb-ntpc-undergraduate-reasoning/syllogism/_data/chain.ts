import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RSY_CHAIN_NOTE: SubtopicNote = {
  subtopicName: "Converse and Chain Rules",
  title: "Converse and Chain Rules",
  oneLineDefinition:
    "What must follow from All and Some statements: how a statement turns round, and what two statements give when they share a group in the right place.",
  whyItMatters:
    "Twenty-two questions in the bank, every one of them EASY. Each is settled by one of three patterns (two All statements in a chain, a Some joined to an All, or two statements that start with the same group), always together with the rule for turning a statement round.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrursych-reading",
      name: "Reading the three kinds of statement",
      visualizationSlug: "imat-syllogism-venn",
      intuition:
        "Each statement talks about two groups. Picture each group as a circle. A conclusion follows only when it is true in every picture that fits the statements, so the work is to see which pictures the statements allow.",
      definition:
        "- **All A are B:** circle A sits inside circle B. B may hold things that are not A.\n" +
        "- **Some A are B:** at least one A is a B, so the circles share a part. It does not say any A is outside B: every A may be a B.\n" +
        "- **No A is B:** the two circles do not touch.\n" +
        "- **Turning a statement round:** All A are B gives only Some B are A. Some A are B gives Some B are A. No A is B gives No B is A.\n" +
        "- Treat the statements as true even when they sound silly. What you know about the real world counts for nothing.\n" +
        "- **Fast route:** every question here offers the same four options (Only I, Only II, Both, Neither). Settle conclusion I first: if it follows, strike Only II and Neither; if it does not, strike Only I and Both. Then one look at II picks the answer.",
      authoredExample: {
        prompt:
          "Statement: All violins are instruments. Conclusions: I. Some instruments are violins. II. All instruments are violins. Which conclusions follow?",
        steps: [
          "Circle violins sits inside circle instruments.",
          "I: All violins are instruments, turned round, gives Some instruments are violins. I follows.",
          "II: instruments may include things that are not violins, such as flutes. II does not follow.",
        ],
        answer: "Only I",
      },
      selfCheckExample: {
        prompt:
          "Statement: Some lanterns are candles. Conclusions: I. Some candles are lanterns. II. Some lanterns are not candles. Which conclusions follow?",
        steps: [
          "I: a Some statement turns round into a Some statement. I follows.",
          "II: every lantern may be a candle, so nothing says some lanterns are outside. II does not follow.",
        ],
        answer: "Only I",
      },
      practiceSet: [
        { prompt: "Turn round the statement \"All tulips are plants\".", answer: "Some plants are tulips" },
        { prompt: "Turn round the statement \"No owl is a sparrow\".", answer: "No sparrow is an owl" },
        {
          prompt: "Does the statement \"Some coins are medals\" tell you that some coins are not medals?",
          answer: "No: every coin may be a medal.",
        },
        {
          prompt:
            "A syllogism question has the options Only I, Only II, Both and Neither. Conclusion I follows. Which two options are ruled out?",
          answer: "Only II and Neither",
        },
      ],
      traps: [
        {
          title: "Turning All round into All",
          body:
            "Every violin is an instrument, but a flute is an instrument that is not a violin. All A are B turned round gives only Some B are A, never All B are A.",
        },
        {
          title: "Answering from real life",
          body:
            "If a statement says all fish can fly, take it as true. A conclusion that matches the real world but not the statements does not follow, and one that sounds absurd may still follow.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursych-allchain",
      name: "Two All statements in a chain",
      intuition:
        "When the group that ends the first statement starts the second (All A are B, All B are C), the circles nest like boxes inside boxes: A inside B, and B inside C.",
      definition:
        "- **The chain:** All A are B and All B are C give All A are C.\n" +
        "- **The turned-round forms:** Some B are A, Some C are B and Some C are A all follow from the nest.\n" +
        "- **Never:** All C are A, All B are A or All C are B. The bigger box need not be filled by the smaller one.\n" +
        "- A conclusion such as No C is A or Some A are not C is false here, so it does not follow.\n" +
        "- **Fast route:** check where the shared group stands. If it ends one statement and starts the other, the All conclusion from the first group to the last follows at once, and so does every Some conclusion that reads from a bigger box to a smaller one.",
      authoredExample: {
        prompt:
          "Statements: All coaches are carriages. All carriages are wagons. Conclusions: I. All coaches are wagons. II. All wagons are coaches. Which conclusions follow?",
        steps: [
          "Carriages ends the first statement and starts the second, so the circles nest: coaches inside carriages inside wagons.",
          "I: the chain gives All coaches are wagons. I follows.",
          "II: wagons is the biggest box; it may hold wagons that are not coaches. II does not follow.",
        ],
        answer: "Only I",
      },
      selfCheckExample: {
        prompt:
          "Statements: All pearls are gems. All gems are treasures. Conclusions: I. Some treasures are gems. II. No pearl is a treasure. Which conclusions follow?",
        steps: [
          "I: All gems are treasures, turned round, gives Some treasures are gems. I follows.",
          "II: the chain gives All pearls are treasures, so II is false. II does not follow.",
        ],
        answer: "Only I",
      },
      practiceSet: [
        {
          prompt: "Statements: All lilies are blooms. All blooms are plants. Does \"All lilies are plants\" follow?",
          answer: "Yes",
        },
        {
          prompt: "Statements: All grapes are berries. All berries are snacks. Does \"All snacks are grapes\" follow?",
          answer: "No: only Some snacks are grapes follows.",
        },
        {
          prompt: "Statements: All ponies are horses. All horses are animals. Does \"Some animals are ponies\" follow?",
          answer: "Yes",
        },
        {
          prompt: "Statements: All clocks are timers. All timers are devices. Does \"Some clocks are not devices\" follow?",
          answer: "No: every clock is a device.",
        },
      ],
      pyqExampleId: "d5add107-fdba-4ff7-80ea-01f4ebafd6b2",
      traps: [
        {
          title: "Reading the chain backwards",
          body:
            "All A are B and All B are C give All A are C, never All C are A. The last group in the chain is the biggest box, and a big box is not filled by a small one.",
        },
        {
          title: "Missing the turned-round conclusion",
          body:
            "A conclusion such as Some C are B comes straight from the statement All B are C turned round. Students who look only for the chain mark Only I when both conclusions follow.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursych-someall",
      name: "A Some statement joined to an All",
      intuition:
        "Some A are B puts at least one A inside circle B. If every B is also a C, that A is inside C as well, so some A are C.",
      definition:
        "- **The rule:** Some A are B and All B are C give Some A are C, and so Some C are A.\n" +
        "- The order of the two statements does not matter: All B are C with Some A are B gives the same result.\n" +
        "- The All statement must START with the shared group B. If it reads All C are B instead, nothing follows about A and C.\n" +
        "- **Never:** All A are C (only some A are known to be inside B), or All C are B.\n" +
        "- **Fast route:** find the shared group. If it comes after Some in one statement and starts the All in the other, join the two outer groups with Some, in either order.",
      authoredExample: {
        prompt:
          "Statements: Some maps are charts. All charts are documents. Conclusions: I. Some documents are maps. II. All maps are documents. Which conclusions follow?",
        steps: [
          "The shared group is charts: it follows Some in the first statement and starts the All in the second.",
          "So Some maps are documents, which turned round is Some documents are maps. I follows.",
          "II: only some maps are known to be charts; the others may lie outside documents. II does not follow.",
        ],
        answer: "Only I",
      },
      selfCheckExample: {
        prompt:
          "Statements: All flutes are reeds. Some whistles are flutes. Conclusions: I. Some whistles are reeds. II. Some reeds are flutes. Which conclusions follow?",
        steps: [
          "I: the whistles that are flutes are reeds, so Some whistles are reeds. I follows.",
          "II: All flutes are reeds, turned round, gives Some reeds are flutes. II follows.",
        ],
        answer: "Both I and II",
      },
      practiceSet: [
        {
          prompt: "Statements: Some bricks are tiles. All tiles are blocks. Does \"Some bricks are blocks\" follow?",
          answer: "Yes",
        },
        {
          prompt: "Statements: Some bricks are tiles. All tiles are blocks. Does \"All bricks are blocks\" follow?",
          answer: "No",
        },
        {
          prompt: "Statements: All towers are buildings. Some bridges are towers. What follows about bridges and buildings?",
          answer: "Some bridges are buildings",
        },
        {
          prompt: "Statements: Some lemons are limes. All limes are sour things. Does \"Some sour things are lemons\" follow?",
          answer: "Yes",
        },
      ],
      pyqExampleId: "db491fd4-e30b-4e33-a70b-add4a5922691",
      traps: [
        {
          title: "Raising Some to All",
          body:
            "Some A are B and All B are C give Some A are C only. The As outside B may or may not be C, so All A are C does not follow.",
        },
        {
          title: "Joining when the All points the wrong way",
          body:
            "Some A are B with All C are B puts both A and C inside B, and they may never meet. The All statement must begin with the shared group for the link to hold.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursych-shared",
      name: "Two statements about the same group",
      intuition:
        "When both statements start with the same group (All A are B, All A are C), every A sits in B and in C at once. So B and C share those As.",
      definition:
        "- **Two Alls:** All A are B and All A are C give Some B are C (and Some C are B).\n" +
        "- **An All and a Some:** All A are B and Some A are C give Some B are C: the As that are C are also B.\n" +
        "- **Never:** All B are C, All C are B or All B are A.\n" +
        "- This works only when the shared group is the FIRST word of both statements. When it is the last word of both (All B are A, All C are A), nothing follows; a later page shows why.\n" +
        "- **Fast route:** same first word in both statements, with at least one All, means the two other groups overlap. Mark the Some conclusion between them and strike any All between them.",
      authoredExample: {
        prompt:
          "Statements: All pilots are officers. All pilots are graduates. Conclusions: I. Some graduates are officers. II. All officers are pilots. Which conclusions follow?",
        steps: [
          "Pilots is the first word of both statements, so every pilot is both an officer and a graduate.",
          "I: those pilots are graduates who are officers. I follows.",
          "II: officers may include people who are not pilots. II does not follow.",
        ],
        answer: "Only I",
      },
      selfCheckExample: {
        prompt:
          "Statements: All deer are grazers. Some deer are runners. Conclusions: I. Some runners are grazers. II. Some grazers are deer. Which conclusions follow?",
        steps: [
          "I: the deer that are runners are also grazers. I follows.",
          "II: All deer are grazers, turned round, gives Some grazers are deer. II follows.",
        ],
        answer: "Both I and II",
      },
      practiceSet: [
        {
          prompt: "Statements: All stamps are labels. All stamps are prints. Does \"Some labels are prints\" follow?",
          answer: "Yes",
        },
        {
          prompt: "Statements: All stamps are labels. All stamps are prints. Does \"All prints are labels\" follow?",
          answer: "No",
        },
        {
          prompt: "Statements: All camels are desert animals. Some camels are pets. Does \"Some pets are desert animals\" follow?",
          answer: "Yes",
        },
        {
          prompt: "Statements: All owls are hunters. All hawks are hunters. Does \"Some owls are hawks\" follow?",
          answer: "No: the shared group is the last word of both statements.",
        },
      ],
      pyqExampleId: "d7a6c824-0587-4604-8934-55a4a82dbdfc",
      traps: [
        {
          title: "Two Alls from one group give only Some",
          body:
            "All A are B and All A are C show that B and C share the As. They do not show that every B is a C: B may hold many things that are not A.",
        },
      ],
    },
  ],
};
