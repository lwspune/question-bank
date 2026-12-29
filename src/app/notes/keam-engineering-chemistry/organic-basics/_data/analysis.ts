import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_OG_ANALYSIS_NOTE: SubtopicNote = {
  subtopicName: "Purification and Analysis",
  title: "Purification and Analysis",
  oneLineDefinition:
    "Choosing a method to purify, detecting elements, and finding percentages.",
  whyItMatters:
    "15 questions: 7 from KEAM Pharmacy and 8 from KEAM Engineering (all EASY). Four of them are one-line percentages.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecog-purify",
      name: "Purification methods",
      intuition:
        "Each method uses one difference between the substances. Find that difference in the question.",
      definition:
        "- **Simple distillation**: boiling points far apart. Chloroform (334 K) and aniline (457 K).\n" +
        "- **Fractional distillation**: boiling points close. Fractions of crude oil.\n" +
        "- **Reduced pressure**: liquids that decompose at their boiling point. Glycerol.\n" +
        "- **Steam distillation**: steam volatile and insoluble in water. Aniline from water, o-nitrophenol.\n" +
        "- **Sublimation**: naphthalene, camphor.\n" +
        "- **Differential extraction**: more soluble in an organic solvent than in water.\n" +
        "- **Chromatography**: different adsorption. \\(R_f=\\dfrac{\\text{distance of substance}}{\\text{distance of solvent}}\\).",
      visualizationSlug: "matt-distillation-apparatus",
      formula: {
        label: "Retardation factor",
        latex: "R_f=\\dfrac{\\text{distance by substance}}{\\text{distance by solvent}}",
      },
      authoredExample: {
        prompt: "How would you separate two liquids that boil at 350 K and 356 K?",
        steps: [
          "The boiling points are very close, so a fractionating column is needed.",
        ],
        answer: "Fractional distillation",
      },
      selfCheckExample: {
        prompt: "A spot moves 3 cm while the solvent moves 12 cm. Find \\(R_f\\).",
        steps: [
          "\\(\\dfrac{3}{12}\\).",
        ],
        answer: "0.25",
      },
      practiceSet: [
        { prompt: "Method for naphthalene with sand?", answer: "sublimation" },
        { prompt: "Method for glycerol?", answer: "distillation under reduced pressure" },
        { prompt: "Method for a mixture of aniline and water?", answer: "steam distillation" },
        { prompt: "Method for crude oil?", answer: "fractional distillation" },
      ],
      pyqExampleId: "c6e8ef57-5c76-4655-a45d-a4cae65bf51d",
      traps: [
        {
          title: "Fractional chosen by habit",
          body: "When boiling points differ by more than 100 K, simple distillation is enough. Fractional distillation is printed next to it.",
        },
        {
          title: "Aniline and steam",
          body: "Steam distillation separates aniline from water. With chloroform the difference in boiling points is the key.",
        },
        {
          title: "Decomposes at the boiling point",
          body: "This phrase always leads to reduced pressure, because it lowers the boiling point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecog-detect",
      name: "Detection of elements",
      intuition:
        "Covalent compounds do not give the usual ion tests. Fusing with sodium changes the elements into ions that do.",
      definition:
        "- **Lassaigne's extract** holds \\(\\mathrm{CN^-}\\), \\(\\mathrm{S^{2-}}\\) and \\(\\mathrm{X^-}\\).\n" +
        "- N: with iron salts, Prussian blue \\(\\mathrm{Fe_4[Fe(CN)_6]_3}\\).\n" +
        "- S: with sodium nitroprusside, violet \\(\\mathrm{[Fe(CN)_5NOS]^{4-}}\\). With lead acetate, black \\(\\mathrm{PbS}\\).\n" +
        "- N and S together: blood red \\(\\mathrm{[Fe(SCN)]^{2+}}\\).\n" +
        "- Halogens: \\(\\mathrm{AgNO_3}\\) gives white \\(\\mathrm{AgCl}\\), pale yellow \\(\\mathrm{AgBr}\\), yellow \\(\\mathrm{AgI}\\).\n" +
        "- P: yellow ammonium phosphomolybdate.\n" +
        "- P: oxidise with \\(\\mathrm{Na_2O_2}\\), boil with \\(\\mathrm{HNO_3}\\), add ammonium molybdate. The yellow precipitate is \\(\\mathrm{(NH_4)_3PO_4.12MoO_3}\\).",
      formula: {
        label: "Violet colour",
        latex: "S^{2-}+[Fe(CN)_5NO]^{2-}\\rightarrow[Fe(CN)_5NOS]^{4-}",
      },
      authoredExample: {
        prompt: "An extract gives a blood red colour with \\(\\mathrm{Fe^{3+}}\\). Which elements are present?",
        steps: [
          "The colour is due to thiocyanate, \\(\\mathrm{SCN^-}\\).",
        ],
        answer: "Both nitrogen and sulphur",
      },
      selfCheckExample: {
        prompt: "Why is the extract boiled with nitric acid before silver nitrate is added?",
        steps: [
          "Cyanide and sulphide would also give precipitates.",
        ],
        answer: "To remove \\(\\mathrm{CN^-}\\) and \\(\\mathrm{S^{2-}}\\)",
      },
      practiceSet: [
        { prompt: "Colour of Prussian blue test shows?", answer: "nitrogen" },
        { prompt: "Colour of \\(\\mathrm{AgBr}\\)?", answer: "pale yellow" },
        { prompt: "Black precipitate with lead acetate?", answer: "sulphur" },
        { prompt: "Metal used in Lassaigne's test?", answer: "sodium" },
      ],
      pyqExampleId: "fe55a75a-1c8c-43ee-843c-38584b584512",
      traps: [
        {
          title: "Charge of the violet complex",
          body: "The charges \\(2-\\) of both ions add to \\(4-\\). Options change only the charge.",
        },
        {
          title: "Reagent or product",
          body: "\\(\\mathrm{[Fe(CN)_5NO]^{2-}}\\) is the reagent. The violet product also contains sulphur.",
        },
        {
          title: "Violet and red",
          body: "Violet is for sulphur alone. Blood red needs nitrogen and sulphur together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecog-estimate",
      name: "Estimation of elements",
      intuition:
        "The element is caught in a product that can be weighed or measured. Its share in that product gives the percentage.",
      definition:
        "- Carbon: \\(\\dfrac{12}{44}\\times\\dfrac{m_{CO_2}}{m}\\times100\\). Hydrogen: \\(\\dfrac{2}{18}\\times\\dfrac{m_{H_2O}}{m}\\times100\\).\n" +
        "- Bromine (Carius): \\(\\dfrac{80}{188}\\times\\dfrac{m_{AgBr}}{m}\\times100\\). Chlorine: \\(\\dfrac{35.5}{143.5}\\) of \\(\\mathrm{AgCl}\\).\n" +
        "- Nitrogen (Dumas): \\(\\dfrac{28}{22400}\\times\\dfrac{V}{m}\\times100\\) with \\(V\\) in mL at STP.\n" +
        "- **Kjeldahl** works for amines and amides. It fails for nitro and azo groups and for nitrogen in a ring.\n" +
        "- Methods: Dumas and Kjeldahl for nitrogen, Carius for halogens and sulphur.",
      formula: {
        label: "Dumas",
        latex: "\\%N=\\dfrac{28}{22400}\\times\\dfrac{V}{m}\\times100",
      },
      authoredExample: {
        prompt: "0.30 g of a compound gives 0.44 g of \\(\\mathrm{CO_2}\\). Find the percentage of carbon.",
        steps: [
          "\\(\\dfrac{12}{44}\\times0.44=0.12\\) g of carbon.",
          "\\(\\dfrac{0.12}{0.30}\\times100\\).",
        ],
        answer: "40%",
      },
      selfCheckExample: {
        prompt: "0.25 g of a compound gives 56 mL of nitrogen at STP. Find the percentage of nitrogen.",
        steps: [
          "56 mL is 0.07 g.",
        ],
        answer: "28%",
      },
      practiceSet: [
        { prompt: "Mass of hydrogen in 1.8 g of water?", answer: "0.2 g" },
        { prompt: "Mass of Br in 0.376 g of \\(\\mathrm{AgBr}\\)?", answer: "0.16 g" },
        { prompt: "Kjeldahl for nitrobenzene?", answer: "does not work" },
        { prompt: "Mass of 1120 mL of nitrogen at STP?", answer: "1.4 g" },
      ],
      pyqExampleId: "3a2ecc2a-6b53-4dd5-a882-7923adf4e155",
      traps: [
        {
          title: "Molecule or atom",
          body: "Nitrogen gas is \\(\\mathrm{N_2}\\), so 22400 mL weighs 28 g. With 14 the answer comes out as half of the true value.",
        },
        {
          title: "Aniline is fine",
          body: "In aniline the nitrogen is outside the ring, so Kjeldahl works. In pyridine it is inside.",
        },
        {
          title: "Which mass goes below",
          body: "Divide by the mass of the compound, not of the precipitate.",
        },
      ],
    },
  ],
};
