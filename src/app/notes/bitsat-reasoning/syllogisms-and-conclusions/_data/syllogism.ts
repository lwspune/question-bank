import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_SY_SYLLOGISM_NOTE: SubtopicNote = {
  subtopicName: "Syllogisms and Venn Diagrams",
  title: "Syllogisms and Venn Diagrams",
  oneLineDefinition:
    "Showing classes as circles to test conclusions and pick diagrams.",
  whyItMatters:
    "5 questions, 4 of them EASY. Draw the circles in every possible way before you accept a conclusion.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrsy-circles",
      name: "All, some and no",
      intuition:
        "Each statement fixes how two circles sit. A conclusion follows only if it holds in every drawing that obeys the statements.",
      definition:
        "- **All A are B**: circle A is inside circle B.\n" +
        "- **Some A are B**: the circles overlap.\n" +
        "- **No A is B**: the circles are apart.\n" +
        "- **Turning round**: \"all A are B\" gives \"some B are A\". \"No A is B\" gives \"no B is A\".\n" +
        "- **Some ... not**: if some of B lies in C's outside, \"some B are not C\".",
      visualizationSlug: "imat-syllogism-venn",
      formula: {
        label: "Chain with no",
        latex: "\\text{All }A\\text{ are }B,\\ \\text{no }B\\text{ is }C\\Rightarrow\\text{no }A\\text{ is }C",
      },
      authoredExample: {
        prompt: "Statements: All pens are tools. No tool is a toy. Conclusions: I. No pen is a toy. II. Some tools are pens. Which follow?",
        steps: [
          "Pens lie inside tools, tools and toys are apart: I holds.",
          "Turning \"all pens are tools\" gives II.",
        ],
        answer: "Both I and II",
      },
      selfCheckExample: {
        prompt: "Statements: All roses are flowers. Some flowers are red. Conclusion: Some roses are red. Does it follow?",
        steps: [
          "The red part of flowers may lie away from roses.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "All A are B. Some B are A?", answer: "Follows" },
        { prompt: "Some A are B. All B are A?", answer: "Does not follow" },
        { prompt: "No A is B. No B is A?", answer: "Follows" },
        { prompt: "Some A are B. No B is C. Some A are not C?", answer: "Follows" },
      ],
      pyqExampleId: "b70e3038-8e09-407f-8543-5f250f129f50",
      traps: [
        {
          title: "Using world knowledge",
          body: "Facts about real apples or keys do not count. Use only the statements, however odd they sound.",
        },
        {
          title: "Some taken as all",
          body: "\"Some red things are sweet\" does not tell you which red things. A chain through \"some\" often gives nothing.",
        },
        {
          title: "Contradicting a no",
          body: "A conclusion that says some A are B is false when the statements say no A is B. Read all the conclusions against every statement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bitrsy-diagrams",
      name: "Diagrams of classes",
      intuition:
        "Check each pair of classes: is one inside the other, do they overlap, or are they apart? The diagram must show all three answers.",
      definition:
        "- **Inside**: every member of one is a member of the other.\n" +
        "- **Apart**: no member in common.\n" +
        "- **Overlap**: some in common, some not.\n" +
        "- **Numbered regions**: a region's number belongs to the shapes that contain it.\n" +
        "- **\"Not\" a class**: stay outside that shape.",
      visualizationSlug: "sets-venn-three",
      table: {
        columns: ["Classes","Picture"],
        rows: [
          { cells: ["Fruit, Mango, Table","mango inside fruit, table apart"] },
          { cells: ["Women, Mothers, Doctors","mothers inside women, doctors overlapping both"] },
          { cells: ["City, State, Country","three circles one inside the other"] },
          { cells: ["Teachers, Men, Singers","three circles all overlapping"] },
          { cells: ["Food, Rice, Wheat","two separate circles inside a bigger one"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which picture fits Metals, Iron and Water?",
        steps: [
          "Iron is a metal.",
          "Water is not a metal.",
        ],
        answer: "Iron inside Metals, Water apart",
      },
      practiceSet: [
        { prompt: "Picture for Birds, Parrots, Animals?", answer: "nested: parrot in bird in animal" },
        { prompt: "Picture for Doctors, Singers, Men?", answer: "all three overlap" },
        { prompt: "Picture for Pens, Pencils, Stationery?", answer: "two apart inside one" },
        { prompt: "Picture for Girls, Students, Chairs?", answer: "two overlap, chair apart" },
      ],
      pyqExampleId: "b32978fa-c4e5-49c1-86bf-4b2af63b125c",
      traps: [
        {
          title: "Circles touching each other",
          body: "Two classes with no common member must be apart, not overlapping. Check this before the outer circle.",
        },
        {
          title: "Looking at one pair only",
          body: "A choice can show one pair correctly and another wrongly. With three classes, check all three pairs.",
        },
        {
          title: "Region left out or included",
          body: "In a numbered diagram, \"but not\" means outside that shape. Point to the region and check every shape around it.",
        },
      ],
    },
  ],
};
