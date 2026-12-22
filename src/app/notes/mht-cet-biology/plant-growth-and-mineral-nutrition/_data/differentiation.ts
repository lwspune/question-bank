import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_DIFFERENTIATION_NOTE: SubtopicNote = {
  subtopicName: "Differentiation, De-differentiation and Re-differentiation",
  title: "Differentiation, Dedifferentiation and Redifferentiation",
  oneLineDefinition:
    "How cells mature and lose the power to divide (differentiation), regain it (dedifferentiation), and lose it again as they specialise (redifferentiation), with the book's examples.",
  whyItMatters:
    "3 questions, all from 2026: a three-pair match of process to example (22 April Shift I), an assertion and reason on redifferentiation (23 April Shift II) and the process behind air spaces in hydrophyte parenchyma (10 May Shift I). The examples are the marks: aerenchyma, cork cambium, secondary xylem.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpg-diff-cycle",
      name: "The three processes and their examples",
      intuition:
        "A cortex cell is a finished, working cell that no longer divides. If the stem must thicken, it can wake up and divide again, becoming cork cambium. The new cells it cuts off then settle down for good as cork or secondary tissue. Settle, wake, settle again: that is the whole page.",
      definition:
        "- **Differentiation:** maturation of cells formed by the apical meristems of root and shoot. A permanent change in structure and function, at the cost of the capacity to divide. Example: **parenchyma in hydrophytes develops large schizogenous air spaces** (aerenchyma) for buoyancy, support and aeration.\n" +
        "- **Dedifferentiation:** a living differentiated cell that had stopped dividing **regains the power to divide** and becomes meristematic. Examples: **interfascicular cambium** (from parenchyma between vascular bundles) and **cork cambium** (from the innermost layer of the cortex).\n" +
        "- **Redifferentiation:** cells produced by the dedifferentiated tissue **once again lose the power to divide** and mature for a specific job. Examples: **secondary xylem and secondary phloem** formed from the cambium.",
      table: {
        columns: ["Process", "Power to divide", "Book example"],
        rows: [
          {
            cells: ["Differentiation", "Lost as the cell matures", "Aerenchyma (schizogenous spaces) in hydrophytes"],
            noteAmber: "10 May 2026 Shift I: the large schizogenous spaces of hydrophyte parenchyma come from differentiation.",
            pyqExampleId: "a734605c-47ab-465e-a81b-200f734ba973",
          },
          { cells: ["Dedifferentiation", "Regained by a permanent cell", "Interfascicular cambium; cork cambium"] },
          {
            cells: ["Redifferentiation", "Lost again", "Secondary xylem and secondary phloem"],
            noteAmber: "23 April 2026 Shift II: cells from dedifferentiated tissue do not always stay meristematic; they redifferentiate.",
            pyqExampleId: "3c318060-1132-4f49-875a-c519eaab1ec6",
          },
        ],
      },
      pyqExampleId: "3709b77e-3b19-4be8-8782-1244629fb9c5",
      selfCheckExample: {
        prompt: "Parenchyma cells between two vascular bundles of a dicot stem start dividing again and form a strip of cambium. Name the process and the tissue formed.",
        steps: [
          "Mature parenchyma had stopped dividing; regaining division is dedifferentiation.",
          "The strip between the bundles is the interfascicular cambium.",
        ],
        answer: "Dedifferentiation; interfascicular cambium.",
      },
      practiceSet: [
        { prompt: "From which layer does cork cambium arise by dedifferentiation?", answer: "The innermost layer of the cortex" },
        { prompt: "Secondary phloem formed from cambium is an example of which process?", answer: "Redifferentiation" },
        { prompt: "What does a cell give up when it differentiates?", answer: "Its capacity to divide and redivide" },
        { prompt: "Give one use of the large air spaces in hydrophyte parenchyma.", answer: "Buoyancy (also mechanical support and aeration)" },
      ],
      traps: [
        {
          title: "Cambium is dedifferentiation; what it makes is redifferentiation",
          body: "Students match **secondary xylem** to dedifferentiation because it comes from cambium. The **cambium itself** arises by dedifferentiation; the **secondary xylem and phloem it cuts off** arise by **redifferentiation**.",
        },
        {
          title: "Dedifferentiated cells do not stay meristematic for ever",
          body: "A reason saying cells formed from dedifferentiated tissue **always** remain meristematic is **false**: those cells redifferentiate and stop dividing.",
        },
      ],
    },
  ],
};
