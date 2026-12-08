import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GE_WORLD_NOTE: SubtopicNote = {
  subtopicName: "The World and Maps",
  title: "The World and Maps",
  oneLineDefinition:
    "The world has seven continents and five oceans, each ranked by size; a map shows them using distance, direction and symbols.",
  whyItMatters:
    "Eight questions are here: three EASY and five MODERATE. Five ask for a largest, smallest or deepest (continent, ocean, lake or river) and three are about maps and the world (the science of map-making, a border line and the top coffee grower).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6gewo-continents",
      name: "Continents, oceans, rivers and lakes",
      intuition:
        "Most questions here ask for the biggest or smallest of something. Learn each list in order of size and the answer is the first or last item.",
      definition:
        "- Oceans from largest: **Pacific** (also the deepest), **Atlantic**, **Indian**, **Southern**, **Arctic** (smallest).\n" +
        "- The **Nile** (Africa) is the longest river; the **Amazon** (South America) carries the most water.\n" +
        "- **Lake Baikal** (Russia) is the deepest lake; the **Caspian Sea** is the largest lake by area; **Lake Superior** is the largest freshwater lake by area.",
      table: {
        columns: ["Continent", "Size rank"],
        rows: [
          { cells: ["Asia", "1, largest in area and people"] },
          { cells: ["Africa", "2"] },
          { cells: ["North America", "3"] },
          { cells: ["South America", "4"] },
          { cells: ["Antarctica", "5, covered in ice"] },
          { cells: ["Europe", "6"] },
          { cells: ["Australia", "7, smallest"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which continent is almost all covered in ice?",
        steps: ["It is around the South Pole."],
        answer: "Antarctica",
      },
      practiceSet: [
        { prompt: "Which is the smallest ocean?", answer: "The Arctic Ocean" },
        { prompt: "Which is the second largest continent?", answer: "Africa" },
        { prompt: "Which is the largest lake in the world by area?", answer: "The Caspian Sea" },
        { prompt: "Which river carries the most water?", answer: "The Amazon" },
      ],
      pyqExampleId: "81c4486b-de5d-40a2-bc6d-555ad7e722b7",
      traps: [
        {
          title: "Largest by what?",
          body: "Largest can mean longest, widest, deepest or holding the most water. Read the measure the question uses.",
        },
        {
          title: "Deepest and largest lake",
          body: "The lake that is deepest is not the one that covers the most area. Keep the two lists apart.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6gewo-maps",
      name: "Maps and borders",
      intuition:
        "A map is a drawing of the Earth on a flat sheet. To read one you need three things: how far (the scale), which way (direction) and what each mark means (symbols).",
      definition:
        "- **Cartography** is the science of drawing maps.\n" +
        "- A map has three parts: **distance** (shown by a scale), **direction** (north is usually at the top) and **symbols** (marks for roads, rivers, buildings).\n" +
        "- A **globe** is a small model of the Earth; a map can show the whole world or one town.",
      table: {
        columns: ["Border line", "Between"],
        rows: [
          { cells: ["Radcliffe Line", "India and Pakistan (1947)"] },
          { cells: ["McMahon Line", "India and China"] },
          { cells: ["Durand Line", "Pakistan and Afghanistan"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does the scale on a map show?",
        steps: ["It tells how far one place is from another."],
        answer: "Distance",
      },
      practiceSet: [
        { prompt: "The McMahon Line is the border between India and which country?", answer: "China" },
        { prompt: "The Durand Line lies between which two countries?", answer: "Pakistan and Afghanistan" },
        { prompt: "Name the three parts of a map.", answer: "Distance, direction and symbols" },
        { prompt: "Which direction is usually at the top of a map?", answer: "North" },
      ],
      pyqExampleId: "b521bb1c-f3bf-463e-a825-bd43993e682d",
      traps: [
        {
          title: "-graphy and -logy",
          body: "Geography describes the Earth; geology studies its rocks. Cartography is only the drawing of maps.",
        },
        {
          title: "Border lines by country",
          body: "Each line is named after a British officer. Learn the two countries each one divides, not just the name.",
        },
      ],
    },
  ],
};
