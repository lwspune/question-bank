import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_VD_DIFFERENCES_NOTE: SubtopicNote = {
  subtopicName: "Spotting Differences and Types",
  title: "Spotting Differences and Types",
  oneLineDefinition:
    "Counting the differences between two pictures, finding the items that match a reference, and counting how many distinct types a pattern holds.",
  whyItMatters:
    "This page has 16 questions, from 2015 to 2026, 5 of them HARD. Most are numerical answers, so a missed or double-counted detail costs the whole question.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucovd-spot-differences",
      name: "Spot the difference and match a reference",
      intuition:
        "Two near-identical pictures hide small changes: a colour, a missing button, a reversed bow. Your eye jumps to the obvious ones and skips the rest. A fixed sweep, region by region, finds them all.",
      definition:
        "- **Sweep in a fixed order:** top left to bottom right, or object by object (face, clothes, table, background). Finish one region in both pictures before moving on.\n" +
        "- **Kinds of change:** an object added or removed, a colour changed, a shape changed, a direction or facing reversed, a count changed (three stripes become two).\n" +
        "- **One change, one difference:** decide how the question counts. A face with new eyes and a new moustache may be one change or two; follow the wording.\n" +
        "- **Matching a reference:** list every feature of the reference object first (colour bands, tip, ends, markings). An item counts only if it has **all** of them.\n" +
        "- **Colour sets:** check each listed colour is present and that no colour in the picture is missing from the set.",
      table: {
        columns: ["Task", "Method"],
        rows: [
          { cells: ["Count differences", "Region-by-region sweep, tally each"] },
          { cells: ["Count matching items", "List the reference's features, tick each item"] },
          { cells: ["Pick a colour set", "Every colour present, none extra"] },
          { cells: ["Animals or objects shown", "Name each one, then match the list"] },
        ],
      },
      selfCheckExample: {
        prompt: "A reference cup has a red band, a handle on the right and a chipped rim. In a shelf of 12 cups, 7 have a red band, 5 of those have the handle on the right, and 2 of those 5 are chipped. How many match the reference?",
        steps: ["Each feature must hold at once.", "Red band and right handle: 5.", "Of those, chipped: 2."],
        answer: "2 cups",
      },
      practiceSet: [
        { prompt: "Why sweep region by region instead of scanning the whole picture?", answer: "So no region is skipped or counted twice" },
        { prompt: "An object has a feature the reference lacks. Does it match?", answer: "No, it must match feature for feature" },
        { prompt: "A colour set lists five colours and the painting shows a sixth. Is the set right?", answer: "No, a colour in the painting is missing" },
      ],
      pyqExampleId: "e743c340-6426-437a-9ba6-5c4cbf947130",
      traps: [
        {
          title: "The obvious ones first",
          body: "The large changes are found in seconds and stop the search. The small ones (a stripe, a button, a shadow) are what separate correct answers from near misses.",
        },
        {
          title: "Look-alike items",
          body: "In a pile of similar objects some differ in one feature only. Count an item only after checking it against every feature of the reference.",
        },
        {
          title: "Changed direction",
          body: "A bow, a tongue or a pointing hand turned the other way is a difference even though nothing was added or removed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucovd-unique-types",
      name: "Counting distinct types in a pattern",
      intuition:
        "A pattern repeats a few types many times, with near twins mixed in to trap you. Work out what makes two items the same type, then list each new type the first time you meet it.",
      definition:
        "- **Fix the rule first:** what decides the type (outline, inner marks, colour pair, texture)? Does a turned or flipped copy count as the same type or a new one? Read the question.\n" +
        "- **First-sighting list:** go row by row; draw or note each type the first time it appears; for every later item, find its match on the list or add it.\n" +
        "- **Near twins:** a hook, a dot, a crossbar or one extra petal makes a different type. Compare the small parts, not the overall shape.\n" +
        "- **Appears only once:** to count types that occur exactly once, tally each type's count, then pick the ones with tally 1.\n" +
        "- **Ordering rules:** when a question gives rules (bigger means farther, red is behind blue), apply each rule to each pair named.",
      table: {
        columns: ["Question", "Approach"],
        rows: [
          { cells: ["How many types?", "First-sighting list"] },
          { cells: ["How many appear once?", "Tally per type, count the 1s"] },
          { cells: ["Which option has an item not in the image?", "Find each item's exact twin"] },
          { cells: ["Which is closest, by the rules?", "Apply each rule to the pair"] },
        ],
      },
      selfCheckExample: {
        prompt: "A row reads: circle, square, circle with dot, square, circle, triangle, circle with dot. How many types, and how many appear only once?",
        steps: ["Types: circle (2), square (2), circle with dot (2), triangle (1).", "Four types; only the triangle has tally 1."],
        answer: "4 types; 1 appears only once",
      },
      practiceSet: [
        { prompt: "Two motifs differ only in one petal. Same type?", answer: "No, unless the question says to ignore it" },
        { prompt: "What should you decide before counting types?", answer: "Whether turned or flipped copies count as new types" },
        { prompt: "How do you show an option's star is not in the image?", answer: "Find no exact twin of it in the image" },
      ],
      pyqExampleId: "5d8974f9-2de0-480d-af60-94aa467115e4",
      traps: [
        {
          title: "Overall shape fools you",
          body: "Near twins share an outline and differ in a small mark. Compare the details, part by part.",
        },
        {
          title: "Rule changed midway",
          body: "Deciding halfway through that a turned copy is a new type invalidates the count so far. Settle the rule first.",
        },
        {
          title: "Types versus items",
          body: "How many types and how many items are different questions. Answer the one asked.",
        },
      ],
    },
  ],
};
