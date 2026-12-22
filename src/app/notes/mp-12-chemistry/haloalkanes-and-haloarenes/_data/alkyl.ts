import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_HA_ALKYL_NOTE: SubtopicNote = {
  subtopicName: "Methods of Preparation of Haloalkanes",
  title: "Preparing Haloalkanes: From Alcohols, Alkenes and by Exchange",
  oneLineDefinition:
    "Haloalkanes are made from alcohols (thionyl chloride, HX or PX₃), from hydrocarbons by free radical substitution, from alkenes by adding HX or X₂, and by swapping one halogen for another (Finkelstein and Swarts reactions).",
  whyItMatters:
    "4 questions: one from 2023, two from 2025 and one from 2026. A 2025 written question and its OR ask the major monohalo product of cyclohexanol with SOCl₂, of bromine with a ring compound in heat or UV light, and of ethyl bromide with NaI. The objective parts ask the name of the NaI in dry acetone reaction (2023) and what the bromine test detects (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcha-alcohol-radical",
      name: "From alcohols, and by free radical halogenation",
      intuition:
        "An OH group does not leave a carbon easily, so a reagent first turns it into a group that does. Thionyl chloride is the neat choice: its by-products are gases that bubble away and leave the alkyl chloride pure. In heat or UV light a halogen atom pulls off the hydrogen whose radical is the most stable, the one on the carbon next to a double bond or next to a benzene ring.",
      definition:
        "- **Thionyl chloride (preferred):** \\(\\text{R}{-}\\text{OH} + \\text{SOCl}_2 \\rightarrow \\text{R}{-}\\text{Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow\\). Both by-products are gases, so the alkyl chloride is obtained pure.\n" +
        "- **Halogen acids:** a primary or secondary alcohol needs HCl with anhydrous ZnCl₂; a tertiary alcohol only needs shaking with concentrated HCl at room temperature. Reactivity of alcohols with a given acid: 3° > 2° > 1°.\n" +
        "- **Phosphorus halides:** \\(\\text{R}{-}\\text{OH} + \\text{PCl}_5 \\rightarrow \\text{R}{-}\\text{Cl} + \\text{POCl}_3 + \\text{HCl}\\). PBr₃ and PI₃ are made in the flask from red phosphorus with bromine or iodine.\n" +
        "- **Free radical halogenation of alkanes:** Cl₂ or Br₂ in UV light gives a mixture of mono and poly halogen products that is hard to separate, so the yield of any one product is low.\n" +
        "- **Next to a double bond or a ring:** with Br₂ in heat or UV light, cyclohexene is substituted at the carbon beside the C=C (it is not added across), and a side chain on a benzene ring is substituted at the carbon joined to the ring. Toluene gives benzyl bromide, C₆H₅CH₂Br.",
      table: {
        columns: ["Starting compound and reagent", "Product"],
        rows: [
          { cells: ["Propan-1-ol with SOCl₂", "1-Chloropropane, with SO₂ and HCl"] },
          { cells: ["2-Methylpropan-2-ol shaken with conc. HCl", "2-Chloro-2-methylpropane"] },
          { cells: ["Ethanol with PCl₅", "Chloroethane, with POCl₃ and HCl"] },
          { cells: ["Toluene with Br₂ in UV light", "Benzyl bromide, C₆H₅CH₂Br"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Write the equation for preparing 2-chlorobutane from butan-2-ol with thionyl chloride, and give one reason why this reagent is preferred.",
        steps: [
          "\\(\\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_3 + \\text{SOCl}_2 \\rightarrow \\text{CH}_3\\text{CHClCH}_2\\text{CH}_3 + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow\\)",
          "SO₂ and HCl are gases and escape, so nothing else is left with the product.",
        ],
        answer: "2-Chlorobutane forms; SOCl₂ is preferred because its by-products are gases, so the alkyl halide is pure",
      },
      practiceSet: [
        { prompt: "Name the catalyst used with HCl when a primary alcohol is converted to an alkyl chloride.", answer: "Anhydrous zinc chloride, ZnCl₂" },
        { prompt: "Arrange primary, secondary and tertiary alcohols in order of reactivity with a halogen acid.", answer: "Tertiary > secondary > primary" },
        { prompt: "Why does free radical chlorination of an alkane give a low yield of any one product?", answer: "It gives a mixture of isomeric mono and poly chloro products that is hard to separate" },
        { prompt: "Which product forms when toluene is treated with chlorine in sunlight?", answer: "Benzyl chloride, C₆H₅CH₂Cl: the side chain is substituted, not the ring" },
      ],
      pyqExampleId: "4797c200-095a-4020-be2c-261f48f27f14",
      traps: [
        {
          title: "Equation ending at R-Cl",
          body: "With SOCl₂ write both gases, SO₂ and HCl, on the right. An equation that stops at the alkyl chloride is not balanced and loses the mark.",
        },
        {
          title: "Ring substituted in UV light",
          body: "In heat or UV light bromine attacks the side chain carbon next to the ring. Substitution on the ring itself needs a Lewis acid such as iron(III) bromide.",
        },
        {
          title: "Bromine added across cyclohexene in UV light",
          body: "In heat or UV light bromine REPLACES a hydrogen on the carbon next to the C=C and the double bond stays. Adding across the double bond is what bromine in CCl₄ does.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcha-swap",
      name: "Halogen exchange: Finkelstein and Swarts reactions",
      intuition:
        "In dry acetone, NaI dissolves but NaCl and NaBr do not. So when an alkyl chloride or bromide meets NaI, the sodium salt that forms falls out of solution, and the reaction keeps moving forward until the iodide is made.",
      definition:
        "- **Finkelstein reaction:** \\(\\text{R}{-}\\text{X} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R}{-}\\text{I} + \\text{NaX}\\) (X = Cl or Br). NaCl or NaBr precipitates in dry acetone, which drives the forward reaction (Le Chatelier's principle).\n" +
        "- **Swarts reaction:** an alkyl chloride or bromide heated with a metallic fluoride such as AgF, Hg₂F₂, CoF₂ or SbF₃ gives an alkyl fluoride: \\(\\text{CH}_3\\text{Br} + \\text{AgF} \\rightarrow \\text{CH}_3\\text{F} + \\text{AgBr}\\).\n" +
        "- An objective part may describe the reaction and ask its name, or name it and ask what it makes. Learn each name with its reagent.",
      table: {
        columns: ["Reaction", "Reagent", "Product"],
        rows: [
          { cells: ["Finkelstein", "NaI in dry acetone", "Alkyl iodide"] },
          { cells: ["Swarts", "AgF, Hg₂F₂, CoF₂ or SbF₃, heated", "Alkyl fluoride"] },
          { cells: ["Sandmeyer (for contrast)", "Cu₂Cl₂ or Cu₂Br₂ on a diazonium salt", "Aryl chloride or bromide"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the equation for preparing 1-iodobutane from 1-chlorobutane, and name the reaction.",
        steps: [
          "\\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{Cl} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{I} + \\text{NaCl}\\downarrow\\)",
          "NaCl does not dissolve in dry acetone and settles out, so the reaction goes to completion.",
        ],
        answer: "Finkelstein reaction",
      },
      practiceSet: [
        { prompt: "Which kind of alkyl halide is made by the Swarts reaction?", answer: "An alkyl fluoride" },
        { prompt: "Complete: CH₃CHBrCH₂CH₃ + NaI in dry acetone gives ?", answer: "CH₃CHICH₂CH₃ (2-iodobutane) and NaBr" },
        { prompt: "Why does the Finkelstein reaction go forward in dry acetone?", answer: "NaCl or NaBr is insoluble in dry acetone and precipitates, so the forward reaction is favoured" },
      ],
      pyqExampleId: "2cfbd18d-8cf2-4e9f-9bdc-08230decdbb0",
      traps: [
        {
          title: "Finkelstein taken for Sandmeyer",
          body: "A halogen swap on an ALKYL halide with NaI in acetone is Finkelstein. Sandmeyer's reaction starts from a benzene DIAZONIUM salt and uses a cuprous halide.",
        },
        {
          title: "Swarts for iodides",
          body: "Swarts makes FLUORIDES with a metallic fluoride. Iodides come from the Finkelstein reaction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcha-alkene-add",
      name: "From alkenes: adding HX and the bromine test",
      intuition:
        "A C=C double bond opens and takes on two new atoms. With HX, hydrogen goes to one carbon and halogen to the other; with bromine, each carbon gets a bromine. Bromine is reddish brown and the dibromide is colourless, so the colour going away tells you a double bond was there.",
      definition:
        "- **Adding HX:** \\(\\text{CH}_2{=}\\text{CH}_2 + \\text{HBr} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{Br}\\). With an unsymmetrical alkene, **Markovnikov's rule**: the hydrogen goes to the carbon that already has more hydrogens, the halogen to the other one. Propene and HBr give mainly 2-bromopropane.\n" +
        "- **Peroxide effect:** with a peroxide present, HBr (and only HBr) adds the other way (anti-Markovnikov). Propene then gives 1-bromopropane.\n" +
        "- **Adding X₂:** bromine in CCl₄ adds across the double bond to give a colourless vic-dibromide: \\(\\text{CH}_2{=}\\text{CH}_2 + \\text{Br}_2 \\xrightarrow{\\text{CCl}_4} \\text{BrCH}_2\\text{CH}_2\\text{Br}\\).\n" +
        "- **The bromine test:** the reddish brown colour of bromine disappears. This is an important method for detecting a **double bond** (unsaturation) in a molecule.",
      table: {
        columns: ["Alkene and reagent", "Major product"],
        rows: [
          { cells: ["Propene with HBr", "2-Bromopropane"] },
          { cells: ["Propene with HBr and a peroxide", "1-Bromopropane"] },
          { cells: ["But-2-ene with HCl", "2-Chlorobutane"] },
          { cells: ["Ethene with Br₂ in CCl₄", "1,2-Dibromoethane (colourless)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the major product when pent-1-ene reacts with HBr (a) with no peroxide and (b) in the presence of a peroxide.",
        steps: [
          "(a) Markovnikov: H goes to the end CH₂, Br to the next carbon: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CHBrCH}_3\\).",
          "(b) Peroxide effect: Br goes to the end carbon: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{Br}\\).",
        ],
        answer: "(a) 2-Bromopentane (b) 1-Bromopentane",
      },
      practiceSet: [
        { prompt: "Bromine in CCl₄ is added to ethane and to ethene separately. Which one loses the bromine colour, and why?", answer: "Ethene: it has a double bond that adds bromine; ethane has none" },
        { prompt: "Name the rule that decides where the halogen goes when HCl adds to propene.", answer: "Markovnikov's rule" },
        { prompt: "Does the peroxide effect work with HCl?", answer: "No: it works only with HBr" },
      ],
      pyqExampleId: "0fdac749-943f-49f4-a56f-e4d530fdce04",
      traps: [
        {
          title: "Markovnikov the wrong way round",
          body: "The HYDROGEN goes to the carbon that already carries more hydrogens; the halogen goes to the carbon with fewer.",
        },
        {
          title: "The bromine test detects a halogen",
          body: "Bromine losing its colour shows a C=C DOUBLE BOND (unsaturation) in the molecule, not a halogen.",
        },
      ],
    },
  ],
};
