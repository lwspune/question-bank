import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_EO_HOUSEHOLD_NOTE: SubtopicNote = {
  subtopicName: "Household Science and Systems",
  title: "Household Science and Systems",
  oneLineDefinition:
    "The science inside ordinary things: circuits, threads, cookers, toilets, waste bins and irrigation, plus sound, vehicle motion and growth rings.",
  whyItMatters:
    "This page has 13 questions, from 2016 to 2026, 6 of them EASY. They reward having noticed how things work at home and outdoors.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uckeo-household",
      name: "How household things work",
      intuition:
        "Most household questions have one physical reason behind them: copper carries heat, threads turn one way, cells add up in series. Learn the reason and the object explains itself.",
      definition:
        "- **Cells and bulbs:** cells in series add their voltages (brighter bulb); cells in parallel give the same voltage as one cell but last longer.\n" +
        "- **Threads:** standard right-hand threads tighten clockwise and loosen anticlockwise.\n" +
        "- **Cookware:** copper conducts heat far better than steel, so a copper base spreads the flame's heat evenly; steel inside is safe for food.\n" +
        "- **Toilet trap:** the bent pipe below the bowl holds water as a seal against sewer gases.\n" +
        "- **Waste bins:** organic (leaves, food), recyclable (paper, plastic, metal), hazardous or toxic (chemicals, batteries), and others.\n" +
        "- **Hill drip irrigation:** spring water runs downhill by gravity through bamboo pipes, getting narrower and dripping near the plants.\n" +
        "- **Early toasters:** bread leaned against wire racks beside a heating element and was turned by hand.",
      table: {
        columns: ["Object", "Principle"],
        rows: [
          { cells: ["Cells in series", "Voltages add"] },
          { cells: ["Bottle cap", "Clockwise to tighten"] },
          { cells: ["Copper-bottom pan", "Spreads heat evenly"] },
          { cells: ["Toilet water", "Seal against sewer gas"] },
          { cells: ["Bamboo drip line", "Gravity flow from a hill spring"] },
        ],
      },
      selfCheckExample: {
        prompt: "Three identical cells power one bulb. In which arrangement is the bulb brightest: all in series, all in parallel, or one cell alone?",
        steps: ["Series adds voltages: three times one cell.", "Parallel gives one cell's voltage."],
        answer: "All in series",
      },
      practiceSet: [
        { prompt: "Which way do you turn to loosen a standard nut?", answer: "Anticlockwise" },
        { prompt: "Why is copper used under a steel pan?", answer: "It conducts heat well and spreads it evenly" },
        { prompt: "Which bin takes old batteries?", answer: "Hazardous (toxic) waste" },
      ],
      pyqExampleId: "67392f0c-0839-4403-b8ce-c9d381072f53",
      traps: [
        {
          title: "Parallel is not brighter",
          body: "Two cells in parallel give the same voltage as one, so the bulb is no brighter; they only last longer.",
        },
        {
          title: "Toilet water is not for flushing",
          body: "The water left standing in the bowl is a seal against smells and gases, not the flushing supply.",
        },
        {
          title: "Clockwise depends on the view",
          body: "Clockwise to tighten is judged looking at the cap or nut from the side you turn it, not from behind.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uckeo-sound-motion",
      name: "Sound, motion and growth",
      intuition:
        "A few outdoor and concert-hall questions test observation: how a drum's pitch changes, how a plane lands, what a tree's rings record.",
      definition:
        "- **Pitch:** faster vibration means higher pitch. A tighter drum skin, a shorter string or a shorter air column sounds higher.\n" +
        "- **Bottles:** blowing across a bottle sounds the air column; more water means a shorter column and a higher note. Tapping it sounds the glass and water, which goes the other way.\n" +
        "- **Halls:** in smaller halls, reflections from nearby walls and ceiling reach listeners quickly and make the sound full.\n" +
        "- **Landing:** a plane raises its nose just before touchdown, so the main (rear) wheels touch first and the nose wheel follows.\n" +
        "- **Tree rings:** one ring per year; a wide ring is a good growing year, a band of narrow rings is a hard period (drought, crowding).",
      table: {
        columns: ["Change", "Effect on pitch"],
        rows: [
          { cells: ["Tighten a drum skin", "Higher"] },
          { cells: ["Shorten a string", "Higher"] },
          { cells: ["Add water, then blow across", "Higher"] },
          { cells: ["Add water, then tap", "Lower"] },
        ],
      },
      selfCheckExample: {
        prompt: "A tree section shows wide rings, then 4 very narrow ones, then wide rings again near the bark. What does that suggest?",
        steps: ["Each ring is one year.", "Narrow rings mean poor growth for those years."],
        answer: "About four hard years in the middle of its life",
      },
      practiceSet: [
        { prompt: "Which wheels of a plane touch the runway first?", answer: "The main rear wheels" },
        { prompt: "What happens to a drum's pitch when the skin is loosened?", answer: "It falls" },
        { prompt: "What does one ring of a tree stand for?", answer: "One year of growth" },
      ],
      pyqExampleId: "adf5d91f-070c-4e6a-90a5-ca638455a252",
      traps: [
        {
          title: "Blow versus tap",
          body: "Blowing sounds the air, tapping sounds the bottle and water. Adding water raises one and lowers the other.",
        },
        {
          title: "Nose first is a crash",
          body: "A plane that touches down on its nose wheel first is not landing smoothly.",
        },
        {
          title: "Rings are years",
          body: "Two trees of the same age have the same number of rings; their widths, not their count, show how well each grew.",
        },
      ],
    },
  ],
};
