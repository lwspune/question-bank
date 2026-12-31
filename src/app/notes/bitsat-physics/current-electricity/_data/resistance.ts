import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_CE_RESISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Resistance and Resistivity",
  title: "Resistance and Resistivity",
  oneLineDefinition:
    "How shape and temperature change resistance.",
  whyItMatters:
    "2 questions, 2 of them EASY. Keep the volume fixed when a wire is stretched.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpce-stretch",
      name: "Stretching a wire and resistivity with temperature",
      intuition:
        "Stretching makes a wire longer and thinner at once, so resistance rises fast. Temperature changes resistivity itself, in opposite ways for metals and semiconductors.",
      definition:
        "- \\(R=\\dfrac{\\rho l}{A}\\) and volume \\(Al\\) stays fixed on stretching.\n" +
        "- So \\(R\\propto l^2\\) and \\(R\\propto\\dfrac{1}{d^4}\\).\n" +
        "- Small change: \\(\\dfrac{\\Delta R}{R}=2\\dfrac{\\Delta l}{l}=-4\\dfrac{\\Delta d}{d}\\).\n" +
        "- Metals: \\(\\rho\\) rises with temperature.\n" +
        "- Semiconductors: \\(\\rho\\) falls steeply, roughly exponentially, because more carriers are freed.",
      visualizationSlug: "resistance-wire-geometry",
      formula: {
        label: "Stretched wire of fixed volume",
        latex: "R=\\dfrac{\\rho V}{A^2}\\propto\\dfrac{1}{d^4}",
      },
      authoredExample: {
        prompt: "A wire is stretched until its diameter falls by \\(2\\%\\). By what percent does \\(R\\) rise?",
        steps: [
          "\\(\\dfrac{\\Delta R}{R}=-4\\dfrac{\\Delta d}{d}\\).",
          "\\(=4\\times2\\%\\).",
        ],
        answer: "\\(8\\%\\)",
      },
      selfCheckExample: {
        prompt: "A wire is stretched to three times its length. How does \\(R\\) change?",
        steps: [
          "\\(R\\propto l^2\\).",
        ],
        answer: "It becomes \\(9R\\)",
      },
      practiceSet: [
        { prompt: "Length up by \\(0.5\\%\\) (stretched). \\(R\\)?", answer: "up \\(1\\%\\)" },
        { prompt: "Diameter halved by stretching. \\(R\\)?", answer: "\\(16R\\)" },
        { prompt: "Metal heated: \\(\\rho\\)?", answer: "Rises" },
        { prompt: "Semiconductor heated: \\(\\rho\\)?", answer: "Falls" },
      ],
      pyqExampleId: "0deb51d7-23ee-48b6-9c48-991ba8b9aedd",
      traps: [
        {
          title: "Diameter counts four times",
          body: "\\(A\\propto d^2\\) and \\(l\\) also changes, so the factor is \\(4\\) for diameter. Using \\(1\\) or \\(2\\) gives a smaller wrong value.",
        },
        {
          title: "Cutting is not stretching",
          body: "If a wire is only cut, its area stays the same. The fixed volume rule is for stretching.",
        },
        {
          title: "Metal curve for a semiconductor",
          body: "A semiconductor's resistivity falls with temperature. A rising curve belongs to a metal.",
        },
      ],
    },
  ],
};
