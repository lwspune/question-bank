import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AM_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Amines",
  title: "Reactions of Amines: Basic Strength, Aniline's Ring and the Tests",
  oneLineDefinition:
    "The unshared pair on nitrogen makes amines bases and nucleophiles: alkyl groups strengthen the base, the benzene ring of aniline weakens it and is itself activated at the ortho and para positions, and the hydrogens left on nitrogen decide the Hinsberg and carbylamine tests.",
  whyItMatters:
    "7 questions, the most of any page. Basic strength was asked in 2020 (why alkylamines beat ammonia), 2023 (why trimethylamine is weaker than methylamine) and 2025 (the ethylamines in increasing order). The 2025 MCQ asks Hinsberg's reagent, the 2026 paper asks the carbylamine equation for methylamine and the resonance structures of aniline, and the 2020 paper, set on the old syllabus, asked the formula of ethyl isothiocyanate.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcam-alkyl-basicity",
      name: "Basic strength of alkylamines in water",
      intuition:
        "A base grabs a proton with its unshared pair. Anything that makes the pair richer, or makes the ion that forms more comfortable, makes the base stronger. In the gas phase only the push of the alkyl groups counts. In water two more things count: how many N-H hydrogens the ion has for hydrogen bonds with water, and how crowded the nitrogen is.",
      definition:
        "- Amines form salts with acids, so they are bases; the unshared pair on nitrogen makes them **Lewis bases**.\n" +
        "- **Smaller pKb, or larger Kb, means a stronger base.** Ammonia's pKb is 4.75; aliphatic amines lie between 3 and 4.22.\n" +
        "- **+I effect:** alkyl groups push electrons towards nitrogen, so the pair is more available to a proton, and the alkylammonium ion is stabilised. In the gas phase this alone gives tertiary > secondary > primary > NH₃.\n" +
        "- **Solvation:** in water the ion is stabilised by hydrogen bonds through its N-H hydrogens. RNH₃⁺ has three, R₂NH₂⁺ two and R₃NH⁺ only one.\n" +
        "- **Steric hindrance:** bulky groups crowd the nitrogen and get in the way of the proton and of hydrogen bonding.\n" +
        "- The three together give, in water: **(C₂H₅)₂NH > (C₂H₅)₃N > C₂H₅NH₂ > NH₃** and **(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃**.",
      table: {
        columns: ["Base", "Class", "pKb in water"],
        rows: [
          { cells: ["(C₂H₅)₂NH, N-ethylethanamine", "Secondary", "3.00"] },
          { cells: ["(C₂H₅)₃N, N,N-diethylethanamine", "Tertiary", "3.25"] },
          { cells: ["(CH₃)₂NH, N-methylmethanamine", "Secondary", "3.27"] },
          { cells: ["C₂H₅NH₂, ethanamine", "Primary", "3.29"] },
          { cells: ["CH₃NH₂, methanamine", "Primary", "3.38"] },
          { cells: ["(CH₃)₃N, N,N-dimethylmethanamine", "Tertiary", "4.22"] },
          { cells: ["NH₃, ammonia", "None", "4.75"] },
        ],
      },
      selfCheckExample: {
        prompt: "N,N-Dimethylmethanamine has pKb 4.22 and ethanamine has pKb 3.29. Which is the stronger base in water, and why does the tertiary amine lose?",
        steps: [
          "The smaller pKb belongs to ethanamine, so it is the stronger base.",
          "The tertiary ion (CH₃)₃NH⁺ has only one N-H hydrogen, so water stabilises it poorly by hydrogen bonding.",
          "Three methyl groups also crowd the nitrogen and hinder the proton.",
        ],
        answer: "Ethanamine; the tertiary amine's ion is poorly solvated and its nitrogen is crowded",
      },
      practiceSet: [
        { prompt: "Base X has a larger Kb than base Y. Which is the stronger base?", answer: "X" },
        {
          prompt: "Arrange in increasing order of basic strength in water: NH₃, (CH₃)₃N, (CH₃)₂NH.",
          answer: "NH₃ < (CH₃)₃N < (CH₃)₂NH",
        },
        {
          prompt: "In one sentence, why is ethanamine a stronger base than ammonia?",
          answer: "The ethyl group's +I effect raises the electron density on nitrogen, so its unshared pair is more readily given to a proton",
        },
      ],
      pyqExampleId: "61850641-be79-4172-ba35-58008faa1eae",
      traps: [
        {
          title: "Tertiary amine as the strongest base in water",
          body: "That order holds only in the gas phase. In water the tertiary ion has one N-H for hydrogen bonds and a crowded nitrogen, so the secondary amine is strongest in both the methyl and the ethyl series.",
        },
        {
          title: "One order for both series",
          body: "In the methyl series the tertiary amine falls below the primary amine; in the ethyl series it stays above it. Learn the two orders separately.",
        },
        {
          title: "Writing decreasing order when increasing is asked",
          body: "Read the question: for increasing order write the weakest base first and end with the strongest.",
        },
        {
          title: "A reason with half its parts",
          body: "Name the effect and say what it does: the +I effect raises the electron density on nitrogen, so the pair is more available to a proton. For a tertiary amine in water add solvation and crowding.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcam-aniline-ring",
      name: "Aniline: resonance, weak base and an activated ring",
      intuition:
        "In aniline the NH₂ group sits right on the ring, and its unshared pair spreads into the ring by resonance. Two things follow. The pair is less free to take a proton, so aniline is a far weaker base than ammonia. And the ring gains electrons at the ortho and para carbons, so electrophiles attack there fast.",
      definition:
        "- Aniline is a **resonance hybrid of five structures**: two Kekulé structures with a plain NH₂, and three in which nitrogen forms a double bond to the ring (=NH₂⁺) while a negative charge sits on one ortho carbon, the para carbon or the other ortho carbon.\n" +
        "- The anilinium ion has only **two** resonance structures, so aniline is more stable than its ion and is a **weaker base than ammonia** (pKb 9.38 against 4.75).\n" +
        "- NH₂ is **ortho and para directing** and a **powerful activating group**.\n" +
        "- To stop at one substituent, **protect** NH₂ by acetylation with acetic anhydride, carry out the substitution, then hydrolyse the amide back.\n" +
        "- In strong acid aniline becomes the anilinium ion, which is **meta directing**.\n" +
        "- Aniline gives **no Friedel-Crafts reaction**: it forms a salt with AlCl₃, and the positive nitrogen deactivates the ring.",
      table: {
        columns: ["Reagent on aniline", "What happens", "Main product"],
        rows: [
          { cells: ["Bromine water, room temperature", "All three ortho and para positions substituted", "2,4,6-Tribromoaniline, a white precipitate"] },
          { cells: ["Acetic anhydride, then Br₂, then hydrolysis", "NH₂ protected, one Br enters", "4-Bromoaniline"] },
          { cells: ["Conc. HNO₃ and conc. H₂SO₄ directly", "Tarry oxidation products; anilinium ion directs meta", "Ortho, para and a large share of meta nitroaniline"] },
          { cells: ["Acetylation, nitration, then hydrolysis", "Activation controlled", "4-Nitroaniline as the main product"] },
          { cells: ["Conc. H₂SO₄, then heat at 453 to 473 K", "Anilinium hydrogensulphate rearranges", "Sulphanilic acid (p-aminobenzenesulphonic acid)"] },
          { cells: ["AlCl₃ with an alkyl or acyl halide", "Salt formed with AlCl₃", "No Friedel-Crafts product"] },
        ],
      },
      selfCheckExample: {
        prompt: "How would you prepare 4-bromoaniline from aniline, and why not simply add bromine water?",
        steps: [
          "With bromine water the strongly activating NH₂ group lets bromine enter every ortho and para position at once.",
          "So first acetylate aniline with acetic anhydride: the NHCOCH₃ group activates the ring less.",
          "Brominate to put one Br in the para position, then hydrolyse the amide to get the NH₂ group back.",
        ],
        answer: "Acetylate, brominate, hydrolyse; bromine water would give the tribromo compound",
      },
      practiceSet: [
        { prompt: "At which positions of the ring is the electron density of aniline highest?", answer: "Ortho and para to the NH₂ group" },
        { prompt: "Why does aniline not undergo Friedel-Crafts alkylation?", answer: "It forms a salt with AlCl₃; the positive nitrogen then deactivates the ring" },
        { prompt: "Name the main product when aniline is heated with conc. H₂SO₄ at 453 to 473 K.", answer: "Sulphanilic acid" },
      ],
      pyqExampleId: "21926460-c9e7-499d-b90e-c1985348298a",
      traps: [
        {
          title: "Only the two Kekulé structures",
          body: "A resonance question on aniline wants all five structures. The three with C=N and a negative charge on an ortho or the para carbon are the ones that explain its chemistry.",
        },
        {
          title: "One bromine from bromine water",
          body: "Bromine water gives 2,4,6-tribromoaniline at once. A single bromine needs the NH₂ protected by acetylation first.",
        },
        {
          title: "Only ortho and para nitro products",
          body: "Direct nitration also gives a large share of m-nitroaniline, because in strong acid aniline becomes the meta-directing anilinium ion.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcam-amine-tests",
      name: "Telling amines apart: Hinsberg, carbylamine and nitrous acid",
      intuition:
        "Each test counts the hydrogens left on nitrogen. A primary amine has two, a secondary amine one, a tertiary amine none. A reaction that needs two hydrogens works only for primary amines; one that needs at least one works for primary and secondary amines and leaves tertiary amines alone.",
      definition:
        "- **Hinsberg's reagent** is **benzenesulphonyl chloride, C₆H₅SO₂Cl** (today often replaced by p-toluenesulphonyl chloride). It gives sulphonamides with primary and secondary amines.\n" +
        "- The primary amine's sulphonamide still has an N-H made strongly acidic by the sulphonyl group, so it **dissolves in alkali**; the secondary amine's has no N-H and **does not**. Tertiary amines **do not react**.\n" +
        "- **Carbylamine test:** a primary amine, aliphatic or aromatic, heated with **chloroform and ethanolic KOH** gives a foul-smelling **isocyanide** (carbylamine). Secondary and tertiary amines do not respond.\n" +
        "- **Nitrous acid:** a primary aliphatic amine gives an alcohol and nitrogen gas; a primary aromatic amine at 273 to 278 K gives a diazonium salt.\n" +
        "- **Old syllabus (2020 paper only):** in Hoffmann's mustard oil reaction a primary amine with CS₂, then heated with HgCl₂, gives an **alkyl isothiocyanate**, R-N=C=S, which smells of mustard oil. The present NCERT book does not teach it, so give it little time.",
      table: {
        columns: ["Test", "Reagent", "Primary", "Secondary", "Tertiary"],
        rows: [
          { cells: ["Carbylamine", "CHCl₃ and ethanolic KOH, heat", "Foul-smelling isocyanide", "No reaction", "No reaction"] },
          { cells: ["Hinsberg", "C₆H₅SO₂Cl", "Sulphonamide, dissolves in alkali", "Sulphonamide, insoluble in alkali", "No reaction"] },
          {
            cells: ["Mustard oil (old syllabus)", "CS₂, then HgCl₂ and heat", "Alkyl isothiocyanate", "No isothiocyanate", "No reaction"],
            noteAmber: "Board 2020 asked the formula of ethyl isothiocyanate",
            pyqExampleId: "35aa02a9-d456-4338-8d7e-928f2bd39071",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Three bottles hold propan-1-amine, N-methylethanamine and N,N-dimethylmethanamine. How does Hinsberg's reagent tell them apart?",
        steps: [
          "Shake each with benzenesulphonyl chloride.",
          "Propan-1-amine (primary) forms a sulphonamide that dissolves in alkali.",
          "N-Methylethanamine (secondary) forms a sulphonamide that stays insoluble in alkali.",
          "N,N-Dimethylmethanamine (tertiary) does not react.",
        ],
        answer: "Soluble product: primary; insoluble product: secondary; no reaction: tertiary",
      },
      practiceSet: [
        { prompt: "Which compound now often replaces benzenesulphonyl chloride in the Hinsberg test?", answer: "p-Toluenesulphonyl chloride" },
        { prompt: "Does N-methylaniline give the carbylamine test?", answer: "No: it is a secondary amine, and only primary amines respond" },
        { prompt: "Write the formula of methyl isothiocyanate.", answer: "CH₃NCS, that is CH₃-N=C=S" },
      ],
      pyqExampleId: "bbd158df-91f6-4c39-ac9f-d3c8e293d4a0",
      traps: [
        {
          title: "A nitrile for an isocyanide",
          body: "The carbylamine reaction gives an isocyanide, R-NC, with nitrogen bonded to the carbon group. R-CN is a nitrile, a different compound.",
        },
        {
          title: "A wrong formula for Hinsberg's reagent",
          body: "It is C₆H₅SO₂Cl: two oxygens and one chlorine on sulphur. C₆H₅SO₃Cl and C₆H₅SO₂Cl₂ are not the reagent.",
        },
        {
          title: "Tertiary amine with an insoluble product",
          body: "A tertiary amine has no hydrogen on nitrogen and gives nothing with Hinsberg's reagent. The insoluble sulphonamide is the secondary amine's.",
        },
      ],
    },
  ],
};
