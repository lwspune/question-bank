import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_AP_ETHERS_NOTE: SubtopicNote = {
  subtopicName: "Ethers: Preparation, Cleavage and Substitution",
  title: "Ethers: Preparation, Cleavage and Substitution",
  oneLineDefinition:
    "How ethers are named and made (dehydration of alcohols and Williamson's synthesis), which bond a hydrogen halide breaks, and where an electrophile enters the ring of anisole.",
  whyItMatters:
    "This page has 8 of the chapter's 19 questions, six of them from 2025. Four are on making and classifying ethers, three on cleavage by hydrogen halides, and one on bromination of anisole.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcap-ether-preparation",
      name: "Making and classifying ethers",
      intuition:
        "An ether is two carbon groups on one oxygen, R-O-R′. There are two ways to join them: squeeze water out of two alcohol molecules with acid, or let an alkoxide ion push a halide off an alkyl halide. The second is far more general, as long as the halide is on a carbon that is easy to reach.",
      definition:
        "- **Symmetrical** ethers have the same group on both sides (C₂H₅OC₂H₅); **unsymmetrical** ones differ (CH₃OC₂H₅).\n" +
        "- By the groups: **dialkyl** (both alkyl), **alkyl aryl** (one alkyl, one aryl, such as anisole C₆H₅OCH₃, methoxybenzene), **diaryl** (both aryl, C₆H₅OC₆H₅).\n" +
        "- **Dehydration of alcohols** with concentrated H₂SO₄: at 413 K two ethanol molecules condense to ethoxyethane; at 443 K one ethanol molecule loses water to ethene. It works only for primary alcohols; secondary and tertiary ones give alkenes.\n" +
        "- **Williamson's synthesis**: sodium alkoxide + alkyl halide → ether + NaX. The alkoxide attacks the carbon of the halide from the back in a single step (SN2), so the halide must be primary. With a tertiary halide the alkoxide acts as a base and an alkene forms instead.\n" +
        "- For an alkyl aryl ether, use the phenoxide and the alkyl halide: C₆H₅O⁻Na⁺ + CH₃I → anisole. An aryl halide does not react with an alkoxide.",
      table: {
        columns: ["Ether", "Type"],
        rows: [
          { cells: ["CH₃OCH₃", "Dialkyl, symmetrical"] },
          { cells: ["CH₃OC₂H₅", "Dialkyl, unsymmetrical"] },
          { cells: ["C₆H₅OCH₃ (anisole)", "Alkyl aryl"] },
          { cells: ["C₆H₅OC₆H₅ (diphenyl ether)", "Diaryl"] },
        ],
      },
      selfCheckExample: {
        prompt: "To make tert-butyl methyl ether by Williamson's synthesis, which pair do you use?",
        steps: [
          "The halide must be on a carbon the alkoxide can reach; a tertiary halide would give an alkene.",
          "So the tertiary group goes on the alkoxide and the methyl group on the halide.",
        ],
        answer: "Sodium tert-butoxide and methyl bromide (or iodide)",
      },
      practiceSet: [
        { prompt: "Is C₂H₅OC₂H₅ symmetrical or unsymmetrical?", answer: "Symmetrical" },
        { prompt: "Which reagent pair makes anisole?", answer: "Sodium phenoxide and methyl iodide" },
        { prompt: "What does a tertiary alkyl halide give with sodium ethoxide?", answer: "An alkene" },
      ],
      pyqExampleId: "2f1536e8-2234-4051-8edb-e995153d4b22",
      traps: [
        {
          title: "Never put the tertiary group on the halide",
          body: "Sodium methoxide and tert-butyl bromide give 2-methylpropene, not the ether. The bulky group must be on the alkoxide side.",
        },
        {
          title: "The aryl group must come from the phenoxide",
          body: "Bromobenzene does not react with an alkoxide, so an alkyl aryl ether is made from a phenoxide and an alkyl halide, never the other way round.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcap-ether-cleavage",
      name: "Cleavage of ethers by hydrogen halides",
      intuition:
        "Ethers are unreactive, but a concentrated hydrogen halide first puts H⁺ on the oxygen and then a halide ion pulls one carbon away. Which side breaks depends on which carbon can be reached or which carbocation is stable, and an aryl-oxygen bond never breaks at all.",
      definition:
        "- Order of reactivity: **HI > HBr > HCl**. HI is the strongest acid and iodide the best nucleophile.\n" +
        "- With **two primary or methyl groups**, iodide attacks the less hindered carbon (SN2): CH₃OC₂H₅ + HI → CH₃I + C₂H₅OH.\n" +
        "- With a **tertiary group**, the protonated ether falls apart to the stable tertiary carbocation (SN1), and the halide ends up on the tertiary carbon.\n" +
        "- With an **alkyl aryl ether**, the aryl-O bond has partial double-bond character and the phenyl cation is unstable, so the products are always **phenol + alkyl halide**.\n" +
        "- Excess HI converts the alcohol formed into a second alkyl iodide.",
      table: {
        columns: ["Ether + HI", "Products"],
        rows: [
          { cells: ["CH₃OCH₂CH₃", "CH₃I + CH₃CH₂OH"] },
          { cells: ["C₆H₅OCH₃ (anisole)", "C₆H₅OH + CH₃I"] },
          { cells: ["C₂H₅OC₂H₅, excess HI", "2 C₂H₅I + H₂O"] },
        ],
      },
      selfCheckExample: {
        prompt: "Phenetole (C₆H₅OC₂H₅) is heated with HBr. What forms?",
        steps: ["The aryl-O bond does not break; bromide attacks the ethyl carbon."],
        answer: "Phenol and bromoethane",
      },
      practiceSet: [
        { prompt: "Which hydrogen halide cleaves ethers most readily?", answer: "HI" },
        { prompt: "Why is iodobenzene never a product of anisole and HI?", answer: "The aryl-O bond has partial double-bond character" },
        { prompt: "What does methoxymethane give with excess HI?", answer: "Two CH₃I and water" },
      ],
      pyqExampleId: "5da6ed72-b14d-491f-9943-e5cf51a5b95a",
      traps: [
        {
          title: "Phenol, not a halobenzene",
          body: "An alkyl aryl ether always gives phenol and an alkyl halide with HX. Any option with C₆H₅X is wrong.",
        },
        {
          title: "HF is the weakest, not the strongest",
          body: "Fluoride holds its proton tightly and is a poor nucleophile in water. The order is HI > HBr > HCl, with HF far behind.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcap-anisole-substitution",
      name: "Electrophilic substitution in anisole",
      intuition:
        "The oxygen of a methoxy group shares its lone pair with the ring, just as phenol's OH does. That makes the ring richer in electrons, so anisole reacts faster than benzene, and the new group goes to the ortho and para positions. The methoxy group is bulkier than OH, so para wins.",
      definition:
        "- The –OCH₃ group **activates** the ring (+R outweighs its −I effect) and directs ortho and para.\n" +
        "- **Friedel-Crafts**: CH₃Cl or CH₃COCl with anhydrous AlCl₃ gives the 2- and 4-substituted products, the para one major.\n" +
        "- **Nitration**: concentrated HNO₃ and H₂SO₄ give 2- and 4-nitroanisole.",
      table: {
        columns: ["Reaction of anisole", "Products"],
        rows: [
          { cells: ["CH₃COCl, anhydrous AlCl₃", "4-Methoxyacetophenone (major) and the 2-isomer"] },
          { cells: ["Conc. HNO₃ + H₂SO₄", "4-Nitroanisole (major) and 2-nitroanisole"] },
          { cells: ["CH₃Cl, anhydrous AlCl₃", "4-Methylanisole (major) and 2-methylanisole"] },
        ],
      },
      selfCheckExample: {
        prompt: "Anisole is nitrated with concentrated nitric and sulphuric acids. Which product is major?",
        steps: ["The methoxy group directs ortho and para; the para position is less crowded."],
        answer: "4-Nitroanisole",
      },
      practiceSet: [
        { prompt: "Does the methoxy group activate or deactivate the ring?", answer: "Activate" },
        { prompt: "Which positions does –OCH₃ direct to?", answer: "Ortho and para" },
        { prompt: "Which catalyst is used for Friedel-Crafts acylation of anisole?", answer: "Anhydrous AlCl₃" },
      ],
      pyqExampleId: "00db5881-fa2f-43f8-8d64-42dfba1ddb09",
      traps: [
        {
          title: "Alkoxy activates the ring",
          body: "Some printed passages say the alkoxy group deactivates the ring. It activates it: the lone-pair donation into the ring outweighs the pull of the oxygen.",
        },
        {
          title: "Unlike a halogen, alkoxy speeds the ring up",
          body: "Both a halogen and –OCH₃ direct ortho and para, but a halogen slows the ring down while –OCH₃ speeds it up.",
        },
      ],
    },
  ],
};
