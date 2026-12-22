import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_BM_ENZYMES_NOTE: SubtopicNote = {
  subtopicName: "Enzymes",
  title: "Enzymes: Biocatalysts, Their Names and What They Do",
  oneLineDefinition:
    "Enzymes are biocatalysts, almost all of them globular proteins, that speed up the reactions of living systems under mild conditions by lowering the activation energy; each is specific to one reaction and one substrate, and its name usually ends in -ase.",
  whyItMatters:
    "1 question, an MCQ from the 2026 Exam 2 paper on the function of enzymes in the living system. The 2025 paper also asked, as the last part of a 5-mark question, which enzyme hydrolyses maltose (filed on the Carbohydrates page), so know how enzymes are named.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacbm-enzyme-role",
      name: "Enzymes as biological catalysts and how they are named",
      intuition:
        "An enzyme is a skilled helper standing at one step of the body's chemistry. It makes that one step go fast at body temperature, then stands ready for the next molecule, unchanged. It does not supply the energy; it lowers the hill the molecules must climb.",
      definition:
        "- **Enzymes** are biocatalysts: they **catalyse biochemical reactions** in living systems, which take place under very mild conditions. Almost all enzymes are **globular proteins**.\n" +
        "- They are very **specific**: each works for a particular reaction and a particular substrate.\n" +
        "- **Naming:** usually after the compound they act on, with the ending **-ase**. The enzyme that hydrolyses maltose into glucose is **maltase**; the one that hydrolyses sucrose is **sucrase**. Some are named after the reaction: enzymes that oxidise one substrate while reducing another are **oxidoreductases**.\n" +
        "- Like chemical catalysts, enzymes **lower the activation energy**, and they are needed only in small amounts. Acid hydrolysis of sucrose needs 6.22 kJ mol⁻¹; with sucrase it needs only 2.15 kJ mol⁻¹.",
      table: {
        columns: ["Enzyme", "Substrate", "Reaction it catalyses"],
        rows: [
          { cells: ["Maltase", "Maltose", "Maltose to two glucose molecules"] },
          { cells: ["Sucrase", "Sucrose", "Sucrose to glucose and fructose"] },
          { cells: ["Oxidoreductase", "A pair of substrates", "Oxidation of one with reduction of the other"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "The activation energy for the acid hydrolysis of sucrose is 6.22 kJ mol⁻¹ and for its hydrolysis by sucrase 2.15 kJ mol⁻¹. By how much does the enzyme lower the activation energy, and what does this show?",
        steps: [
          "Given: acid hydrolysis 6.22 kJ mol⁻¹, enzyme hydrolysis 2.15 kJ mol⁻¹.",
          "Lowering = 6.22 − 2.15 = 4.07 kJ mol⁻¹.",
          "A lower activation energy means more molecules can react at body temperature, so the reaction is much faster.",
        ],
        answer: "By 4.07 kJ mol⁻¹: the enzyme speeds up the hydrolysis by lowering the activation energy, as a catalyst does.",
      },
      practiceSet: [
        { prompt: "What ending does the name of an enzyme usually carry?", answer: "-ase" },
        { prompt: "Name the enzyme that hydrolyses sucrose.", answer: "Sucrase" },
        { prompt: "To which class of proteins do almost all enzymes belong?", answer: "Globular proteins" },
      ],
      pyqExampleId: "04791b85-4db8-4cb3-b7bc-f5033a9f9740",
      traps: [
        {
          title: "Enzymes 'provide energy'",
          body: "An enzyme supplies no energy. It lowers the activation energy so the reaction runs fast under the mild conditions of the body. 'Provide energy' is the wrong option.",
        },
        {
          title: "Enzymes used up in the reaction",
          body: "Like any catalyst, an enzyme comes out unchanged and is needed only in small amounts.",
        },
        {
          title: "Picking immunity or oxygen transport",
          body: "Fighting infection and carrying oxygen are jobs of other proteins. The one function every enzyme shares is catalysing a biochemical reaction.",
        },
      ],
    },
  ],
};
