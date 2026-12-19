import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AM_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Amines",
  title: "Reactions of Amines: Basic Strength, Carbylamine and Hinsberg Tests",
  oneLineDefinition:
    "Amines are bases because of the lone pair on nitrogen; in water the order is 2° > 1° > 3° > NH₃ > aryl amines; primary amines give the carbylamine test, Hinsberg's reagent sorts 1°, 2° and 3°, and nitrous acid turns a primary aliphatic amine into an alcohol.",
  whyItMatters:
    "10 questions, half the chapter: four from 2023, three from 2024, two from 2025 and one from 2026. Short answers ask the order of basic strength of ethylamines (2023) and the carbylamine reaction (2024). The MCQs ask the most basic amine (2023 and 2024), Hinsberg reagent (2023 and 2025), the carbylamine reaction (2024 and 2025), what a primary amine gives with a Grignard reagent, and which reagent turns ethylamine into ethanol.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcam-basicity",
      name: "Basic strength of amines",
      intuition:
        "An amine is a base because its nitrogen lone pair takes up a proton. Alkyl groups push electrons onto nitrogen and make the pair more available; a benzene ring pulls the pair into itself and makes it less available.",
      definition:
        "- **+I effect:** alkyl groups make every aliphatic amine a stronger base than NH₃.\n" +
        "- **In water**, two more effects matter: solvation of the ammonium ion by hydrogen bonding (best for 1°) and crowding round N (worst for 3°). Net order:\n" +
        "- Methyl series: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃.\n" +
        "- Ethyl series: (C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃.\n" +
        "- **Aryl amines** are weaker than NH₃: the lone pair is delocalised into the ring. C₆H₅NH₂ > (C₆H₅)₂NH in basic strength.",
      table: {
        columns: ["Base", "pKb (lower = stronger)"],
        rows: [
          { cells: ["(C₂H₅)₂NH", "3.00"] },
          { cells: ["(C₂H₅)₃N", "3.25"] },
          { cells: ["C₂H₅NH₂", "3.29"] },
          { cells: ["NH₃", "4.75"] },
          { cells: ["C₆H₅NH₂", "9.38"] },
        ],
      },
      practiceSet: [
        { prompt: "Which is the stronger base, aniline or ammonia?", answer: "Ammonia: aniline's lone pair is delocalised into the ring" },
        { prompt: "Arrange CH₃NH₂, (CH₃)₂NH and (CH₃)₃N by basic strength in water.", answer: "(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N" },
        { prompt: "Why is a tertiary amine less basic in water than a secondary one?", answer: "Its ion is crowded and poorly solvated by water" },
      ],
      pyqExampleId: "94694696-060e-4db2-9b67-528723a7ee0b",
      traps: [
        {
          title: "More alkyl groups, always more basic",
          body: "In water the tertiary amine falls BELOW the secondary one, because its ion is crowded and poorly solvated. The +I effect alone is not the answer.",
        },
        {
          title: "Aniline more basic than ammonia",
          body: "Aniline is a much WEAKER base than NH₃: its lone pair is shared with the benzene ring.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcam-tests",
      name: "Carbylamine and Hinsberg tests",
      intuition:
        "The carbylamine test needs two H on nitrogen to make the isocyanide, so only a primary amine passes. Hinsberg's reagent asks how many H are left after one is used: two (soluble in alkali), one (insoluble) or none (no reaction).",
      definition:
        "- **Carbylamine reaction:** primary amine + CHCl₃ + alcoholic KOH on heating gives a foul-smelling **isocyanide**: \\(\\text{RNH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\rightarrow \\text{RNC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}\\). Aliphatic and aromatic primary amines both respond; 2° and 3° do not.\n" +
        "- **Hinsberg reagent:** benzenesulphonyl chloride, C₆H₅SO₂Cl (p-toluenesulphonyl chloride works the same way).\n" +
        "- Primary amine: sulphonamide that **dissolves in alkali** (it still has an acidic N-H).\n" +
        "- Secondary amine: sulphonamide **insoluble in alkali** (no H left on N).\n" +
        "- Tertiary amine: **no reaction**.",
      table: {
        columns: ["Test", "Primary", "Secondary", "Tertiary"],
        rows: [
          { cells: ["CHCl₃ + alc. KOH", "Isocyanide, foul smell", "No reaction", "No reaction"] },
          { cells: ["Hinsberg reagent", "Product soluble in alkali", "Product insoluble in alkali", "No reaction"] },
        ],
      },
      practiceSet: [
        { prompt: "What does aniline give with chloroform and alcoholic KOH?", answer: "Phenyl isocyanide, C₆H₅NC" },
        { prompt: "Does dimethylamine give the carbylamine test?", answer: "No: only primary amines do" },
        { prompt: "What happens when trimethylamine is shaken with benzenesulphonyl chloride?", answer: "Nothing: tertiary amines have no H on N to react" },
      ],
      pyqExampleId: "bbce6255-e94c-483f-993f-1ea56812007d",
      traps: [
        {
          title: "Cyanide instead of isocyanide",
          body: "The carbylamine product is an ISOCYANIDE, R-NC (methylamine gives CH₃NC), not a nitrile R-CN.",
        },
        {
          title: "Hinsberg reagent as an acid or amide",
          body: "Hinsberg's reagent is a sulphonyl CHLORIDE (C₆H₅SO₂Cl or the p-toluene one), not benzenesulphonic acid or a sulphonamide.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcam-other",
      name: "Nitrous acid and Grignard reagents",
      intuition:
        "Both reactions start at the N-H bond. Nitrous acid turns NH₂ into a diazonium group that leaves as nitrogen gas; a Grignard reagent simply takes the acidic H and becomes an alkane.",
      definition:
        "- **Nitrous acid (NaNO₂ + HCl):** a primary aliphatic amine gives an unstable diazonium salt that loses N₂ and gives the **alcohol**: \\(\\text{C}_2\\text{H}_5\\text{NH}_2 + \\text{HNO}_2 \\rightarrow \\text{C}_2\\text{H}_5\\text{OH} + \\text{N}_2 + \\text{H}_2\\text{O}\\). The steady bubbles of N₂ are a test.\n" +
        "- A primary **aromatic** amine at 273 to 278 K gives a stable **diazonium salt** instead (next page).\n" +
        "- **Grignard reagent:** the N-H hydrogen protonates RMgX and gives the **alkane** R-H: \\(\\text{R}'\\text{NH}_2 + \\text{RMgX} \\rightarrow \\text{RH} + \\text{R}'\\text{NHMgX}\\).\n" +
        "- **Acylation:** primary and secondary amines with acetyl chloride give amides.",
      table: {
        columns: ["Reagent", "Primary aliphatic amine gives"],
        rows: [
          { cells: ["HNO₂ (NaNO₂ + HCl)", "Alcohol + N₂"] },
          { cells: ["RMgX", "Alkane R-H"] },
          { cells: ["CH₃COCl", "N-Alkylacetamide"] },
        ],
      },
      practiceSet: [
        { prompt: "What does methylamine give with nitrous acid?", answer: "Methanol and nitrogen gas" },
        { prompt: "What does aniline give with NaNO₂ and HCl at 273 K?", answer: "Benzenediazonium chloride" },
        { prompt: "Which gas is set free when CH₃MgBr reacts with ethylamine?", answer: "Methane" },
      ],
      pyqExampleId: "ecc58a44-da9f-47c0-8d0e-f34e2799ac3b",
      traps: [
        {
          title: "HNO₃ for HNO₂",
          body: "It is nitrous acid, HNO₂, that turns ethylamine into ethanol. Nitric acid, HNO₃, does not.",
        },
        {
          title: "Grignard reagent building a bigger amine",
          body: "The amine's N-H is acidic enough to destroy the Grignard reagent: the product is the alkane of the Grignard's own alkyl group.",
        },
      ],
    },
  ],
};
