import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AP_ETHERS_NOTE: SubtopicNote = {
  subtopicName: "Ethers",
  title: "Ethers: Williamson Synthesis and Substitution in the Anisole Ring",
  oneLineDefinition:
    "Ethers are made in the laboratory by Williamson synthesis, an alkyl halide with a sodium alkoxide, and anisole takes alkyl, acyl, bromo and nitro groups at the ortho and para positions of its ring.",
  whyItMatters:
    "3 questions: one from 2024 and two from 2026 (Exam 1). " +
    "A 2026 fill in the blank asked what an alkyl halide reacts with in Williamson synthesis; the 5-mark questions of 2024 and 2025 on the Alcohols and Phenols page also asked for its equation. " +
    "The other two are about anisole's ring: a 2024 MCQ on anisole with CH₃Cl and anhydrous AlCl₃, and a 2026 short answer asking the products of anisole with ethanoyl chloride.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacap-williamson",
      name: "Williamson synthesis, and ethers by dehydrating alcohols",
      intuition:
        "An alkoxide ion is an oxygen with a spare negative charge. It pushes into the carbon of an alkyl halide from the back and the halide ion falls off, leaving the two carbon groups joined through the oxygen. If that carbon is crowded, the alkoxide grabs a hydrogen instead and an alkene forms.",
      definition:
        "- **Williamson synthesis:** an alkyl halide reacts with a **sodium alkoxide** by an SN2 attack of the alkoxide ion. It makes both symmetrical and unsymmetrical ethers and is the main laboratory method.\n" +
        "- **Choose the pair with care:** the halide should be PRIMARY. With a tertiary halide the alkoxide acts as a base and elimination gives an alkene. A bulky group is therefore put on the alkoxide side.\n" +
        "- **Phenols too:** sodium phenoxide with an alkyl halide gives an alkyl aryl ether, such as ethoxybenzene.\n" +
        "- **By dehydrating an alcohol:** ethanol with conc. H₂SO₄ at 413 K gives ethoxyethane, one alcohol molecule attacking another protonated one. This works for primary alcohols only; secondary and tertiary alcohols give alkenes.",
      formula: {
        label: "Williamson synthesis",
        latex: "\\text{R-X} + \\text{R}'\\text{-O}^-\\text{Na}^+ \\rightarrow \\text{R-O-R}' + \\text{NaX}",
        symbols: [
          { symbol: "\\(\\text{R-X}\\)", meaning: "the alkyl halide, best a primary one" },
          { symbol: "\\(\\text{R}'\\text{-O}^-\\text{Na}^+\\)", meaning: "the sodium alkoxide, which may carry a bulky group" },
        ],
      },
      authoredExample: {
        prompt: "Which halide and which sodium alkoxide should be used to make 2-methoxypropane by Williamson synthesis? Write the equation.",
        steps: [
          "2-Methoxypropane is (CH₃)₂CH-O-CH₃: one methyl group and one isopropyl group on the oxygen.",
          "An isopropyl halide is secondary and would partly eliminate to propene, so the isopropyl group goes on the alkoxide and the methyl group on the halide.",
          "\\((\\text{CH}_3)_2\\text{CH-ONa} + \\text{CH}_3\\text{I} \\rightarrow (\\text{CH}_3)_2\\text{CH-O-CH}_3 + \\text{NaI}\\)",
        ],
        answer: "Sodium isopropoxide with iodomethane gives 2-methoxypropane and NaI",
      },
      selfCheckExample: {
        prompt: "Sodium ethoxide is warmed with 2-bromo-2-methylpropane. Is an ether the main product?",
        steps: [
          "The halide is tertiary, so the ethoxide ion cannot reach its carbon from the back.",
          "It removes a hydrogen instead: \\((\\text{CH}_3)_3\\text{C-Br} + \\text{C}_2\\text{H}_5\\text{ONa} \\rightarrow (\\text{CH}_3)_2\\text{C}{=}\\text{CH}_2 + \\text{C}_2\\text{H}_5\\text{OH} + \\text{NaBr}\\).",
        ],
        answer: "No: the main product is the alkene 2-methylpropene",
      },
      practiceSet: [
        { prompt: "Which ether forms from sodium phenoxide and bromoethane?", answer: "Ethoxybenzene (phenetole), C₆H₅OC₂H₅" },
        { prompt: "By which mechanism does the alkoxide ion react in Williamson synthesis?", answer: "SN2 (nucleophilic substitution)" },
        { prompt: "Why does heating butan-2-ol with conc. H₂SO₄ not give a good yield of an ether?", answer: "It is a secondary alcohol, so it loses water to give an alkene instead" },
      ],
      pyqExampleId: "937ac223-b4cb-48ab-ab8d-4f275a73fa8f",
      traps: [
        {
          title: "A tertiary halide in Williamson synthesis",
          body: "With a tertiary halide the alkoxide acts as a base and gives an alkene. Put the tertiary or bulky group on the ALKOXIDE and use a primary halide.",
        },
        {
          title: "Sodium hydroxide in place of the alkoxide",
          body: "An alkyl halide with aqueous NaOH gives an ALCOHOL. The ether needs a sodium alkoxide, R'ONa, made from the alcohol and sodium.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacap-anisole",
      name: "Electrophilic substitution in anisole, and splitting it with HI",
      intuition:
        "The OCH₃ group of anisole acts on the ring just as phenol's OH does: it pushes electrons into the carbons next to it and opposite it. So a new group goes to ortho or para, the methoxy group stays where it is, and the less crowded para product is usually the major one.",
      definition:
        "- The **methoxy group activates** the ring and directs new groups to the **ortho and para** positions.\n" +
        "- **Bromination:** bromine in ethanoic acid brominates anisole even without an FeBr₃ catalyst; the para isomer forms in about 90% yield.\n" +
        "- **Friedel-Crafts reaction:** an alkyl halide or an acyl halide with **anhydrous AlCl₃** (a Lewis acid) puts an alkyl or acyl group at ortho and para. With ethanoyl chloride, 4-methoxyacetophenone is the major product and 2-methoxyacetophenone the minor one.\n" +
        "- **Nitration:** conc. H₂SO₄ with conc. HNO₃ gives a mixture of 2-nitroanisole and 4-nitroanisole.\n" +
        "- **With hot HI:** the O-CH₃ bond breaks, not the O-ring bond, so anisole gives **phenol and iodomethane**.",
      table: {
        columns: ["Reagent", "Products", "Kind of reaction"],
        rows: [
          { cells: ["Br₂ in ethanoic acid", "4-Bromoanisole (main), some 2-bromoanisole", "Halogenation"] },
          {
            cells: ["CH₃Cl, anhydrous AlCl₃", "2-Methylanisole and 4-methylanisole", "Friedel-Crafts alkylation"],
            noteAmber: "Board 2024 asked this as an MCQ: the products are ortho and para-methylanisoles.",
            pyqExampleId: "41699223-ea9f-4ebb-b772-a3d25776e8d2",
          },
          { cells: ["CH₃COCl, anhydrous AlCl₃", "4-Methoxyacetophenone (major), 2-methoxyacetophenone (minor)", "Friedel-Crafts acylation"] },
          { cells: ["Conc. HNO₃ with conc. H₂SO₄", "2-Nitroanisole and 4-nitroanisole", "Nitration"] },
          { cells: ["Concentrated HI, heat", "Phenol and iodomethane", "Cleavage of the ether"] },
        ],
      },
      selfCheckExample: {
        prompt: "Anisole is treated with bromine in ethanoic acid. Name the main product, and say why no FeBr₃ is needed.",
        steps: [
          "The methoxy group pushes electrons into the ring, so bromine attacks it without a catalyst.",
          "The new Br goes ortho or para; the para position is less crowded and gives most of the product.",
        ],
        answer: "4-Bromoanisole (p-bromoanisole); the activated ring needs no catalyst",
      },
      practiceSet: [
        { prompt: "What does anisole give when heated with concentrated HI?", answer: "Phenol and iodomethane" },
        { prompt: "Name the products of nitrating anisole with conc. HNO₃ and conc. H₂SO₄.", answer: "2-Nitroanisole and 4-nitroanisole" },
        { prompt: "What is the role of anhydrous AlCl₃ in a Friedel-Crafts reaction of anisole?", answer: "It is a Lewis acid catalyst" },
      ],
      pyqExampleId: "d5710f68-5727-4372-9fd5-8d214b1884ab",
      traps: [
        {
          title: "The methoxy group replaced",
          body: "In these reactions the OCH₃ group stays on the ring and the new group enters ortho or para to it. Toluene, which has lost the methoxy group, is a wrong option the board printed.",
        },
        {
          title: "Chlorine written into the ring by CH₃Cl",
          body: "CH₃Cl with AlCl₃ ALKYLATES: a methyl group enters the ring and HCl is lost. Chloroanisoles come from chlorine, not from chloromethane.",
        },
        {
          title: "Iodobenzene and methanol from HI",
          body: "The bond between oxygen and the ring is strong, so HI breaks the O-CH₃ bond. Anisole gives PHENOL and IODOMETHANE, never iodobenzene.",
        },
        {
          title: "Only one product named for acylation",
          body: "Friedel-Crafts acylation of anisole gives BOTH isomers. Name 4-methoxyacetophenone as the major product and 2-methoxyacetophenone as the minor one, and write HCl as the by-product.",
        },
      ],
    },
  ],
};
