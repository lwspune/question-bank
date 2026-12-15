import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_TY_COUNTING_NOTE: SubtopicNote = {
  subtopicName: "Counting Fonts and Type Units",
  title: "Counting Fonts and Type Units",
  oneLineDefinition:
    "Counting how many different fonts a set of words uses, and converting between the units type is measured in: points, picas, inches, millimetres and pixels.",
  whyItMatters:
    "This page has 8 questions, from 2015 to 2025, 5 of them HARD. Count-the-fonts questions are numerical answers with no options to check against, so a careful, repeatable sorting method is the only way to be sure.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucoty-counting-fonts",
      name: "Counting the fonts in a set of words",
      intuition:
        "A count-the-fonts question shows words in many sizes, colours and weights. Size and colour never make a new font; the shapes of the letters do. Sort the words into piles by letter design and count the piles.",
      definition:
        "- **Ignore:** size, colour, and position on the page. Read the question for **weight**: often bold and regular of one design are told to count as one font.\n" +
        "- **Sort by:** serif or sans-serif; stroke contrast; the shapes of tell-tale letters: **a** (one storey or two), **g** (one storey or two), **e** (level or slanted bar), **R** (straight or curved leg), **t** and **y**.\n" +
        "- **Method:** take the first word as pile 1. For each next word, compare its tell-tale letters with every pile; if none matches, start a new pile. Count the piles at the end.\n" +
        "- **Words with no shared letters:** compare general construction (terminals, contrast, width, the shape of curves) instead.\n" +
        "- **Sentences:** mark where the letter shapes change along the sentence, then check whether two marked parts share one typeface.",
      table: {
        columns: ["Tell-tale letter", "Variants"],
        rows: [
          { cells: ["a", "Two storeys (a) or one storey (round)"] },
          { cells: ["g", "Two storeys (with loop) or one storey"] },
          { cells: ["e", "Level or slanted crossbar"] },
          { cells: ["R", "Straight or curved leg"] },
          { cells: ["Terminals", "Flat, angled, round or ball"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Five words: 'map' in a two-storey a, sans-serif; 'Cat' in a one-storey a, sans-serif; 'BAG' in bold sans with a two-storey a and the same terminals as 'map'; 'tea' in a serif; 'ago' with a one-storey a matching 'Cat'. Bold and regular count as one. How many fonts?",
        steps: [
          "Pile 1: map and BAG (same design, BAG is bold).",
          "Pile 2: Cat and ago (one-storey a).",
          "Pile 3: tea (serif).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Does a larger size of the same design count as a new font?", answer: "No" },
        { prompt: "Name two letters whose shapes best tell fonts apart.", answer: "a and g (one or two storeys)" },
        { prompt: "If the question says bold and normal of one font count once, how do you treat a bold word?", answer: "Put it in the pile of its regular design" },
      ],
      pyqExampleId: "dd0fdf8c-2a38-482d-ae12-a0fc38ccf476",
      traps: [
        {
          title: "Size is not a font",
          body: "A word set large in the same design belongs to the same pile. Shrink it in your mind and compare letter shapes.",
        },
        {
          title: "Read the weight rule",
          body: "Some questions count bold and regular separately, others together. The count changes, so read the rule first.",
        },
        {
          title: "Two styles of one sentence",
          body: "A phrase in a different colour or size may still share the typeface of its neighbours. Mark changes in letter shape, not in look.",
        },
        {
          title: "Check every pile",
          body: "Compare each new word with all the piles so far, not just the last one, or you will split one font into two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ucoty-type-units",
      name: "Type measurement units",
      intuition:
        "Type is measured in its own units. Turn everything into one unit, pixels or points, and add.",
      definition:
        "- **Point** (pt): the unit of type size. **72 points = 1 inch.**\n" +
        "- **Pica:** 12 points; **6 picas = 1 inch.** Used for column widths.\n" +
        "- **Inch** = 25.4 mm (often rounded to 25 mm in questions).\n" +
        "- **Pixel** (px) on screens: CSS fixes **96 px = 1 inch**, so 1 pica = 16 px and 1 point = 4/3 px.\n" +
        "- A question may give its own conversions; always use the ones it states.",
      formula: {
        label: "Type units",
        latex: "1\\text{ in} = 6\\text{ pica} = 72\\text{ pt} = 96\\text{ px}",
      },
      authoredExample: {
        prompt: "Using 1 inch = 6 picas = 72 points = 96 pixels, what is 12 points + 1 pica + half an inch, in pixels?",
        steps: [
          "1 point = 96/72 = 4/3 px, so 12 points = 16 px.",
          "1 pica = 96/6 = 16 px.",
          "Half an inch = 48 px.",
          "Total = 16 + 16 + 48 = 80 px.",
        ],
        answer: "80 pixels",
      },
      selfCheckExample: {
        prompt: "How many points are there in 3 picas?",
        steps: ["1 pica = 12 points, so 3 picas = 36 points."],
        answer: "36 points",
      },
      practiceSet: [
        { prompt: "How many points make an inch?", answer: "72" },
        { prompt: "How many pixels is one pica, at 96 px per inch?", answer: "16" },
        { prompt: "Convert 2 inches to picas.", answer: "12 picas" },
      ],
      pyqExampleId: "7f15ca21-a323-47e5-9541-91cebc402098",
      traps: [
        {
          title: "Use the question's numbers",
          body: "If the question says 1 inch = 25 mm, use 25, not the true 25.4. The key is built on the given values.",
        },
        {
          title: "Point is not pixel",
          body: "A point is 1/72 inch; a screen pixel is 1/96 inch. Mixing them gives an answer a third too small or too large.",
        },
      ],
    },
  ],
};
