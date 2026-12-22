import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_HA_PREP_NOTE: SubtopicNote = {
  subtopicName: "Methods of Preparation of Haloalkanes",
  title: "Making Haloalkanes: Alcohols, Alkenes, Halogen Exchange and RMgX",
  oneLineDefinition:
    "A haloalkane is made by replacing the OH of an alcohol (HX, PX₃, PCl₅ or SOCl₂), by adding HX or X₂ across an alkene, or by swapping one halogen for another (Finkelstein and Swarts reactions); a haloalkane with magnesium in dry ether then gives a Grignard reagent, RMgX.",
  whyItMatters:
    "4 questions: two from 2024 and two from 2026. In 2024 a fill in the blank asked the common name of an alkyl magnesium halide, and a 2-mark question asked the product and the name of the reaction when ethyl bromide meets NaI in dry acetone. In 2026 Exam 1 a 5-mark question asked the name, the general equation and the role of dry acetone for the same reaction (with racemic modification as part b, taught on the reactions page), and an Exam 2 MCQ followed an alkene through HBr and then NaI.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacha-alcohols-alkenes",
      name: "From alcohols and from alkenes",
      intuition:
        "The OH of an alcohol is a poor leaving group, so a reagent is used that pulls it off and puts a halogen in its place. An alkene is the other easy start: its double bond opens and takes up H and X, or two X atoms. Many board MCQs then pass the product on to a second reagent, so know what each step makes.",
      definition:
        "- **Halogen acids:** \\(\\text{R}{-}\\text{OH} + \\text{HCl} \\xrightarrow{\\text{ZnCl}_2} \\text{R}{-}\\text{Cl} + \\text{H}_2\\text{O}\\). Primary and secondary alcohols need anhydrous ZnCl₂; a tertiary alcohol only needs shaking with concentrated HCl at room temperature. Order of reactivity of alcohols: 3° > 2° > 1°.\n" +
        "- **Phosphorus halides:** \\(3\\,\\text{R}{-}\\text{OH} + \\text{PX}_3 \\rightarrow 3\\,\\text{R}{-}\\text{X} + \\text{H}_3\\text{PO}_3\\) (X = Cl, Br) and \\(\\text{R}{-}\\text{OH} + \\text{PCl}_5 \\rightarrow \\text{R}{-}\\text{Cl} + \\text{POCl}_3 + \\text{HCl}\\). PBr₃ and PI₃ are made in the flask from red phosphorus with bromine or iodine.\n" +
        "- **Thionyl chloride (preferred):** \\(\\text{R}{-}\\text{OH} + \\text{SOCl}_2 \\rightarrow \\text{R}{-}\\text{Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow\\). Both by-products are gases that escape, so the alkyl chloride is left pure.\n" +
        "- **Adding HX to an alkene:** for an unsymmetrical alkene, Markovnikov's rule decides the major product: the H goes to the doubly bonded carbon that already has more hydrogens, the X to the other.\n" +
        "- **Adding X₂:** bromine in CCl₄ adds across the double bond to give a vic-dibromide, and its reddish brown colour disappears. This is the laboratory test for a double bond.",
      table: {
        columns: ["Starting compound and reagent", "Product"],
        rows: [
          { cells: ["Butan-1-ol with SOCl₂", "1-Chlorobutane, with SO₂ and HCl escaping"] },
          { cells: ["2-Methylpropan-2-ol shaken with conc. HCl", "2-Chloro-2-methylpropane"] },
          { cells: ["Propan-2-ol with PCl₅", "2-Chloropropane, with POCl₃ and HCl"] },
          { cells: ["Propene with HBr", "2-Bromopropane (Markovnikov)"] },
          { cells: ["Propene with Br₂ in CCl₄", "1,2-Dibromopropane, colourless"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Write the equations for making 2-bromobutane (a) from but-2-ene and (b) from butan-2-ol with phosphorus tribromide.",
        steps: [
          "(a) HBr adds across the double bond: \\(\\text{CH}_3\\text{CH}{=}\\text{CHCH}_3 + \\text{HBr} \\rightarrow \\text{CH}_3\\text{CHBrCH}_2\\text{CH}_3\\). But-2-ene is symmetrical, so only one product forms.",
          "(b) Three alcohol molecules use one PBr₃: \\(3\\,\\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_3 + \\text{PBr}_3 \\rightarrow 3\\,\\text{CH}_3\\text{CHBrCH}_2\\text{CH}_3 + \\text{H}_3\\text{PO}_3\\)",
        ],
        answer: "Both routes give 2-bromobutane; route (b) also gives phosphorous acid, H₃PO₃",
      },
      practiceSet: [
        { prompt: "Which reagent turns an alcohol into an alkyl chloride with only gases as by-products?", answer: "Thionyl chloride, SOCl₂ (it gives SO₂ and HCl)" },
        { prompt: "Name the major product when 2-methylpropene adds HBr.", answer: "2-Bromo-2-methylpropane, (CH₃)₃CBr: the H goes to the CH₂ carbon" },
        { prompt: "Which alcohol reacts with conc. HCl at room temperature without ZnCl₂: primary, secondary or tertiary?", answer: "A tertiary alcohol" },
        { prompt: "Bromine in CCl₄ is added to propene. What is seen, and what forms?", answer: "The reddish brown colour disappears; 1,2-dibromopropane forms" },
      ],
      pyqExampleId: "674cfd5c-3f94-46f6-b44f-2e41ec4ae065",
      traps: [
        {
          title: "Stopping at the first step of a chain",
          body: "When an MCQ passes a compound through two reagents, the hurried pick is the product of the FIRST step, which is always among the options. Write each step and choose the last product.",
        },
        {
          title: "Markovnikov the wrong way round",
          body: "The HYDROGEN of HX goes to the doubly bonded carbon that already carries more hydrogens. Propene with HBr gives mainly 2-bromopropane, not 1-bromopropane.",
        },
        {
          title: "PCl₃ equation left unbalanced",
          body: "One PX₃ replaces three OH groups: write 3 R-OH on the left and 3 R-X with H₃PO₃ on the right. With PCl₅ it is one alcohol, and the products are POCl₃ and HCl.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacha-finkelstein",
      name: "Halogen exchange: Finkelstein and Swarts reactions",
      intuition:
        "In dry acetone sodium iodide dissolves, but sodium chloride and sodium bromide do not. So as soon as an alkyl chloride or bromide swaps its halogen for iodine, the NaCl or NaBr falls out as a solid. The product keeps leaving the solution, so the reaction keeps running forward.",
      definition:
        "- **Finkelstein reaction:** \\(\\text{R}{-}\\text{X} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R}{-}\\text{I} + \\text{NaX}\\) (X = Cl or Br). It makes alkyl IODIDES.\n" +
        "- **Role of dry acetone:** it dissolves NaI but not the NaCl or NaBr formed. That salt precipitates, and by Le Chatelier's principle its removal drives the reaction forward.\n" +
        "- **Swarts reaction:** an alkyl chloride or bromide heated with a metallic fluoride such as AgF, Hg₂F₂, CoF₂ or SbF₃ gives an alkyl FLUORIDE: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} + \\text{AgF} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{F} + \\text{AgBr}\\).\n" +
        "- A 3-mark answer on Finkelstein has three parts: the name, the general equation with dry acetone over the arrow, and why dry acetone is used.",
      table: {
        columns: ["Reaction", "Reagent", "Product"],
        rows: [
          { cells: ["Finkelstein", "NaI in dry acetone", "Alkyl iodide, with NaCl or NaBr as a solid"] },
          { cells: ["Swarts", "AgF, Hg₂F₂, CoF₂ or SbF₃, heated", "Alkyl fluoride"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the equation for making 2-iodopropane from 2-bromopropane, and name the reaction.",
        steps: [
          "\\(\\text{CH}_3\\text{CHBrCH}_3 + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{CH}_3\\text{CHICH}_3 + \\text{NaBr}\\downarrow\\)",
          "NaBr does not dissolve in dry acetone and settles out, so the forward reaction is favoured.",
        ],
        answer: "2-Iodopropane forms by the Finkelstein reaction",
      },
      practiceSet: [
        { prompt: "Which salt settles out when 1-chloropentane is stirred with NaI in dry acetone?", answer: "Sodium chloride, NaCl" },
        { prompt: "Chloromethane is heated with silver fluoride. Name the product and the reaction.", answer: "Fluoromethane, CH₃F (with AgCl); Swarts reaction" },
        { prompt: "Name two metallic fluorides used in the Swarts reaction.", answer: "Any two of AgF, Hg₂F₂, CoF₂ and SbF₃" },
      ],
      pyqExampleId: "8d952938-c379-4831-b507-04ab8eeb9d82",
      traps: [
        {
          title: "Dry acetone called a catalyst",
          body: "Acetone is the SOLVENT that dissolves NaI but not NaCl or NaBr. Writing \"catalyst\" or \"to dissolve the alkyl halide\" misses the point the mark is for: the precipitate drives the reaction forward.",
        },
        {
          title: "Swarts used for iodides",
          body: "Swarts makes FLUORIDES with a metallic fluoride. Iodides come from the Finkelstein reaction with NaI.",
        },
        {
          title: "Name without the IUPAC name of the product",
          body: "When the question asks for the product's IUPAC name as well as the reaction, give both: the product is named as an iodoalkane (iodoethane, 1-iodobutane), not only as \"ethyl iodide\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacha-grignard-make",
      name: "Haloalkane to Grignard reagent",
      intuition:
        "Magnesium slips in between the carbon and the halogen. The carbon now pulls electrons from the magnesium, so it behaves like a carbanion and grabs a proton from almost anything, even water. That is why the reagent is made and kept in dry ether.",
      definition:
        "- **Preparation:** \\(\\text{R}{-}\\text{X} + \\text{Mg} \\xrightarrow{\\text{dry ether}} \\text{R}{-}\\text{MgX}\\). The product, an **alkyl magnesium halide**, is called a **Grignard reagent**.\n" +
        "- **Bonds:** the C-Mg bond is covalent but highly polar, with carbon pulling electrons from the electropositive magnesium; the Mg-X bond is essentially ionic.\n" +
        "- **Moisture:** Grignard reagents react with any source of a proton (water, alcohols, amines) to give the hydrocarbon, so even traces of moisture must be kept out.\n" +
        "- Named after Victor Grignard, who discovered these reagents.",
      table: {
        columns: ["Haloalkane", "Grignard reagent formed"],
        rows: [
          { cells: ["CH₃I", "Methylmagnesium iodide, CH₃MgI"] },
          { cells: ["C₂H₅Br", "Ethylmagnesium bromide, C₂H₅MgBr"] },
          { cells: ["C₆H₅Br (an aryl halide also works)", "Phenylmagnesium bromide, C₆H₅MgBr"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the equation for preparing methylmagnesium iodide, and say why the ether used must be dry.",
        steps: [
          "\\(\\text{CH}_3\\text{I} + \\text{Mg} \\xrightarrow{\\text{dry ether}} \\text{CH}_3\\text{MgI}\\)",
          "Water is a proton source; it would turn the reagent into methane at once.",
        ],
        answer: "CH₃I + Mg in dry ether gives CH₃MgI; moisture destroys the reagent, so the ether must be dry",
      },
      practiceSet: [
        { prompt: "Which metal is used to make a Grignard reagent from a haloalkane?", answer: "Magnesium" },
        { prompt: "In RMgX, which bond is essentially ionic?", answer: "The Mg-X bond" },
        { prompt: "Name the solvent in which a Grignard reagent is prepared.", answer: "Dry ether" },
      ],
      pyqExampleId: "0254148b-9fb9-4086-bbf9-c6b72b4219ac",
      traps: [
        {
          title: "Grignard reagent written as R-Mg",
          body: "The formula carries the halogen too: RMgX, alkyl magnesium halide. Leaving out X loses the blank.",
        },
        {
          title: "Wet solvent",
          body: "Ordinary ether or alcohol as the solvent is wrong. Any proton source destroys RMgX, so the answer is DRY ether.",
        },
      ],
    },
  ],
};
