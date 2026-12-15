import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_EO_USABILITY_NOTE: SubtopicNote = {
  subtopicName: "Product Usability and Form",
  title: "Product Usability and Form",
  oneLineDefinition:
    "What makes a product easy to understand and use, the words designers use for it, and how a product's shape decides whether it works.",
  whyItMatters:
    "This page has 13 questions, from 2018 to 2026, 9 of them MODERATE and 1 HARD. Many ask you to imagine using the object: pouring, stacking, sharpening, typing.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uckeo-usability-terms",
      name: "Usability and design terms",
      intuition:
        "A good product is easy to understand, does its job and fits the hand and habits of the person using it. Design questions name these qualities and ask you to judge layouts and interfaces against them.",
      definition:
        "- **Usability:** how easily people understand and use a product. **Functionality:** what it can do. **Durability:** how long it lasts. **Aesthetics:** how it looks.\n" +
        "- **Standardization:** agreed sizes and specifications, so parts from different makers are interchangeable (bulb holders, screw threads, batteries).\n" +
        "- **Efficient layouts:** put the most used controls nearest the hand or the most used key, so movement is short.\n" +
        "- **Clear interfaces:** read each option exactly; a negative phrase (\"Do not notify\") reverses what checking the box means.\n" +
        "- **Materials:** wood hardness is tested by pressing a steel ball in (Janka test); dense woods like rosewood and teak are hard, pine is soft.\n" +
        "- **Mobius strip:** a strip given a half twist before joining has only one side and one edge.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Usability", "Easy to understand and use"] },
          { cells: ["Functionality", "What it can do"] },
          { cells: ["Standardization", "Common sizes, interchangeable parts"] },
          { cells: ["Ergonomics", "Fit to the human body"] },
          { cells: ["Aesthetics", "How it looks"] },
        ],
      },
      selfCheckExample: {
        prompt: "A settings screen says: \"Do not show me ads\" with a checkbox. You want to see no ads. Do you check it?",
        steps: ["The statement is already negative.", "Checking it turns on \"do not show ads\", which is what you want."],
        answer: "Yes, check it",
      },
      practiceSet: [
        { prompt: "What lets a bulb from one maker fit another maker's holder?", answer: "Standardization" },
        { prompt: "How many sides does a Mobius strip have?", answer: "One" },
        { prompt: "Where should the most used keys be on a layout?", answer: "Closest to the finger's resting or most used key" },
      ],
      pyqExampleId: "cf7ade2d-98bf-47bd-9e1a-f11709e4ddd6",
      traps: [
        {
          title: "Function is not usability",
          body: "A product can do many things (functionality) and still be hard to use. \"Easy to understand\" is usability.",
        },
        {
          title: "Double negatives",
          body: "In preference lists, \"Do not\" phrases reverse the meaning of a tick. Read each one against what you want.",
        },
        {
          title: "Heavy is not hard",
          body: "Wood hardness is about resistance to denting; the densest common woods are usually the hardest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uckeo-form-function",
      name: "Form that fits function",
      intuition:
        "Most form questions ask: imagine using this object. Pour it, stack it, tilt it, close its lid. The shape that keeps working through the whole action is the right one.",
      definition:
        "- **Containers:** liquid rises only to the lowest opening, whether that is the rim or a spout. A spout must sit high and on the side opposite the handle to pour.\n" +
        "- **Stacking:** each item's base must sit inside the rim of the one below, so the rim holds it.\n" +
        "- **Covers and lids:** must slide or drop into place, then lock with a catch so they stay shut.\n" +
        "- **Tilted refills:** when a bottle hangs tilted, the outlet or wick must sit at the new lowest point so the last of the liquid reaches it.\n" +
        "- **Sharpening a prism:** a cone cuts deepest into the middle of each flat face and least at its edges, leaving curved scallops.",
      table: {
        columns: ["Object", "Check"],
        rows: [
          { cells: ["Kettle or jug", "Spout height, spout opposite handle"] },
          { cells: ["Stacking cups", "Base fits inside the rim below"] },
          { cells: ["Battery cover", "Slides in and catches"] },
          { cells: ["Tilted bottle", "Outlet at the lowest point"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mug is 12 cm tall with a crack 7 cm above its base. How high can you fill it?",
        steps: ["Liquid rises only to the lowest opening.", "The crack at 7 cm is lower than the 12 cm rim."],
        answer: "7 cm",
      },
      practiceSet: [
        { prompt: "Where should a kettle's spout be relative to its handle?", answer: "On the opposite side" },
        { prompt: "What must fit where for cups to stack?", answer: "Each base inside the rim below" },
        { prompt: "Where should the wick be in a bottle that hangs tilted?", answer: "At the lowest point when tilted" },
      ],
      pyqExampleId: "c29ac2c4-2cc9-44de-82ab-88f7557c137a",
      traps: [
        {
          title: "Tallest is not largest",
          body: "A tall container with a low opening holds less than its height suggests. Find the lowest opening.",
        },
        {
          title: "Spout beside the handle",
          body: "A spout on the handle side, or too low, makes a kettle unusable however it looks.",
        },
        {
          title: "Upright versus in use",
          body: "Judge a refill or a lid in the position it is used in, not as drawn upright on the page.",
        },
      ],
    },
  ],
};
