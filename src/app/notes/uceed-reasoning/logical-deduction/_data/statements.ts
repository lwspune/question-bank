import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_AL_LD_STATEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Statements and Syllogisms",
  title: "Statements and Syllogisms",
  oneLineDefinition:
    "Deciding which conclusions must follow from given statements, testing rules and claims of truth or lies, and putting steps or categories in order.",
  whyItMatters:
    "This page has 12 questions, from 2015 to 2024, half of them EASY. The trap in every one is accepting a conclusion that could be true instead of one that must be.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucald-syllogisms",
      name: "Syllogisms and Venn diagrams",
      intuition:
        "Draw each statement as circles. A conclusion follows only if it is true in every drawing that fits the statements. If you can draw one picture where it fails, it does not follow.",
      definition:
        "- **All A are B:** circle A inside circle B.\n" +
        "- **Some A are B:** the circles overlap (at least one A is a B). It also means some B are A.\n" +
        "- **No A are B:** the circles are apart.\n" +
        "- **Chains:** All A are B and all B are C give all A are C. Some A are B and all B are C give some A are C.\n" +
        "- **No link, no conclusion:** two groups that are each linked only to a middle group may or may not overlap; nothing follows about them.\n" +
        "- **Venn diagrams for categories:** one set inside another (a kind of), overlapping (some share), apart (none share). A taxonomy runs kingdom, phylum, subphylum, class, order, family, genus, species.",
      table: {
        columns: ["Statement", "Picture", "Follows"],
        rows: [
          { cells: ["All A are B", "A inside B", "Some B are A (if A exists)"] },
          { cells: ["Some A are B", "Overlap", "Some B are A"] },
          { cells: ["No A are B", "Apart", "No B are A"] },
          { cells: ["All A are B, some B are C", "C may miss A", "Nothing about A and C"] },
        ],
      },
      selfCheckExample: {
        prompt: "All cats are pets. Some pets are noisy. Does 'some cats are noisy' follow?",
        steps: ["Draw cats inside pets.", "The noisy pets can sit in the part of pets outside cats.", "One picture where it fails is enough."],
        answer: "No, it does not follow",
      },
      practiceSet: [
        { prompt: "All roses are flowers. Does 'some flowers are roses' follow?", answer: "Yes" },
        { prompt: "No fish are birds. Does 'no birds are fish' follow?", answer: "Yes" },
        { prompt: "Fruit, apple and food: which Venn picture fits?", answer: "Apple inside fruit inside food" },
      ],
      pyqExampleId: "11195043-723f-4e68-9a80-31665f43d792",
      traps: [
        {
          title: "Could is not must",
          body: "A conclusion that is possible in some pictures but not all does not follow. Look for one picture that breaks it.",
        },
        {
          title: "Real-world knowledge",
          body: "Judge only from the statements, even when they are odd or false in real life.",
        },
        {
          title: "Some works both ways",
          body: "Some A are B always gives some B are A. All A are B does not give all B are A.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucald-statements",
      name: "Truth, lies, rules and order of steps",
      intuition:
        "Most statement puzzles are solved by trying each possibility and seeing whether it breaks a rule. Assume one person lies, or one card fails, and follow the consequences until something contradicts.",
      definition:
        "- **Truth and lies:** assume each person in turn is the liar; reject any assumption that makes a second liar or a contradiction.\n" +
        "- **If-then rules:** 'if P then Q' is broken only by P true with Q false. To test it, check cards showing P and cards showing not-Q; others cannot break it.\n" +
        "- **Generalisations:** a trait shared by a group does not make everyone with that trait a member (all doctors know the body; Vijay knows the body; Vijay need not be a doctor).\n" +
        "- **Coded relations:** translate each symbol (child of, wife of) into a family tree before answering.\n" +
        "- **Ordering steps:** find the step that must come first and the one that must come last, then fill the middle by what each step needs before it.",
      table: {
        columns: ["Puzzle", "Method"],
        rows: [
          { cells: ["One liar", "Assume each, look for a second liar"] },
          { cells: ["If P then Q", "Check P cards and not-Q cards"] },
          { cells: ["Coded family", "Draw the tree"] },
          { cells: ["Jumbled steps", "Fix first and last, then fill"] },
        ],
      },
      selfCheckExample: {
        prompt: "Rule: if a card has an even number on one side, it has a red back. Cards show 4, 7, red, blue. Which must you turn over?",
        steps: ["Turn 4: it must have a red back.", "Turn blue: if it has an even number, the rule fails.", "7 and red cannot break the rule."],
        answer: "4 and blue",
      },
      practiceSet: [
        { prompt: "What single case breaks 'if it rains, the road is wet'?", answer: "Rain with a dry road" },
        { prompt: "How do you find the one liar among four?", answer: "Assume each in turn and reject any that needs a second liar" },
        { prompt: "All engineers use maths; Rita uses maths. Is Rita an engineer?", answer: "Not necessarily" },
      ],
      pyqExampleId: "3672b66a-00b0-48c7-8b61-2ef203dd964a",
      traps: [
        {
          title: "Checking the wrong card",
          body: "A card showing the result (Q) cannot break 'if P then Q'. Only P cards and not-Q cards can.",
        },
        {
          title: "Reversing a rule",
          body: "'All doctors know the body' does not mean 'all who know the body are doctors'.",
        },
        {
          title: "Statements about others",
          body: "When one person says another is lying, the two cannot both be truthful. Use these links to find the liar fast.",
        },
      ],
    },
  ],
};
