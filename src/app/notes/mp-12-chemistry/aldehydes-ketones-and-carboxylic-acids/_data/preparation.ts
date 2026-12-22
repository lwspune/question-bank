import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AK_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Aldehydes and Ketones",
  title: "Named Preparations: Rosenmund, Stephen, Etard, Gatterman-Koch, Friedel-Crafts",
  oneLineDefinition:
    "Aldehydes come from acid chlorides (Rosenmund reduction), nitriles (Stephen reaction, DIBAL-H) and toluene or benzene (Etard, Gatterman-Koch); aryl ketones come from benzene and an acid chloride (Friedel-Crafts acylation).",
  whyItMatters:
    "6 questions, at least one in every paper from 2023 to 2026. The Etard reaction was asked in 2023 and 2025, Gatterman-Koch and Friedel-Crafts acylation in 2024 and 2025, the Stephen reaction in 2024 (a true or false) and 2025, and Rosenmund reduction as a 2026 MCQ. Four are written answers that want the equation, so every name below comes with one.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcak-stop-at-aldehyde",
      name: "Aldehydes by gentle reduction: Rosenmund, Stephen, DIBAL-H",
      intuition:
        "A strong reducing agent would carry an acid chloride on to an alcohol, or a nitrile on to an amine. Each method here uses a reagent gentle enough that the reduction stops one step short, at the aldehyde.",
      definition:
        "- **Rosenmund reduction:** an acid chloride is hydrogenated over **palladium on barium sulphate**: \\(\\text{R-COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd-BaSO}_4} \\text{R-CHO} + \\text{HCl}\\).\n" +
        "- **Stephen reaction:** a nitrile is reduced by **stannous chloride and HCl** to an imine, which is hydrolysed to the aldehyde: \\(\\text{RCN} + \\text{SnCl}_2 + \\text{HCl} \\rightarrow \\text{RCH=NH} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{RCHO}\\).\n" +
        "- **DIBAL-H** (diisobutylaluminium hydride, AlH(i-Bu)₂) reduces a nitrile to the imine, and water then gives the aldehyde. It also reduces **esters to aldehydes**.\n" +
        "- All three give **aldehydes only**, never ketones.",
      table: {
        columns: ["Reaction", "Starting compound", "Reagent", "Product"],
        rows: [
          {
            cells: ["Rosenmund reduction", "Acid chloride, RCOCl", "H₂ over Pd on BaSO₄", "Aldehyde, RCHO"],
            pyqExampleId: "e82ac9a7-09b4-4275-a60a-a4634148f626",
            noteAmber: "Board 2026 asked the name of this reaction as an MCQ.",
          },
          {
            cells: ["Stephen reaction", "Nitrile, RCN", "SnCl₂ and HCl, then H₃O⁺", "Aldehyde, RCHO"],
            pyqExampleId: "38a5cbca-a135-4110-90b2-86cedd941ccf",
            noteAmber: "Board 2024 asked true or false: ketones are made by the Stephen reaction. False.",
          },
          { cells: ["DIBAL-H reduction", "Nitrile or ester", "AlH(i-Bu)₂, then H₂O", "Aldehyde, RCHO"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the equation for the Rosenmund reduction of propanoyl chloride and name the product.",
        steps: [
          "Rosenmund reduction turns an acid chloride into the aldehyde with the same number of carbons.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd-BaSO}_4} \\text{CH}_3\\text{CH}_2\\text{CHO} + \\text{HCl}\\)",
        ],
        answer: "Propanal, CH₃CH₂CHO, with HCl as the by-product",
      },
      practiceSet: [
        { prompt: "Which aldehyde does ethanenitrile, CH₃CN, give in the Stephen reaction?", answer: "Ethanal, CH₃CHO" },
        { prompt: "Name a reagent that reduces an ester to an aldehyde.", answer: "DIBAL-H (diisobutylaluminium hydride)" },
        { prompt: "Write True or False: propanone can be made by Rosenmund reduction.", answer: "False: Rosenmund reduction gives aldehydes only" },
      ],
      pyqExampleId: "a5044953-cef9-4316-a7f5-c71455f6de7a",
      traps: [
        {
          title: "Using the Stephen reaction for a ketone",
          body: "The Stephen reaction, like Rosenmund reduction and DIBAL-H, gives an ALDEHYDE. A ketone from a nitrile needs a Grignard reagent instead.",
        },
        {
          title: "Leaving out the hydrolysis step",
          body: "The Stephen reaction and DIBAL-H first give an imine, RCH=NH. The aldehyde appears only after H₃O⁺, so write both arrows.",
        },
        {
          title: "Mixing up the two named reductions",
          body: "Rosenmund starts from an ACID CHLORIDE with H₂ and Pd-BaSO₄. Stephen starts from a NITRILE with SnCl₂ and HCl.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcak-from-toluene",
      name: "Benzaldehyde from toluene and benzene: Etard and Gatterman-Koch",
      intuition:
        "A strong oxidising agent turns the CH₃ of toluene right into COOH. The Etard reagent instead locks the carbon into a chromium complex that cannot be oxidised further, and water then sets benzaldehyde free. Gatterman-Koch builds the CHO onto a bare benzene ring from CO and HCl.",
      definition:
        "- **Etard reaction:** chromyl chloride oxidises the methyl group of toluene to a chromium complex, which on hydrolysis gives benzaldehyde: \\(\\text{C}_6\\text{H}_5\\text{CH}_3 + \\text{CrO}_2\\text{Cl}_2 \\xrightarrow{\\text{CS}_2} \\text{C}_6\\text{H}_5\\text{CH(OCrOHCl}_2)_2 \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{C}_6\\text{H}_5\\text{CHO}\\).\n" +
        "- **Chromic oxide method:** CrO₃ in acetic anhydride turns toluene into benzylidene diacetate, which aqueous acid hydrolyses to benzaldehyde.\n" +
        "- **Side chain chlorination:** toluene gives benzal chloride, C₆H₅CHCl₂, which on hydrolysis gives benzaldehyde (the commercial method).\n" +
        "- **Gatterman-Koch reaction:** benzene with carbon monoxide and hydrogen chloride, over anhydrous AlCl₃ or CuCl: \\(\\text{C}_6\\text{H}_6 + \\text{CO} + \\text{HCl} \\xrightarrow{\\text{anhyd. AlCl}_3/\\text{CuCl}} \\text{C}_6\\text{H}_5\\text{CHO}\\).",
      table: {
        columns: ["Name", "Starting compound", "Reagent", "Product"],
        rows: [
          {
            cells: ["Etard reaction", "Toluene", "CrO₂Cl₂ in CS₂, then H₃O⁺", "Benzaldehyde"],
            pyqExampleId: "a5646bd9-e8e7-4b8f-8892-930b2bb8c556",
            noteAmber: "Board 2023 asked the Etard reaction with its equation.",
          },
          { cells: ["Chromic oxide method", "Toluene", "CrO₃ in acetic anhydride, then H₃O⁺", "Benzaldehyde (through benzylidene diacetate)"] },
          { cells: ["Side chain chlorination", "Toluene", "Cl₂, then hydrolysis", "Benzaldehyde (through benzal chloride)"] },
          { cells: ["Gatterman-Koch reaction", "Benzene", "CO and HCl, anhydrous AlCl₃ or CuCl", "Benzaldehyde"] },
        ],
      },
      selfCheckExample: {
        prompt: "Substituted toluenes react the same way. What does 4-nitrotoluene give with chromyl chloride in CS₂, followed by hydrolysis?",
        steps: [
          "Chromyl chloride attacks only the CH₃ group on the ring (Etard reaction).",
          "The chromium complex is hydrolysed, and the CH₃ has become CHO.",
          "The NO₂ group on the ring is untouched.",
        ],
        answer: "4-Nitrobenzaldehyde",
      },
      practiceSet: [
        { prompt: "Name the reagent used in the Etard reaction.", answer: "Chromyl chloride, CrO₂Cl₂" },
        { prompt: "Which two gases react with benzene in the Gatterman-Koch reaction?", answer: "Carbon monoxide and hydrogen chloride" },
        { prompt: "Why does hot KMnO₄ not give benzaldehyde from toluene?", answer: "It oxidises the side chain all the way to benzoic acid" },
      ],
      pyqExampleId: "84f0945a-241f-4c21-9e39-c382170a4740",
      traps: [
        {
          title: "Starting the Etard reaction from benzene",
          body: "The Etard reaction needs a CH₃ on the ring, so it starts from TOLUENE. Benzene with CO and HCl is the Gatterman-Koch reaction.",
        },
        {
          title: "Writing benzaldehyde straight after chromyl chloride",
          body: "Chromyl chloride first gives a chromium complex. Benzaldehyde comes only after hydrolysis with H₃O⁺, so the equation needs two steps.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcak-acylation",
      name: "Ketones: Friedel-Crafts acylation and other routes",
      intuition:
        "In Friedel-Crafts acylation, AlCl₃ takes the Cl from an acid chloride and the acyl group RCO goes onto the benzene ring in place of a hydrogen. The C=O comes along with it, so the product is an aryl ketone.",
      definition:
        "- **Friedel-Crafts acylation:** benzene and an acid chloride with **anhydrous AlCl₃** give a ketone: \\(\\text{C}_6\\text{H}_6 + \\text{R-COCl} \\xrightarrow{\\text{anhyd. AlCl}_3} \\text{C}_6\\text{H}_5\\text{COR} + \\text{HCl}\\).\n" +
        "- **From acid chlorides and dialkylcadmium:** the dialkylcadmium is made from cadmium chloride and a Grignard reagent: \\(2\\text{R}'\\text{MgX} + \\text{CdCl}_2 \\rightarrow \\text{R}'_2\\text{Cd} + 2\\text{MgXCl}\\), then \\(2\\text{R-COCl} + \\text{R}'_2\\text{Cd} \\rightarrow 2\\text{R-CO-R}' + \\text{CdCl}_2\\).\n" +
        "- **From nitriles:** a Grignard reagent adds to a nitrile, and hydrolysis gives a ketone.\n" +
        "- **From secondary alcohols:** oxidation, or the vapour over heated Cu or Ag, gives a ketone.",
      table: {
        columns: ["Route", "Reagents", "Example"],
        rows: [
          { cells: ["Friedel-Crafts acylation", "Benzene + RCOCl, anhydrous AlCl₃", "Propanoyl chloride gives C₆H₅COCH₂CH₃"] },
          { cells: ["Dialkylcadmium", "RCOCl + R′₂Cd", "CH₃COCl and (CH₃CH₂)₂Cd give butanone"] },
          { cells: ["Nitrile + Grignard reagent", "RCN + R′MgX, then H₃O⁺", "CH₃CN and CH₃MgBr give propanone"] },
          { cells: ["Secondary alcohol", "Oxidation, or heated Cu", "Butan-2-ol gives butanone"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the Friedel-Crafts acylation of benzene with benzoyl chloride, C₆H₅COCl, and name the product.",
        steps: [
          "The acyl group of the acid chloride replaces one ring hydrogen; HCl is lost.",
          "\\(\\text{C}_6\\text{H}_6 + \\text{C}_6\\text{H}_5\\text{COCl} \\xrightarrow{\\text{anhyd. AlCl}_3} \\text{C}_6\\text{H}_5\\text{COC}_6\\text{H}_5 + \\text{HCl}\\)",
        ],
        answer: "Benzophenone (diphenylmethanone)",
      },
      practiceSet: [
        { prompt: "Name the ketone formed from benzene and propanoyl chloride with anhydrous AlCl₃.", answer: "1-Phenylpropan-1-one (propiophenone), C₆H₅COCH₂CH₃" },
        { prompt: "Which reagent is prepared from cadmium chloride and a Grignard reagent?", answer: "A dialkylcadmium, R₂Cd" },
        { prompt: "What does CH₃CN give with CH₃MgBr followed by hydrolysis?", answer: "Propanone (acetone), CH₃COCH₃" },
      ],
      pyqExampleId: "1cfbdc47-3d83-4294-92ba-c8d7fd290857",
      traps: [
        {
          title: "Friedel-Crafts acylation giving an aldehyde",
          body: "An acid chloride puts RCO on the ring, so the product is always a KETONE. A CHO on the ring comes from Gatterman-Koch.",
        },
        {
          title: "An equation with nothing over the arrow",
          body: "Write anhydrous AlCl₃ over the arrow, as the paper itself prints it. An equation without its catalyst is an incomplete answer.",
        },
      ],
    },
  ],
};
