import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_EV_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Evolution",
  title: "Mechanism of Evolution",
  oneLineDefinition:
    "Hugo de Vries held that large sudden mutations (saltation) cause new species, unlike Darwin's small directional variations; population genetics later added chance change, the founder effect among them.",
  whyItMatters:
    "2 questions, both one-mark: an MCQ on the founder effect (2024) and a blank on saltation, the name for a single-step large mutation (2025). Learn the exact words.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabev-saltation",
      name: "De Vries's mutations and saltation",
      intuition:
        "Darwin pictured evolution as a slope climbed in tiny steps. De Vries pictured a staircase with tall steps: one big mutation, one jump, and a new species is there.",
      definition:
        "- Mendel had spoken of inheritable **factors**, but Darwin ignored these observations or kept silent about them, so the origin of variation was left open.\n" +
        "- In the first decade of the twentieth century **Hugo de Vries**, working on the **evening primrose**, put forward **mutations**: large differences arising **suddenly** in a population.\n" +
        "- He believed that **mutation causes evolution**, not the minor heritable variations Darwin spoke of.\n" +
        "- **Mutations are random and directionless**; Darwinian variations are **small and directional**.\n" +
        "- Evolution for Darwin was **gradual**. De Vries believed mutation caused speciation, and so called it **saltation**: a **single step large mutation**.\n" +
        "- Studies in **population genetics** later brought clarity to how variation and speciation happen.",
      table: {
        columns: ["Point", "Darwin's variations", "De Vries's mutations"],
        rows: [
          { cells: ["Size", "Small, minor", "Large"] },
          { cells: ["Direction", "Directional", "Random and directionless"] },
          { cells: ["Pace of evolution", "Gradual", "Sudden, in single steps (saltation)"] },
          { cells: ["Based on", "Observations on the voyage of H.M.S. Beagle", "Work on the evening primrose"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give two differences between the variations Darwin described and the mutations de Vries described.",
        steps: [
          "Size: Darwin's variations are small; de Vries's mutations are large.",
          "Direction: Darwin's are directional; mutations are random and directionless.",
          "Pace: Darwin saw gradual change; de Vries saw a new species in one step.",
        ],
        answer: "Any two of: small versus large, directional versus directionless, gradual versus sudden",
      },
      practiceSet: [
        { prompt: "On which plant did Hugo de Vries base his mutation theory?", answer: "Evening primrose" },
        { prompt: "Are mutations directional or directionless?", answer: "Random and directionless" },
        { prompt: "Whose observations on inheritable factors did Darwin ignore?", answer: "Mendel's" },
      ],
      pyqExampleId: "f6de4f28-a0d4-4921-8da8-c9f3f2c31c20",
      traps: [
        {
          title: "Saltation belongs to de Vries",
          body: "Saltation (single step large mutation) is de Vries's word. Darwin's evolution is gradual, so never pair saltation with natural selection.",
        },
        {
          title: "Saltation is not apomixis",
          body: "The 2025 word list also held apomixis, elution and Glomus. Apomixis is seed formation without fertilisation, from another chapter; the single-step large mutation is saltation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabev-founder",
      name: "Genetic drift and the founder effect",
      intuition:
        "Scoop a small handful of beads from a big mixed jar and the colours in your hand rarely match the jar. A small group that starts a new population is that handful, and pure chance sets its allele shares.",
      definition:
        "- A change in allele frequency that happens **by chance** is **genetic drift**.\n" +
        "- Sometimes the change in allele frequency in a **new sample** of a population is **so great** that it becomes a **different species**.\n" +
        "- The **original drifted population** then becomes the **founders**, and the effect is called the **founder effect**.\n" +
        "- The name comes from these founders, not from any scientist, and it involves a **large** change in allele frequency.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["A small sample separates", "A few individuals start a new population"] },
          { cells: ["Chance acts", "Allele frequencies drift away from the parent population"] },
          { cells: ["Change becomes large", "The new population can become a different species"] },
          { cells: ["Naming", "The original drifted population are the founders: the founder effect"] },
        ],
      },
      selfCheckExample: {
        prompt: "A few snails are carried on a floating log to an empty lake. Their colony's shell-colour alleles end up very different from the home lake's, and over time it becomes a separate species. Name the effect and the force behind it.",
        steps: [
          "The few snails on the log are a small chance sample of the old population.",
          "Their allele frequencies changed by chance: genetic drift.",
          "A drifted group starting a new species is the founder effect.",
        ],
        answer: "The founder effect, caused by genetic drift",
      },
      practiceSet: [
        { prompt: "Is the founder effect named after a scientist?", answer: "No. It is named after the founders, the original drifted population" },
        { prompt: "What is a change in allele frequency by chance called?", answer: "Genetic drift" },
      ],
      pyqExampleId: "135e633a-9fee-492b-91b0-27935dcd510c",
      traps: [
        {
          title: "There is no Mr Founder",
          body: "An option that says the effect is named after a scientist called Founder is a planted error. The founders are the original drifted population.",
        },
        {
          title: "The change is large, not small",
          body: "The founder effect is the case where the shift in allele frequency is so large that a new species can form. \"No large change in frequency\" is the wrong option.",
        },
      ],
    },
  ],
};
