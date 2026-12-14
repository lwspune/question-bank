import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LP_INTRO_NOTE: SubtopicNote = {
  subtopicName: "What are Life Processes",
  title: "What are Life Processes",
  oneLineDefinition:
    "Life processes are the maintenance jobs every living body does all the time, even at rest: nutrition, respiration, transportation and excretion.",
  whyItMatters:
    "4 questions, all from the NCERT in-text questions. They set up the rest of the chapter: how we decide something is alive, why a large body cannot rely on diffusion alone, and which processes keep a body running.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctslp-life-processes",
      name: "Life processes",
      intuition:
        "A sleeping dog is not doing anything you can see, yet it is alive: it breathes, its heart pumps, its cells repair themselves. Keeping that order going needs energy and raw materials from outside, and that is what life processes do.",
      definition:
        "- Living things show **movement at the molecular level**, even when they seem still. Without it, a body would break down.\n" +
        "- **Life processes** are the processes that together perform this **maintenance job**: **nutrition, respiration, transportation and excretion**.\n" +
        "- Organisms take in **outside raw materials**, mostly carbon-based food, for **energy** and to **build** their bodies.\n" +
        "- In a **multicellular** organism most cells are far from the surface, so **diffusion is too slow** to supply oxygen to all of them. Specialised tissues (lungs, blood and heart) do the job instead.",
      table: {
        columns: ["Life process", "What it does"],
        rows: [
          { cells: ["Nutrition", "Brings in food from outside for energy and body-building"] },
          { cells: ["Respiration", "Takes in oxygen and breaks down food to release energy"] },
          { cells: ["Transportation", "Carries food, oxygen and wastes around the body"] },
          { cells: ["Excretion", "Removes harmful waste products of these reactions"] },
        ],
      },
      practiceSet: [
        { prompt: "What criteria do we use to decide whether something is alive?", answer: "Movement at the molecular level, as in growth, breathing and repair" },
        { prompt: "Why is diffusion insufficient to meet the oxygen needs of humans?", answer: "Most cells are far from the surface, and diffusion is too slow to reach them all" },
        { prompt: "What are outside raw materials used for by an organism?", answer: "For energy, and for growth and repair of the body" },
      ],
      pyqExampleId: "9635b365-0415-4162-b491-83e4762a7b4f",
      traps: [
        {
          title: "Using visible movement as the test",
          body: "Plants and sleeping animals show little visible movement. The test is molecular movement: life processes going on inside.",
        },
        {
          title: "Leaving one process out",
          body: "Four maintenance processes are named: nutrition, respiration, transportation and excretion.",
        },
      ],
    },
  ],
};
