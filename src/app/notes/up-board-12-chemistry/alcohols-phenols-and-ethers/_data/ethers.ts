import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AP_ETHERS_NOTE: SubtopicNote = {
  subtopicName: "Ethers",
  title: "Ethers: Preparation, Cleavage by HI and Reactions of Anisole",
  oneLineDefinition:
    "Ethers from alcohols with acid at 413 K and by Williamson synthesis, the limits of each method, how hot HI or HBr breaks the C-O bond and which halide forms, and ring substitution in anisole.",
  whyItMatters:
    "28 questions, all from UP Board papers. Williamson synthesis is the favourite: a short note or an equation every year from 2023 to 2026. Every year the board also asks what an ether gives with HI or HBr (anisole, ethoxybenzene, ethyl methyl ether, an ether with a tertiary group), and in 2025 and 2026 the mechanism of diethyl ether with HI. It asks for an ether from an alcohol and acid at 413 K (2023, 2025, 2026), the acylation and nitration of anisole or ethoxybenzene (2024, 2025, 2026), and in 2026 four examples showing that the alkoxy group activates the ring.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcap-ether-413",
      name: "Ethers from alcohols with acid at 413 K",
      intuition:
        "Hot sulphuric acid can take water out of an alcohol in two ways. At 443 K one molecule loses water and an alkene forms. At the lower temperature of 413 K, with the alcohol in excess, one alcohol molecule attacks another that the acid has protonated, water is pushed out, and the two groups end up joined through one oxygen.",
      definition:
        "- Ethanol with concentrated H₂SO₄ gives ethene at 443 K and ethoxyethane (diethyl ether) at 413 K.\n" +
        "- The ether forms by a nucleophilic bimolecular reaction (SN2): an alcohol molecule attacks a protonated alcohol molecule.\n" +
        "- Step 1, protonation: \\(\\text{CH}_3\\text{CH}_2-\\text{OH} + \\text{H}^+ \\rightarrow \\text{CH}_3\\text{CH}_2-\\overset{+}{\\text{O}}\\text{H}_2\\).\n" +
        "- Step 2, a second ethanol molecule attacks and water leaves: \\(\\text{CH}_3\\text{CH}_2-\\text{OH} + \\text{CH}_3\\text{CH}_2-\\overset{+}{\\text{O}}\\text{H}_2 \\rightarrow \\text{CH}_3\\text{CH}_2-\\overset{+}{\\text{O}}(\\text{H})-\\text{CH}_2\\text{CH}_3 + \\text{H}_2\\text{O}\\).\n" +
        "- Step 3, a proton is lost: \\(\\text{CH}_3\\text{CH}_2-\\overset{+}{\\text{O}}(\\text{H})-\\text{CH}_2\\text{CH}_3 \\rightarrow \\text{CH}_3\\text{CH}_2-\\text{O}-\\text{CH}_2\\text{CH}_3 + \\text{H}^+\\).\n" +
        "- The method suits only ethers with primary, unhindered alkyl groups, and the temperature must be kept low. Secondary and tertiary alcohols give alkenes instead.\n" +
        "- **Beyond the NCERT book:** UP 2025 asked what happens when phenol and methanol vapour pass over hot thoria (ThO₂). Water is lost and anisole forms: \\(\\text{C}_6\\text{H}_5\\text{OH} + \\text{CH}_3\\text{OH} \\xrightarrow{\\text{ThO}_2,\\ \\Delta} \\text{C}_6\\text{H}_5\\text{OCH}_3 + \\text{H}_2\\text{O}\\). Learn the equation; the present NCERT book does not cover it.",
      formula: {
        label: "Diethyl ether from ethanol",
        latex: "2\\,\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4,\\ 413\\ \\text{K}} \\text{C}_2\\text{H}_5-\\text{O}-\\text{C}_2\\text{H}_5 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Write the mechanism for the formation of 1-propoxypropane from propan-1-ol in the presence of concentrated H₂SO₄.",
        steps: [
          "Step 1, protonation: \\(\\text{C}_3\\text{H}_7-\\text{OH} + \\text{H}^+ \\rightarrow \\text{C}_3\\text{H}_7-\\overset{+}{\\text{O}}\\text{H}_2\\).",
          "Step 2, SN2 attack by a second propan-1-ol molecule as water leaves: \\(\\text{C}_3\\text{H}_7-\\text{OH} + \\text{C}_3\\text{H}_7-\\overset{+}{\\text{O}}\\text{H}_2 \\rightarrow \\text{C}_3\\text{H}_7-\\overset{+}{\\text{O}}(\\text{H})-\\text{C}_3\\text{H}_7 + \\text{H}_2\\text{O}\\).",
          "Step 3, loss of a proton: \\(\\text{C}_3\\text{H}_7-\\overset{+}{\\text{O}}(\\text{H})-\\text{C}_3\\text{H}_7 \\rightarrow \\text{C}_3\\text{H}_7-\\text{O}-\\text{C}_3\\text{H}_7 + \\text{H}^+\\), where C₃H₇ is CH₃CH₂CH₂.",
        ],
        answer: "Protonation, SN2 attack by a second alcohol molecule with loss of water, then loss of H⁺",
      },
      selfCheckExample: {
        prompt: "Why can di-tert-butyl ether not be made by heating 2-methylpropan-2-ol with acid?",
        steps: [
          "The alcohol is tertiary, so it loses water very easily to form an alkene.",
          "Elimination wins over substitution, and the bulky group also blocks SN2 attack.",
        ],
        answer: "2-Methylpropene forms instead of the ether",
      },
      practiceSet: [
        { prompt: "Write the equation for methoxymethane from methanol by acid dehydration.", answer: "\\(2\\,\\text{CH}_3\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4} \\text{CH}_3-\\text{O}-\\text{CH}_3 + \\text{H}_2\\text{O}\\)" },
        { prompt: "By what kind of reaction does the second alcohol molecule attack the protonated alcohol?", answer: "Nucleophilic bimolecular substitution, SN2" },
        { prompt: "Why is this method used only for ethers with primary alkyl groups?", answer: "Secondary and tertiary alcohols give alkenes instead, because elimination competes with substitution" },
      ],
      pyqExampleId: "be3b2ac7-5c51-4098-b565-1b1e1f5068e9",
      traps: [
        {
          title: "The two temperatures swapped",
          body: "With concentrated H₂SO₄, ethanol gives the ether at the lower temperature (413 K) and ethene at the higher one (443 K). Check the number on the arrow before you write the product.",
        },
        {
          title: "A carbocation in the ether mechanism",
          body: "The ether forms by SN2: a whole alcohol molecule attacks the protonated alcohol while water leaves. Do not show a free carbocation as in the dehydration to ethene.",
        },
        {
          title: "Two different alcohols together",
          body: "Heating a mixture of two alcohols with acid gives three ethers, not one, because any molecule can attack any protonated molecule. Use Williamson synthesis for a mixed ether.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcap-williamson",
      name: "Williamson synthesis and its limits",
      intuition:
        "A sodium alkoxide is a negatively charged oxygen looking for a carbon to attack. Given a primary alkyl halide, it attacks the carbon from the back and pushes out the halide ion: an ether forms. Given a crowded tertiary halide, the alkoxide acts as a base instead, pulls off a hydrogen, and an alkene forms. So the bulky group must be on the alkoxide and the small group on the halide.",
      definition:
        "- An alkyl halide is heated with a sodium alkoxide. It is the key laboratory method for both symmetrical and unsymmetrical ethers.\n" +
        "- It is an **SN2** attack of the alkoxide ion on a **primary** alkyl halide. Ethers with a secondary or tertiary group can still be made if that group is on the alkoxide.\n" +
        "- With secondary and tertiary halides, elimination competes with substitution; with a tertiary halide an alkene is the only product, because alkoxides are strong bases as well as nucleophiles. CH₃ONa with (CH₃)₃C-Br gives only 2-methylpropene.\n" +
        "- Phenols are used as sodium phenoxide: \\(\\text{C}_6\\text{H}_5\\text{ONa} + \\text{CH}_3\\text{I} \\rightarrow \\text{C}_6\\text{H}_5\\text{OCH}_3 + \\text{NaI}\\). An aryl halide cannot be the halide part.\n" +
        "- A full-mark short note has five parts: what reacts, the general equation, one worked example, the type (SN2), and the limit (primary halide; a tertiary halide gives an alkene).",
      formula: {
        label: "Williamson synthesis",
        latex: "\\text{R}-\\text{X} + \\text{R}'-\\text{O}^-\\text{Na}^+ \\rightarrow \\text{R}-\\text{O}-\\text{R}' + \\text{NaX}",
        symbols: [
          { symbol: "\\(\\text{R}-\\text{X}\\)", meaning: "the alkyl halide, which should be primary" },
          { symbol: "\\(\\text{R}'-\\text{O}^-\\text{Na}^+\\)", meaning: "the sodium alkoxide or phenoxide, which may carry the bulky group" },
        ],
      },
      authoredExample: {
        prompt: "How would you prepare 2-ethoxy-2-methylbutane by Williamson synthesis? Why is the other possible pair not used?",
        steps: [
          "The ether is \\((\\text{CH}_3)_2\\text{C}(\\text{OC}_2\\text{H}_5)\\text{CH}_2\\text{CH}_3\\): one group is tertiary, the other is ethyl.",
          "The tertiary group must come from the alkoxide: \\((\\text{CH}_3)_2\\text{C}(\\text{ONa})\\text{CH}_2\\text{CH}_3 + \\text{C}_2\\text{H}_5\\text{Br} \\rightarrow (\\text{CH}_3)_2\\text{C}(\\text{OC}_2\\text{H}_5)\\text{CH}_2\\text{CH}_3 + \\text{NaBr}\\).",
          "The other pair, 2-bromo-2-methylbutane with sodium ethoxide, puts the halogen on a tertiary carbon. The ethoxide acts as a base, and alkenes (methylbutenes) form instead of the ether.",
        ],
        answer: "Sodium 2-methylbutan-2-oxide with bromoethane",
      },
      selfCheckExample: {
        prompt: "Which pair gives methoxybenzene: (a) bromobenzene with sodium methoxide, or (b) sodium phenoxide with iodomethane? Give the reason.",
        steps: [
          "In (a) the halogen sits on a benzene ring carbon. An aryl halide does not undergo SN2 attack.",
          "In (b) the halide is a methyl halide, open to attack by the phenoxide ion.",
        ],
        answer: "Pair (b)",
      },
      practiceSet: [
        { prompt: "Complete: \\(\\text{C}_2\\text{H}_5\\text{ONa} + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} \\rightarrow\\)", answer: "\\(\\text{C}_2\\text{H}_5-\\text{O}-\\text{CH}_2\\text{CH}_2\\text{CH}_3 + \\text{NaBr}\\) (1-ethoxypropane)" },
        { prompt: "Why should the alkyl halide in Williamson synthesis be primary?", answer: "SN2 attack needs an open carbon; with secondary and tertiary halides elimination competes, and a tertiary halide gives only an alkene" },
        { prompt: "Can Williamson synthesis make a symmetrical ether? Give an example.", answer: "Yes: sodium methoxide with iodomethane gives methoxymethane" },
      ],
      pyqExampleId: "76f45552-bedf-4474-a24f-0ee5d23161e8",
      traps: [
        {
          title: "The tertiary group on the halide",
          body: "A tertiary alkyl halide with an alkoxide gives an alkene, not an ether. Put the tertiary group on the alkoxide and use a primary halide.",
        },
        {
          title: "Bromobenzene as the halide",
          body: "An aryl halide cannot be used. The aryl group enters as sodium phenoxide.",
        },
        {
          title: "A short note that is only an equation",
          body: "For a 2 or 3 mark note write the general equation, a named example, that it is SN2, and the limit with tertiary halides. The bare equation R-X + R′ONa wins only part of the marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcap-ether-hi",
      name: "Cleavage of ethers by HI and HBr",
      intuition:
        "Ethers are unreactive, but hot concentrated HI splits the C-O bond. H⁺ first sits on the ether oxygen; then the iodide ion attacks one of the two carbons. It normally picks the less crowded carbon (SN2). If one group is tertiary, that group leaves as a stable carbocation (SN1) and ends up as the iodide. The bond from oxygen to a benzene ring never breaks.",
      definition:
        "- The C-O bond of an ether breaks only under drastic conditions: excess hydrogen halide at high temperature. Order of reactivity: HI > HBr > HCl.\n" +
        "- Step 1, the ether oxygen is protonated: \\(\\text{R}-\\text{O}-\\text{R}' + \\text{HI} \\rightleftharpoons \\text{R}-\\overset{+}{\\text{O}}(\\text{H})-\\text{R}' + \\text{I}^-\\).\n" +
        "- Step 2, I⁻ attacks the less substituted carbon by SN2, and an alcohol molecule leaves: with methoxyethane, \\(\\text{I}^- + \\text{CH}_3-\\overset{+}{\\text{O}}(\\text{H})-\\text{C}_2\\text{H}_5 \\rightarrow \\text{CH}_3\\text{I} + \\text{C}_2\\text{H}_5\\text{OH}\\).\n" +
        "- Step 3, with excess HI at high temperature the alcohol formed is also turned into its iodide: \\(\\text{C}_2\\text{H}_5\\text{OH} + \\text{HI} \\rightarrow \\text{C}_2\\text{H}_5\\text{I} + \\text{H}_2\\text{O}\\).\n" +
        "- With primary or secondary groups, the smaller group becomes the alkyl iodide (SN2).\n" +
        "- If one group is tertiary, the tertiary iodide forms and the other group stays as the alcohol (SN1): \\((\\text{CH}_3)_3\\text{C}-\\text{O}-\\text{CH}_3 + \\text{HI} \\rightarrow (\\text{CH}_3)_3\\text{C}-\\text{I} + \\text{CH}_3\\text{OH}\\).\n" +
        "- An alkyl aryl ether always gives phenol and an alkyl halide: the O-aryl bond has partial double bond character, and phenol does not react further because its sp² carbon does not undergo nucleophilic substitution.",
      formula: {
        label: "Dialkyl ether with excess HI",
        latex: "\\text{R}-\\text{O}-\\text{R} + 2\\,\\text{HI} \\xrightarrow{\\Delta} 2\\,\\text{R}-\\text{I} + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Write the products and the mechanism when 1-methoxypropane is heated with one mole of HI.",
        steps: [
          "Step 1: \\(\\text{CH}_3-\\text{O}-\\text{CH}_2\\text{CH}_2\\text{CH}_3 + \\text{HI} \\rightleftharpoons \\text{CH}_3-\\overset{+}{\\text{O}}(\\text{H})-\\text{CH}_2\\text{CH}_2\\text{CH}_3 + \\text{I}^-\\).",
          "Both groups are primary, so the reaction is SN2 and I⁻ attacks the less crowded methyl carbon.",
          "Step 2: \\(\\text{I}^- + \\text{CH}_3-\\overset{+}{\\text{O}}(\\text{H})-\\text{CH}_2\\text{CH}_2\\text{CH}_3 \\rightarrow \\text{CH}_3\\text{I} + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{OH}\\).",
        ],
        answer: "Iodomethane and propan-1-ol",
      },
      selfCheckExample: {
        prompt: "Write the products when 2-ethoxy-2-methylpropane is heated with HI.",
        steps: [
          "One group is tertiary, so the reaction follows SN1: the stable (CH₃)₃C⁺ forms as ethanol leaves.",
          "The tertiary carbocation takes the iodide ion.",
        ],
        answer: "2-Iodo-2-methylpropane, (CH₃)₃C-I, and ethanol",
      },
      practiceSet: [
        { prompt: "What does propoxybenzene give with hot HI?", answer: "Phenol and 1-iodopropane: the O-C₆H₅ bond does not break" },
        { prompt: "Arrange HBr, HCl and HI in order of reactivity towards ethers.", answer: "HI > HBr > HCl" },
        { prompt: "What does 1-ethoxypropane give with excess HI on heating?", answer: "Iodoethane and 1-iodopropane, with water" },
      ],
      pyqExampleId: "3fba7026-e55e-40f0-9cf7-a908b52a5296",
      traps: [
        {
          title: "The smaller-group rule has an exception",
          body: "Usually the smaller alkyl group becomes the iodide. When one group is tertiary the reaction is SN1 and the tertiary group takes the iodine, while the other group becomes the alcohol.",
        },
        {
          title: "Iodobenzene from an aryl ether",
          body: "An alkyl aryl ether always gives phenol and an alkyl halide. Iodobenzene never forms, even with excess HI.",
        },
        {
          title: "Missing the word excess",
          body: "One mole of HI gives an alcohol and an alkyl iodide. Excess HI turns the alcohol into a second alkyl iodide. Read the question for the amount before you write the products.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcap-anisole",
      name: "Anisole: preparation and ring substitution",
      intuition:
        "In anisole the OCH₃ group behaves much like the OH of phenol. Its oxygen pushes electron density into the ring by resonance, mostly onto the ortho and para carbons. So anisole reacts with electrophiles faster than benzene, sometimes without a catalyst, and always gives an ortho and a para product, with the para product as the main one.",
      definition:
        "- **Preparation:** phenol with NaOH gives sodium phenoxide; heating with iodomethane gives anisole (Williamson synthesis).\n" +
        "- The alkoxy group (-OR) **activates** the ring towards electrophilic substitution and **directs** to the ortho and para positions, just as the OH group of phenol does.\n" +
        "- **Halogenation:** anisole reacts with bromine in ethanoic acid even without FeBr₃, which shows the activation. The para isomer forms in 90% yield.\n" +
        "- **Friedel-Crafts reactions:** with an alkyl halide or an acyl halide and anhydrous AlCl₃, the alkyl or acyl group goes to the ortho and para positions.\n" +
        "- **Nitration:** a mixture of concentrated H₂SO₄ and HNO₃ gives ortho and para nitroanisole.\n" +
        "- A question asking you to show that the -OR group activates the ring wants several of these reactions, each with its equation and both products named.",
      table: {
        columns: ["Reaction of anisole", "Reagents", "Products (para is the main one)"],
        rows: [
          {
            cells: ["Preparation", "Phenol with NaOH, then CH₃I", "Anisole (methoxybenzene) and NaI"],
            pyqExampleId: "51d22c24-9892-4591-b28e-1889a6e57420",
            noteAmber: "Board 2025 asked the preparation and three reactions of anisole together.",
          },
          { cells: ["Bromination", "Br₂ in ethanoic acid, no catalyst", "4-Bromoanisole (about 90%) and 2-bromoanisole"] },
          { cells: ["Friedel-Crafts alkylation", "CH₃Cl with anhydrous AlCl₃", "4-Methoxytoluene and 2-methoxytoluene"] },
          {
            cells: ["Friedel-Crafts acylation", "CH₃COCl with anhydrous AlCl₃", "4-Methoxyacetophenone and 2-methoxyacetophenone"],
            pyqExampleId: "9a0660f3-6e94-4dc2-a393-a68582ca8767",
            noteAmber: "Board 2024, 2025 and 2026 asked this.",
          },
          {
            cells: ["Nitration", "Conc. H₂SO₄ and conc. HNO₃", "4-Nitroanisole and 2-nitroanisole"],
            pyqExampleId: "de89046a-4c3d-406d-9858-43ea738ac549",
            noteAmber: "Board 2024 asked this for ethoxybenzene, 2025 for anisole.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Ethoxybenzene is treated with bromine in ethanoic acid. Name the main product.",
        steps: [
          "The OC₂H₅ group activates the ring like OCH₃ and directs to ortho and para.",
          "As with anisole, the para product is the main one.",
        ],
        answer: "1-Bromo-4-ethoxybenzene (with some of the ortho isomer)",
      },
      practiceSet: [
        { prompt: "Why does anisole react with bromine without FeBr₃?", answer: "The OCH₃ group activates the ring by pushing electron density into it" },
        { prompt: "Is the -OCH₃ group ortho, para directing or meta directing?", answer: "Ortho, para directing, and activating" },
        { prompt: "Name the two products of the nitration of anisole.", answer: "2-Nitroanisole and 4-nitroanisole (para major)" },
      ],
      pyqExampleId: "e213a656-e1c1-4a3e-b108-4d94326a09ad",
      traps: [
        {
          title: "Only one product",
          body: "Substitution on anisole gives an ortho and a para product. Write both and mark the para one as the main product.",
        },
        {
          title: "HI attacking the ring",
          body: "Anisole with HI breaks the O-CH₃ bond and gives phenol and iodomethane. The ring keeps its oxygen; no iodobenzene forms.",
        },
      ],
    },
  ],
};
