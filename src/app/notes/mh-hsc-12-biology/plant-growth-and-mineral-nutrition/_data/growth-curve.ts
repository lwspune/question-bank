import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PG_GROWTH_CURVE_NOTE: SubtopicNote = {
  subtopicName: "Growth Curve",
  title: "Growth Curve: The Sigmoid Curve and the Grand Period of Growth",
  oneLineDefinition:
    "The S-shaped (sigmoid) growth curve with its lag, log and stationary phases, and the grand period of growth.",
  whyItMatters:
    "Three questions: the 2024 board paper showed the curve and asked to name phases A, B and C; the exercise asks the sigmoid curve with a diagram and the grand period of growth.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpg-sigmoid",
      name: "Sigmoid growth curve",
      intuition:
        "Plot total size against time and you get an S: a slow start, a steep rise, then a flat top as growth levels off.",
      definition:
        "A **growth curve** is a graph of total growth against time. There are three kinds: **linear** (arithmetic growth), **exponential** (geometric growth) and **sigmoid**.\n\n" +
        "The **sigmoid (S-shaped)** curve has three parts matching the three phases of growth:\n" +
        "- **Lag phase:** growth is slow (cell division).\n" +
        "- **Log (exponential) phase:** growth is fastest and reaches its maximum (cell enlargement).\n" +
        "- **Stationary phase:** growth slows and levels off (cell maturation).\n\n" +
        "The total time needed for all three phases is the **grand period of growth**.",
      table: {
        columns: ["Part of curve", "Growth rate", "Phase of growth"],
        rows: [
          { cells: ["Lag", "Slow", "Cell division"] },
          { cells: ["Log (exponential)", "Fastest", "Cell enlargement"], pyqExampleId: "3a8cf1d9-e7cd-404b-8eb1-a9b1fe358722" },
          { cells: ["Stationary", "Slows, levels off", "Cell maturation"] },
          { cells: ["All three together", "Grand period of growth", "Whole life of the organ"], pyqExampleId: "e5261843-cdad-4725-9fd3-5d5316f24517" },
        ],
      },
      pyqExampleId: "a5e50140-b946-4663-b131-0cc7c5b2d57d",
      selfCheckExample: {
        prompt: "On a sigmoid curve, where is the slope steepest, and what is happening to the cells there?",
        steps: ["The steepest part is the middle of the S.", "That is the log phase, when cells enlarge fastest."],
        answer: "In the log phase, during cell enlargement.",
      },
      practiceSet: [
        { prompt: "What is the grand period of growth?", answer: "The total time taken for the lag, log and stationary phases" },
        { prompt: "Name phases A, B and C of a sigmoid curve in order.", answer: "Lag, log, stationary" },
      ],
      traps: [
        {
          title: "Plot total growth for the S",
          body: "The S-shape comes from **total size (or weight) against time**. Label the axes that way when you draw it.",
        },
      ],
    },
  ],
};
