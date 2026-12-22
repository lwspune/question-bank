import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_HA_ARYL_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Haloarenes",
  title: "Preparing Haloarenes: Ring Halogenation and Sandmeyer's Reaction",
  oneLineDefinition:
    "Aryl chlorides and bromides are made from an arene and the halogen with a Lewis acid such as FeCl₃, or from a diazonium salt with cuprous chloride or bromide (Sandmeyer's reaction); iodobenzene comes from the diazonium salt and KI.",
  whyItMatters:
    "1 question: a 2023 written OR asked Sandmeyer's reaction and the Fittig reaction, each with its equation. The Fittig reaction itself is taught on the reactions page, with the other sodium reactions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcha-arene-routes",
      name: "Ring halogenation and Sandmeyer's reaction",
      intuition:
        "An alcohol turns into an alkyl halide easily, but the C-O bond of phenol is too strong to break. So a halogen is put on a benzene ring another way: attack the ring itself with chlorine or bromine and a Lewis acid, or turn aniline into a diazonium salt and swap its N₂⁺ group for a halogen.",
      definition:
        "- **Electrophilic substitution:** \\(\\text{C}_6\\text{H}_6 + \\text{Cl}_2 \\xrightarrow{\\text{Fe or FeCl}_3} \\text{C}_6\\text{H}_5\\text{Cl} + \\text{HCl}\\). Toluene gives a mixture of the ortho and para isomers, which are easy to separate because their melting points differ a lot.\n" +
        "- Iodination is reversible and needs an oxidising agent (HNO₃ or HIO₄) to remove the HI formed. Fluoro compounds are not made this way, because fluorine is too reactive.\n" +
        "- **Diazonium salt:** a primary aromatic amine in cold aqueous mineral acid, treated with sodium nitrite, gives a diazonium salt such as benzenediazonium chloride, C₆H₅N₂⁺Cl⁻.\n" +
        "- **Sandmeyer's reaction:** the freshly made diazonium salt mixed with cuprous chloride or cuprous bromide: the diazonium group is replaced by Cl or Br and nitrogen gas is given off: \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Br}^- \\xrightarrow{\\text{Cu}_2\\text{Br}_2/\\text{HBr}} \\text{C}_6\\text{H}_5\\text{Br} + \\text{N}_2\\uparrow\\).\n" +
        "- **Iodobenzene:** no copper salt is needed; the diazonium salt is simply shaken with potassium iodide: \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{KI} \\rightarrow \\text{C}_6\\text{H}_5\\text{I} + \\text{KCl} + \\text{N}_2\\uparrow\\).",
      table: {
        columns: ["To make", "Start from", "Reagent"],
        rows: [
          { cells: ["Chlorobenzene", "Benzene", "Cl₂ with Fe or FeCl₃"] },
          { cells: ["2- and 4-Bromotoluene", "Toluene", "Br₂ with Fe or FeBr₃"] },
          { cells: ["Bromobenzene", "Benzenediazonium salt", "Cu₂Br₂ and HBr (Sandmeyer)"] },
          { cells: ["Iodobenzene", "Benzenediazonium salt", "KI, shaken"] },
        ],
      },
      selfCheckExample: {
        prompt: "How will you prepare iodobenzene from aniline? Write the equations.",
        steps: [
          "Diazotisation: \\(\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{\\text{cold}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}\\)",
          "Shake the diazonium salt with KI: \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{KI} \\rightarrow \\text{C}_6\\text{H}_5\\text{I} + \\text{KCl} + \\text{N}_2\\uparrow\\)",
        ],
        answer: "Aniline is diazotised, then the diazonium salt is shaken with KI to give iodobenzene",
      },
      practiceSet: [
        { prompt: "Why is fluorobenzene not made by direct fluorination of benzene?", answer: "Fluorine is far too reactive for a controlled substitution" },
        { prompt: "Why is an oxidising agent such as HNO₃ used in the iodination of benzene?", answer: "The reaction is reversible; the oxidising agent removes the HI formed" },
        { prompt: "Name the catalyst used when benzene is chlorinated.", answer: "Iron or iron(III) chloride, a Lewis acid" },
      ],
      pyqExampleId: "2107654e-675f-495b-b3af-aac5ba14c6fe",
      traps: [
        {
          title: "Chlorobenzene from phenol and HCl",
          body: "The C-O bond of phenol has partial double bond character and is too strong to break, so phenol does not give chlorobenzene with HCl or PCl₅ the way an alcohol does.",
        },
        {
          title: "A copper salt for iodobenzene",
          body: "Cuprous chloride or bromide is needed only for Cl and Br. Iodobenzene forms when the diazonium salt is shaken with KI alone.",
        },
        {
          title: "Sandmeyer's reaction without the gas",
          body: "Nitrogen gas is a product. Write N₂ on the right of the equation, or the equation is not balanced.",
        },
      ],
    },
  ],
};
