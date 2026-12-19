import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_GP_CONCENTRATION_NOTE: SubtopicNote = {
  subtopicName: "Concentration of Ores",
  title: "Concentration of Ores and the Cyanide Process",
  oneLineDefinition:
    "Concentration removes gangue from an ore using a difference in density (hydraulic washing), magnetism (magnetic separation), wetting (froth flotation for sulphides) or solubility (leaching, such as the cyanide process for silver and gold).",
  whyItMatters:
    "4 questions: one from 2023, two from 2025 and one from 2026. A 2025 long answer asks the methods of concentration. The MCQs ask the name for an ore's impurities (2025) and the metal extracted by the cyanide process (2023 and 2026, silver both times).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcgp-concentration",
      name: "Methods of concentration",
      intuition:
        "Pick the property in which ore and gangue differ most and use it to pull them apart: heavy from light, magnetic from non-magnetic, oily from wet.",
      definition:
        "- **Gangue:** earthy impurities. Removing it is concentration (dressing).\n" +
        "- **Hydraulic washing:** density difference; heavy ore settles in running water. Oxide ores: haematite, tinstone.\n" +
        "- **Magnetic separation:** one of ore or gangue is magnetic. Chromite and wolframite from cassiterite.\n" +
        "- **Froth flotation:** sulphide ores. Water + collector (pine oil, xanthates) + froth stabiliser; the ore is wetted by oil and rises with the froth, gangue is wetted by water and sinks. A depressant (NaCN) separates ZnS from PbS.\n" +
        "- **Leaching:** the ore dissolves in a reagent and gangue does not. Bauxite in NaOH; silver and gold in NaCN.",
      table: {
        columns: ["Method", "Property used", "Used for"],
        rows: [
          { cells: ["Hydraulic washing", "Density", "Oxide ores"] },
          { cells: ["Magnetic separation", "Magnetism", "Chromite, wolframite"] },
          { cells: ["Froth flotation", "Wetting by oil", "Sulphide ores"] },
          { cells: ["Leaching", "Solubility", "Bauxite, silver, gold"] },
        ],
      },
      practiceSet: [
        { prompt: "Which concentration method is used for sulphide ores?", answer: "Froth flotation" },
        { prompt: "What is the role of pine oil in froth flotation?", answer: "Collector: it wets the ore particles" },
        { prompt: "Which reagent leaches bauxite?", answer: "Sodium hydroxide solution" },
      ],
      pyqExampleId: "b5150f0d-e44d-4d5d-9932-7446decdbbc5",
      traps: [
        {
          title: "Gangue, flux and slag mixed up",
          body: "Gangue is the impurity in the ore, flux is what you ADD to remove it, slag is the product they form.",
        },
        {
          title: "Froth flotation for oxide ores",
          body: "Froth flotation is for SULPHIDE ores. Oxide ores are concentrated by hydraulic washing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcgp-cyanide",
      name: "Cyanide process for silver and gold",
      intuition:
        "Silver and gold do not dissolve in ordinary reagents, but cyanide wraps them into a soluble complex. Once in solution, a more reactive metal, zinc, pushes them back out as the solid metal.",
      definition:
        "- **Leaching:** \\(4\\text{Ag} + 8\\text{CN}^- + 2\\text{H}_2\\text{O} + \\text{O}_2 \\rightarrow 4[\\text{Ag(CN)}_2]^- + 4\\text{OH}^-\\) (gold the same way).\n" +
        "- **Recovery:** \\(2[\\text{Ag(CN)}_2]^- + \\text{Zn} \\rightarrow [\\text{Zn(CN)}_4]^{2-} + 2\\text{Ag}\\).\n" +
        "- Dilute NaCN or KCN is used, with air (oxygen) blown through.",
      table: {
        columns: ["Step", "Reagent", "Result"],
        rows: [
          { cells: ["Leaching", "Dilute NaCN + air", "Soluble [Ag(CN)₂]⁻"] },
          { cells: ["Displacement", "Zinc", "Silver metal"] },
        ],
      },
      practiceSet: [
        { prompt: "Which metal displaces silver from [Ag(CN)₂]⁻?", answer: "Zinc" },
        { prompt: "Which other metal is extracted by the cyanide process?", answer: "Gold" },
        { prompt: "Why is air blown through in the cyanide process?", answer: "Oxygen is needed to oxidise the silver into the complex" },
      ],
      pyqExampleId: "5683b0c4-c8be-4551-b0ac-5b6a308e506b",
      traps: [
        {
          title: "Zinc as the metal leached",
          body: "Zinc is the REDUCING agent that recovers silver. The metal extracted is silver (or gold).",
        },
      ],
    },
  ],
};
