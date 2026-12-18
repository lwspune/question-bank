import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_BM_ENZYMES_NOTE: SubtopicNote = {
  subtopicName: "Enzymes",
  title: "Enzymes: Biocatalysts and How They Act",
  oneLineDefinition:
    "Enzymes as biocatalysts: almost all are globular proteins, each fits one reaction and one substrate, the name ends in -ase, and an enzyme speeds a reaction by lowering its activation energy.",
  whyItMatters:
    "1 question, from the 2024 paper: define an enzyme and write its mechanism, a 2-mark short answer. The definition with two or three properties takes one mark; the enzyme-substrate complex, written as an equation, takes the other.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcbm-enzymes",
      name: "Enzymes and the lock-and-key mechanism",
      intuition:
        "The body digests food at body temperature, with no strong acid or boiling, because enzymes speed every step. An enzyme is like a lock with a keyhole of one exact shape. Only the right key, its substrate, fits; while it sits there the reaction happens easily, and then the lock is free for the next key.",
      definition:
        "- **Enzymes** are **biocatalysts**: they catalyse the reactions of living organisms, which go on under very mild conditions.\n" +
        "- **Almost all enzymes are globular proteins.** They are **very specific** for a particular reaction and a particular substrate, and are needed only in **small quantities**.\n" +
        "- They are usually **named after the compound** they act on, with the ending **-ase**: maltase hydrolyses maltose. Some are named after the reaction: **oxidoreductases** oxidise one substrate while reducing another.\n" +
        "- Like other catalysts, enzymes **reduce the activation energy**. Acid hydrolysis of sucrose needs 6.22 kJ mol⁻¹; with the enzyme sucrase it needs only 2.15 kJ mol⁻¹.\n" +
        "- **Mechanism (lock and key), asked in 2024:** the enzyme has an **active site** whose shape fits its substrate. The substrate binds there to form an **enzyme-substrate complex**, the reaction takes place, the products leave and the enzyme is free again. The present NCERT chapter names this mechanism but does not explain it, so learn just this outline.",
      formula: {
        label: "Enzyme action",
        latex: "\\text{E} + \\text{S} \\rightleftharpoons \\text{ES} \\rightarrow \\text{E} + \\text{P}",
        symbols: [
          { symbol: "\\(\\text{E}\\)", meaning: "enzyme" },
          { symbol: "\\(\\text{S}\\)", meaning: "substrate, the molecule the enzyme acts on" },
          { symbol: "\\(\\text{ES}\\)", meaning: "enzyme-substrate complex" },
          { symbol: "\\(\\text{P}\\)", meaning: "products" },
        ],
      },
      authoredExample: {
        prompt: "Name the enzyme that hydrolyses maltose, write the equation for the reaction, and explain how its name was formed.",
        steps: [
          "The enzyme is maltase.",
          "\\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{maltase}} 2\\,\\text{C}_6\\text{H}_{12}\\text{O}_6\\) (maltose to glucose)",
          "Enzymes are usually named after the substrate they act on, with the ending -ase: malt(ose) + ase.",
        ],
        answer: "Maltase; maltose gives two molecules of glucose; named after its substrate with the ending -ase",
      },
      selfCheckExample: {
        prompt: "The activation energy for the hydrolysis of sucrose is 6.22 kJ mol⁻¹ with acid and 2.15 kJ mol⁻¹ with sucrase. By how much does the enzyme lower it, and what does this show?",
        steps: [
          "Difference: \\(6.22 - 2.15 = 4.07\\ \\text{kJ mol}^{-1}\\).",
          "A smaller activation energy means more molecules can react at body temperature, so the enzyme speeds up the reaction.",
        ],
        answer: "By 4.07 kJ mol⁻¹; the enzyme works by lowering the activation energy",
      },
      practiceSet: [
        { prompt: "To which class of compounds, and of which shape, do almost all enzymes belong?", answer: "Proteins; globular proteins" },
        { prompt: "What is meant by the specificity of an enzyme?", answer: "Each enzyme acts only on a particular substrate and catalyses a particular reaction" },
        { prompt: "What are oxidoreductases?", answer: "Enzymes that catalyse the oxidation of one substrate with the simultaneous reduction of another" },
      ],
      pyqExampleId: "18f61cb0-0151-43d5-b93d-0143485299f4",
      traps: [
        {
          title: "The enzyme is not used up",
          body: "Write that the enzyme comes out unchanged after the products leave the complex: E appears on both sides of the mechanism.",
        },
        {
          title: "\"Catalyst\" alone is too thin",
          body: "Define an enzyme as a biocatalyst, almost always a globular protein, specific to one substrate. The bare word \"catalyst\" misses what makes it an enzyme.",
        },
      ],
    },
  ],
};
