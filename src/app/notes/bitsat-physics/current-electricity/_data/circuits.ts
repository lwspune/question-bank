import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_CE_CIRCUITS_NOTE: SubtopicNote = {
  subtopicName: "Circuits, Cells and Power",
  title: "Circuits, Cells and Power",
  oneLineDefinition:
    "Reducing networks, applying the junction and loop rules, and testing a cell on a potentiometer.",
  whyItMatters:
    "5 questions, 3 of them EASY. Look for a balanced bridge or a shared voltage before writing equations.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpce-bridge",
      name: "Balanced Wheatstone bridge",
      intuition:
        "When the two sides of a bridge divide the voltage in the same ratio, the two middle points are at equal potential. No current flows between them.",
      definition:
        "- Balance: \\(\\dfrac{P}{Q}=\\dfrac{R}{S}\\), with \\(P,Q\\) on one path and \\(R,S\\) on the other.\n" +
        "- Then the middle resistor can be removed or shorted. The answer is the same.\n" +
        "- Redraw the circuit by naming the junctions first.\n" +
        "- What is left is two series pairs in parallel.",
      visualizationSlug: "jee-wheatstone-bridge",
      formula: {
        label: "Balanced bridge between the end points",
        latex: "R_{eq}=\\dfrac{(P+Q)(R+S)}{P+Q+R+S}",
      },
      authoredExample: {
        prompt: "A bridge has \\(P=3\\), \\(Q=6\\), \\(R=4\\), \\(S=8\\,\\Omega\\) and \\(7\\,\\Omega\\) in the middle. Find \\(R_{eq}\\).",
        steps: [
          "\\(\\dfrac36=\\dfrac48\\), balanced, so ignore \\(7\\,\\Omega\\).",
          "\\((3+6)\\parallel(4+8)=9\\parallel12\\).",
        ],
        answer: "\\(\\dfrac{36}{7}\\,\\Omega\\)",
      },
      selfCheckExample: {
        prompt: "Arms \\(6\\) and \\(12\\,\\Omega\\) on one path, \\(3\\) and \\(6\\,\\Omega\\) on the other, \\(9\\,\\Omega\\) between the middle points. Find \\(R_{eq}\\).",
        steps: [
          "Ratios \\(\\dfrac12=\\dfrac12\\).",
          "\\(18\\parallel9\\).",
        ],
        answer: "\\(6\\,\\Omega\\)",
      },
      practiceSet: [
        { prompt: "Is \\(2,4,5,10\\) a balanced bridge (in order \\(P,Q,R,S\\))?", answer: "Yes" },
        { prompt: "Current in the middle arm of a balanced bridge?", answer: "Zero" },
        { prompt: "\\(12\\parallel6\\)?", answer: "\\(4\\,\\Omega\\)" },
        { prompt: "Two \\(8\\,\\Omega\\) paths in parallel?", answer: "\\(4\\,\\Omega\\)" },
      ],
      pyqExampleId: "2b8f5c7e-ae76-4729-a1a1-111a58cad931",
      traps: [
        {
          title: "Counting the middle resistor",
          body: "In a balanced bridge the middle resistor carries no current. Adding it into the sum gives a wrong total.",
        },
        {
          title: "Shape hides the bridge",
          body: "A bridge need not be drawn as a diamond. Name the junctions and check the four arms between the two battery points.",
        },
        {
          title: "Ratio order",
          body: "Compare the two arms from the same end point on both paths. Mixing the ends can make a balanced bridge look unbalanced.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpce-cells",
      name: "Cells, junction rule and power",
      intuition:
        "Every branch between two junctions has the same voltage across it. Find that voltage once, then each branch current follows.",
      definition:
        "- A wire with only a cell fixes the voltage between its ends.\n" +
        "- Branch: voltage across it equals the cell emf combined with \\(IR\\), with sign from the cell's direction.\n" +
        "- Junction rule: current in equals current out.\n" +
        "- Parallel resistors: each has the full voltage, \\(P=\\dfrac{V^2}{R}\\).\n" +
        "- Total power is the sum over resistors.",
      formula: {
        label: "Power with voltage known",
        latex: "P=\\dfrac{V^2}{R}=I^2R=VI",
      },
      authoredExample: {
        prompt: "\\(R\\) and \\(20\\,\\Omega\\) are in parallel across \\(12\\) V. The total power is \\(19.2\\) W. Find \\(R\\).",
        steps: [
          "\\(\\dfrac{144}{20}=7.2\\) W.",
          "\\(\\dfrac{144}{R}=12\\) W.",
        ],
        answer: "\\(12\\,\\Omega\\)",
      },
      selfCheckExample: {
        prompt: "Two outer branches each have a \\(6\\) V cell and a \\(3\\,\\Omega\\) resistor. A middle branch has only a \\(6\\) V cell, facing the opposite way round the loop, so the voltages add. Find the current in the middle branch.",
        steps: [
          "Each outer current \\(=\\dfrac{6+6}{3}=4\\) A.",
          "Junction rule: add them.",
        ],
        answer: "\\(8\\) A",
      },
      practiceSet: [
        { prompt: "\\(24\\) V across \\(8\\,\\Omega\\). Power?", answer: "\\(72\\) W" },
        { prompt: "\\(3\\) A and \\(5\\) A enter a junction. Current leaving?", answer: "\\(8\\) A" },
        { prompt: "Cells of \\(5\\) V and \\(2\\) V opposing. Net emf?", answer: "\\(3\\) V" },
        { prompt: "Same resistor, voltage doubled. Power?", answer: "Four times" },
      ],
      pyqExampleId: "09f22e05-9637-44de-b107-5082920bf21b",
      traps: [
        {
          title: "Which way the cell points",
          body: "Cells that help each other add, cells that oppose subtract. Check the long plate and short plate in the figure.",
        },
        {
          title: "Series formula in a parallel circuit",
          body: "In parallel, find the power of each resistor at the full voltage and add. Do not add the resistances first.",
        },
        {
          title: "Junction current",
          body: "The middle branch carries what the other branches need. Add the currents with their directions, do not assume it is zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpce-potentiometer",
      name: "Potentiometer and internal resistance",
      intuition:
        "At balance no current is drawn through the galvanometer, so the length measures the voltage exactly. With the key open you read the emf, with it closed the terminal voltage.",
      definition:
        "- Voltage on a uniform wire is proportional to length.\n" +
        "- Open key: \\(\\varepsilon\\propto l_1\\).\n" +
        "- Closed key, resistor \\(R\\) across the cell: \\(V\\propto l_2\\).\n" +
        "- \\(V=\\varepsilon\\dfrac{R}{R+r}\\).\n" +
        "- The balance length is shorter when current is drawn.",
      visualizationSlug: "emf-internal-resistance",
      formula: {
        label: "Internal resistance",
        latex: "r=R\\left(\\dfrac{l_1}{l_2}-1\\right)",
      },
      authoredExample: {
        prompt: "A cell balances at \\(60\\) cm. With \\(15\\,\\Omega\\) across it, the balance is at \\(50\\) cm. Find \\(r\\).",
        steps: [
          "\\(\\dfrac{l_1}{l_2}=1.2\\).",
          "\\(r=15\\times0.2\\).",
        ],
        answer: "\\(3\\,\\Omega\\)",
      },
      selfCheckExample: {
        prompt: "A cell balances at \\(75\\) cm open and at \\(60\\) cm with \\(16\\,\\Omega\\) across it. Find \\(r\\).",
        steps: [
          "\\(r=16\\left(\\dfrac{75}{60}-1\\right)\\).",
        ],
        answer: "\\(4\\,\\Omega\\)",
      },
      practiceSet: [
        { prompt: "Which is longer, \\(l_1\\) or \\(l_2\\)?", answer: "\\(l_1\\)" },
        { prompt: "\\(0.8\\) m in cm?", answer: "\\(80\\) cm" },
        { prompt: "\\(l_1=2l_2\\), \\(R=7\\,\\Omega\\). \\(r\\)?", answer: "\\(7\\,\\Omega\\)" },
        { prompt: "Current through the galvanometer at balance?", answer: "Zero" },
      ],
      pyqExampleId: "58a8e851-80ea-41e3-8c26-fa71988d7848",
      traps: [
        {
          title: "Mixed length units",
          body: "One length may be in cm and the other in m. Convert both before dividing.",
        },
        {
          title: "Ratio upside down",
          body: "Use \\(\\dfrac{l_1}{l_2}-1\\) with the open circuit length on top. It must be positive.",
        },
        {
          title: "Emf and terminal voltage",
          body: "With the key open the cell gives no current, so the length gives the emf. With the key closed it gives the smaller terminal voltage.",
        },
      ],
    },
  ],
};
