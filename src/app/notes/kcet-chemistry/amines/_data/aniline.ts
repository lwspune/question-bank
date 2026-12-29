import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_AM_ANILINE_NOTE: SubtopicNote = {
  subtopicName: "Aniline and Diazonium Salts",
  title: "Aniline and Diazonium Salts",
  oneLineDefinition:
    "What the amino group does to the ring, and the many uses of a diazonium salt.",
  whyItMatters:
    "6 questions: 3 EASY and 3 MODERATE. Four use a diazonium salt.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccam-ring",
      name: "Aniline in acid",
      intuition:
        "The lone pair on nitrogen is a base. A proton or a Lewis acid can take it, and then the group stops pushing electrons into the ring.",
      definition:
        "- \\(\\mathrm{-NH_2}\\): strongly activating, **ortho-para** directing. \\(\\mathrm{-NH_3^+}\\): deactivating, **meta** directing.\n" +
        "- **Direct nitration**: about 51% para, **47% meta**, 2% ortho.\n" +
        "- **Friedel-Crafts fails**: aniline forms a salt with \\(\\mathrm{AlCl_3}\\).\n" +
        "- **Protect** with acetic anhydride (acetanilide), nitrate, then hydrolyse: mainly p-nitroaniline.\n" +
        "- **Bromine water**: 2,4,6-tribromoaniline at once. After protection: p-bromo product.\n" +
        "- With \\(\\mathrm{H_2SO_4}\\) at 453 to 473 K: **sulphanilic acid**, a zwitterion.",
      visualizationSlug: "cet-directing-effects",
      formula: {
        label: "Anilinium ion",
        latex: "\\mathrm{C_6H_5NH_2+H^+\\to C_6H_5NH_3^+\\ (\\text{meta directing})}",
      },
      authoredExample: {
        prompt: "How do you make p-nitroaniline from aniline in good yield?",
        steps: [
          "Acetic anhydride protects the amino group.",
          "Nitration goes to the para place.",
          "Acid or alkali removes the acetyl group.",
        ],
        answer: "Acetylate, nitrate, hydrolyse",
      },
      selfCheckExample: {
        prompt: "Name the white solid from aniline and bromine water.",
        steps: [
          "Both ortho places and the para place are filled.",
        ],
        answer: "2,4,6-Tribromoaniline",
      },
      practiceSet: [
        { prompt: "Main product in direct nitration of aniline?", answer: "p-nitroaniline" },
        { prompt: "Share of the meta product?", answer: "47%" },
        { prompt: "Is sulphanilic acid a zwitterion?", answer: "yes" },
        { prompt: "Group that protects aniline?", answer: "acetyl" },
      ],
      pyqExampleId: "7dc038d0-16b5-4d71-8f44-4dce5d7892b5",
      traps: [
        {
          title: "The amino group is meta directing",
          body: "Two options say this. \\(\\mathrm{-NH_2}\\) always directs to ortho and para. It is the ion that directs to meta.",
        },
        {
          title: "Meta is the main product",
          body: "47% is a large share, but para is a little larger.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccam-diazonium",
      name: "Reactions of diazonium salts",
      intuition:
        "The group \\(\\mathrm{-N_2^+}\\) leaves as nitrogen gas, so almost anything can take its place on the ring.",
      definition:
        "- **Make**: aniline + \\(\\mathrm{NaNO_2}\\) + dilute HCl at **273 to 278 K**.\n" +
        "- \\(\\mathrm{Cu_2Cl_2}\\), \\(\\mathrm{Cu_2Br_2}\\), CuCN: Cl, Br, CN (**Sandmeyer**). KI: I. Warm water: OH.\n" +
        "- \\(\\mathrm{HBF_4}\\), then heat: **F**. \\(\\mathrm{HBF_4}\\), then \\(\\mathrm{NaNO_2}\\)/Cu: **\\(\\mathrm{NO_2}\\)**.\n" +
        "- \\(\\mathrm{H_3PO_2}\\) or **ethanol**: H. Ethanol becomes **\\(\\mathrm{CH_3CHO}\\)**.\n" +
        "- **Coupling** (N stays): phenol in alkali gives p-hydroxyazobenzene, **orange**; aniline gives p-aminoazobenzene, **yellow**.\n" +
        "- **Alkyl** diazonium salts are not stable and give alcohols.",
      formula: {
        label: "Removing the amino group",
        latex: "\\mathrm{C_6H_5N_2^+Cl^-+C_2H_5OH\\to C_6H_6+N_2+CH_3CHO+HCl}",
      },
      authoredExample: {
        prompt: "Turn aniline into benzoic acid in three steps.",
        steps: [
          "Make the diazonium salt.",
          "CuCN gives benzonitrile.",
          "Hydrolysis gives the acid.",
        ],
        answer: "Diazotise, CuCN, then dilute acid",
      },
      selfCheckExample: {
        prompt: "Name the product when benzenediazonium chloride is warmed with water.",
        steps: [
          "OH takes the place of nitrogen.",
        ],
        answer: "Phenol",
      },
      practiceSet: [
        { prompt: "Reagent for iodobenzene?", answer: "KI" },
        { prompt: "Temperature for diazotisation?", answer: "273 to 278 K" },
        { prompt: "Colour of p-hydroxyazobenzene?", answer: "orange" },
        { prompt: "Reagent for fluorobenzene?", answer: "\\(\\mathrm{HBF_4}\\), then heat" },
      ],
      pyqExampleId: "3dda551e-54fc-4f07-9c23-2030b7f7037d",
      traps: [
        {
          title: "D is the other product",
          body: "In the 2026 chain the question is what becomes of the **ethanol**. Aniline and its ethyl compound are there for those who follow the ring only.",
        },
        {
          title: "Fluorine gas",
          body: "\\(\\mathrm{F_2}\\) would destroy the ring. The salt with \\(\\mathrm{BF_4^-}\\) is made with fluoroboric acid.",
        },
        {
          title: "Ortho coupling",
          body: "Coupling goes to the para place. It goes to ortho only when para is taken.",
        },
        {
          title: "Alkyl and aryl exchanged",
          body: "In the matching question, dyes belong to aryl salts and alcohols to alkyl salts.",
        },
      ],
    },
  ],
};
