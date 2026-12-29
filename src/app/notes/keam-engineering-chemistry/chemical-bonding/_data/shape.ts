import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CB_SHAPE_NOTE: SubtopicNote = {
  subtopicName: "VSEPR Shapes and Dipole Moment",
  title: "VSEPR Shapes and Dipole Moment",
  oneLineDefinition:
    "Shape from bonding pairs and lone pairs, bond angles, and which molecules are polar.",
  whyItMatters:
    "23 questions: 7 from KEAM Pharmacy and 16 from KEAM Engineering (half of the chapter). The same few molecules return every year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keccb-vsepr",
      name: "Shapes from electron pairs",
      intuition:
        "Electron pairs stay as far apart as they can. Lone pairs take more room than bond pairs, so they push the bonds together.",
      definition:
        "- Lone pairs on the central atom \\(=\\dfrac{V-B}{2}\\), where \\(V\\) is its valence electrons and \\(B\\) the electrons it uses in bonds.\n" +
        "- 4 pairs: \\(\\mathrm{CH_4}\\) tetrahedral, \\(\\mathrm{NH_3}\\) pyramidal, \\(\\mathrm{H_2O}\\) bent.\n" +
        "- 5 pairs: \\(\\mathrm{PCl_5}\\) trigonal bipyramidal, \\(\\mathrm{SF_4}\\) see-saw, \\(\\mathrm{ClF_3}\\) T-shape, \\(\\mathrm{XeF_2}\\) linear.\n" +
        "- 6 pairs: \\(\\mathrm{SF_6}\\) octahedral, \\(\\mathrm{BrF_5}\\) square pyramidal, \\(\\mathrm{XeF_4}\\) square planar.\n" +
        "- In \\(\\mathrm{PCl_5}\\) (\\(sp^3d\\)) the two axial bonds are longer and weaker than the three equatorial bonds.\n" +
        "- In ethene the H-C-H angle is 117.6°, a little less than 120°, because the double bond pushes.\n" +
        "- VSEPR rules: electron pairs repel and stay as far apart as they can, and a multiple bond counts as one pair. Repulsion: lone pair and lone pair > lone pair and bond pair > bond pair and bond pair.",
      visualizationSlug: "imat-vsepr-shapes",
      formula: {
        label: "Lone pairs",
        latex: "\\text{lone pairs}=\\dfrac{V-\\text{bonds}}{2}",
      },
      authoredExample: {
        prompt: "Predict the shape of \\(\\mathrm{ICl_4^-}\\).",
        steps: [
          "I has 7 electrons and one more for the charge: 8.",
          "4 are used in bonds, so 2 lone pairs. Six pairs in all.",
        ],
        answer: "Square planar",
      },
      selfCheckExample: {
        prompt: "Predict the shape of \\(\\mathrm{XeF_2}\\).",
        steps: [
          "8 electrons, 2 used, 3 lone pairs. Five pairs with 3 lone pairs in the equatorial positions.",
        ],
        answer: "Linear",
      },
      practiceSet: [
        { prompt: "Type \\(\\mathrm{AB_4E}\\): shape?", answer: "see-saw" },
        { prompt: "Lone pairs on Br in \\(\\mathrm{BrF_3}\\)?", answer: "2" },
        { prompt: "Type \\(\\mathrm{AB_5E}\\): shape?", answer: "square pyramidal" },
        { prompt: "Longer bonds of \\(\\mathrm{PCl_5}\\)?", answer: "axial" },
      ],
      pyqExampleId: "63a91ca2-42d6-41f0-8a46-f8a29fe7fafd",
      traps: [
        {
          title: "Five atoms around is not always bipyramid",
          body: "\\(\\mathrm{BrF_5}\\) and \\(\\mathrm{PF_5}\\) look alike in formula, but Br has a lone pair. Count before you name.",
        },
        {
          title: "Four atoms around is not always tetrahedral",
          body: "\\(\\mathrm{CF_4}\\) is tetrahedral, \\(\\mathrm{SF_4}\\) see-saw and \\(\\mathrm{XeF_4}\\) square planar.",
        },
        {
          title: "Axial and equatorial",
          body: "Axial pairs face three neighbours at 90° and are repelled more, so the axial bonds are the weaker ones. The reverse is stated in one question.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keccb-dipole",
      name: "Bond polarity and dipole moment",
      intuition:
        "Each polar bond is a small arrow. If the arrows cancel by symmetry, the molecule has no dipole moment even though its bonds are polar.",
      definition:
        "- Zero: \\(\\mathrm{CO_2}\\), \\(\\mathrm{BF_3}\\), \\(\\mathrm{BeF_2}\\), \\(\\mathrm{CH_4}\\), \\(\\mathrm{CCl_4}\\), and every \\(\\mathrm{X_2}\\).\n" +
        "- Values in debye: \\(\\mathrm{NF_3}\\) 0.23, \\(\\mathrm{H_2S}\\) 0.95, \\(\\mathrm{CHCl_3}\\) 1.04, \\(\\mathrm{NH_3}\\) 1.47, \\(\\mathrm{H_2O}\\) 1.85.\n" +
        "- In \\(\\mathrm{NH_3}\\) the lone pair and the bonds point the same way. In \\(\\mathrm{NF_3}\\) they oppose.\n" +
        "- Hydrogen halides: \\(\\mathrm{HF}>\\mathrm{HCl}>\\mathrm{HBr}>\\mathrm{HI}\\).\n" +
        "- The most polar bond is the one with the largest difference of electronegativity.",
      visualizationSlug: "jee-nh3-nf3-dipoles",
      formula: {
        label: "Dipole moment",
        latex: "\\mu=q\\times r",
      },
      authoredExample: {
        prompt: "Which of \\(\\mathrm{SO_2}\\) and \\(\\mathrm{CO_2}\\) has a dipole moment?",
        steps: [
          "\\(\\mathrm{CO_2}\\) is linear, so its two bond moments cancel.",
          "\\(\\mathrm{SO_2}\\) has a lone pair and is bent, so they do not cancel.",
        ],
        answer: "\\(\\mathrm{SO_2}\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\mathrm{BF_3}\\) polar?",
        steps: [
          "Three equal bonds at 120° in a plane cancel.",
        ],
        answer: "No, its dipole moment is zero",
      },
      practiceSet: [
        { prompt: "Dipole moment of \\(\\mathrm{CCl_4}\\)?", answer: "zero" },
        { prompt: "Greater: \\(\\mathrm{HF}\\) or \\(\\mathrm{HI}\\)?", answer: "\\(\\mathrm{HF}\\)" },
        { prompt: "Greater: \\(\\mathrm{H_2O}\\) or \\(\\mathrm{H_2S}\\)?", answer: "\\(\\mathrm{H_2O}\\)" },
        { prompt: "Is \\(\\mathrm{CH_2Cl_2}\\) polar?", answer: "yes" },
      ],
      pyqExampleId: "26b57ec4-0bce-4680-a580-f03f3cb26813",
      traps: [
        {
          title: "Polar bond, non-polar molecule",
          body: "The B-F bond is very polar, yet the molecule has zero dipole moment.",
        },
        {
          title: "N-F more polar than N-H",
          body: "The difference of electronegativity is similar, but the lone pair works against the N-F bonds. \\(\\mathrm{NF_3}\\) comes first in the increasing order.",
        },
        {
          title: "Water above ammonia",
          body: "An option exchanges only the last two. Water has the largest value of the common four.",
        },
      ],
    },
  ],
};
