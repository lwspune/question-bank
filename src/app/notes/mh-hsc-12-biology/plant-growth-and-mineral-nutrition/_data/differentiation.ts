import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PG_DIFFERENTIATION_NOTE: SubtopicNote = {
  subtopicName: "Differentiation, De-differentiation and Re-differentiation",
  title: "Differentiation, Dedifferentiation and Redifferentiation",
  oneLineDefinition:
    "How cells mature and lose the power to divide (differentiation), regain it (dedifferentiation) and mature again (redifferentiation), with development as the whole sequence.",
  whyItMatters:
    "Two questions: the 2024 board paper asked differentiation and redifferentiation, and the exercise asks short notes on both.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpg-differentiation",
      name: "Differentiation, dedifferentiation and redifferentiation",
      intuition:
        "A cell matures and stops dividing. Later the plant needs new dividing cells, so a mature cell wakes up and divides again, and its products then mature into new tissue.",
      definition:
        "- **Differentiation:** permanent change in structure and function of cells derived from apical meristems, leading to maturation; it costs the cell its capacity to divide. Example: parenchyma of hydrophytes developing large air spaces.\n" +
        "- **Dedifferentiation:** a mature cell that had lost the power to divide **regains** it and becomes meristematic. Example: **interfascicular cambium** (from parenchyma between vascular bundles) and **cork cambium** (from the innermost cortex).\n" +
        "- **Redifferentiation:** cells produced by dedifferentiated tissue lose the power to divide again and mature for a specific function. Example: **secondary xylem and secondary phloem** formed from the cambium.\n\n" +
        "**Development** is the ordered sequence of all changes from seed germination to senescence and death: growth, morphogenesis, maturation and senescence.",
      table: {
        columns: ["Process", "Example"],
        rows: [
          { cells: ["Differentiation", "Parenchyma with air spaces in hydrophytes"] },
          { cells: ["Dedifferentiation", "Interfascicular cambium, cork cambium"] },
          { cells: ["Redifferentiation", "Secondary xylem and phloem"], pyqExampleId: "b2e85263-b031-4d0f-a32d-0f0291f7994e" },
        ],
      },
      pyqExampleId: "6c2a18d0-904d-4dc8-857d-886e6306e452",
      selfCheckExample: {
        prompt: "Cork cambium forms from cortical cells, and it then produces cork cells. Name the two processes in order.",
        steps: ["Mature cortex cells regain division: dedifferentiation.", "Their products mature into cork: redifferentiation."],
        answer: "Dedifferentiation, then redifferentiation.",
      },
      practiceSet: [
        { prompt: "What is dedifferentiation?", answer: "A mature cell regaining the capacity to divide" },
        { prompt: "Give an example of redifferentiation.", answer: "Secondary xylem and phloem formed from the cambium" },
      ],
      traps: [
        {
          title: "De regains, re matures again",
          body: "**De**differentiation = a mature cell **regains** division. **Re**differentiation = those new cells **mature again**.",
        },
      ],
    },
  ],
};
