import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AP_ETHERS_NOTE: SubtopicNote = {
  subtopicName: "Ethers",
  title: "Ethers: Simple and Mixed, Dehydration of Ethanol and Williamson Synthesis",
  oneLineDefinition:
    "An ether R-O-R′ is simple (symmetrical) when both groups are the same and mixed (unsymmetrical) when they differ; ethers are made by heating ethanol with conc. H₂SO₄ at 413 K or by Williamson synthesis, an alkyl halide with a sodium alkoxide.",
  whyItMatters:
    "3 questions, all one-mark objective parts: a 2023 blank asked what reacts with sodium alkoxide in Williamson synthesis, and two 2025 MCQs asked which of four ethers is asymmetrical and what ethanol gives with conc. H₂SO₄ at 413 K. The 2026 long answer and its OR also opened by asking one example each of a simple and a mixed ether.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcap-simple-mixed",
      name: "Simple and mixed ethers, and how they are named",
      intuition:
        "Cover the oxygen with your finger and look at the two groups left on either side. If they are the same, the ether is simple; if they differ in any way, even methyl against ethyl, it is mixed.",
      definition:
        "- **Simple or symmetrical ether:** the two alkyl or aryl groups on the oxygen are the same, as in diethyl ether, C₂H₅OC₂H₅.\n" +
        "- **Mixed or unsymmetrical ether:** the two groups differ, as in C₂H₅OCH₃ and C₂H₅OC₆H₅.\n" +
        "- **Common name:** the two group names in alphabetical order, then the word ether: ethyl methyl ether. Equal groups take di: dipropyl ether.\n" +
        "- **IUPAC name:** an alkoxyalkane. The larger group is the parent; the smaller one with its oxygen is the prefix (methoxy, ethoxy). With a benzene ring the parent is benzene: methoxybenzene is anisole, ethoxybenzene is phenetole.",
      table: {
        columns: ["Ether", "Common name", "IUPAC name", "Type"],
        rows: [
          { cells: ["CH₃OC₂H₅", "Ethyl methyl ether", "Methoxyethane", "Mixed"] },
          { cells: ["C₃H₇OC₃H₇ (straight chains)", "Di-n-propyl ether", "1-Propoxypropane", "Simple"] },
          { cells: ["C₂H₅OC₆H₅", "Ethyl phenyl ether (phenetole)", "Ethoxybenzene", "Mixed"] },
          { cells: ["CH₃OCH₂CH₂CH₃", "Methyl n-propyl ether", "1-Methoxypropane", "Mixed"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is CH₃CH₂CH₂-O-CH₂CH₃ a simple or a mixed ether? Give its IUPAC name.",
        steps: [
          "The groups on the oxygen are propyl (three carbons) and ethyl (two carbons). They differ, so the ether is mixed.",
          "The larger group, propane, is the parent and ethoxy sits on its carbon 1.",
        ],
        answer: "A mixed ether, 1-ethoxypropane",
      },
      practiceSet: [
        { prompt: "Give the common name of C₂H₅OC₆H₅.", answer: "Ethyl phenyl ether (phenetole)" },
        { prompt: "Write one example of a simple ether.", answer: "Diethyl ether, C₂H₅OC₂H₅ (any ether with two equal groups)" },
        { prompt: "Give the IUPAC name of CH₃OCH(CH₃)₂.", answer: "2-Methoxypropane" },
      ],
      pyqExampleId: "bddbd77a-15f8-4b49-a84c-f99d09d6ac58",
      traps: [
        {
          title: "Two aryl groups taken as mixed",
          body: "An ether is mixed only if its two groups differ. Two phenyl groups, or two ethyl groups, make a simple ether, however large the groups are.",
        },
        {
          title: "The smaller group used as the parent",
          body: "In an alkoxyalkane the larger group is the parent alkane. CH₃OCH₂CH₂CH₃ is 1-methoxypropane, not propoxymethane.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcap-ether-making",
      name: "Making ethers: dehydration of ethanol and Williamson synthesis",
      intuition:
        "Either let two alcohol molecules share the loss of one water molecule, or let an alkoxide ion knock the halogen off an alkyl halide. The first works only for simple primary ethers; the second makes simple and mixed ethers alike, if the halide is chosen well.",
      definition:
        "- **Dehydration of an alcohol:** conc. H₂SO₄ at 413 K turns ethanol mainly into ethoxyethane: \\(2\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4,\\ 413\\ \\text{K}} \\text{C}_2\\text{H}_5\\text{OC}_2\\text{H}_5 + \\text{H}_2\\text{O}\\). At 443 K the same mixture gives ethene. In the mechanism, one alcohol molecule attacks a protonated alcohol molecule (SN2).\n" +
        "- This route suits ethers with primary alkyl groups only: secondary and tertiary alcohols give alkenes.\n" +
        "- **Williamson synthesis:** an alkyl halide reacts with a sodium alkoxide, an SN2 attack of the alkoxide ion. It makes both simple and mixed ethers. Phenols react too, as their phenoxide ions.\n" +
        "- **Choose a primary halide:** with a tertiary alkyl halide the alkoxide acts as a base and removes HX, so an alkene forms instead of an ether.\n" +
        "- **Old syllabus (Board 2020):** diethyl ether passed over hot alumina loses water to give ethene, and chlorine in sunlight replaces all ten of its hydrogens to give perchlorodiethyl ether. The present NCERT book does not teach these.",
      formula: {
        label: "Williamson synthesis",
        latex: "\\text{R-X} + \\text{R}'\\text{-ONa} \\rightarrow \\text{R-O-R}' + \\text{NaX}",
        symbols: [
          { symbol: "\\(\\text{R-X}\\)", meaning: "the alkyl halide, best a primary one" },
          { symbol: "\\(\\text{R}'\\text{-ONa}\\)", meaning: "the sodium alkoxide or sodium phenoxide" },
        ],
      },
      authoredExample: {
        prompt: "Write the Williamson synthesis of ethoxybenzene (phenetole), and say why bromobenzene with sodium ethoxide is not used.",
        steps: [
          "The two groups are phenyl and ethyl. The ethyl group can come as a primary halide, bromoethane, and the phenyl group as sodium phenoxide.",
          "\\(\\text{C}_6\\text{H}_5\\text{ONa} + \\text{C}_2\\text{H}_5\\text{Br} \\rightarrow \\text{C}_6\\text{H}_5\\text{-O-C}_2\\text{H}_5 + \\text{NaBr}\\)",
          "The other way round fails: the C-Br bond on a benzene ring is not broken by an SN2 attack, so bromobenzene does not react with sodium ethoxide.",
        ],
        answer: "Sodium phenoxide with bromoethane gives ethoxybenzene and NaBr",
      },
      selfCheckExample: {
        prompt: "2-Bromo-2-methylpropane is warmed with sodium methoxide. Why is the main product 2-methylpropene and not an ether?",
        steps: [
          "The halide is tertiary, so its carbon is crowded and an SN2 attack is blocked.",
          "The methoxide ion acts as a base instead and removes HBr: \\((\\text{CH}_3)_3\\text{C-Br} \\rightarrow (\\text{CH}_3)_2\\text{C=CH}_2\\).",
        ],
        answer: "Elimination wins over substitution with a tertiary halide, so the alkene forms",
      },
      practiceSet: [
        { prompt: "Is Williamson synthesis an SN1 or an SN2 reaction?", answer: "SN2" },
        { prompt: "Which ether forms from sodium methoxide and bromoethane?", answer: "Methoxyethane, CH₃OC₂H₅" },
        { prompt: "Why is di-tert-butyl ether not made by heating tert-butyl alcohol with acid?", answer: "A tertiary alcohol loses water to give an alkene, not an ether" },
      ],
      pyqExampleId: "c08529f5-0a7f-4e21-8bab-7075bb74f3c7",
      traps: [
        {
          title: "The two temperatures swapped",
          body: "Ethanol with conc. H₂SO₄ gives the ETHER at the lower temperature and ETHENE at the higher one. Learn the pair together.",
        },
        {
          title: "A tertiary halide in Williamson synthesis",
          body: "Put the tertiary group on the alkoxide side and use a primary halide. A tertiary halide with an alkoxide gives an alkene.",
        },
        {
          title: "The alcohol written in place of the alkoxide",
          body: "Williamson synthesis needs the sodium alkoxide, RONa, made by adding sodium to the alcohol. An alcohol and an alkyl halide alone do not give the ether.",
        },
      ],
    },
  ],
};
