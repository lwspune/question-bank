import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CC_ISOMERISM_NOTE: SubtopicNote = {
  subtopicName: "Isomerism in Complexes",
  title: "Isomerism in Complexes",
  oneLineDefinition:
    "Isomers that differ in bonds, and isomers that differ only in space.",
  whyItMatters:
    "8 questions: 3 from KEAM Pharmacy and 5 from KEAM Engineering (3 of them EASY). Look at what has changed places.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keccc-structural",
      name: "Structural isomerism",
      intuition:
        "The same atoms can be shared out in different ways between the inside and the outside of the bracket.",
      definition:
        "- **Ionisation**: a ligand and an outside ion exchange. \\(\\mathrm{[Co(NH_3)_5Br]SO_4}\\) and \\(\\mathrm{[Co(NH_3)_5SO_4]Br}\\).\n" +
        "- **Linkage**: an ambidentate ligand uses the other atom. \\(\\mathrm{-NO_2}\\) and \\(\\mathrm{-ONO}\\).\n" +
        "- **Coordination**: ligands exchange between two metals.\n" +
        "- **Solvate**: water inside or outside. \\(\\mathrm{[Cr(H_2O)_6]Cl_3}\\) and \\(\\mathrm{[Cr(H_2O)_5Cl]Cl_2.H_2O}\\).",
      formula: {
        label: "Test for sulphate outside",
        latex: "Ba^{2+}+SO_4^{2-}\\rightarrow BaSO_4",
      },
      authoredExample: {
        prompt: "How can you tell \\(\\mathrm{[Co(NH_3)_5Br]SO_4}\\) from its ionisation isomer?",
        steps: [
          "In this one the sulphate is free.",
        ],
        answer: "It gives a white precipitate with \\(\\mathrm{BaCl_2}\\); the isomer gives \\(\\mathrm{AgBr}\\) with silver nitrate",
      },
      selfCheckExample: {
        prompt: "Which isomerism is shown by \\(\\mathrm{[Co(NH_3)_5(ONO)]Cl_2}\\) and \\(\\mathrm{[Co(NH_3)_5(NO_2)]Cl_2}\\)?",
        steps: [
          "The same ligand is bonded through O or N.",
        ],
        answer: "Linkage",
      },
      practiceSet: [
        { prompt: "Water moves in and out: type?", answer: "solvate" },
        { prompt: "Ligand that causes linkage isomerism?", answer: "\\(\\mathrm{NO_2^-}\\) or \\(\\mathrm{SCN^-}\\)" },
        { prompt: "Two metals exchange ligands: type?", answer: "coordination" },
        { prompt: "Free chloride test uses?", answer: "silver nitrate" },
      ],
      pyqExampleId: "f0c5e92c-8211-42b3-8a05-74e81ffd2eb3",
      traps: [
        {
          title: "Two brackets",
          body: "Coordination isomerism needs both cation and anion to be complexes. Two square brackets are the sign.",
        },
        {
          title: "Matching lists",
          body: "Mark the ambidentate ligand and the complex with a counter ion first. The remaining two are the stereo types.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keccc-stereo",
      name: "Geometrical and optical isomerism",
      intuition:
        "Two ligands can sit next to each other or opposite each other. Some arrangements also have a mirror image that does not fit on them.",
      definition:
        "- **Cis**: adjacent. **Trans**: opposite.\n" +
        "- Square planar \\(\\mathrm{MA_2B_2}\\): cis and trans, neither optically active.\n" +
        "- Octahedral \\(\\mathrm{MA_4B_2}\\): cis and trans.\n" +
        "- \\(\\mathrm{MA_3B_3}\\): **fac** and **mer**.\n" +
        "- \\(\\mathrm{[M(en)_3]}\\): optically active.\n" +
        "- \\(\\mathrm{[M(en)_2X_2]}\\): cis is optically active, trans is not. In all 3 stereoisomers.\n" +
        "- A tetrahedral complex has no geometrical isomers.",
      visualizationSlug: "jee-complex-isomers",
      formula: {
        label: "Optical activity",
        latex: "\\text{no mirror plane}\\ \\Rightarrow\\ \\text{active}",
      },
      authoredExample: {
        prompt: "How many stereoisomers has \\(\\mathrm{[Co(en)_2Cl_2]^+}\\)?",
        steps: [
          "Trans: 1. Cis: a pair of mirror images.",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "How many geometrical isomers has \\(\\mathrm{[Co(NH_3)_3Cl_3]}\\)?",
        steps: [
          "Three like ligands on a face or around the middle.",
        ],
        answer: "2, fac and mer",
      },
      practiceSet: [
        { prompt: "Is the trans form with two en ligands optically active?", answer: "no" },
        { prompt: "Geometrical isomers of \\(\\mathrm{[Pt(NH_3)_2Cl_2]}\\)?", answer: "2" },
        { prompt: "Is \\(\\mathrm{[Cr(C_2O_4)_3]^{3-}}\\) optically active?", answer: "yes" },
        { prompt: "Does \\(\\mathrm{[NiCl_4]^{2-}}\\) have cis and trans forms?", answer: "no" },
      ],
      pyqExampleId: "a7f987aa-b7e8-49ac-8fb9-bd2d88a2c19a",
      traps: [
        {
          title: "Square planar cis",
          body: "Cis-platin has the plane of the molecule as a mirror plane. Cis alone does not mean optically active.",
        },
        {
          title: "More than one type",
          body: "\\(\\mathrm{[Co(NH_3)_4Br_2]Cl}\\) can also show ionisation isomerism. KEAM's answer there is geometrical.",
        },
        {
          title: "Trans with chelates",
          body: "Even with bidentate ligands the trans form has a mirror plane.",
        },
      ],
    },
  ],
};
