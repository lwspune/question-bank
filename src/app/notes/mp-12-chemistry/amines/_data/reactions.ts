import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AM_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Amines",
  title: "Amines as Bases and Nucleophiles: Basic Strength and the Hinsberg Test",
  oneLineDefinition:
    "The unshared electron pair on nitrogen makes amines Lewis bases and nucleophiles; alkyl groups make aliphatic amines stronger bases than ammonia, and Hinsberg's reagent, C₆H₅SO₂Cl, tells primary, secondary and tertiary amines apart.",
  whyItMatters:
    "6 questions, five of them one-mark objective items. The MP paper keeps asking basic strength: a blank on methylamine against ammonia (2023), a written reason why ethylamine is more basic than ammonia (2023), and a blank comparing methylamine with ethylamine (2024). Hinsberg's reagent came as its formula in 2023 and as a true or false statement in 2025, and a 2026 blank asks why amines behave as nucleophiles.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcam-lone-pair",
      name: "The lone pair: Lewis base and nucleophile",
      intuition:
        "Nitrogen in an amine keeps one pair of electrons that is not used in any bond. A proton or an electron-poor carbon can take that pair, so the amine acts as a base towards acids and as a nucleophile towards alkyl halides and acid chlorides.",
      definition:
        "- The unshared electron pair on nitrogen makes amines **Lewis bases** and **nucleophiles**.\n" +
        "- **With acids** amines form salts: \\(\\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{HCl} \\rightarrow \\text{C}_2\\text{H}_5\\text{NH}_3^+\\text{Cl}^-\\). NaOH turns the salt back into the amine.\n" +
        "- Amine salts dissolve in water but not in ether, which is how amines are separated from non-basic organic compounds.\n" +
        "- **Acylation:** primary and secondary amines (aliphatic and aromatic) react with acid chlorides, anhydrides and esters to give amides; a tertiary amine has no H on N and is not acylated.",
      table: {
        columns: ["Reacts with", "What the lone pair does", "Product"],
        rows: [
          { cells: ["HCl", "Takes up H⁺ (base)", "Ammonium salt, RNH₃⁺Cl⁻"] },
          { cells: ["CH₃I", "Attacks the carbon (nucleophile)", "Secondary amine, then higher"] },
          { cells: ["CH₃COCl", "Attacks the C=O carbon (nucleophile)", "Amide, RNHCOCH₃"] },
        ],
      },
      practiceSet: [
        { prompt: "What does aniline give with hydrochloric acid?", answer: "Anilinium chloride, C₆H₅NH₃⁺Cl⁻" },
        { prompt: "Why is trimethylamine not acylated by acetyl chloride?", answer: "It has no hydrogen on nitrogen to be replaced" },
        { prompt: "Which reagent turns an amine salt back into the free amine?", answer: "A base such as NaOH" },
      ],
      pyqExampleId: "cdbbf09d-f932-4b42-94f8-ca32329a3fc1",
      traps: [
        {
          title: "Electrophile for nucleophile",
          body: "An amine GIVES its electron pair, so it is a nucleophile (and a Lewis base). An electrophile is the species that accepts a pair.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcam-basic-order",
      name: "Why alkylamines beat ammonia as bases",
      intuition:
        "An alkyl group pushes electrons towards nitrogen (+I effect). That makes the lone pair easier to give to a proton, and it also spreads out the positive charge of the ammonium ion formed. A bigger alkyl group pushes a little harder, so ethylamine edges out methylamine.",
      definition:
        "- **+I effect:** the alkyl group raises the electron density on nitrogen, so the lone pair is more available to a proton.\n" +
        "- The substituted ammonium ion is **stabilised** as the +I effect spreads its positive charge.\n" +
        "- So **aliphatic amines are stronger bases than NH₃**: their pKb values lie between 3 and 4.22, against 4.75 for ammonia.\n" +
        "- **Smaller pKb (larger Kb) means a stronger base.**\n" +
        "- Ethanamine (pKb 3.29) is a slightly stronger base than methanamine (pKb 3.38).\n" +
        "- In water, solvation of the ion and crowding round N also count: methyl series (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃.\n" +
        "- **Arylamines are weaker than NH₃:** in aniline the lone pair is spread into the ring by resonance (pKb 9.38).",
      table: {
        columns: ["Base", "pKb in water"],
        rows: [
          { cells: ["N-Methylmethanamine, (CH₃)₂NH", "3.27"] },
          { cells: ["Ethanamine, C₂H₅NH₂", "3.29"] },
          { cells: ["Methanamine, CH₃NH₂", "3.38"] },
          { cells: ["N,N-Dimethylmethanamine, (CH₃)₃N", "4.22"] },
          { cells: ["Phenylmethanamine, C₆H₅CH₂NH₂", "4.70"] },
          { cells: ["Ammonia, NH₃", "4.75"] },
          { cells: ["Benzenamine (aniline), C₆H₅NH₂", "9.38"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is the stronger base, benzylamine or aniline? Give the reason.",
        steps: [
          "In benzylamine, C₆H₅CH₂NH₂, a CH₂ group separates NH₂ from the ring, so the lone pair is not spread into the ring (pKb 4.70).",
          "In aniline the lone pair is delocalised into the ring by resonance and is less available (pKb 9.38).",
        ],
        answer: "Benzylamine is the stronger base",
      },
      practiceSet: [
        { prompt: "Fill in the blank: aniline is ________ basic than ammonia.", answer: "Less" },
        { prompt: "A base has pKb 3.3 and another 4.7. Which is stronger?", answer: "The one with pKb 3.3: smaller pKb means a stronger base" },
        { prompt: "Arrange (CH₃)₃N, CH₃NH₂ and NH₃ in decreasing order of basic strength in water.", answer: "CH₃NH₂ > (CH₃)₃N > NH₃" },
      ],
      pyqExampleId: "6ae0b4d7-1769-4c52-9a06-8556369ab50c",
      traps: [
        {
          title: "A bigger pKb read as a stronger base",
          body: "A LARGER pKb means a WEAKER base. Aniline's 9.38 is far above ammonia's 4.75, so aniline is the weaker base.",
        },
        {
          title: "Half a reason for the +I effect",
          body: "For a written reason, name the +I effect AND say what it does: it raises the electron density on nitrogen, so the lone pair is more available to a proton. \"Because of the alkyl group\" alone is half the mark.",
        },
        {
          title: "Calling methylamine and ethylamine equal",
          body: "Ethylamine is a slightly stronger base than methylamine (pKb 3.29 against 3.38), because the ethyl group's +I effect is a little larger. A blank comparing the two wants that difference.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcam-hinsberg",
      name: "Hinsberg's test and the carbylamine test",
      intuition:
        "Hinsberg's reagent counts the hydrogens on nitrogen. A primary amine keeps one H after reacting, and that H is acidic enough to dissolve the product in alkali; a secondary amine keeps none, so its product stays undissolved; a tertiary amine has no H at all and does not react.",
      definition:
        "- **Hinsberg's reagent** is **benzenesulphonyl chloride, C₆H₅SO₂Cl**.\n" +
        "- It reacts with **primary and secondary amines** to form **sulphonamides**; tertiary amines do not react.\n" +
        "- **Primary:** an N-alkylbenzenesulphonamide whose N-H is strongly acidic, so it **dissolves in alkali**.\n" +
        "- **Secondary:** an N,N-dialkylbenzenesulphonamide with no H on N, so it is **insoluble in alkali**.\n" +
        "- **Carbylamine test (primary amines only):** an aliphatic or aromatic primary amine heated with chloroform and ethanolic KOH gives a foul-smelling **isocyanide**: \\(\\text{RNH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\text{heat}} \\text{RNC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}\\).",
      table: {
        columns: ["Amine", "With C₆H₅SO₂Cl", "Product in alkali", "Carbylamine test"],
        rows: [
          { cells: ["Primary, e.g. propan-1-amine", "Sulphonamide", "Dissolves", "Foul smell (isocyanide)"] },
          { cells: ["Secondary, e.g. N-methylethanamine", "Sulphonamide", "Does not dissolve", "No reaction"] },
          { cells: ["Tertiary, e.g. triethylamine", "No reaction", "Nothing formed", "No reaction"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the chemical name of Hinsberg's reagent?", answer: "Benzenesulphonyl chloride" },
        { prompt: "An amine gives a sulphonamide with Hinsberg's reagent that does not dissolve in alkali. What kind of amine is it?", answer: "A secondary amine" },
        { prompt: "Which amine gives a foul smell when heated with chloroform and ethanolic KOH: aniline or N-methylaniline?", answer: "Aniline, a primary amine" },
      ],
      pyqExampleId: "bc748821-63a9-4093-91a8-343470523f55",
      traps: [
        {
          title: "Benzenesulphonic acid for the reagent",
          body: "Hinsberg's reagent is the sulphonyl CHLORIDE, C₆H₅SO₂Cl. Writing C₆H₅SO₃H (the acid) loses the mark.",
        },
        {
          title: "A tertiary amine giving an insoluble product",
          body: "A tertiary amine does not react with Hinsberg's reagent at all. The insoluble sulphonamide belongs to the secondary amine.",
        },
        {
          title: "R-CN in a carbylamine answer",
          body: "The carbylamine test gives an isocyanide, R-NC, not a nitrile, R-CN. Only primary amines respond.",
        },
      ],
    },
  ],
};
