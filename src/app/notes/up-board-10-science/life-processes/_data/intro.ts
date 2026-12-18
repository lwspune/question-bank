import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LP_INTRO_NOTE: SubtopicNote = {
  subtopicName: "What are Life Processes",
  title: "What are Life Processes",
  oneLineDefinition:
    "Life processes are the jobs every living thing does to stay alive: nutrition, respiration, transportation and excretion, plus responding to its surroundings.",
  whyItMatters:
    "1 question: a six-pair match-the-columns (2026) that ties a word from each part of the chapter to its partner, such as pseudopodia with Amoeba and kidney with excretion. It is a quick check that you know one key fact from every page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utslp-life-processes",
      name: "The life processes",
      intuition:
        "A living body is always being repaired and always running, even in sleep. That needs energy from food, oxygen to release it, a delivery system to carry things around and a way to throw out waste. Each of these is a life process.",
      definition:
        "- **Life processes:** the processes that together keep an organism alive and maintain its body.\n" +
        "- Movement at the molecular level goes on inside cells all the time, so even a still organism is alive.\n" +
        "- Energy comes from food (nutrition), is released using oxygen (respiration), materials are carried around (transportation) and harmful wastes are removed (excretion). Living things also **respond to stimuli**: the leaves of the touch-me-not plant fold when touched.",
      table: {
        columns: ["Life process", "What it does", "One key word"],
        rows: [
          { cells: ["Nutrition", "Takes in food for energy and body-building", "Chlorophyll (plants), pseudopodia (Amoeba), gastric glands (stomach)"] },
          { cells: ["Respiration", "Breaks down food to release energy", "ATP, the energy currency"] },
          { cells: ["Transportation", "Carries food, oxygen and wastes around the body", "Heart, xylem, phloem"] },
          { cells: ["Excretion", "Removes harmful nitrogenous wastes", "Kidney"] },
          { cells: ["Response", "Reacts to a stimulus", "Touch-me-not plant"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the four main life processes.", answer: "Nutrition, respiration, transportation, excretion" },
        { prompt: "With what does Amoeba take in food?", answer: "Pseudopodia" },
        { prompt: "What does the folding of touch-me-not leaves show?", answer: "Response to a stimulus (touch)" },
      ],
      pyqExampleId: "a05c2602-f8a1-4e8d-aac8-4643c86a253d",
      traps: [
        {
          title: "Matching by guesswork",
          body: "In a match-the-columns, settle the pairs you are sure of first (kidney with excretion, ATP with energy currency); the last pair is then fixed.",
        },
        {
          title: "Pseudopodia with the wrong organism",
          body: "Pseudopodia belong to Amoeba, which uses them to engulf food. Paramecium uses cilia.",
        },
      ],
    },
  ],
};
