import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_AK_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Aldehydes and Ketones: Reductions, Tests and the Alpha Carbon",
  title: "Aldehydes and Ketones: Reductions, Tests and the Alpha Carbon",
  oneLineDefinition:
    "Which reagent reduces a carbonyl group to what, the reagent tests that tell aldehydes, ketones and methyl ketones apart, and why aldol needs an alpha hydrogen while Cannizzaro needs its absence.",
  whyItMatters:
    "This page has 7 of the chapter's 25 questions, three of them MODERATE. One matches four conversions to their reagents, three are on tests (the reagents' make-up, the iodoform test and telling two ketones apart), and three are on the alpha carbon: the most acidic hydrogen, aldol and Cannizzaro.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcak-reductions",
      name: "Reducing and building on the carbonyl group",
      intuition:
        "The same C=O can be taken to three places: an alcohol (add H₂ across it), a CH₂ group (strip the oxygen out completely), or a bigger alcohol (add a carbon group from a Grignard reagent). Each destination has its own reagents, and an ester can be stopped half-way at the aldehyde with a bulky, mild hydride.",
      definition:
        "- **To an alcohol**: NaBH₄ or LiAlH₄, or H₂ with Ni, Pt or Pd. An aldehyde gives a primary alcohol, a ketone a secondary one.\n" +
        "- **To CH₂ (the whole C=O removed)**: **Clemmensen** (zinc amalgam and concentrated HCl) or **Wolff-Kishner** (hydrazine, NH₂NH₂, then KOH in ethylene glycol on heating).\n" +
        "- **Adding a carbon group**: a Grignard reagent RMgX, then water. Methanal gives a primary alcohol, other aldehydes secondary alcohols, ketones tertiary alcohols.\n" +
        "- **Ester or nitrile to aldehyde**: DIBAL-H (diisobutylaluminium hydride), a mild hydride that stops at the aldehyde.\n" +
        "- LiAlH₄ reduces an ester or an acid all the way to a primary alcohol.",
      table: {
        columns: ["Reagent", "What it does to C=O"],
        rows: [
          { cells: ["NaBH₄, LiAlH₄, H₂/Ni", "C=O → CH-OH"] },
          { cells: ["Zn-Hg, conc. HCl (Clemmensen)", "C=O → CH₂"] },
          { cells: ["NH₂NH₂, then KOH in glycol (Wolff-Kishner)", "C=O → CH₂"] },
          { cells: ["RMgX, then H₂O", "Adds R: a larger alcohol"] },
          { cells: ["DIBAL-H", "Ester or nitrile → aldehyde"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which reagent turns propanone into propane, and which turns it into propan-2-ol?",
        steps: [
          "Propane needs the whole C=O replaced by CH₂: Clemmensen or Wolff-Kishner.",
          "Propan-2-ol needs H added across C=O: NaBH₄.",
        ],
        answer: "Zn-Hg with HCl (or NH₂NH₂/KOH) for propane; NaBH₄ for propan-2-ol",
      },
      practiceSet: [
        { prompt: "What does a ketone give with a Grignard reagent, then water?", answer: "A tertiary alcohol" },
        { prompt: "Which reagent reduces a nitrile only as far as the aldehyde?", answer: "DIBAL-H" },
        { prompt: "What are the reagents of the Clemmensen reduction?", answer: "Zinc amalgam and concentrated HCl" },
      ],
      pyqExampleId: "959edcf3-c8f7-4151-a335-2aeab3b7b852",
      traps: [
        {
          title: "Clemmensen and Wolff-Kishner remove the oxygen",
          body: "They give a hydrocarbon (CH₂), not an alcohol. NaBH₄ and LiAlH₄ keep the oxygen as OH.",
        },
        {
          title: "LiAlH₄ overshoots an ester",
          body: "LiAlH₄ takes an ester to the alcohol. To stop at the aldehyde you need the milder DIBAL-H at low temperature.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcak-tests",
      name: "Tests for aldehydes and ketones",
      intuition:
        "Every aldehyde and ketone has a C=O, so a carbonyl test (2,4-DNP) cannot tell them apart. An aldehyde also has an H on its carbonyl carbon, which makes it a reducing agent, so mild oxidising reagents (Tollens', Fehling's) pick out aldehydes. A methyl ketone has a CH₃ next to the C=O, and hypoiodite picks out that group.",
      definition:
        "- **2,4-DNP (Brady's reagent)**: orange or yellow precipitate with any aldehyde or ketone.\n" +
        "- **Tollens' reagent**: ammoniacal silver nitrate, [Ag(NH₃)₂]⁺. Aldehydes give a silver mirror; ketones do not.\n" +
        "- **Fehling's solution**: A is copper sulphate, B is alkaline sodium potassium tartrate (Rochelle salt). Aliphatic aldehydes give a red-brown Cu₂O precipitate; aromatic aldehydes and ketones do not.\n" +
        "- **Iodoform test**: I₂ with NaOH (sodium hypoiodite) gives a yellow precipitate of CHI₃ with a CH₃CO– group (methyl ketones, ethanal), and with a CH₃CH(OH)– group (ethanol, propan-2-ol), which the reagent first oxidises to CH₃CO–.\n" +
        "- Two other reagents to recognise: **Jones reagent** is CrO₃ in sulphuric acid (an oxidant), **Lucas reagent** is concentrated HCl with ZnCl₂ (a test for alcohols).",
      table: {
        columns: ["Test", "Positive for"],
        rows: [
          { cells: ["2,4-DNP", "All aldehydes and ketones"] },
          { cells: ["Tollens' (silver mirror)", "Aldehydes"] },
          { cells: ["Fehling's (red Cu₂O)", "Aliphatic aldehydes"] },
          { cells: ["Iodoform (yellow CHI₃)", "CH₃CO– and CH₃CH(OH)– groups"] },
          { cells: ["Sodium hydrogensulphite", "Aldehydes and small methyl ketones"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which test tells ethanal from propanal?",
        steps: [
          "Both are aliphatic aldehydes, so 2,4-DNP, Tollens' and Fehling's are positive for both.",
          "Only ethanal has a CH₃ group on its C=O.",
        ],
        answer: "The iodoform test: ethanal gives a yellow precipitate, propanal does not",
      },
      practiceSet: [
        { prompt: "Does benzaldehyde give Fehling's test?", answer: "No" },
        { prompt: "Which of ethanol and methanol gives the iodoform test?", answer: "Ethanol" },
        { prompt: "What is Tollens' reagent?", answer: "Ammoniacal silver nitrate" },
      ],
      pyqExampleId: "81bce353-1796-40c4-91bd-3467fbc7fd53",
      traps: [
        {
          title: "Ethanol gives iodoform too",
          body: "The test is not only for ketones: any CH₃CH(OH)– group is first oxidised to CH₃CO– and then tested. Methanol and propan-1-ol do not have it.",
        },
        {
          title: "Benzaldehyde fails Fehling's",
          body: "Aromatic aldehydes reduce Tollens' reagent but not Fehling's solution, so Fehling's separates aliphatic from aromatic aldehydes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcak-alpha",
      name: "The alpha hydrogen: aldol and Cannizzaro",
      intuition:
        "A hydrogen on the carbon next to C=O (the alpha carbon) is acidic, because the carbanion left behind can push its charge onto the oxygen. In dilute alkali that carbanion attacks a second carbonyl molecule: aldol. An aldehyde with no alpha hydrogen cannot do that, so in concentrated alkali one molecule hands a hydride to another instead: Cannizzaro.",
      definition:
        "- An **α-hydrogen** is acidic because its carbanion (enolate) is stabilised by resonance with C=O. One that is also next to a benzene ring (benzylic) is more acidic still.\n" +
        "- **Aldol condensation**: an aldehyde or ketone with at least one α-H, in DILUTE alkali, gives a β-hydroxy aldehyde or ketone (an aldol), which loses water on heating to an α,β-unsaturated carbonyl compound. Ethanal gives 3-hydroxybutanal, then but-2-enal.\n" +
        "- **Cross aldol** between two different carbonyl compounds gives a mixture of four products.\n" +
        "- **Cannizzaro reaction**: an aldehyde with NO α-H (HCHO, C₆H₅CHO, (CH₃)₃CCHO), in CONCENTRATED alkali, disproportionates: one molecule is oxidised to the carboxylate salt, the other reduced to the alcohol.\n" +
        "- Methanal gives methanol and sodium methanoate; benzaldehyde gives benzyl alcohol and sodium benzoate.",
      table: {
        columns: ["", "Aldol", "Cannizzaro"],
        rows: [
          { cells: ["α-Hydrogen", "Needed", "Absent"] },
          { cells: ["Alkali", "Dilute", "Concentrated"] },
          { cells: ["Product", "β-Hydroxy carbonyl", "Alcohol + carboxylate salt"] },
          { cells: ["Example", "Ethanal → 3-hydroxybutanal", "Benzaldehyde → benzyl alcohol + benzoate"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which of propanal, benzaldehyde and 2,2-dimethylpropanal give the aldol reaction?",
        steps: [
          "Propanal has two α-hydrogens.",
          "Benzaldehyde's α-carbon is a ring carbon with no H; 2,2-dimethylpropanal's α-carbon carries three methyls and no H.",
        ],
        answer: "Only propanal",
      },
      practiceSet: [
        { prompt: "What does ethanal give with dilute NaOH?", answer: "3-Hydroxybutanal (an aldol)" },
        { prompt: "What does benzaldehyde give with concentrated NaOH?", answer: "Benzyl alcohol and sodium benzoate" },
        { prompt: "Does propanone have α-hydrogens?", answer: "Yes, six" },
      ],
      pyqExampleId: "f82a28ae-b998-4811-aaa8-7033c997ad15",
      traps: [
        {
          title: "The α-carbon, not the β-carbon",
          body: "The acidic hydrogen is on the carbon directly bonded to C=O. A hydrogen one carbon further away is not activated.",
        },
        {
          title: "Dilute for aldol, concentrated for Cannizzaro",
          body: "The strength of the alkali is part of the condition. An option that pairs Cannizzaro with dilute alkali, or aldol with an aldehyde lacking α-H, is wrong.",
        },
      ],
    },
  ],
};
