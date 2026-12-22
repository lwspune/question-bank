import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_BM_ENZYMES_NOTE: SubtopicNote = {
  subtopicName: "Enzymes",
  title: "Enzymes: Biocatalysts, Their Names and Urease",
  oneLineDefinition:
    "Enzymes are biocatalysts, almost all of them globular proteins, each specific to one substrate and one reaction; most are named after the substance they act on with the ending -ase, and they lower the activation energy of the reaction.",
  whyItMatters:
    "1 question, from the 2023 paper: a one-mark very short answer naming the enzyme that decomposes urea into ammonia and carbon dioxide. The answer is urease, an enzyme the present NCERT chapter does not name, so learn it as a single fact alongside the naming rule the book does teach.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcbm-ase-rule",
      name: "What enzymes are and how they get their names",
      intuition:
        "An enzyme is like a key cut for one lock. It fits one substance, opens one reaction, and comes out unchanged to do it again. Its name usually tells you the lock: take the substance it works on and add -ase.",
      definition:
        "- **Enzymes** are biocatalysts: they make the reactions of living systems go under very mild conditions, such as the digestion of food. **Almost all enzymes are globular proteins.**\n" +
        "- They are **very specific**, both for a particular reaction and for a particular substrate.\n" +
        "- **Naming:** usually after the compound they act on, with the ending **-ase**: the enzyme that hydrolyses maltose into glucose is **maltase**, \\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} \\xrightarrow{\\text{maltase}} 2\\,\\text{C}_6\\text{H}_{12}\\text{O}_6\\). Sometimes they are named after the reaction: **oxidoreductases** catalyse the oxidation of one substrate with the reduction of another.\n" +
        "- They are needed only in **small amounts**, and like chemical catalysts they **lower the activation energy**: acid hydrolysis of sucrose needs 6.22 kJ mol⁻¹, hydrolysis by the enzyme **sucrase** only 2.15 kJ mol⁻¹.\n" +
        "- **Urease** breaks urea into ammonia and carbon dioxide: \\(\\text{NH}_2\\text{CONH}_2 + \\text{H}_2\\text{O} \\xrightarrow{\\text{urease}} 2\\,\\text{NH}_3 + \\text{CO}_2\\). The 2023 paper asked for it; the present NCERT chapter does not name urease, so give it a minute, not an hour.",
      table: {
        columns: ["Enzyme", "Named after", "Reaction it speeds up"],
        rows: [
          { cells: ["Maltase", "Its substrate, maltose", "Maltose to two glucose units"] },
          { cells: ["Sucrase", "Its substrate, sucrose", "Sucrose to glucose and fructose"] },
          { cells: ["Oxidoreductase", "The reaction it catalyses", "Oxidation of one substrate with reduction of another"] },
          {
            cells: ["Urease", "Its substrate, urea", "Urea and water to ammonia and carbon dioxide"],
            noteAmber: "Asked in the 2023 paper; not named in the present NCERT chapter.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "An enzyme hydrolyses lactose into galactose and glucose. Using the naming rule, suggest its name, and say what kind of compound it is chemically.",
        steps: [
          "Most enzymes are named after the substance they act on, with the ending -ase.",
          "This one acts on lactose, so its name is lactase.",
          "Almost all enzymes are globular proteins, so lactase is a globular protein.",
          "It is specific: it hydrolyses lactose and not, for example, maltose.",
        ],
        answer: "Lactase; a globular protein.",
      },
      practiceSet: [
        { prompt: "Name the enzyme that hydrolyses maltose into glucose.", answer: "Maltase" },
        {
          prompt:
            "Sucrase lets sucrose hydrolyse with an activation energy of 2.15 kJ mol⁻¹. Acid hydrolysis needs 4.07 kJ mol⁻¹ more than that. What activation energy does the acid route need?",
          answer: "2.15 + 4.07 = 6.22 kJ mol⁻¹",
        },
        { prompt: "Name the enzymes that catalyse the oxidation of one substrate together with the reduction of another.", answer: "Oxidoreductases" },
      ],
      pyqExampleId: "89c632ab-18f2-486f-b275-6dfc4edc4aec",
      traps: [
        {
          title: "Writing urea for urease",
          body: "Urea is the substance broken down; urease is the enzyme. The products are two molecules of ammonia and one of carbon dioxide, so write 2NH₃ in the equation, not NH₃.",
        },
        {
          title: "Calling enzymes carbohydrates",
          body: "Almost all enzymes are globular proteins. A one-line definition should say 'biocatalyst' and 'protein' together.",
        },
        {
          title: "Thinking the enzyme is used up",
          body: "An enzyme, like any catalyst, comes out of the reaction unchanged, which is why small amounts are enough.",
        },
      ],
    },
  ],
};
