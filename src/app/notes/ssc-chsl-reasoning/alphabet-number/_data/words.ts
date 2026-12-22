import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RAL_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Word Formation",
  title: "Word Formation",
  oneLineDefinition:
    "A word's letters are a fixed supply, and the question asks which other words that supply can or cannot build, each letter used only as often as it appears.",
  whyItMatters:
    "Ten questions in the bank, all from the 2025 shifts: eight EASY and two MODERATE. In seven of them the answer turns on a letter that is missing outright, so a quick scan for the odd letter settles most of the page; the other three need a careful count of repeated letters.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslralwo-missing",
      name: "Testing each option against the letter supply",
      intuition:
        "Think of the given word as a bag of letter tiles. An option can be built only if every tile it needs is in the bag, as many times as it needs it. You are hunting for the one option that asks for a tile the bag does not hold.",
      definition:
        "1. Write the given word's letters with a count beside any that repeat (QUADRILATERAL: A three times, R and L twice, the rest once).\n" +
        "2. For each option, look first for a letter the given word does not have at all.\n" +
        "3. If every letter is there, check the counts: an option with a double letter needs two copies in the supply.\n" +
        "4. The option that fails is the answer to 'cannot be formed'.\n" +
        "- **Fast route:** in four of the bank's five questions of this kind, the answer needs a letter the word lacks completely (U, A, G or O). Scan the options for a letter you cannot see in the given word before you count anything. When every option passes that scan, the answer is hiding in a count, so count.",
      authoredExample: {
        prompt:
          "Which word cannot be formed from the letters of the word PARTICULAR? (a) TRIAL (b) CURL (c) PLATE (d) RURAL",
        steps: [
          "PARTICULAR: P, T, I, C, U, L once each; A and R twice each. There is no E.",
          "TRIAL, CURL and RURAL use only these letters; RURAL needs two Rs, and there are two.",
          "PLATE needs an E.",
        ],
        answer: "(c) PLATE",
      },
      selfCheckExample: {
        prompt:
          "Which word cannot be formed from the letters of the word EXAMINATION, using each letter only as many times as it appears? (a) TAXI (b) MOTION (c) NATION (d) ANIMATION",
        steps: [
          "EXAMINATION: E, X, M, T, O once each; A, I and N twice each.",
          "Every option uses only these letters, so the answer is a count.",
          "MOTION needs two Os, and there is only one.",
        ],
        answer: "(b) MOTION",
      },
      practiceSet: [
        { prompt: "Can the word MEAT be formed from the letters of the word TEAMWORK?", answer: "Yes", method: "TEAMWORK has M, E, A and T." },
        { prompt: "Can the word SEEN be formed from the letters of the word SINGER?", answer: "No", method: "SEEN needs two Es and SINGER has one." },
        { prompt: "Which letter of the word GRAPE is not in the word PARTNER?", answer: "G" },
        { prompt: "Can the word NOON be formed from the letters of the word NATION?", answer: "No", method: "NATION has two Ns but only one O, and NOON needs two Os." },
      ],
      pyqExampleId: "f6c7ba12-ddaa-44b1-a268-8d033c496243",
      traps: [
        {
          title: "Seeing a letter but not counting it",
          body:
            "SINGER does contain E, yet SEEN cannot be built from it, because SEEN needs E twice. Once every letter of an option is present, check each double letter against the supply.",
        },
        {
          title: "Judging by how alike the words look",
          body:
            "An option that shares a long run of letters with the given word can still fail on one tile, and an option that looks unrelated can pass. Test the letters, never the look of the word.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslralwo-inside",
      name: "Finding the option word that holds the given word",
      intuition:
        "Some questions turn the task around. The given word is short, and each option is a longer string of letters. Now the option is the bag of tiles, and you check whether the short word fits inside it.",
      definition:
        "1. Read the stem twice: 'this word CAN be formed by using the letters of the word in one of the alternatives' means the options are the supply.\n" +
        "2. List the given word's letters.\n" +
        "3. Tick them off inside each option. An option is a valid supply only if every letter of the given word is in it.\n" +
        "4. For CAN, pick the one option that holds all the letters; for CANNOT, pick the one option that is missing a letter.\n" +
        "- **Fast route:** test the given word's least common letter across all four options first. In the bank's three questions of this kind, a wrong supply always lacked a letter outright and never failed on a count, so this scan usually ends the question. The options need not be real words, so do not reject one for being nonsense.",
      authoredExample: {
        prompt:
          "The word PLANT can be formed from the letters of only one of these words. Which one? (a) PLANET (b) PLANS (c) TRAMPLE (d) SPLINT",
        steps: [
          "PLANT needs P, L, A, N and T.",
          "PLANS has no T, TRAMPLE has no N and SPLINT has no A.",
          "PLANET has all five.",
        ],
        answer: "(a) PLANET",
      },
      selfCheckExample: {
        prompt:
          "The word CLOUD cannot be formed from the letters of one of these words. Which one? (a) CLOUDY (b) COULD (c) CLOSED (d) UNCLOUDED",
        steps: [
          "CLOUD needs C, L, O, U and D.",
          "CLOUDY, COULD and UNCLOUDED each contain all five.",
          "CLOSED has no U.",
        ],
        answer: "(c) CLOSED",
      },
      practiceSet: [
        { prompt: "Can the word HEART be formed from the letters of the word EARTH?", answer: "Yes", method: "They use exactly the same five letters." },
        { prompt: "Can the word FRAME be formed from the letters of the word FARMER?", answer: "Yes", method: "FARMER has F, R, A, M and E." },
        { prompt: "Can the word TIGER be formed from the letters of the word GRITTY?", answer: "No", method: "GRITTY has no E." },
        { prompt: "Which letter of the word BRAIN is missing from the word BARREN?", answer: "I" },
      ],
      pyqExampleId: "94f126f2-0822-469b-9466-21e229087a78",
      traps: [
        {
          title: "Using the given word as the supply",
          body:
            "When the stem says the word is formed from the letters of an alternative, the alternative is the supply. Checking the options against the given word instead answers a different question.",
        },
        {
          title: "Picking a working option in a CANNOT question",
          body:
            "In a CANNOT question, three of the four options do hold the given word. The first option that works is a wrong answer; keep going until you find the one with a letter missing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslralwo-several",
      name: "Checking several words against one supply",
      intuition:
        "Here three words, I, II and III, are each tested against the same given word, and the options list which of them can be formed. Each word is judged on its own, as if the full supply were handed to it fresh.",
      definition:
        "1. Write the given word's letters once, with the count of every repeated letter.\n" +
        "2. For Word I, write what it needs, count by count, and mark it yes or no.\n" +
        "3. Do the same for Word II and Word III, each time with the full supply.\n" +
        "4. Match your yes and no marks to the option.\n" +
        "- **'Using the letters only once'** means one copy of a letter can be used once within a word. It does not mean the three words share the letters between them.\n" +
        "- **Fast route:** test first the word most likely to fail (the one with a double letter or a letter you do not see in the supply). A no for it removes every option that includes it.",
      authoredExample: {
        prompt:
          "Which of these words can be formed from the letters of the word CALCULATION, using each letter only as many times as it appears? Word I: ACTION. Word II: LOCAL. Word III: COLLECT.",
        steps: [
          "CALCULATION: C, A and L twice each; U, T, I, O, N once each. There is no E.",
          "ACTION needs A, C, T, I, O, N once each: yes. LOCAL needs L twice, and there are two: yes.",
          "COLLECT needs an E: no.",
        ],
        answer: "Only Words I and II",
      },
      selfCheckExample: {
        prompt:
          "Which of these words can be formed from the letters of the word INSTRUCTION, using each letter only as many times as it appears? Word I: STATION. Word II: COUNTS. Word III: RUSTIC.",
        steps: [
          "INSTRUCTION: I, N and T twice each; S, R, U, C, O once each. There is no A.",
          "STATION needs an A: no.",
          "COUNTS and RUSTIC use only letters in the supply, each once: yes.",
        ],
        answer: "Only Words II and III",
      },
      practiceSet: [
        {
          prompt: "When a question asks which of three words can be formed from one given word, does each word get the full set of letters, or do the three words share them?",
          answer: "Each word gets the full set on its own.",
        },
        { prompt: "Can the word RANGER be formed from the letters of the word ORANGE?", answer: "No", method: "RANGER needs two Rs and ORANGE has one." },
        { prompt: "Can the word ADDED be formed from the letters of the word DEADLINE?", answer: "No", method: "ADDED needs three Ds and DEADLINE has two." },
        { prompt: "Can the word TOTAL be formed from the letters of the word TOTALITY?", answer: "Yes", method: "TOTALITY has three Ts, and TOTAL needs two." },
      ],
      pyqExampleId: "78c46085-b44a-4c28-a044-83a2920c6cf6",
      traps: [
        {
          title: "Sharing the letters across the three words",
          body:
            "If Word I uses both Ns, Word II still has both Ns to use. Crossing letters off the supply as you go makes later words fail when they can in fact be formed.",
        },
        {
          title: "Stopping at the first word that fails",
          body:
            "One no does not settle the option; the options differ in which of the other words pass. Mark all three words before you look at the options, unless the option list makes one test enough.",
        },
      ],
    },
  ],
};
