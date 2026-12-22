import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_BM_ENZYMES_NOTE: SubtopicNote = {
  subtopicName: "Enzymes",
  title: "Enzymes: Biocatalysts and Their Names",
  oneLineDefinition:
    "Enzymes are biocatalysts, almost all of them globular proteins, each very specific for one substrate and one reaction; they are named after what they act on with the ending -ase, and they speed reactions by lowering the activation energy.",
  whyItMatters:
    "2 questions, both from 2024: a 3-mark question asking the definition of an enzyme with an example, and an MCQ on the enzyme that breaks maltose into glucose.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcbm-biocatalysts",
      name: "What an enzyme is, how it is named and how it works",
      intuition:
        "The body cannot boil its food in acid to digest it, yet digestion happens at body temperature in minutes. Enzymes make that possible: each is a protein built to fit one substrate, so it speeds up that one reaction and leaves every other molecule alone.",
      definition:
        "- **Enzymes** are biocatalysts that speed up reactions in living organisms under very mild conditions. **Almost all enzymes are globular proteins.**\n" +
        "- They are **very specific**: one enzyme acts on one particular substrate and catalyses one particular reaction.\n" +
        "- **Naming:** usually after the substrate, with the ending **-ase** (maltase acts on maltose); sometimes after the reaction (oxidoreductases catalyse the oxidation of one substrate with the reduction of another).\n" +
        "- They are needed only in small amounts and, like chemical catalysts, **lower the activation energy**. Acid hydrolysis of sucrose needs 6.22 kJ mol⁻¹; with the enzyme sucrase it needs only 2.15 kJ mol⁻¹.\n" +
        "- A full definition answer gives the definition, its protein nature, its specificity, and at least one named enzyme with the reaction it speeds up.",
      table: {
        columns: ["Enzyme", "Acts on", "Gives"],
        rows: [
          {
            cells: ["Maltase", "Maltose", "Glucose"],
            noteAmber: "Board 2024 MCQ: the enzyme that decomposes maltose into glucose is maltase.",
            pyqExampleId: "5d134088-8d67-4d34-a03b-f07c412fe283",
          },
          { cells: ["Invertase (sucrase)", "Sucrose", "Glucose and fructose"] },
          { cells: ["Zymase", "Glucose", "Ethanol and carbon dioxide"] },
          { cells: ["Urease", "Urea", "Ammonia and carbon dioxide"] },
        ],
      },
      selfCheckExample: {
        prompt: "Explain how an enzyme speeds up a reaction, using the hydrolysis of sucrose as the example.",
        steps: [
          "A reaction goes only when molecules cross an energy barrier, the activation energy.",
          "With acid as the catalyst, the hydrolysis of sucrose has an activation energy of 6.22 kJ mol⁻¹.",
          "The enzyme sucrase provides another path with an activation energy of only 2.15 kJ mol⁻¹.",
          "With a lower barrier far more molecules react in the same time, so the reaction is much faster at body temperature. The enzyme itself is not used up.",
        ],
        answer: "It lowers the activation energy (6.22 to 2.15 kJ mol⁻¹ for sucrose), so the reaction runs fast under mild conditions.",
      },
      practiceSet: [
        { prompt: "With what ending do most enzyme names end?", answer: "-ase" },
        { prompt: "Which enzyme acts on urea?", answer: "Urease" },
        { prompt: "To which class of compounds do almost all enzymes belong?", answer: "Globular proteins" },
      ],
      pyqExampleId: "401536bd-b1ca-467f-bf05-1a0f55a2a1e6",
      traps: [
        {
          title: "Defining an enzyme as 'a catalyst' and stopping",
          body: "A definition question with an example wants four things: a biological catalyst, mostly a globular protein, specific to one reaction, plus one named enzyme with its reaction (maltase: maltose to glucose).",
        },
        {
          title: "Picking invertase or zymase for maltose",
          body: "Invertase acts on sucrose and zymase turns glucose into ethanol. The enzyme for maltose carries its name: maltase.",
        },
      ],
    },
  ],
};
