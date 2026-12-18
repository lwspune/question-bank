import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_HA_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Methods of Preparation of Haloalkanes",
  title: "Preparing Haloalkanes: From Alcohols, Alkenes, Alkanes and by Exchange",
  oneLineDefinition:
    "Replacing the OH of an alcohol, adding HX or X₂ to an alkene (with and without peroxide), free radical halogenation of alkanes, and halogen exchange by the Finkelstein and Swarts reactions.",
  whyItMatters:
    "26 questions, all from UP Board papers: one in 2023, six in 2024, ten in 2025 and nine in 2026. The paper keeps asking for a missing reagent (R-OH to R-Cl or R-Br, ethene to 1,2-dibromoethane), the product of HBr adding to an alkene with or without peroxide (2025 and 2026, including a 2026 MCQ), and 1-iodobutane from three starting compounds (2024). Free radical chlorination of butane came in 2024, the Hunsdiecker reaction twice in 2025, and a 2026 long answer asked two methods of preparation together with substitution and elimination.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcha-alcohols",
      name: "From alcohols: halogen acids, phosphorus halides and thionyl chloride",
      intuition:
        "Alcohols are cheap and easy to get, so they are the usual starting point. The job is to swap the OH for a halogen. Every reagent below does that swap; they differ in what else they leave behind. Thionyl chloride wins for chlorides because both its by-products are gases that simply bubble away.",
      definition:
        "- **Halogen acids:** primary and secondary alcohols need **anhydrous ZnCl₂** with HCl; a tertiary alcohol reacts just on shaking with conc. HCl at room temperature. Alkyl bromides are made with constant boiling HBr (48%), or with NaBr and conc. H₂SO₄, which produce HBr in the flask.\n" +
        "- **Iodides:** heat the alcohol with NaI or KI in **95% orthophosphoric acid**. Sulphuric acid is not used: it oxidises the HI to iodine.\n" +
        "- **Phosphorus halides:** PCl₅ and PCl₃ give chlorides; PBr₃ and PI₃ are made in the flask from **red phosphorus** and bromine or iodine.\n" +
        "- **Thionyl chloride, SOCl₂:** the by-products SO₂ and HCl are gases and escape, so the alkyl chloride left is pure. This is the preferred method.\n" +
        "- **Reactivity of alcohols** with a given halogen acid: 3° > 2° > 1°.\n" +
        "- None of these works on phenol: its C-O bond has partial double bond character and is hard to break.",
      table: {
        columns: ["Reagent", "Equation", "Point to remember"],
        rows: [
          { cells: ["HCl with anhydrous ZnCl₂", "R-OH + HCl → R-Cl + H₂O", "ZnCl₂ is needed for 1° and 2° alcohols, not for 3°"] },
          { cells: ["HBr (48%)", "R-OH + HBr → R-Br + H₂O", "Constant boiling acid"] },
          {
            cells: ["NaI or KI with 95% H₃PO₄", "R-OH + KI + H₃PO₄ → R-I + KH₂PO₄ + H₂O", "H₂SO₄ is avoided because it oxidises HI to I₂"],
            pyqExampleId: "816907ae-fc5f-4ca0-84d8-10147e74d165",
            noteAmber: "Board 2023 asked why sulphuric acid is not used with an alcohol and KI.",
          },
          { cells: ["PCl₅", "R-OH + PCl₅ → R-Cl + POCl₃ + HCl", "One alcohol per PCl₅"] },
          { cells: ["PCl₃", "3R-OH + PCl₃ → 3R-Cl + H₃PO₃", "Three alcohols per PCl₃"] },
          {
            cells: ["PBr₃ (red P + Br₂)", "3R-OH + PBr₃ → 3R-Br + H₃PO₃", "PBr₃ and PI₃ are made in the reaction mixture"],
            pyqExampleId: "fe1ece95-a50d-4432-9660-e72af46a1be0",
            noteAmber: "Board 2026 asked the reagent that turns R-OH into R-Br.",
          },
          {
            cells: ["SOCl₂", "R-OH + SOCl₂ → R-Cl + SO₂ + HCl", "Both by-products are gases, so the chloride is pure"],
            pyqExampleId: "73df5c3f-794f-4646-932e-fb3171e457bc",
            noteAmber: "Board 2026 asked the reagent that turns R-OH into R-Cl; SOCl₂ is the best answer.",
          },
        ],
        caption: "Section 6.4.1 of the NCERT chapter.",
      },
      selfCheckExample: {
        prompt: "Write the equation for butan-1-ol heated with phosphorus pentachloride and name the organic product.",
        steps: [
          "PCl₅ replaces the OH by Cl and gives POCl₃ and HCl as by-products.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{OH} + \\text{PCl}_5 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{Cl} + \\text{POCl}_3 + \\text{HCl}\\)",
        ],
        answer: "1-Chlorobutane, with POCl₃ and HCl",
      },
      practiceSet: [
        { prompt: "Arrange primary, secondary and tertiary alcohols in order of reactivity with HCl.", answer: "Tertiary > secondary > primary" },
        { prompt: "Which reagent gives iodoethane from ethanol in good yield?", answer: "KI (or NaI) with 95% orthophosphoric acid, on heating" },
        { prompt: "Why can chlorobenzene not be made by treating phenol with HCl?", answer: "The C-O bond of phenol has partial double bond character and is too strong to break" },
      ],
      pyqExampleId: "e0bc3c32-5063-4477-ac03-7244fcc97e3b",
      traps: [
        {
          title: "Forgetting the catalyst for a primary alcohol",
          body: "Ethanol with HCl alone hardly reacts; write anhydrous ZnCl₂ over the arrow. Only a tertiary alcohol reacts with conc. HCl without it.",
        },
        {
          title: "Unbalanced phosphorus equations",
          body: "PCl₃ and PBr₃ each react with three molecules of alcohol and give H₃PO₃. PCl₅ reacts with one and gives POCl₃ and HCl. Mixing the two costs the equation mark.",
        },
        {
          title: "\"Thionyl chloride is preferred\" with no reason",
          body: "The reason is the point: SO₂ and HCl are gases and escape, leaving the alkyl chloride pure. Write the reason with the equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcha-alkenes",
      name: "From alkenes: adding HX (Markovnikov and peroxide) and X₂",
      intuition:
        "An alkene's double bond opens up and takes on HX or X₂. With HX the question is only where the halogen lands. Normally H goes to the carbon that already has more hydrogens, so the halogen ends up on the more crowded carbon (Markovnikov). With HBr and a peroxide the addition goes by free radicals and the bromine lands on the other carbon. That reversal works for HBr only.",
      definition:
        "- **Markovnikov's rule:** when HX adds to an unsymmetrical alkene, H goes to the doubly bonded carbon with **more hydrogens** and X to the one with fewer. The reason is the more stable carbocation (3° > 2° > 1°; a benzylic cation is very stable).\n" +
        "- **Peroxide (Kharasch) effect:** HBr in the presence of a peroxide such as benzoyl peroxide adds **against** Markovnikov's rule, by a free radical path: Br goes to the carbon with more hydrogens. HCl and HI show no peroxide effect.\n" +
        "- **Adding a halogen:** Br₂ in CCl₄ adds across C=C to give a **vic-dibromide**; the reddish brown colour of bromine disappears, which is a test for a double bond.\n" +
        "- Markovnikov addition and the peroxide effect are taught in the Hydrocarbons unit of Class 11; the NCERT chapter uses them here.",
      formula: {
        label: "HBr addition to a terminal alkene",
        latex: "\\text{R-CH=CH}_2 \\xrightarrow{\\text{HBr}} \\text{R-CHBr-CH}_3 \\qquad \\text{R-CH=CH}_2 \\xrightarrow{\\text{HBr, peroxide}} \\text{R-CH}_2\\text{-CH}_2\\text{Br}",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl or aryl group on the double bond" },
        ],
      },
      authoredExample: {
        prompt: "Starting from 2-methylpropene, (CH₃)₂C=CH₂, how will you prepare (a) 2-bromo-2-methylpropane and (b) 1-bromo-2-methylpropane? Write the equations.",
        steps: [
          "(a) No peroxide: Markovnikov addition. H goes to the CH₂ carbon, leaving the stable tertiary carbocation, which takes Br⁻.",
          "\\((\\text{CH}_3)_2\\text{C=CH}_2 + \\text{HBr} \\rightarrow (\\text{CH}_3)_3\\text{CBr}\\), 2-bromo-2-methylpropane.",
          "(b) With peroxide: anti-Markovnikov addition. Br goes to the CH₂ carbon.",
          "\\((\\text{CH}_3)_2\\text{C=CH}_2 + \\text{HBr} \\xrightarrow{(\\text{C}_6\\text{H}_5\\text{CO})_2\\text{O}_2} (\\text{CH}_3)_2\\text{CHCH}_2\\text{Br}\\), 1-bromo-2-methylpropane.",
        ],
        answer: "(a) 2-Bromo-2-methylpropane; (b) 1-bromo-2-methylpropane",
      },
      selfCheckExample: {
        prompt: "Pent-1-ene is treated with HCl in the presence of a peroxide. Write the main product.",
        steps: [
          "The peroxide effect works only with HBr, so HCl still adds by Markovnikov's rule.",
          "H goes to C-1 and Cl to C-2: \\(\\text{CH}_2\\text{=CHCH}_2\\text{CH}_2\\text{CH}_3 + \\text{HCl} \\rightarrow \\text{CH}_3\\text{CHClCH}_2\\text{CH}_2\\text{CH}_3\\).",
        ],
        answer: "2-Chloropentane",
      },
      practiceSet: [
        { prompt: "Write the product of propene with bromine in CCl₄.", answer: "1,2-Dibromopropane, CH₃CHBrCH₂Br" },
        { prompt: "What forms when but-2-ene adds HBr?", answer: "2-Bromobutane (the alkene is symmetrical, so there is only one product)" },
        { prompt: "Name the effect by which HBr adds against Markovnikov's rule.", answer: "The peroxide effect (Kharasch effect)" },
      ],
      pyqExampleId: "c9cf21e3-8fc4-474e-a0e6-6361c13fd2b4",
      traps: [
        {
          title: "Writing HBr alone where the peroxide is needed",
          body: "When the bromine must end on the end carbon (a 1-bromo product), the reagent is HBr with a peroxide. The 2026 paper asked this reagent for styrene; HBr alone loses the mark.",
        },
        {
          title: "Using the peroxide effect with HCl or HI",
          body: "Only HBr adds against Markovnikov's rule with a peroxide. HCl and HI give the Markovnikov product either way.",
        },
        {
          title: "Putting Br on the wrong carbon next to a ring",
          body: "When HBr adds to C₆H₅CH=CH₂ without peroxide, the benzylic carbocation forms, so Br goes on the carbon next to the ring: C₆H₅CH(Br)CH₃ (2025 asked this).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcha-radical",
      name: "From alkanes: free radical halogenation (and two older routes)",
      intuition:
        "Light splits chlorine into atoms, and a chlorine atom can pull off any hydrogen of an alkane. So every different kind of hydrogen gives its own monochloride, and you get a mixture. To count the products, count the kinds of hydrogen.",
      definition:
        "- **Free radical halogenation:** an alkane with Cl₂ or Br₂ in light or heat gives a mixture of mono- and polyhalogen products, hard to separate, so the yield of any one compound is low.\n" +
        "- **Counting monochloro isomers:** each set of equivalent hydrogens gives one structural isomer. Look for symmetry first: hydrogens on carbons that match by symmetry are the same kind.\n" +
        "- **Allylic chlorination** (asked in 2025): propene with Cl₂ at about 773 K gives allyl chloride, \\(\\text{CH}_2\\text{=CHCH}_2\\text{Cl}\\), by substitution at the CH₃ group instead of addition.\n" +
        "- **Hunsdiecker reaction** (asked twice in 2025): the silver salt of a carboxylic acid heated with Br₂ in CCl₄ gives an alkyl bromide with **one carbon less**: \\(\\text{RCOOAg} + \\text{Br}_2 \\xrightarrow{\\text{CCl}_4,\\ \\Delta} \\text{R-Br} + \\text{CO}_2 + \\text{AgBr}\\).\n" +
        "- The present NCERT chapter does not teach allylic chlorination or the Hunsdiecker reaction. Learn the two equations and move on.",
      formula: {
        label: "Free radical chlorination of methane",
        latex: "\\text{CH}_4 + \\text{Cl}_2 \\xrightarrow{h\\nu} \\text{CH}_3\\text{Cl} + \\text{HCl}",
        symbols: [
          { symbol: "\\(h\\nu\\)", meaning: "light, which splits Cl₂ into chlorine atoms" },
        ],
      },
      authoredExample: {
        prompt: "Write all the monochloro structural isomers formed by free radical chlorination of 2-methylpropane, (CH₃)₃CH.",
        steps: [
          "The three CH₃ groups are equivalent: their nine hydrogens are one kind.",
          "The single H on the central carbon is a second kind.",
          "Replacing a CH₃ hydrogen: \\((\\text{CH}_3)_2\\text{CHCH}_2\\text{Cl}\\), 1-chloro-2-methylpropane.",
          "Replacing the central H: \\((\\text{CH}_3)_3\\text{CCl}\\), 2-chloro-2-methylpropane.",
        ],
        answer: "Two isomers: 1-chloro-2-methylpropane and 2-chloro-2-methylpropane",
      },
      selfCheckExample: {
        prompt: "Which isomer of C₅H₁₂ gives only one monochloride on photochemical chlorination? Explain.",
        steps: [
          "One monochloride means every hydrogen in the molecule is of the same kind.",
          "In 2,2-dimethylpropane, C(CH₃)₄, all twelve hydrogens sit on four identical CH₃ groups.",
          "So every substitution gives the same product, (CH₃)₃CCH₂Cl.",
        ],
        answer: "2,2-Dimethylpropane (neopentane), giving only 1-chloro-2,2-dimethylpropane",
      },
      practiceSet: [
        { prompt: "Write the equation for allylic chlorination of propene and name the product.", answer: "CH₃CH=CH₂ + Cl₂ at 773 K gives ClCH₂CH=CH₂ (3-chloropropene, allyl chloride) + HCl" },
        { prompt: "Why is free radical chlorination a poor way to prepare one pure haloalkane?", answer: "It gives a mixture of isomeric mono- and polyhalogen compounds that is hard to separate, so the yield of any one is low" },
        { prompt: "Which alkyl bromide forms when silver butanoate is heated with bromine in CCl₄?", answer: "1-Bromopropane, CH₃CH₂CH₂Br (one carbon less than the acid)" },
      ],
      pyqExampleId: "471e8fb7-2f65-490c-ba93-78e516db8d3f",
      traps: [
        {
          title: "Counting carbons instead of kinds of hydrogen",
          body: "Pentane has five carbons but only three kinds of hydrogen, so it gives three monochlorides, not five. Use the symmetry of the chain.",
        },
        {
          title: "Keeping the carboxyl carbon in a Hunsdiecker product",
          body: "The COO carbon leaves as CO₂. Silver ethanoate gives bromomethane, not bromoethane.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcha-exchange",
      name: "Halogen exchange: Finkelstein and Swarts reactions",
      intuition:
        "Iodides and fluorides are awkward to make directly, so we make a chloride or bromide first and swap the halogen. For iodides, NaI in dry acetone does the swap, and the trick is that NaCl or NaBr does not dissolve in acetone, so it drops out and drags the reaction forward. For fluorides a metal fluoride does the swap on heating.",
      definition:
        "- **Finkelstein reaction:** an alkyl chloride or bromide with **NaI in dry acetone** gives the alkyl iodide.\n" +
        "- The NaCl or NaBr formed is insoluble in dry acetone and **precipitates**, which pushes the reaction forward (Le Chatelier's principle).\n" +
        "- **Swarts reaction:** an alkyl chloride or bromide heated with a **metallic fluoride** (AgF, Hg₂F₂, CoF₂ or SbF₃) gives the alkyl fluoride.\n" +
        "- Fluorides and iodides are best made by halogen exchange.",
      formula: {
        label: "Finkelstein and Swarts reactions",
        latex: "\\text{R-X} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R-I} + \\text{NaX} \\qquad \\text{R-X} + \\text{AgF} \\xrightarrow{\\Delta} \\text{R-F} + \\text{AgX}",
        symbols: [
          { symbol: "\\(\\text{X}\\)", meaning: "Cl or Br" },
        ],
      },
      authoredExample: {
        prompt: "Starting from 2-bromopropane, write equations to prepare (a) 2-iodopropane and (b) 2-fluoropropane. Name each reaction.",
        steps: [
          "(a) Finkelstein reaction: \\((\\text{CH}_3)_2\\text{CHBr} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} (\\text{CH}_3)_2\\text{CHI} + \\text{NaBr}\\). NaBr precipitates.",
          "(b) Swarts reaction: \\((\\text{CH}_3)_2\\text{CHBr} + \\text{AgF} \\xrightarrow{\\Delta} (\\text{CH}_3)_2\\text{CHF} + \\text{AgBr}\\).",
        ],
        answer: "(a) NaI in dry acetone (Finkelstein); (b) AgF on heating (Swarts)",
      },
      selfCheckExample: {
        prompt: "Write the equation to convert bromoethane into fluoroethane and name the reaction.",
        steps: [
          "A metallic fluoride exchanges Br for F on heating.",
          "\\(\\text{C}_2\\text{H}_5\\text{Br} + \\text{AgF} \\xrightarrow{\\Delta} \\text{C}_2\\text{H}_5\\text{F} + \\text{AgBr}\\)",
        ],
        answer: "Swarts reaction; fluoroethane and AgBr",
      },
      practiceSet: [
        { prompt: "Why must the acetone be dry in the Finkelstein reaction?", answer: "NaCl or NaBr is insoluble in dry acetone and precipitates, which drives the reaction forward; water would dissolve it" },
        { prompt: "Name the reaction in which CH₃Br heated with Hg₂F₂ gives CH₃F.", answer: "Swarts reaction" },
        { prompt: "Convert propene into 1-iodopropane in two steps.", answer: "HBr with peroxide gives 1-bromopropane; NaI in dry acetone then gives 1-iodopropane" },
      ],
      pyqExampleId: "5425a2ef-60fd-448f-937f-ef839fa30802",
      traps: [
        {
          title: "Mixing up the two exchange reactions",
          body: "Finkelstein makes iodides with NaI; Swarts makes fluorides with a metal fluoride. An MCQ that pairs RX + NaI with \"Swarts\" is wrong.",
        },
        {
          title: "Leaving out the condition",
          body: "Write \"dry acetone\" over the Finkelstein arrow. Without it the equation is only half the answer.",
        },
      ],
    },
  ],
};
