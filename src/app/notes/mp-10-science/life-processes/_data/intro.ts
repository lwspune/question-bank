import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LP_INTRO_NOTE: SubtopicNote = {
  subtopicName: "What are Life Processes",
  title: "What are Life Processes",
  oneLineDefinition:
    "Life processes are the upkeep jobs a living body keeps doing all the time, even at rest: nutrition, respiration, transportation and excretion.",
  whyItMatters:
    "1 question: a 2-mark \"Define life processes\" in 2024. The definition has two parts that both earn marks: the jobs keep the body maintained, and they go on even when the organism is doing nothing in particular. Add the four examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtslp-upkeep-jobs",
      name: "Life processes as upkeep",
      intuition:
        "A house falls apart if nobody cleans, repairs or brings in supplies. A body is the same, only faster: its parts break down all the time, so it must keep repairing itself, and that repair needs energy and raw materials taken from outside. The jobs that keep this going are the life processes.",
      definition:
        "- **Life processes:** the processes that together do the **maintenance** work of a living organism. They must go on even when it is asleep or doing nothing in particular.\n" +
        "- The upkeep needs **energy**, and the energy comes from food taken in from outside. Taking in food is **nutrition**.\n" +
        "- Food is broken down inside cells to release energy, usually with oxygen. This is **respiration**.\n" +
        "- Food and oxygen must reach every cell, so the body needs **transportation**.\n" +
        "- The chemical reactions leave harmful by-products, which are thrown out by **excretion**.",
      table: {
        columns: ["Life process", "Why the body needs it", "Example from this chapter"],
        rows: [
          { cells: ["Nutrition", "Brings in food as a source of energy and material", "Photosynthesis in a green leaf"] },
          { cells: ["Respiration", "Breaks down food to release energy", "Glucose broken down in the mitochondria"] },
          { cells: ["Transportation", "Carries food, oxygen and wastes to and from every cell", "Blood pumped by the heart, water moving up the xylem"] },
          { cells: ["Excretion", "Removes harmful nitrogen wastes", "Urine made by the kidneys"] },
        ],
      },
      practiceSet: [
        { prompt: "Why must life processes go on even when a person is fast asleep?", answer: "The body keeps breaking down and needs constant upkeep, which needs energy all the time" },
        { prompt: "Which life process brings energy into the body from outside?", answer: "Nutrition" },
        { prompt: "Which life process removes harmful by-products of the body's reactions?", answer: "Excretion" },
      ],
      pyqExampleId: "f6c142a1-7d02-4974-abec-096c2570a4b1",
      traps: [
        {
          title: "Listing without defining",
          body: "\"Define life processes\" is not answered by four names alone. Say first that they are the maintenance jobs that go on all the time, then give nutrition, respiration, transportation and excretion as examples.",
        },
        {
          title: "Life processes only while active",
          body: "The book's point is that they never stop, not even in sleep. An answer that says they happen \"when the body works\" loses the key idea.",
        },
      ],
    },
  ],
};
