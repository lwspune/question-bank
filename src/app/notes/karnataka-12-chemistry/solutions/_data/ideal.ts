import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_SO_IDEAL_NOTE: SubtopicNote = {
  subtopicName: "Ideal and Non-ideal Solutions",
  title: "Ideal and Non-ideal Solutions, Deviations and Azeotropes",
  oneLineDefinition:
    "An ideal solution obeys Raoult's law over the entire range of concentration with no heat or volume change on mixing; a non-ideal one deviates positively or negatively, and a large deviation can give an azeotrope.",
  whyItMatters:
    "5 questions, one of the most asked pages of the chapter. 2024 set a 2-mark question on the deviation shown by ethanol and acetone, with its reason. 2025 asked for a definition of azeotropes, the kind formed by negative deviation and an example (3 marks). 2026 asked three differences between ideal and non-ideal solutions, a definition of ideal solutions with two characteristics (both 3 marks), and an MCQ on which pair deviates positively.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacso-ideal-tests",
      name: "Ideal against non-ideal: the points of difference",
      intuition:
        "Mix two liquids whose molecules hold a stranger exactly as tightly as they hold their own kind. Nothing about the forces changes, so no heat comes out, no volume is lost and each liquid evaporates just as Raoult's law expects. That is the ideal case; any other pair is non-ideal.",
      definition:
        "- **Ideal solution:** a solution that obeys Raoult's law over the entire range of concentration.\n" +
        "- Two more properties of an ideal solution: \\(\\Delta_{\\text{mix}}H = 0\\) (no heat absorbed or evolved on mixing) and \\(\\Delta_{\\text{mix}}V = 0\\) (the volume of the solution equals the sum of the volumes of the components).\n" +
        "- At the molecular level, the A-B attractions are nearly equal to the A-A and B-B attractions.\n" +
        "- A perfectly ideal solution is rare. Some come close: n-hexane and n-heptane, bromoethane and chloroethane, benzene and toluene.\n" +
        "- **Non-ideal solution:** one that does not obey Raoult's law over the entire range of concentration. Its vapour pressure is higher or lower than the law predicts.\n" +
        "- **For a 3-mark 'three differences' answer,** write a two-column table, one point a row, each row comparing the same property on both sides.",
      table: {
        columns: ["Point", "Ideal solution", "Non-ideal solution"],
        rows: [
          { cells: ["Raoult's law", "Obeyed over the entire range of concentration", "Not obeyed over the entire range"], pyqExampleId: "c2723812-085e-48a6-9751-6ceff9a5fb98", noteAmber: "Board 2026 asked a definition of ideal solutions with two characteristics." },
          { cells: ["Enthalpy of mixing", "ΔmixH = 0", "ΔmixH is not zero: heat is absorbed or given out"] },
          { cells: ["Volume of mixing", "ΔmixV = 0", "ΔmixV is not zero: the volume expands or contracts"] },
          { cells: ["A-B attractions", "Nearly equal to the A-A and B-B attractions", "Weaker or stronger than the A-A and B-B attractions"] },
          { cells: ["Azeotrope", "Never formed", "Formed when the deviation is large"] },
          { cells: ["Example", "Benzene and toluene", "Phenol and aniline"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the volume change when two liquids forming an ideal solution are mixed?", answer: "Zero: the volume of the solution equals the sum of the volumes taken" },
        { prompt: "Give one pair of liquids that forms a nearly ideal solution.", answer: "Benzene and toluene (or n-hexane and n-heptane, or bromoethane and chloroethane)" },
        { prompt: "Mixing two liquids makes the flask feel warm. Can the solution be ideal? Why?", answer: "No. Heat is given out, so the enthalpy of mixing is not zero" },
      ],
      pyqExampleId: "21903aa4-0e3c-4f55-88d5-650a4c0cc048",
      traps: [
        {
          title: "Ideal at low concentration only",
          body: "Many solutions follow Raoult's law when very dilute. 'Ideal' needs it over the ENTIRE range of concentration; leaving out 'entire range' costs the definition mark.",
        },
        {
          title: "A difference stated for one side only",
          body: "'Ideal solutions obey Raoult's law' is half a difference. Each point must say what BOTH kinds do, as the two columns of the table do.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacso-deviation-sign",
      name: "Positive and negative deviation from Raoult's law",
      intuition:
        "Ask one question about every pair: after mixing, do the molecules hold one another more weakly or more strongly than before? Weaker holds let molecules escape more easily, so the vapour pressure climbs above Raoult's line. Stronger holds keep them in, so it sinks below.",
      definition:
        "- **Positive deviation:** the A-B interactions are WEAKER than the A-A and B-B interactions. Molecules escape more easily and the vapour pressure is higher than Raoult's law predicts.\n" +
        "- Ethanol and acetone: pure ethanol is hydrogen bonded; acetone molecules get in between and break some of those hydrogen bonds. Carbon disulphide and acetone also deviate positively: the dipolar attractions between the two are weaker.\n" +
        "- **Negative deviation:** the A-B interactions are STRONGER. The escaping tendency falls and the vapour pressure is lower than predicted.\n" +
        "- Phenol and aniline: a hydrogen bond forms between phenol's hydrogen and aniline's nitrogen. Chloroform and acetone: a chloroform molecule forms a hydrogen bond with an acetone molecule.\n" +
        "- **For a 2-mark 'type and reason' answer:** name the deviation, then say which interactions are broken or formed on mixing.",
      table: {
        columns: ["Point", "Positive deviation", "Negative deviation"],
        rows: [
          { cells: ["A-B attractions", "Weaker than A-A and B-B", "Stronger than A-A and B-B"] },
          { cells: ["Vapour pressure", "Higher than Raoult's law predicts", "Lower than Raoult's law predicts"], pyqExampleId: "03b9cfd5-3827-4596-9ba7-365e30e44560", noteAmber: "Board 2024 asked the deviation of ethanol and acetone with its reason." },
          { cells: ["What mixing does to hydrogen bonds", "Breaks some of them (acetone in ethanol)", "Forms new ones between the two liquids"] },
          { cells: ["Examples", "Ethanol and acetone; carbon disulphide and acetone", "Phenol and aniline; chloroform and acetone"] },
          { cells: ["Azeotrope from a large deviation", "Minimum boiling", "Maximum boiling"] },
        ],
      },
      practiceSet: [
        { prompt: "Which type of deviation is shown by a mixture of phenol and aniline? Why?", answer: "Negative: phenol's hydrogen bonds with aniline's nitrogen, so the attractions become stronger" },
        { prompt: "A solution shows a vapour pressure higher than Raoult's law predicts. Are its A-B attractions weaker or stronger than A-A and B-B?", answer: "Weaker" },
        { prompt: "Name one pair, other than ethanol and acetone, that shows positive deviation.", answer: "Carbon disulphide and acetone" },
      ],
      pyqExampleId: "f7b41ccb-fd27-4546-84e5-3e733881493d",
      traps: [
        {
          title: "Every hydrogen-bonded pair as negative",
          body: "Ask whether mixing MAKES or BREAKS hydrogen bonds. Acetone breaks ethanol's own bonds (positive); chloroform forms a new bond with acetone (negative).",
        },
        {
          title: "Chloroform and acetone as the positive pair",
          body: "Acetone in both options tempts a guess. With chloroform it shows NEGATIVE deviation; with ethanol or carbon disulphide it shows positive deviation.",
        },
        {
          title: "Naming the type without the reason",
          body: "A 2-mark 'mention the reason' question gives one mark for the reason. Say which attractions grow weaker or stronger on mixing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacso-azeotrope-pair",
      name: "Minimum and maximum boiling azeotropes",
      intuition:
        "Normally the vapour over a boiling mixture is richer in one liquid, which is how fractional distillation separates them. At one special composition the vapour has exactly the same make-up as the liquid, so boiling changes nothing and the liquids can no longer be pulled apart.",
      definition:
        "- **Azeotropes:** binary mixtures having the same composition in the liquid and the vapour phase and boiling at a constant temperature. Their components cannot be separated by fractional distillation.\n" +
        "- **Minimum boiling azeotrope:** formed at a specific composition by solutions showing a LARGE POSITIVE deviation.\n" +
        "- **Maximum boiling azeotrope:** formed at a specific composition by solutions showing a LARGE NEGATIVE deviation.\n" +
        "- **For a 3-mark answer:** the definition (with 'constant temperature' and 'same composition'), the type, and one example with its composition.",
      table: {
        columns: ["Point", "Minimum boiling azeotrope", "Maximum boiling azeotrope"],
        rows: [
          { cells: ["Formed by", "Large positive deviation", "Large negative deviation"], pyqExampleId: "3957bc61-dee4-404d-9a63-6cae7ea9b7b4", noteAmber: "Board 2025 asked the azeotrope formed by negative deviation, with an example." },
          { cells: ["Vapour pressure at that composition", "Raised by the weaker attractions", "Lowered by the stronger attractions"] },
          { cells: ["Example", "Ethanol and water, about 95% ethanol by volume", "Nitric acid and water, about 68% nitric acid and 32% water by mass, boiling at 393.5 K"] },
        ],
      },
      practiceSet: [
        { prompt: "Why can fractional distillation of fermented sugar solution not give ethanol purer than about 95% by volume?", answer: "At that composition ethanol and water form an azeotrope: the liquid and vapour have the same composition, so no further separation occurs" },
        { prompt: "Which type of azeotrope is formed by a solution with a large positive deviation?", answer: "A minimum boiling azeotrope" },
      ],
      pyqExampleId: "3957bc61-dee4-404d-9a63-6cae7ea9b7b4",
      traps: [
        {
          title: "Swapping the two kinds",
          body: "Positive deviation raises the vapour pressure, so the mixture boils at a LOWER temperature: minimum boiling. Negative deviation gives MAXIMUM boiling.",
        },
        {
          title: "A definition without 'constant temperature'",
          body: "An azeotrope has the same composition in liquid and vapour AND boils at a constant temperature. Write both parts and add that distillation cannot separate it.",
        },
      ],
    },
  ],
};
