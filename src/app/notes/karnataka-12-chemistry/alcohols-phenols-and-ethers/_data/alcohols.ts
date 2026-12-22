import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AP_ALCOHOLS_NOTE: SubtopicNote = {
  subtopicName: "Alcohols and Phenols",
  title: "Alcohols and Phenols: Dehydration Mechanism, Lucas Test, Acidity, Cumene Process",
  oneLineDefinition:
    "Alcohols lose water through a carbocation, are told apart by how fast Lucas reagent turns cloudy, and are weaker acids than water; phenol is made from cumene, is a stronger acid, and takes new groups at its ortho and para positions.",
  whyItMatters:
    "13 questions, the most of any page: two from 2024, five from 2025 and six from 2026 (both exams). " +
    "The 5-mark question is built from this page every year: the three-step mechanism of the acid dehydration of ethanol (2024 and both 2026 exams), Lucas reagent (2024, 2025 and 2026 Exam 2), the cumene process with phenol and zinc dust (2024) and phenol with chromic acid and with bromine water (both 2026 exams). " +
    "The one-mark items ask what cumene hydroperoxide gives with dilute acid (2025 and 2026), the carbocation formed in acid hydration (2025), tert-butyl alcohol dehydrated two ways (2025), alcohols as acids weaker than water (2026) and aspirin from salicylic acid (2026). " +
    "A 2025 short answer asked which nitrophenol is steam volatile.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacap-dehydration",
      name: "Acid dehydration of alcohols and its three-step mechanism",
      intuition:
        "An OH group cannot leave on its own: hydroxide is a poor leaving group. Acid first puts a proton on the oxygen, so the group that leaves is a neutral water molecule. What is left behind is a carbocation, and it settles down by throwing off a proton from the next carbon, which makes the double bond.",
      definition:
        "**Mechanism for ethanol to ethene** (conc. H₂SO₄, 443 K), one step a line:\n" +
        "- **Step 1, protonation (fast):** the oxygen takes up H⁺ from the acid: \\(\\text{CH}_3\\text{CH}_2\\text{-OH} + \\text{H}^+ \\rightleftharpoons \\text{CH}_3\\text{CH}_2\\text{-}\\overset{+}{\\text{O}}\\text{H}_2\\) (the protonated alcohol, an ethyl oxonium ion).\n" +
        "- **Step 2, carbocation (slow):** a water molecule leaves: \\(\\text{CH}_3\\text{CH}_2\\text{-}\\overset{+}{\\text{O}}\\text{H}_2 \\rightleftharpoons \\text{CH}_3\\overset{+}{\\text{C}}\\text{H}_2 + \\text{H}_2\\text{O}\\). This is the slowest step, so it decides the rate.\n" +
        "- **Step 3, loss of a proton:** an H⁺ leaves the carbon next to the positive carbon and the double bond forms: \\(\\text{CH}_3\\overset{+}{\\text{C}}\\text{H}_2 \\rightleftharpoons \\text{CH}_2{=}\\text{CH}_2 + \\text{H}^+\\).\n" +
        "- The H⁺ used in step 1 comes back in step 3, so the acid is a catalyst. Ethene is removed as it forms to push the equilibrium to the right.\n" +
        "- **Ease of dehydration: tertiary > secondary > primary,** because a tertiary carbocation is the most stable. Propan-2-ol needs only 85% H₃PO₄ at 440 K; 2-methylpropan-2-ol needs only 20% H₃PO₄ at 358 K.\n" +
        "- **The reverse, acid hydration of an alkene,** starts with the electrophilic attack of H₃O⁺ on the double bond, which forms a carbocation; water then attacks it and a proton is lost.\n" +
        "- **Over heated copper at 573 K** a primary alcohol is dehydrogenated to an aldehyde and a secondary one to a ketone, but a tertiary alcohol is dehydrated to an alkene.",
      formula: {
        label: "Acid dehydration of ethanol to ethene",
        latex:
          "\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4,\\ 443\\ \\text{K}} \\text{CH}_2{=}\\text{CH}_2 + \\text{H}_2\\text{O}",
        symbols: [
          { symbol: "\\(\\text{conc. H}_2\\text{SO}_4\\)", meaning: "the protic acid that supplies H⁺ and is given back at the end" },
          { symbol: "\\(443\\ \\text{K}\\)", meaning: "the temperature for ethene; at 413 K the main product is ethoxyethane" },
        ],
      },
      authoredExample: {
        prompt: "Write the steps of the mechanism by which cyclohexanol loses water on heating with concentrated phosphoric acid.",
        steps: [
          "Step 1, protonation: \\(\\text{C}_6\\text{H}_{11}\\text{-OH} + \\text{H}^+ \\rightleftharpoons \\text{C}_6\\text{H}_{11}\\text{-}\\overset{+}{\\text{O}}\\text{H}_2\\)",
          "Step 2, slow: water leaves and the cyclohexyl carbocation forms: \\(\\text{C}_6\\text{H}_{11}\\text{-}\\overset{+}{\\text{O}}\\text{H}_2 \\rightleftharpoons \\text{C}_6\\text{H}_{11}^{+} + \\text{H}_2\\text{O}\\)",
          "Step 3: a proton leaves a ring carbon next to the positive carbon: \\(\\text{C}_6\\text{H}_{11}^{+} \\rightleftharpoons \\text{C}_6\\text{H}_{10} + \\text{H}^+\\)",
          "The acid is given back in step 3, so it acts as a catalyst.",
        ],
        answer: "Cyclohexene, C₆H₁₀, through a secondary carbocation; step 2 is the slow step",
      },
      selfCheckExample: {
        prompt: "Which loses water more easily when warmed with acid, butan-1-ol or 2-methylpropan-2-ol? Give the reason.",
        steps: [
          "The slow step is the loss of water to form a carbocation.",
          "2-Methylpropan-2-ol forms a tertiary carbocation, the most stable kind; butan-1-ol would have to form a primary one.",
        ],
        answer: "2-Methylpropan-2-ol, because its tertiary carbocation forms most easily",
      },
      practiceSet: [
        { prompt: "Is the acid used up in the dehydration of ethanol?", answer: "No: the H⁺ taken up in step 1 is released again in step 3, so the acid is a catalyst" },
        { prompt: "What does cyclohexanol vapour give when passed over heated copper at 573 K?", answer: "Cyclohexanone: a secondary alcohol is dehydrogenated to a ketone" },
        { prompt: "Which intermediate forms when H₃O⁺ attacks propene during acid hydration?", answer: "A carbocation, CH₃C⁺HCH₃" },
        { prompt: "Why is ethene taken out of the flask as soon as it forms?", answer: "To push the equilibrium towards the product" },
      ],
      pyqExampleId: "4ee58277-2ac9-431e-a9e1-735e82893d54",
      traps: [
        {
          title: "Water leaving before the proton arrives",
          body: "Hydroxide does not leave a carbon on its own. Step 1 must put H⁺ on the oxygen; only then does a water molecule leave in step 2. A mechanism that starts with the loss of OH⁻ loses the first mark.",
        },
        {
          title: "The wrong step marked as slow",
          body: "Protonation is fast. The SLOW, rate-determining step is step 2, the loss of water to give the carbocation. Write the word 'slow' against it in your answer.",
        },
        {
          title: "443 K and 413 K swapped",
          body: "Ethanol with conc. H₂SO₄ gives ethene at 443 K. At the lower temperature, 413 K, two molecules join and ethoxyethane is the main product.",
        },
        {
          title: "A tertiary alcohol over copper written as giving a ketone",
          body: "A tertiary alcohol has no hydrogen on its OH carbon, so heated copper at 573 K cannot dehydrogenate it. It is dehydrated instead: 2-methylpropan-2-ol gives 2-methylpropene, the same alkene that acid gives.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacap-lucas",
      name: "Lucas test: telling primary, secondary and tertiary alcohols apart",
      intuition:
        "Lucas reagent turns an alcohol into an alkyl chloride. The alcohol dissolves in the reagent but the chloride does not, so the moment a chloride forms the clear liquid goes cloudy. A tertiary alcohol forms its chloride fastest, so the time it takes to go cloudy tells you the class.",
      definition:
        "- **Lucas reagent** is a mixture of **concentrated HCl and anhydrous ZnCl₂**.\n" +
        "- The reaction: \\(\\text{R-OH} + \\text{HCl} \\xrightarrow{\\text{anhyd. ZnCl}_2} \\text{R-Cl} + \\text{H}_2\\text{O}\\). The alcohol is soluble in the reagent; the alkyl chloride is not, and shows up as **turbidity** (cloudiness).\n" +
        "- Alcohols react with HCl in the order **tertiary > secondary > primary**.\n" +
        "- **Tertiary alcohol:** turbidity at once, at room temperature.\n" +
        "- **Secondary alcohol:** turbidity appears, but more slowly than with a tertiary alcohol.\n" +
        "- **Primary alcohol:** no turbidity at room temperature; it reacts only on heating.\n" +
        "- A 3-mark answer gives the composition, the reason for the cloudiness and what each class shows. A second test is heated copper at 573 K: aldehyde, ketone or alkene for 1°, 2° or 3°.",
      table: {
        columns: ["Class", "Example", "Lucas reagent at room temperature", "Vapour over copper at 573 K"],
        rows: [
          { cells: ["Primary", "Pentan-1-ol", "No turbidity (reacts only on heating)", "Pentanal, an aldehyde"] },
          { cells: ["Secondary", "Pentan-3-ol", "Turbidity, but not at once", "Pentan-3-one, a ketone"] },
          {
            cells: ["Tertiary", "2-Methylbutan-2-ol", "Turbidity at once", "An alkene (dehydration)"],
            noteAmber: "Board 2025 asked the composition of Lucas reagent and how it tells a 1° alcohol from a 3° one (3 marks).",
            pyqExampleId: "55ea7fae-70c8-4484-9685-1e14010ff4fd",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Propan-1-ol and propan-2-ol are each shaken with Lucas reagent at room temperature. What is seen with each?",
        steps: [
          "Propan-2-ol is a secondary alcohol, so its chloride forms, but slowly.",
          "Propan-1-ol is primary, so no chloride forms at room temperature.",
        ],
        answer: "Propan-2-ol turns cloudy after some time; propan-1-ol stays clear",
      },
      practiceSet: [
        { prompt: "Why does a cloudiness appear in the Lucas test?", answer: "The alkyl chloride formed does not dissolve in the reagent, while the alcohol does" },
        { prompt: "Which substance in Lucas reagent must be anhydrous?", answer: "Zinc chloride, ZnCl₂" },
        {
          prompt: "Write the equation for 2-methylbutan-2-ol with Lucas reagent.",
          answer: "\\((\\text{CH}_3)_2\\text{C(OH)CH}_2\\text{CH}_3 + \\text{HCl} \\xrightarrow{\\text{ZnCl}_2} (\\text{CH}_3)_2\\text{C(Cl)CH}_2\\text{CH}_3 + \\text{H}_2\\text{O}\\)",
        },
      ],
      pyqExampleId: "72f4a28a-ba64-48ba-97c4-84c9e2490bf2",
      traps: [
        {
          title: "Dilute acid or hydrated zinc chloride",
          body: "The reagent is CONCENTRATED HCl with ANHYDROUS ZnCl₂. Writing dilute HCl, or leaving out the zinc chloride, loses the composition mark.",
        },
        {
          title: "The order turned round",
          body: "Tertiary alcohols react fastest and turn cloudy at once; primary alcohols show nothing at room temperature. A student who reasons 'primary is simplest, so fastest' gets it backwards.",
        },
        {
          title: "Primary alcohol said never to react",
          body: "A primary alcohol gives no turbidity AT ROOM TEMPERATURE; it does react on heating. Keep the words 'at room temperature' in the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacap-acidity",
      name: "Alcohols and phenol as acids, and esterification to aspirin",
      intuition:
        "The O-H bond is polar, so its hydrogen can leave as H⁺. How easily it leaves depends on what is joined to the oxygen. Alkyl groups push electrons onto the oxygen and hold the hydrogen tighter; a benzene ring pulls the charge of the phenoxide ion into itself and lets the hydrogen go.",
      definition:
        "- **Acidity of alcohols** is due to the polar nature of the O-H bond. Alcohols react with active metals such as sodium, potassium and aluminium to give alkoxides and hydrogen.\n" +
        "- An electron-releasing alkyl group raises the electron density on oxygen and makes the O-H bond less polar, so acid strength falls: **primary > secondary > tertiary**.\n" +
        "- **Alcohols are weaker acids than water.** Water gives its proton to an alkoxide ion: \\(\\text{R-O}^- + \\text{H-OH} \\rightarrow \\text{R-OH} + \\text{OH}^-\\). So an alkoxide is a stronger base than hydroxide.\n" +
        "- **Phenol is a stronger acid** than alcohols and water: its OH is on an sp² carbon and the phenoxide ion is stabilised by resonance. Phenol reacts with aqueous NaOH; alcohols do not.\n" +
        "- **Esterification:** alcohols and phenols give esters with carboxylic acids (a little conc. H₂SO₄; reversible, so water is removed as it forms), acid anhydrides, or acid chlorides (with pyridine to take up the HCl).\n" +
        "- **Aspirin:** acetylation of the OH of salicylic acid with acetic anhydride gives acetylsalicylic acid, aspirin, which is analgesic, anti-inflammatory and antipyretic.",
      table: {
        columns: ["Compound", "With sodium metal", "With aqueous NaOH", "Acid strength"],
        rows: [
          { cells: ["Phenol", "Sodium phenoxide and H₂", "Sodium phenoxide and water", "Strongest of the four"] },
          { cells: ["Water", "NaOH and H₂", "No reaction (it is the solvent)", "Stronger than any alcohol"] },
          { cells: ["Propan-1-ol (1°)", "Sodium propoxide and H₂", "No reaction", "Weaker than water"] },
          { cells: ["2-Methylpropan-2-ol (3°)", "Sodium tert-butoxide and H₂", "No reaction", "Weakest of the four"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sodium ethoxide is dissolved in water. Write the equation and say what it shows about ethanol as an acid.",
        steps: [
          "The ethoxide ion takes a proton from water: \\(\\text{C}_2\\text{H}_5\\text{O}^-\\text{Na}^+ + \\text{H}_2\\text{O} \\rightarrow \\text{C}_2\\text{H}_5\\text{OH} + \\text{NaOH}\\).",
          "Water has given up its proton more readily than ethanol would, so water is the stronger acid.",
        ],
        answer: "Ethanol and NaOH form, which shows that ethanol is a weaker acid than water",
      },
      practiceSet: [
        { prompt: "Arrange propan-1-ol, propan-2-ol and 2-methylpropan-2-ol in decreasing order of acid strength.", answer: "Propan-1-ol > propan-2-ol > 2-methylpropan-2-ol" },
        { prompt: "Which group of salicylic acid is acetylated to make aspirin, and by which reagent?", answer: "Its OH group on the ring, by acetic anhydride" },
        { prompt: "Why is water removed as it forms when an alcohol is esterified with a carboxylic acid?", answer: "The reaction is reversible; taking water away drives it towards the ester" },
      ],
      pyqExampleId: "26bbc358-7093-4b78-b13b-d589c7c69d40",
      traps: [
        {
          title: "Alcohols called stronger acids than water",
          body: "Alcohols are WEAKER acids than water: an alkoxide ion takes a proton back from water. Only phenol, among the compounds of this chapter, is a stronger acid than water.",
        },
        {
          title: "Alkyl groups said to raise acidity",
          body: "Alkyl groups release electrons onto the oxygen and make the O-H bond less polar, so they LOWER acid strength. That is why a tertiary alcohol is the weakest acid.",
        },
        {
          title: "The reagent picked instead of the product",
          body: "Acetic anhydride is the reagent that acetylates salicylic acid; the product is aspirin. An MCQ that lists both catches the student who stops reading at 'acetylation'.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacap-phenol",
      name: "Phenol from cumene, and the reactions of phenol",
      intuition:
        "Industry makes phenol from cumene because the same reaction also gives acetone, which is sold too. Once made, phenol behaves like a very reactive benzene: its OH pushes electrons into the ring at the ortho and para carbons, so bromine and nitric acid attack there without any catalyst.",
      definition:
        "- **Cumene process:** cumene (isopropylbenzene) is oxidised by air to cumene hydroperoxide, which dilute acid splits into **phenol and acetone**. Most of the world's phenol is made this way.\n" +
        "- The OH group **activates** the ring and directs new groups to the **ortho and para** positions.\n" +
        "- **Bromine water:** every free ortho and para position takes a Br at once, giving a white precipitate of 2,4,6-tribromophenol: \\(\\text{C}_6\\text{H}_5\\text{OH} + 3\\text{Br}_2 \\rightarrow \\text{C}_6\\text{H}_2\\text{Br}_3\\text{OH} + 3\\text{HBr}\\). In CS₂ at low temperature only one Br enters.\n" +
        "- **Dilute HNO₃ at 298 K:** a mixture of o-nitrophenol and p-nitrophenol. Steam distillation separates them: the ortho isomer has an **intramolecular** hydrogen bond and is steam volatile; the para isomer has **intermolecular** hydrogen bonds, its molecules hold together, and it stays behind.\n" +
        "- **Zinc dust:** heating phenol with zinc dust removes the OH and gives benzene: \\(\\text{C}_6\\text{H}_5\\text{OH} + \\text{Zn} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_6 + \\text{ZnO}\\).\n" +
        "- **Oxidation:** chromic acid (Na₂Cr₂O₇ with H₂SO₄) turns phenol into **benzoquinone**, a conjugated diketone. Left in air, phenols slowly darken as quinones form.",
      formula: {
        label: "Cumene process for phenol",
        latex:
          "\\text{C}_6\\text{H}_5\\text{CH(CH}_3)_2 \\xrightarrow{\\text{O}_2\\ (\\text{air})} \\text{C}_6\\text{H}_5\\text{C(CH}_3)_2\\text{OOH} \\xrightarrow{\\text{H}^+,\\ \\text{H}_2\\text{O}} \\text{C}_6\\text{H}_5\\text{OH} + \\text{CH}_3\\text{COCH}_3",
        symbols: [
          { symbol: "\\(\\text{C}_6\\text{H}_5\\text{CH(CH}_3)_2\\)", meaning: "cumene, isopropylbenzene" },
          { symbol: "\\(\\text{C}_6\\text{H}_5\\text{C(CH}_3)_2\\text{OOH}\\)", meaning: "cumene hydroperoxide" },
          { symbol: "\\(\\text{CH}_3\\text{COCH}_3\\)", meaning: "acetone, the by-product" },
        ],
      },
      authoredExample: {
        prompt:
          "Write the two equations of the cumene process, and find the masses of phenol and acetone that 240 g of cumene can give. (C = 12, H = 1, O = 16)",
        steps: [
          "Given: 240 g of cumene, C₉H₁₂.",
          "Equations: \\(\\text{C}_6\\text{H}_5\\text{CH(CH}_3)_2 + \\text{O}_2 \\rightarrow \\text{C}_6\\text{H}_5\\text{C(CH}_3)_2\\text{OOH}\\), then \\(\\text{C}_6\\text{H}_5\\text{C(CH}_3)_2\\text{OOH} \\xrightarrow{\\text{H}^+,\\ \\text{H}_2\\text{O}} \\text{C}_6\\text{H}_5\\text{OH} + \\text{CH}_3\\text{COCH}_3\\)",
          "Molar masses: cumene 9(12) + 12(1) = 120 g/mol; phenol C₆H₆O = 72 + 6 + 16 = 94 g/mol; acetone C₃H₆O = 36 + 6 + 16 = 58 g/mol.",
          "Moles of cumene = 240 g ÷ 120 g/mol = 2 mol. One mole of cumene gives one mole each of phenol and acetone.",
          "Phenol = 2 mol × 94 g/mol = 188 g; acetone = 2 mol × 58 g/mol = 116 g.",
        ],
        answer: "188 g of phenol and 116 g of acetone",
      },
      selfCheckExample: {
        prompt: "2-Methylphenol is shaken with bromine water. How many bromine atoms enter the ring, and what is the product?",
        steps: [
          "Bromine water fills every FREE ortho and para position of the OH carbon (carbon 1).",
          "Carbon 2 already carries CH₃, so only carbons 4 and 6 are free: \\(\\text{CH}_3\\text{C}_6\\text{H}_4\\text{OH} + 2\\text{Br}_2 \\rightarrow \\text{CH}_3\\text{C}_6\\text{H}_2\\text{Br}_2\\text{OH} + 2\\text{HBr}\\).",
        ],
        answer: "Two bromine atoms; the product is 4,6-dibromo-2-methylphenol",
      },
      practiceSet: [
        { prompt: "Name the hydrocarbon from which most of the world's phenol is made.", answer: "Cumene (isopropylbenzene)" },
        { prompt: "What does phenol give when it is heated with zinc dust?", answer: "Benzene, with zinc oxide" },
        { prompt: "What kind of compound is benzoquinone, the product of oxidising phenol with chromic acid?", answer: "A conjugated diketone" },
        { prompt: "What does phenol give with bromine in CS₂ at low temperature?", answer: "Monobromophenols: 2-bromophenol and 4-bromophenol" },
      ],
      pyqExampleId: "dae76e44-d15c-48d4-80c8-9075161da47f",
      traps: [
        {
          title: "Oxygen or hydrogen as the second product",
          body: "Dilute acid splits cumene hydroperoxide into phenol and ACETONE. Options such as 'phenol and oxygen' or 'phenol and hydrogen' are there to catch a student who remembers only the phenol.",
        },
        {
          title: "One bromine from bromine water",
          body: "In water, phenol takes three bromines at once (2,4,6-tribromophenol, a white precipitate) and three HBr form. A single Br needs a non-polar solvent and a low temperature.",
        },
        {
          title: "The para isomer called steam volatile",
          body: "o-Nitrophenol is steam volatile because its hydrogen bond is INSIDE one molecule. p-Nitrophenol molecules bond to each other, so it is the less volatile one. Name the kind of hydrogen bond for the reason mark.",
        },
        {
          title: "Chromic acid written as giving benzoic acid",
          body: "Phenol has no side chain to oxidise to COOH. Chromic acid gives benzoquinone, C₆H₄O₂.",
        },
      ],
    },
  ],
};
