import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AP_ETHERS_NOTE: SubtopicNote = {
  subtopicName: "Ethers",
  title: "Ethers: Making Them, Splitting Them with HI, and Nitrating Anisole",
  oneLineDefinition:
    "Ethers R-O-R′ are symmetrical when both groups match and unsymmetrical when they differ; they are made by Williamson synthesis or by heating ethanol with conc. H₂SO₄ at 413 K, split by hot HI or HBr, and anisole takes new groups at its ortho and para positions.",
  whyItMatters:
    "4 questions: two from 2023 and one each from 2025 and 2026. " +
    "The one-mark parts ask the two products of nitrating anisole (2023) and whether C₂H₅OCH₃ is a symmetrical ether (2025). " +
    "The written questions ask for the equations of Williamson synthesis and of ethanol with H₂SO₄ at 413 K (2023, alongside phenol with zinc dust), and what happens when methoxyethane meets concentrated HI and anisole is nitrated (2026, alongside phenol with zinc dust and ethanol with acidified KMnO₄).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcap-ether-prep",
      name: "Symmetrical and unsymmetrical ethers, and two ways to make them",
      intuition:
        "An ether is two carbon groups joined through one oxygen. You make one either by joining two alcohol molecules with the loss of water, or by letting an alkoxide ion push the halogen off an alkyl halide.",
      definition:
        "- **Symmetrical (simple) ether:** both groups on the oxygen are the same, C₂H₅OC₂H₅. **Unsymmetrical (mixed) ether:** the groups differ, CH₃OC₃H₇ or C₆H₅OCH₃.\n" +
        "- **From an alcohol:** conc. H₂SO₄ at 413 K joins two ethanol molecules into ethoxyethane: \\(2\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4,\\ 413\\ \\text{K}} \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5 + \\text{H}_2\\text{O}\\). At 443 K ethanol gives ethene instead. The method suits primary alkyl groups only; secondary and tertiary alcohols give alkenes.\n" +
        "- **Williamson synthesis:** an alkyl halide with a sodium alkoxide, an SN2 attack of the alkoxide ion on the halide. Use a PRIMARY alkyl halide: with a tertiary halide the alkoxide acts as a base and only an alkene forms.\n" +
        "- **Use:** diethyl ether was once widely used as an inhalation anaesthetic.",
      formula: {
        label: "Williamson synthesis",
        latex: "\\text{R-X} + \\text{R}'\\text{-O}^-\\text{Na}^+ \\rightarrow \\text{R-O-R}' + \\text{NaX}",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "the alkyl group of the halide, best primary" },
          { symbol: "\\(\\text{R}'\\)", meaning: "the group of the alkoxide, which may be secondary or tertiary" },
          { symbol: "\\(\\text{X}\\)", meaning: "a halogen: Cl, Br or I" },
        ],
      },
      authoredExample: {
        prompt: "Write the equation for making 2-methoxy-2-methylpropane by Williamson synthesis, choosing the halide and the alkoxide correctly.",
        steps: [
          "The two groups on the oxygen are CH₃ and (CH₃)₃C. One must come as the halide, the other as the sodium alkoxide.",
          "A tertiary halide would only give an alkene with an alkoxide, so the tertiary group goes on the alkoxide and the methyl group on the halide.",
          "\\((\\text{CH}_3)_3\\text{C-ONa} + \\text{CH}_3\\text{Br} \\rightarrow (\\text{CH}_3)_3\\text{C-O-CH}_3 + \\text{NaBr}\\)",
        ],
        answer: "Sodium tert-butoxide with bromomethane gives 2-methoxy-2-methylpropane and NaBr",
      },
      selfCheckExample: {
        prompt: "Ethanol is heated with concentrated H₂SO₄ at 443 K. Is diethyl ether the main product?",
        steps: [
          "At the higher temperature each ethanol molecule loses water by itself.",
          "That gives an alkene; the ether needs a lower temperature, where two molecules share the loss of one water molecule.",
        ],
        answer: "No: the main product is ethene, CH₂=CH₂",
      },
      practiceSet: [
        { prompt: "Is CH₃OCH₃ a symmetrical or an unsymmetrical ether?", answer: "Symmetrical: both groups are methyl" },
        { prompt: "Which alkyl halide works best in Williamson synthesis: primary or tertiary?", answer: "Primary: a tertiary halide gives an alkene" },
        { prompt: "Name the ether once used as an inhalation anaesthetic.", answer: "Diethyl ether (ethoxyethane)" },
      ],
      pyqExampleId: "9d698385-3ed2-41c0-9fa4-2a372088dfce",
      traps: [
        {
          title: "Calling a mixed ether symmetrical",
          body: "Look at the two groups on the oxygen. C₂H₅OC₂H₅ is symmetrical; CH₃OC₃H₇ and C₆H₅OCH₃ are unsymmetrical because their two groups differ.",
        },
        {
          title: "The higher temperature for the ether",
          body: "At 443 K ethanol with conc. H₂SO₄ gives ethene. The ether forms at the LOWER temperature; the higher one favours the alkene.",
        },
        {
          title: "A tertiary halide in Williamson synthesis",
          body: "An alkoxide is a strong base as well as a nucleophile. With a tertiary halide it removes HX and gives an alkene, so keep the tertiary group on the alkoxide side.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcap-ether-react",
      name: "Splitting ethers with HI and nitrating anisole",
      intuition:
        "The C-O bond of an ether is strong, so only hot concentrated HI or HBr breaks it, and the halide ion then attacks the less crowded carbon. On anisole the OCH₃ group behaves like phenol's OH and sends new groups to the ortho and para positions.",
      definition:
        "- **Cleavage by HX:** hot concentrated HI or HBr; reactivity HI > HBr > HCl. The ether oxygen is protonated first.\n" +
        "- **Methyl or primary groups (SN2):** the halide attacks the LESS substituted carbon, so the smaller group becomes the alkyl halide: \\(\\text{CH}_3\\text{-O-CH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_3 + \\text{HI} \\rightarrow \\text{CH}_3\\text{I} + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{OH}\\). With excess HI at high temperature the alcohol also turns into an alkyl iodide.\n" +
        "- **One tertiary group (SN1):** a stable tertiary carbocation forms, so the halide ends up on the TERTIARY carbon: \\((\\text{CH}_3)_3\\text{C-O-CH}_3 + \\text{HI} \\rightarrow (\\text{CH}_3)_3\\text{C-I} + \\text{CH}_3\\text{OH}\\).\n" +
        "- **Alkyl aryl ether:** the aryl-O bond is the stronger one, so anisole gives **phenol and CH₃I**. Phenol does not go on to iodobenzene.\n" +
        "- **Ring reactions of anisole:** OCH₃ activates the ring and is ortho, para directing. Conc. H₂SO₄ with conc. HNO₃ gives 2-nitroanisole and 4-nitroanisole. Br₂ in ethanoic acid, with no FeBr₃, gives mainly 4-bromoanisole. Friedel-Crafts alkylation or acylation (anhydrous AlCl₃) puts the group at ortho and para.",
      table: {
        columns: ["Ether", "Reagent", "Products"],
        rows: [
          { cells: ["1-Methoxybutane", "Hot conc. HI", "Iodomethane and butan-1-ol"] },
          { cells: ["2-Methoxy-2-methylpropane", "Hot conc. HI", "2-Iodo-2-methylpropane and methanol"] },
          { cells: ["Methoxybenzene (anisole)", "Hot conc. HI", "Phenol and iodomethane"] },
          {
            cells: ["Methoxybenzene (anisole)", "Conc. H₂SO₄ and conc. HNO₃", "2-Nitroanisole and 4-nitroanisole"],
            noteAmber: "Board 2023 asked these two products as a fill in the blank.",
            pyqExampleId: "d60addc4-b0cd-4ec9-a517-fca21cd1d34e",
          },
          { cells: ["Methoxybenzene (anisole)", "Br₂ in ethanoic acid", "Mainly 4-bromoanisole"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the products when 2-methoxypropane is heated with concentrated HI.",
        steps: [
          "The two groups are methyl and isopropyl. Neither is tertiary, so the reaction is SN2.",
          "Iodide attacks the less crowded carbon, the methyl: \\(\\text{CH}_3\\text{-O-CH(CH}_3)_2 + \\text{HI} \\rightarrow \\text{CH}_3\\text{I} + (\\text{CH}_3)_2\\text{CHOH}\\).",
        ],
        answer: "Iodomethane and propan-2-ol",
      },
      practiceSet: [
        { prompt: "Arrange HCl, HBr and HI in order of reactivity towards ethers.", answer: "HI > HBr > HCl" },
        { prompt: "Why does anisole with HI not give iodobenzene?", answer: "The aryl-O bond is the stronger bond, and the sp² ring carbon of phenol does not undergo nucleophilic substitution" },
        { prompt: "What is the main product when anisole is brominated in ethanoic acid?", answer: "4-Bromoanisole (p-bromoanisole)" },
      ],
      pyqExampleId: "60a9e34c-d275-40a8-a056-e87de3747d97",
      traps: [
        {
          title: "The halide put on the bigger group",
          body: "When both groups are methyl or primary, the halide goes to the SMALLER group (SN2 at the less crowded carbon). Only a tertiary group takes the halide itself, by SN1.",
        },
        {
          title: "Anisole split into iodobenzene",
          body: "An alkyl aryl ether always breaks at the alkyl-O bond: anisole gives phenol and CH₃I, never iodobenzene and methanol.",
        },
        {
          title: "A meta product for anisole",
          body: "OCH₃, like OH, directs new groups to ortho and para. Writing 3-nitroanisole as a product is wrong.",
        },
      ],
    },
  ],
};
