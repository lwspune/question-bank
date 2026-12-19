import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AP_ETHERS_NOTE: SubtopicNote = {
  subtopicName: "Ethers",
  title: "Ethers: Formula, Preparation, Uses and Metamerism",
  oneLineDefinition:
    "Ethers are R-O-R′ compounds with the general formula CₙH₂ₙ₊₂O, made from alkyl halides with dry silver oxide or sodium alkoxide; diethyl ether was used as an anaesthetic, and ethers show metamerism.",
  whyItMatters:
    "6 questions: two each from 2025 and 2026 and one each from 2023 and 2024. Short answers ask what metamerism is (2025, and again with an example in 2026). The MCQs ask which formula is an ether (2023), what alkyl halides react with to give ethers (2024), the use of diethyl ether in medicine (2025) and the general formula of ethers (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcap-ether-basics",
      name: "Structure, preparation and uses of ethers",
      intuition:
        "An ether is water with both hydrogens replaced by carbon groups. With no O-H left, ethers cannot hydrogen bond with each other, so they are volatile liquids.",
      definition:
        "- **Ether:** an oxygen bonded to two alkyl or aryl groups, R-O-R′. Saturated open-chain ethers have the general formula \\(\\text{C}_n\\text{H}_{2n+2}\\text{O}\\), the same as monohydric alcohols (they are functional isomers).\n" +
        "- **From alkyl halides and dry silver oxide:** \\(2\\text{C}_2\\text{H}_5\\text{Br} + \\text{Ag}_2\\text{O} \\rightarrow \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5 + 2\\text{AgBr}\\). (Moist Ag₂O gives an alcohol.)\n" +
        "- **Williamson synthesis:** \\(\\text{RX} + \\text{R}'\\text{ONa} \\rightarrow \\text{R-O-R}' + \\text{NaX}\\).\n" +
        "- **From alcohols:** heating ethanol with conc. H₂SO₄ at 413 K gives diethyl ether.\n" +
        "- **Uses of diethyl ether:** a general anaesthetic in surgery (in the past) and a common solvent.",
      table: {
        columns: ["Formula type", "Class", "Example"],
        rows: [
          { cells: ["R-O-R", "Ether", "CH₃OCH₃"] },
          { cells: ["R-CHO", "Aldehyde", "CH₃CHO"] },
          { cells: ["R₂C=O", "Ketone", "CH₃COCH₃"] },
          { cells: ["R-COOH", "Carboxylic acid", "CH₃COOH"] },
        ],
      },
      practiceSet: [
        { prompt: "What does ethanol give when heated with conc. H₂SO₄ at 413 K?", answer: "Diethyl ether" },
        { prompt: "Write the molecular formula of the ether with three carbon atoms.", answer: "C₃H₈O (methoxyethane)" },
        { prompt: "With which reagent does an alkyl halide give an alcohol rather than an ether?", answer: "Moist silver oxide" },
      ],
      pyqExampleId: "0973c547-7443-4371-b2e6-75b4c117b848",
      traps: [
        {
          title: "Ether formula as CₙH₂ₙO",
          body: "CₙH₂ₙO fits aldehydes and ketones. Ethers, like monohydric alcohols, are CₙH₂ₙ₊₂O.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcap-metamerism",
      name: "Metamerism",
      intuition:
        "Keep the same functional group and the same formula, but share the carbons differently on its two sides. The molecules are different compounds called metamers.",
      definition:
        "- **Metamerism:** structural isomerism in which compounds with the same molecular formula and the same functional group differ in the alkyl groups on either side of that group.\n" +
        "- It is shown by compounds with a polyvalent group in the chain: ethers (-O-), ketones (>C=O), secondary amines (-NH-), thioethers (-S-).\n" +
        "- **Example:** C₄H₁₀O ethers: diethyl ether C₂H₅OC₂H₅ and methyl propyl ether CH₃OC₃H₇.",
      table: {
        columns: ["Formula", "Metamer 1", "Metamer 2"],
        rows: [
          { cells: ["C₄H₁₀O", "Diethyl ether", "Methyl propyl ether"] },
          { cells: ["C₅H₁₀O", "Pentan-3-one", "Pentan-2-one"] },
          { cells: ["C₄H₁₁N", "Diethylamine", "Methylpropylamine"] },
        ],
      },
      practiceSet: [
        { prompt: "Are diethyl ether and butan-1-ol metamers?", answer: "No: they have different functional groups (functional isomers)" },
        { prompt: "Name a metamer of pentan-3-one.", answer: "Pentan-2-one" },
      ],
      pyqExampleId: "a76cbfce-df7d-4df4-8647-585fb452995d",
      traps: [
        {
          title: "Metamers with different functional groups",
          body: "Metamers keep the SAME functional group. An ether and an alcohol of the same formula are functional isomers.",
        },
      ],
    },
  ],
};
