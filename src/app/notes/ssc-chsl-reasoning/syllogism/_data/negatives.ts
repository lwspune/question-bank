import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RSY_NEGATIVES_NOTE: SubtopicNote = {
  subtopicName: "Negatives, Possibilities and Either-Or Pairs",
  title: "Negatives, Possibilities and Either-Or Pairs",
  oneLineDefinition:
    "Syllogisms that add a No statement, a conclusion about what could be true, or two conclusions of which exactly one must hold.",
  whyItMatters:
    "Nine questions in the bank, six from the 2024 shifts and three from the 2025 shifts, with seven EASY and two MODERATE. Each adds one idea to the All and Some moves, and each idea has a quick test that decides a conclusion without drawing.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrsyne-no",
      name: "Statements with No",
      intuition:
        "\"No A is B\" keeps the two circles fully apart. Anything wholly inside A is kept away from B as well. Anything that only partly sits in A has just that part kept away, so the safe conclusion about it is a \"Some ... are not\" statement.",
      definition:
        "- **No A is B** turns round to **No B is A**.\n" +
        "- **Some A are not B** cannot be turned round.\n" +
        "- **All A are B** and **No B is C** give **No A is C** (and No C is A).\n" +
        "- **Some A are B** and **No B is C** give **Some A are not C**.\n" +
        "- **No A is B** and **Some B are C** give **Some C are not A**: the Cs that are B are kept out of A.\n" +
        "- **No A is B** and **No B is C** give nothing certain about A and C.\n" +
        "- A conclusion that contradicts something certain never follows.\n" +
        "- **Fast route:** find the No statement first. For each conclusion, ask whether its group lies wholly inside one side of the No (then No carries) or only overlaps it (then only Some ... are not carries).",
      authoredExample: {
        prompt:
          "Statements: All spoons are steel. No steel is plastic. Some plastics are toys. Conclusions: I. No spoon is plastic. II. Some toys are not steel. III. Some toys are spoons. Which conclusions follow?",
        steps: [
          "I: every spoon is steel, and steel is kept apart from plastic, so no spoon is plastic. I follows.",
          "II: the toys that are plastics are kept apart from steel, so some toys are not steel. II follows.",
          "III: those toys are not spoons, and nothing is said about the other toys. III does not follow.",
        ],
        answer: "I and II",
      },
      selfCheckExample: {
        prompt:
          "Statements: Some poets are teachers. No teacher is a farmer. Conclusions: I. Some poets are not farmers. II. Some farmers are not poets. Which conclusions follow?",
        steps: [
          "I: the poets who are teachers are kept apart from farmers, so some poets are not farmers. I follows.",
          "II: this is I turned round, and a \"Some ... are not\" statement cannot be turned round. Every farmer could be one of the other poets, so II does not follow.",
        ],
        answer: "Only I",
      },
      practiceSet: [
        { prompt: "What does \"No cloud is a stone\" give when it is turned round?", answer: "No stone is a cloud" },
        { prompt: "Statements: All buses are vans. No van is a boat. What follows about buses and boats?", answer: "No bus is a boat" },
        { prompt: "Statements: Some fans are coolers. No cooler is a heater. What follows about fans and heaters?", answer: "Some fans are not heaters" },
        { prompt: "Statements: No hill is a valley. No valley is a plain. Does \"No hill is a plain\" follow?", answer: "No: two No statements give nothing certain." },
      ],
      pyqExampleId: "ab162933-573e-4596-84cd-3fcae8984372",
      traps: [
        {
          title: "Spreading the No over a group that only overlaps",
          body:
            "Some fans are coolers and no cooler is a heater says nothing about the other fans. \"No fan is a heater\" does not follow; only \"Some fans are not heaters\" does.",
        },
        {
          title: "Turning \"Some A are not B\" round",
          body:
            "Some poets are not farmers does not tell you that some farmers are not poets. A \"Some ... are not\" statement keeps its order.",
        },
        {
          title: "Expecting a conclusion from two negatives",
          body:
            "No hill is a valley and no valley is a plain leave hills and plains free to overlap or not. Two negatives give no conclusion about the outer groups.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsyne-possible",
      name: "Possibility conclusions: can be and is a possibility",
      intuition:
        "Some conclusions claim only that something could be true: \"Some A can be B\", or \"All A being B is a possibility\". You are not asked whether it is certain. You are asked whether the statements forbid it.",
      definition:
        "1. Spot the wording: \"can be\", \"is a possibility\", \"being ... is a possibility\".\n" +
        "2. Look for a certain fact that rules it out. \"No A is B\" rules out \"Some A can be B\". \"Some A are not B\" rules out \"All A being B is a possibility\".\n" +
        "3. If nothing rules it out, the possibility follows.\n" +
        "- Something already certain is also possible: if Some A are B is certain, \"Some A can be B\" follows.\n" +
        "- \"All A can never be B\" follows when it is certain that some A are not B, or that no A is B.\n" +
        "- **Fast route:** a possibility can only be killed by a No statement, or by a Some ... are not that the No statements produce. With no No in sight, a possibility conclusion almost always follows; still check the step 2 cases.",
      authoredExample: {
        prompt:
          "Statements: Some jugs are bottles. All bottles are glass. Conclusions: I. All jugs being glass is a possibility. II. Some glass things can be jugs. Which conclusions follow?",
        steps: [
          "I: some jugs are glass, and nothing says any jug is not glass, so all jugs could be glass. I follows.",
          "II: the jugs that are bottles are glass, so some glass things are certainly jugs. What is certain is also possible. II follows.",
        ],
        answer: "Both I and II",
      },
      selfCheckExample: {
        prompt:
          "Statements: Some kites are paper. No paper is cloth. Conclusions: I. All kites being cloth is a possibility. II. Some kites can be cloth. Which conclusions follow?",
        steps: [
          "I: the kites that are paper cannot be cloth, so some kites are certainly not cloth. All kites being cloth is ruled out.",
          "II: the other kites are not covered by any statement, so some of them could be cloth. II follows.",
        ],
        answer: "Only II",
      },
      practiceSet: [
        { prompt: "Statements: All pencils are sticks. Some sticks are green. Does \"Some pencils can be green\" follow?", answer: "Yes: nothing rules it out." },
        { prompt: "Statement: No river is a desert. Does \"Some rivers can be deserts\" follow?", answer: "No" },
        { prompt: "Statements: Some trees are oaks. No oak is a pine. Does \"All trees being pines is a possibility\" follow?", answer: "No", method: "The trees that are oaks are certainly not pines." },
        { prompt: "Statement: Some cups are plates. Does \"Some cups can be plates\" follow?", answer: "Yes: what is certain is also possible." },
      ],
      pyqExampleId: "cdf80791-0e62-4dc2-9176-c734d7e11f88",
      traps: [
        {
          title: "Asking a possibility to be proved",
          body:
            "\"Some pencils can be green\" follows even though no statement proves any pencil is green. A possibility needs only that no statement forbids it.",
        },
        {
          title: "Rejecting a possibility because it is already certain",
          body:
            "If some glass things are certainly jugs, then \"Some glass things can be jugs\" is true too. A fact that must hold can also hold.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsyne-either",
      name: "Either-or pairs",
      intuition:
        "Sometimes neither conclusion is certain on its own, yet one of the two has to be true because they say exactly opposite things about the same two groups. Then the answer is \"Either I or II\". The skill is telling a true opposite pair from two claims that merely look opposed.",
      definition:
        "1. Test each conclusion on its own first. If either one follows, the answer is not either-or.\n" +
        "2. If neither follows, check whether the two talk about the same two groups in the same order.\n" +
        "3. They form an either-or pair only in two shapes: **Some A are B** with **No A is B**, or **All A are B** with **Some A are not B**.\n" +
        "- **All A are B** with **No A is B** is not a pair: both are false when some A are B and others are not.\n" +
        "- **Fast route:** check for a pair only after both conclusions fail, and only when the two name the same subject and the same group.",
      authoredExample: {
        prompt:
          "Statements: Some coats are jackets. Some jackets are scarves. Conclusions: I. All coats are scarves. II. Some coats are not scarves. Which conclusions follow?",
        steps: [
          "Two Some statements give nothing certain about coats and scarves, so neither I nor II follows on its own.",
          "Both are about coats and scarves, in the same order, and they have the shape All with Some ... are not.",
          "Exactly one of them must be true, so the answer is either-or.",
        ],
        answer: "Either I or II",
      },
      selfCheckExample: {
        prompt:
          "Statements: No chalk is a board. All boards are wood. Conclusions: I. Some wood is chalk. II. No wood is chalk. Which conclusions follow?",
        steps: [
          "The wood that is boards is not chalk, but the rest of the wood is not covered. So neither I nor II is certain.",
          "Both are about wood and chalk, in the same order, and they have the shape Some with No.",
          "Exactly one of them must be true.",
        ],
        answer: "Either I or II",
      },
      practiceSet: [
        { prompt: "Do \"Some A are B\" and \"No A is B\" form an either-or pair?", answer: "Yes" },
        { prompt: "Do \"All A are B\" and \"No A is B\" form an either-or pair?", answer: "No: both can be false." },
        { prompt: "Do \"All A are B\" and \"Some A are not B\" form an either-or pair?", answer: "Yes" },
        { prompt: "Statement: All taps are pipes. Conclusions: I. Some pipes are taps. II. No pipe is a tap. Is the answer \"Either I or II\"?", answer: "No: I follows on its own, so the answer is Only I." },
      ],
      pyqExampleId: "f30afdb4-7fc9-4db1-ae64-a10e2117db7c",
      traps: [
        {
          title: "Calling All and No an either-or pair",
          body:
            "\"All A are B\" and \"No A is B\" look like opposites, but when some A are B and the rest are not, both are false. Neither follows, and the answer is not either-or.",
        },
        {
          title: "Answering either-or when one conclusion already follows",
          body:
            "If one conclusion is certain, the other one of a pair is certainly false. The answer is then that one conclusion alone, not either-or.",
        },
        {
          title: "Pairing conclusions about different groups",
          body:
            "\"Some A are B\" and \"No B is C\" are about different pairs of groups, so they can both be true or both be false. An either-or pair names the same two groups.",
        },
      ],
    },
  ],
};
