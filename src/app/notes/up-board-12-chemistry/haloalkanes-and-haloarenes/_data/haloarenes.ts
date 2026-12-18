import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_HA_HALOARENES_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Haloarenes",
  title: "Preparing Haloarenes: Ring Halogenation and Diazonium Salts",
  oneLineDefinition:
    "Putting a halogen on a benzene ring with Cl₂ or Br₂ and a Lewis acid in the dark, and replacing the diazonium group of a diazonium salt by Cl, Br or I (Sandmeyer and Gattermann reactions).",
  whyItMatters:
    "4 questions, one in each year from 2023 to 2026: a note on the Sandmeyer reaction (2023), toluene with chlorine and iron in the dark (2024), a note on the Gattermann reaction (2025), and any one method of preparing chlorobenzene (2026). A 2025 long answer on the Chemical Reactions page also opened with the Sandmeyer equation for chlorobenzene.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcha-ring-halogen",
      name: "Electrophilic halogenation of the ring",
      intuition:
        "Benzene does not add chlorine the way an alkene does; it swaps one of its hydrogens for a halogen. On its own, chlorine is not attracted strongly enough to the ring, so a Lewis acid (iron or iron(III) chloride) is added to make a much stronger electrophile. The reaction is run in the dark so that light does not start a different, free radical reaction.",
      definition:
        "- Aryl chlorides and bromides are made by **electrophilic substitution** of an arene with Cl₂ or Br₂ in the presence of a **Lewis acid** such as iron or iron(III) chloride, in the dark.\n" +
        "- A ring that already carries a group (as in toluene) gives **ortho and para** isomers; they are easily separated because their melting points differ widely.\n" +
        "- **Iodination** is reversible: it needs an oxidising agent (HNO₃ or HIO₄) to remove the HI formed.\n" +
        "- **Fluoro compounds** are not made this way, because fluorine is far too reactive.",
      formula: {
        label: "Ring halogenation of an arene",
        latex: "\\text{Ar-H} + \\text{X}_2 \\xrightarrow{\\text{Fe or FeX}_3,\\ \\text{dark}} \\text{Ar-X} + \\text{HX} \\quad (\\text{X = Cl, Br})",
        symbols: [
          { symbol: "\\(\\text{FeX}_3\\)", meaning: "Lewis acid catalyst that makes the electrophile" },
        ],
      },
      authoredExample: {
        prompt: "Write the equation for the preparation of bromobenzene from benzene, stating the conditions.",
        steps: [
          "Reagent: bromine. Catalyst: iron powder or anhydrous FeBr₃. Condition: in the dark at room temperature.",
          "\\(\\text{C}_6\\text{H}_6 + \\text{Br}_2 \\xrightarrow{\\text{FeBr}_3} \\text{C}_6\\text{H}_5\\text{Br} + \\text{HBr}\\)",
          "This is electrophilic substitution: Br replaces one H of the ring.",
        ],
        answer: "Bromobenzene and HBr",
      },
      selfCheckExample: {
        prompt: "Toluene is treated with bromine in the presence of iron in the dark. Write the products.",
        steps: [
          "Iron and the dark mean substitution on the ring.",
          "The CH₃ group directs the incoming Br to the ortho and para positions.",
          "\\(\\text{C}_6\\text{H}_5\\text{CH}_3 + \\text{Br}_2 \\xrightarrow{\\text{Fe}} o\\text{-BrC}_6\\text{H}_4\\text{CH}_3 + p\\text{-BrC}_6\\text{H}_4\\text{CH}_3 + \\text{HBr}\\)",
        ],
        answer: "2-Bromotoluene and 4-bromotoluene",
      },
      practiceSet: [
        { prompt: "Why does iodination of benzene need nitric acid?", answer: "The reaction is reversible; HNO₃ oxidises the HI formed and so drives it forward" },
        { prompt: "Why is fluorobenzene not made by direct fluorination of benzene?", answer: "Fluorine is too reactive for the reaction to be controlled" },
        { prompt: "How are the ortho and para isomers from ring halogenation of toluene separated?", answer: "By their large difference in melting points" },
      ],
      pyqExampleId: "b391c96a-e7da-45eb-bbb4-b245e2d5ee25",
      traps: [
        {
          title: "Leaving out the Lewis acid",
          body: "Write Fe or anhydrous FeCl₃ (FeBr₃ for bromine) over the arrow. Chlorine and benzene alone do not give chlorobenzene.",
        },
        {
          title: "Writing only one isomer",
          body: "Halogenating toluene on the ring gives both ortho and para products. A \"what happens\" answer names both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcha-diazonium",
      name: "From diazonium salts: Sandmeyer and Gattermann reactions",
      intuition:
        "An amino group cannot be swapped for a halogen directly, but it can first be turned into a diazonium group, N₂⁺, which is an excellent leaving group: it leaves as nitrogen gas. Then a copper(I) halide hands over the halogen. Iodine is easier still: potassium iodide alone does it.",
      definition:
        "- **Diazotisation:** a primary aromatic amine in cold aqueous mineral acid is treated with sodium nitrite (273 to 278 K) to give the diazonium salt.\n" +
        "- **Sandmeyer reaction:** the fresh diazonium salt is mixed with **cuprous chloride or cuprous bromide** (in HCl or HBr); the diazonium group is replaced by Cl or Br and N₂ is given off.\n" +
        "- **Iodide:** shaking the diazonium salt with **potassium iodide** gives the aryl iodide; no copper salt is needed.\n" +
        "- **Gattermann reaction** (asked in 2025): **copper powder** with HCl or HBr is used instead of the cuprous halide. It is taught in the Amines chapter of the NCERT book; the Sandmeyer reaction gives the better yield.",
      formula: {
        label: "Sandmeyer reaction",
        latex: "\\text{ArN}_2^+\\text{X}^- \\xrightarrow{\\text{Cu}_2\\text{X}_2/\\text{HX}} \\text{ArX} + \\text{N}_2 \\quad (\\text{X = Cl, Br})",
        symbols: [
          { symbol: "\\(\\text{Ar}\\)", meaning: "an aryl group such as C₆H₅" },
        ],
      },
      authoredExample: {
        prompt: "How will you prepare iodobenzene from aniline? Write the equations.",
        steps: [
          "Diazotise aniline: \\(\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{-}278\\ \\text{K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}\\)",
          "Shake the diazonium salt with potassium iodide: \\(\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{KI} \\rightarrow \\text{C}_6\\text{H}_5\\text{I} + \\text{KCl} + \\text{N}_2\\)",
        ],
        answer: "Iodobenzene, through benzenediazonium chloride",
      },
      selfCheckExample: {
        prompt: "Convert p-toluidine (4-methylaniline) into 4-chlorotoluene.",
        steps: [
          "Diazotise with NaNO₂ and HCl at 273 to 278 K: \\(\\text{CH}_3\\text{C}_6\\text{H}_4\\text{NH}_2 \\rightarrow \\text{CH}_3\\text{C}_6\\text{H}_4\\text{N}_2^+\\text{Cl}^-\\).",
          "Sandmeyer: \\(\\text{CH}_3\\text{C}_6\\text{H}_4\\text{N}_2^+\\text{Cl}^- \\xrightarrow{\\text{Cu}_2\\text{Cl}_2/\\text{HCl}} \\text{CH}_3\\text{C}_6\\text{H}_4\\text{Cl} + \\text{N}_2\\)",
        ],
        answer: "Diazotisation, then Cu₂Cl₂ in HCl",
      },
      practiceSet: [
        { prompt: "At what temperature is a diazonium salt prepared?", answer: "273 to 278 K (it decomposes when warm)" },
        { prompt: "Which reagent replaces the diazonium group in the Gattermann reaction?", answer: "Copper powder with the halogen acid (HCl or HBr)" },
        { prompt: "Which halogen can replace the diazonium group without any copper salt?", answer: "Iodine, using potassium iodide" },
      ],
      pyqExampleId: "73cc6088-1c6e-4a3c-ba3d-c61335009796",
      traps: [
        {
          title: "Cuprous halide or copper powder",
          body: "Sandmeyer uses Cu₂Cl₂ or Cu₂Br₂; Gattermann uses copper powder with HX. A note that swaps the two reagents earns nothing for the name.",
        },
        {
          title: "Missing nitrogen gas",
          body: "The diazonium group leaves as N₂. Show N₂ on the product side, or the equation is unbalanced.",
        },
      ],
    },
  ],
};
