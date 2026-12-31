import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_OG_ANALYSIS_NOTE: SubtopicNote = {
  subtopicName: "Names, Isomers, Detection and Estimation",
  title: "Names, Isomers, Detection and Estimation",
  oneLineDefinition:
    "Count stereoisomers, then detect and measure elements in an organic compound.",
  whyItMatters:
    "5 questions, 5 of them EASY. Know the colour of each test and the fraction of each precipitate.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcog-isomers",
      name: "Geometrical isomers and meso compounds",
      intuition:
        "A double bond cannot rotate, so groups can be fixed on the same side or opposite sides. A molecule with a mirror plane inside it is not optically active.",
      definition:
        "- A \\(C{=}C\\) bond shows cis and trans only if **each** carbon has two **different** groups.\n" +
        "- A terminal \\(=CH_2\\) carbon gives **no** isomers.\n" +
        "- Count each double bond that qualifies; two unsymmetrical ones can give up to \\(2^2\\).\n" +
        "- **Meso**: has chiral carbons but an internal **plane of symmetry**, so it is optically inactive.\n" +
        "- In a Fischer projection of a meso compound, like groups lie on the same side.\n" +
        "- **Racemic mixture**: equal amounts of two enantiomers, a mixture and not one molecule.",
      visualizationSlug: "imat-cis-trans",
      formula: {
        label: "Maximum geometrical isomers",
        latex: "N_{max}=2^n\\quad(n=\\text{qualifying bonds})",
      },
      authoredExample: {
        prompt: "How many geometrical isomers does \\(\\mathrm{CH_3-CH=CH-CH=CH-C_2H_5}\\) have?",
        steps: [
          "Both double bonds qualify and the two ends differ.",
          "\\(2^2=4\\).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "Does \\(\\mathrm{(CH_3)_2C=CH-CH_3}\\) show cis and trans forms?",
        steps: [
          "One carbon carries two methyl groups.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Geometrical isomers of but-2-ene?", answer: "2" },
        { prompt: "Geometrical isomers of propene?", answer: "0" },
        { prompt: "Is a meso compound optically active?", answer: "no" },
        { prompt: "Chiral carbons in 2,3-dibromobutane?", answer: "2" },
      ],
      pyqExampleId: "bb264675-603d-4dbc-b5a5-c5e2da067f1e",
      traps: [
        {
          title: "Counting every double bond",
          body: "A double bond ending in two hydrogens adds no isomer. Check each end.",
        },
        {
          title: "Two chiral carbons, so active",
          body: "A plane of symmetry cancels the rotation. Look for it before deciding.",
        },
        {
          title: "Meso against racemic",
          body: "A meso form is a single compound. A racemic mixture is two compounds in equal amounts.",
        },
        {
          title: "Symmetric diene",
          body: "When both ends of a diene are the same, cis-trans and trans-cis are one compound.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcog-detect",
      name: "Lassaigne's test",
      intuition:
        "Sodium fusion turns the covalent elements into ions, which then give their usual colour tests.",
      definition:
        "- **N** only: Prussian blue \\(Fe_4[Fe(CN)_6]_3\\).\n" +
        "- **S** only: black PbS with lead acetate, or violet with sodium nitroprusside.\n" +
        "- **N and S together**: \\(\\mathrm{NaSCN}\\) forms, and \\(\\mathrm{Fe^{3+}}\\) gives a blood red colour.\n" +
        "- **Halogens**: precipitate with \\(\\mathrm{AgNO_3}\\) after boiling with \\(\\mathrm{HNO_3}\\).",
      formula: {
        label: "Fusion with both N and S",
        latex: "Na+C+N+S\\to NaSCN",
      },
      authoredExample: {
        prompt: "An extract gives a violet colour with sodium nitroprusside. Which element is present?",
        steps: [
          "This is the sulphide test.",
        ],
        answer: "Sulphur",
      },
      selfCheckExample: {
        prompt: "Why is the extract boiled with nitric acid before adding silver nitrate?",
        steps: [
          "It removes cyanide and sulphide ions that would also precipitate.",
        ],
        answer: "To destroy \\(\\mathrm{CN^-}\\) and \\(\\mathrm{S^{2-}}\\)",
      },
      practiceSet: [
        { prompt: "Colour of the N test?", answer: "Prussian blue" },
        { prompt: "Colour of lead sulphide?", answer: "black" },
        { prompt: "Ion that gives the blood red colour?", answer: "thiocyanate complex of \\(\\mathrm{Fe^{3+}}\\)" },
        { prompt: "Metal used for fusion?", answer: "sodium" },
      ],
      pyqExampleId: "afb7affb-df6b-4846-aaa7-00b004ddc024",
      traps: [
        {
          title: "Blue and red swapped",
          body: "Nitrogen alone gives blue. Red appears when nitrogen and sulphur are both present.",
        },
        {
          title: "Nitroprusside complex",
          body: "The violet nitroprusside product belongs to the sulphur test, not to the red colour.",
        },
        {
          title: "Excess sodium",
          body: "With a large excess of sodium the thiocyanate breaks into cyanide and sulphide, so the red colour is lost.",
        },
        {
          title: "Lead sulphide colour",
          body: "Lead sulphide is black, not red. It cannot explain a red colour.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcog-carius",
      name: "Carius estimation of halogen",
      intuition:
        "All the halogen in the compound ends up in silver halide. Weigh it and take the halogen's share.",
      definition:
        "- The compound is heated with fuming \\(\\mathrm{HNO_3}\\) and \\(\\mathrm{AgNO_3}\\).\n" +
        "- Mass of halogen \\(=\\dfrac{\\text{atomic mass}}{\\text{molar mass of }AgX}\\times\\) mass of \\(AgX\\).\n" +
        "- Molar masses: \\(\\mathrm{AgCl}\\) 143.5, \\(\\mathrm{AgBr}\\) 188, \\(\\mathrm{AgI}\\) 235.\n" +
        "- Sulphur is weighed as \\(\\mathrm{BaSO_4}\\) (233), with 32 g of S.",
      formula: {
        label: "Percentage of halogen",
        latex: "\\%X=\\dfrac{A_X}{M_{AgX}}\\cdot\\dfrac{m_{AgX}}{m}\\times100",
      },
      authoredExample: {
        prompt: "0.15 g of a compound gives 0.287 g of \\(\\mathrm{AgCl}\\). Find the percentage of chlorine.",
        steps: [
          "Cl mass \\(=\\dfrac{35.5}{143.5}\\times0.287=0.071\\) g.",
          "\\(\\dfrac{0.071}{0.15}\\times100\\).",
        ],
        answer: "About 47%",
      },
      selfCheckExample: {
        prompt: "0.233 g of \\(\\mathrm{BaSO_4}\\) comes from 0.20 g of a compound. Find the percentage of sulphur.",
        steps: [
          "S mass \\(=\\dfrac{32}{233}\\times0.233=0.032\\) g.",
        ],
        answer: "16%",
      },
      practiceSet: [
        { prompt: "Fraction of Br in \\(\\mathrm{AgBr}\\)?", answer: "80/188" },
        { prompt: "Fraction of I in \\(\\mathrm{AgI}\\)?", answer: "127/235" },
        { prompt: "Precipitate weighed for sulphur?", answer: "\\(\\mathrm{BaSO_4}\\)" },
        { prompt: "Acid used in Carius?", answer: "fuming \\(\\mathrm{HNO_3}\\)" },
      ],
      pyqExampleId: "b26517d0-49e7-4b1f-a579-76d497a3142f",
      traps: [
        {
          title: "Precipitate mass used directly",
          body: "The mass of silver halide is not the mass of halogen. Multiply by the halogen's share first.",
        },
        {
          title: "Wrong sample mass",
          body: "Divide by the mass of the organic compound, not by the mass of the precipitate.",
        },
        {
          title: "Rounding to the options",
          body: "Compute to two figures and pick the closest option.",
        },
        {
          title: "Atomic mass of silver",
          body: "Silver is 108, so \\(\\mathrm{AgBr}\\) is 188 and not 80 plus 100.",
        },
      ],
    },
  ],
};
