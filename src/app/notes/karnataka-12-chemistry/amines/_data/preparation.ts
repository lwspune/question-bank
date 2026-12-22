import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AM_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Amines",
  title: "Making Amines: Ammonolysis, Gabriel Phthalimide and Hoffmann Bromamide",
  oneLineDefinition:
    "An alkyl halide heated with ammonia gives a mixture of amines, Gabriel phthalimide synthesis gives a pure primary amine, and Hoffmann bromamide degradation turns an amide into a primary amine with one carbon fewer.",
  whyItMatters:
    "5 questions, at least one every year. Gabriel synthesis of methanamine was a 3-mark part of a long answer in 2024 and again in 2026, and a 2026 blank asked which amines it gives. A 2025 MCQ judged two statements on ammonolysis, and Hoffmann bromamide degradation of ethanamide came as a 2-mark part in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacam-ammonolysis",
      name: "Ammonolysis of alkyl halides",
      intuition:
        "Ammonia is a nucleophile: its lone pair attacks the carbon holding the halogen and the halide ion leaves. The trouble is that the amine formed also has a lone pair, so it can attack another alkyl halide molecule in turn. That is why one reaction ends in a mixture.",
      definition:
        "- An **alkyl or benzyl halide** reacts with an **ethanolic solution of ammonia**; the halogen is replaced by an NH₂ group (nucleophilic substitution). The reaction is done in a **sealed tube at 373 K**.\n" +
        "- The first product is a substituted ammonium salt; a **strong base** sets the free amine free.\n" +
        "- The primary amine reacts on with the halide, so the product is a **mixture** of primary, secondary and tertiary amines and a **quaternary ammonium salt**. This is the method's disadvantage.\n" +
        "- A **large excess of ammonia** makes the **primary amine** the major product.\n" +
        "- Reactivity of the halide: **RI > RBr > RCl**.",
      formula: {
        label: "Ammonolysis, then the base",
        latex:
          "\\text{R-X} + \\text{NH}_3 \\xrightarrow{\\text{ethanol, 373 K}} \\text{R-NH}_3^+\\text{X}^- \\xrightarrow{\\text{strong base}} \\text{R-NH}_2",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl or benzyl group" },
          { symbol: "\\(\\text{X}\\)", meaning: "Cl, Br or I" },
        ],
      },
      authoredExample: {
        prompt:
          "Write the equations for the ammonolysis of 1-chloropropane, and name the other products that form if the propan-1-amine keeps reacting.",
        steps: [
          "Heat 1-chloropropane with ethanolic ammonia in a sealed tube at 373 K: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Cl} + \\text{NH}_3 \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_3^+\\text{Cl}^-\\)",
          "Free the amine with sodium hydroxide: \\(\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_3^+\\text{Cl}^- + \\text{NaOH} \\rightarrow \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2 + \\text{NaCl} + \\text{H}_2\\text{O}\\)",
          "Propan-1-amine attacks more 1-chloropropane, giving \\((\\text{C}_3\\text{H}_7)_2\\text{NH}\\), then \\((\\text{C}_3\\text{H}_7)_3\\text{N}\\), and finally \\((\\text{C}_3\\text{H}_7)_4\\text{N}^+\\text{Cl}^-\\).",
        ],
        answer:
          "Propan-1-amine first; then N-propylpropan-1-amine, N,N-dipropylpropan-1-amine and tetrapropylammonium chloride",
      },
      selfCheckExample: {
        prompt:
          "Benzyl chloride is heated with a large excess of ethanolic ammonia in a sealed tube at 373 K. Name the main product.",
        steps: [
          "Benzyl halides undergo ammonolysis like alkyl halides: \\(\\text{C}_6\\text{H}_5\\text{CH}_2\\text{Cl} + \\text{NH}_3 \\rightarrow \\text{C}_6\\text{H}_5\\text{CH}_2\\text{NH}_3^+\\text{Cl}^-\\), and a base frees the amine.",
          "A large excess of ammonia keeps the primary amine as the major product.",
        ],
        answer: "Phenylmethanamine (benzylamine), C₆H₅CH₂NH₂",
      },
      practiceSet: [
        { prompt: "Which reacts fastest with ammonia: 1-chlorobutane, 1-bromobutane or 1-iodobutane?", answer: "1-Iodobutane (order RI > RBr > RCl)" },
        { prompt: "Why is ammonolysis a poor way to make a pure primary amine?", answer: "The primary amine formed reacts further with the alkyl halide, giving secondary and tertiary amines and a quaternary salt as well" },
        { prompt: "In what kind of vessel and at what temperature is ammonolysis carried out?", answer: "A sealed tube at 373 K" },
      ],
      pyqExampleId: "5044c890-2022-49f7-9525-9e33cbea86e2",
      traps: [
        {
          title: "Excess ammonia read as giving the tertiary amine",
          body: "A large excess of ammonia gives the PRIMARY amine as the major product, because the halide meets ammonia far more often than it meets the amine already formed.",
        },
        {
          title: "Stopping at the ammonium salt",
          body: "Ammonolysis first gives the salt R-NH₃⁺X⁻. The free amine appears only after a strong base such as NaOH is added, so write that step too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacam-gabriel",
      name: "Gabriel phthalimide synthesis: primary amines only",
      intuition:
        "Phthalimide holds one N-H between two C=O groups, and that hydrogen is acidic. KOH takes it off and leaves an anion with only one place to bond. That anion picks up one alkyl group and no more, so after hydrolysis you get a single primary amine and no mixture.",
      definition:
        "- **Step 1:** phthalimide with **ethanolic KOH** gives potassium phthalimide.\n" +
        "- **Step 2:** potassium phthalimide is **heated with an alkyl halide**, giving the N-alkylphthalimide.\n" +
        "- **Step 3:** **alkaline hydrolysis** (aqueous NaOH) releases the **primary amine** and sodium phthalate.\n" +
        "- Only primary amines form, which is why this method is preferred for them.\n" +
        "- **Aromatic primary amines cannot be made this way**: aryl halides do not undergo nucleophilic substitution with the phthalimide anion.",
      formula: {
        label: "Gabriel phthalimide synthesis",
        latex:
          "\\text{C}_6\\text{H}_4(\\text{CO})_2\\text{NH} \\xrightarrow{\\text{KOH (ethanol)}} \\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N}^-\\text{K}^+ \\xrightarrow{\\text{R-X, heat}} \\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N-R} \\xrightarrow{\\text{NaOH (aq)}} \\text{R-NH}_2",
        symbols: [{ symbol: "\\(\\text{R}\\)", meaning: "an alkyl group (not an aryl group)" }],
      },
      authoredExample: {
        prompt: "Write the equations for the preparation of propan-1-amine by Gabriel phthalimide synthesis.",
        steps: [
          "Potassium salt: \\(\\text{C}_6\\text{H}_4(\\text{CO})_2\\text{NH} + \\text{KOH} \\rightarrow \\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N}^-\\text{K}^+ + \\text{H}_2\\text{O}\\)",
          "Heat with 1-bromopropane: \\(\\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N}^-\\text{K}^+ + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{Br} \\rightarrow \\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N-CH}_2\\text{CH}_2\\text{CH}_3 + \\text{KBr}\\)",
          "Alkaline hydrolysis: \\(\\text{C}_6\\text{H}_4(\\text{CO})_2\\text{N-CH}_2\\text{CH}_2\\text{CH}_3 + 2\\text{NaOH} \\rightarrow \\text{C}_6\\text{H}_4(\\text{COONa})_2 + \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{NH}_2\\)",
        ],
        answer: "Three equations: potassium phthalimide, N-propylphthalimide, then propan-1-amine with sodium phthalate",
      },
      selfCheckExample: {
        prompt: "Why can aniline not be prepared by Gabriel phthalimide synthesis?",
        steps: [
          "Aniline would need an aryl halide, such as chlorobenzene, in step 2.",
          "Aryl halides do not undergo nucleophilic substitution with the anion formed by phthalimide.",
        ],
        answer: "Aryl halides do not react with the phthalimide anion, so no aromatic primary amine can form",
      },
      practiceSet: [
        { prompt: "Which reagent turns phthalimide into potassium phthalimide?", answer: "Ethanolic potassium hydroxide" },
        { prompt: "Which alkyl halide would you heat with potassium phthalimide to get butan-1-amine?", answer: "A 1-halobutane such as 1-bromobutane, CH₃CH₂CH₂CH₂Br" },
        { prompt: "Which salt is formed alongside the amine when the N-alkylphthalimide is hydrolysed with NaOH?", answer: "Sodium phthalate, C₆H₄(COONa)₂" },
      ],
      pyqExampleId: "2b480d8f-46c1-406b-bbce-eadda620ae39",
      traps: [
        {
          title: "Gabriel for an arylamine",
          body: "Gabriel synthesis gives only aliphatic primary amines. Aryl halides do not react with the phthalimide anion, so aniline cannot be made this way.",
        },
        {
          title: "Two equations for three steps",
          body: "The synthesis has three steps: the potassium salt, the N-alkylphthalimide and the hydrolysis. A 3-mark answer wants all three equations; the N-alkylphthalimide is not yet the amine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacam-bromamide",
      name: "Hoffmann bromamide degradation",
      intuition:
        "Bromine and alkali act on the NH₂ end of the amide, and the alkyl or aryl group then hops from the carbonyl carbon onto the nitrogen. The carbonyl carbon is left with nothing to hold and leaves as carbonate, so the amine is one carbon shorter than the amide you started with.",
      definition:
        "- An **amide** is treated with **bromine** in an aqueous or ethanolic solution of **sodium hydroxide**.\n" +
        "- The alkyl or aryl group **migrates from the carbonyl carbon to the nitrogen atom**.\n" +
        "- The product is a **primary amine** with **one carbon atom less** than the amide.\n" +
        "- The balanced equation uses **4 NaOH** and gives Na₂CO₃, 2 NaBr and 2 H₂O besides the amine.",
      formula: {
        label: "Hoffmann bromamide degradation",
        latex:
          "\\text{R-CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow \\text{R-NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}",
        symbols: [{ symbol: "\\(\\text{R}\\)", meaning: "an alkyl or aryl group" }],
      },
      authoredExample: {
        prompt: "What does pentanamide give in the Hoffmann bromamide reaction? Write the balanced equation.",
        steps: [
          "Pentanamide, CH₃(CH₂)₃CONH₂, has five carbons, so the amine has four.",
          "\\(\\text{CH}_3(\\text{CH}_2)_3\\text{CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow \\text{CH}_3(\\text{CH}_2)_3\\text{NH}_2 + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}\\)",
          "Check the balance: 5 C, 15 H, 1 N, 5 O, 4 Na and 2 Br on each side.",
        ],
        answer: "Butan-1-amine, CH₃CH₂CH₂CH₂NH₂",
      },
      selfCheckExample: {
        prompt: "Which amine does 4-methylbenzamide, CH₃C₆H₄CONH₂, give with Br₂ and NaOH?",
        steps: [
          "The aryl group moves from the carbonyl carbon to nitrogen.",
          "The carbonyl carbon leaves as Na₂CO₃, so eight carbons become seven.",
        ],
        answer: "4-Methylaniline (p-toluidine), CH₃C₆H₄NH₂",
      },
      practiceSet: [
        { prompt: "How many carbon atoms does the amine from hexanamide contain?", answer: "Five: it is pentan-1-amine" },
        { prompt: "Which amide gives ethanamine by Hoffmann bromamide degradation?", answer: "Propanamide, CH₃CH₂CONH₂" },
        { prompt: "In the Hoffmann bromamide reaction, from where to where does the alkyl group move?", answer: "From the carbonyl carbon of the amide to the nitrogen atom" },
      ],
      pyqExampleId: "22775fb8-92fb-4c06-8e79-cc65275c39e2",
      traps: [
        {
          title: "Keeping every carbon of the amide",
          body: "An amide with n carbons gives an amine with n minus 1 carbons. If the amine you write has as many carbons as the amide, the answer is wrong.",
        },
        {
          title: "An unbalanced Hoffmann equation",
          body: "Write 4 NaOH on the left and Na₂CO₃, 2 NaBr and 2 H₂O on the right. Fewer NaOH leaves sodium and oxygen unbalanced, and a long answer loses the equation's mark.",
        },
      ],
    },
  ],
};
