import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_PHASES_NOTE: SubtopicNote = {
  subtopicName: "Phases of Growth",
  title: "Phases of Growth: Division, Elongation and Maturation",
  oneLineDefinition:
    "The three phases a meristem cell passes through (formation, enlargement, maturation), the pace of growth in each, and the growth-curve phase each one matches.",
  whyItMatters:
    "2 questions, both from 2026 (23 April Shift II and 26 April Shift I). One asked in which phase growth is fastest (elongation), the other in which it slows to a steady state (maturation). Learn the pace of each phase and both are free marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpg-three-phases",
      name: "The three phases and their pace",
      intuition:
        "Behind a root tip the cells line up like a queue. Near the tip they are small and dividing; a little higher they swell with water and stretch; higher still they stop stretching and turn into xylem, phloem or root hairs. Growth is slow, then fast, then slow again.",
      definition:
        "Meristem cells divide, enlarge and differentiate, so growth has three phases:\n\n" +
        "- **Cell division (formation):** thin-walled, non-vacuolated cells with a prominent nucleus and granular cytoplasm divide by mitosis. One daughter stays meristematic; the other goes on to enlarge. Pace: **slow** (lag phase).\n" +
        "- **Cell enlargement (elongation):** the new cell becomes vacuolated, osmotically active and turgid by taking in water, and grows in length and breadth while new wall material is made. Pace: **accelerated** (exponential or log phase).\n" +
        "- **Cell maturation (differentiation):** the cell specialises and matures in form and function. Pace: **slows down and comes to a steady state** (stationary phase).",
      table: {
        columns: ["Phase", "What the cell does", "Pace of growth", "Curve phase"],
        rows: [
          { cells: ["Cell division", "Divides by mitosis", "Slow", "Lag"] },
          {
            cells: ["Cell elongation", "Absorbs water, turns turgid, enlarges", "Fastest", "Log (exponential)"],
            noteAmber: "26 April 2026 Shift I: the accelerated pace of growth is in cell elongation.",
            pyqExampleId: "40dbe701-823a-4b8e-88a1-993428d0355c",
          },
          { cells: ["Cell maturation", "Specialises for a job", "Slows to steady", "Stationary"] },
        ],
      },
      pyqExampleId: "80575139-bd75-473a-8a17-3dd35c53870d",
      selfCheckExample: {
        prompt: "In a root, the cells just behind the tip are vacuolated and taking up water fast. Which phase are they in, and how fast is growth there?",
        steps: [
          "Vacuoles forming and water uptake making the cell turgid mark the enlargement phase.",
          "Enlargement matches the log phase, when growth is quickest.",
        ],
        answer: "The phase of cell elongation; growth is at its fastest (log phase).",
      },
      practiceSet: [
        { prompt: "Which phase of growth matches the lag phase of the curve?", answer: "The phase of cell division" },
        { prompt: "What makes a cell turgid in the elongation phase?", answer: "Absorption of water into its new vacuoles" },
        { prompt: "Name the phase in which a cell becomes specialised.", answer: "The phase of cell maturation (differentiation)" },
        { prompt: "After a meristem cell divides, what does each daughter do?", answer: "One stays meristematic; the other enlarges and differentiates" },
      ],
      traps: [
        {
          title: "Division is not the fastest phase",
          body: "Division sounds like the busiest step, so a hurried student picks it for the fastest growth. Growth is **slow** during division and **fastest during elongation**, when cells swell with water.",
        },
        {
          title: "Maturation means steady, not zero",
          body: "In maturation the rate **slows and becomes steady**. An option saying the cell keeps dividing in this phase is wrong: it is specialising, not dividing.",
        },
      ],
    },
  ],
};
