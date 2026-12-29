import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_OG_ANALYSIS_NOTE: SubtopicNote = {
  subtopicName: "Detection and Estimation",
  title: "Detection and Estimation",
  oneLineDefinition:
    "Finding which elements and groups are present, and how much.",
  whyItMatters:
    "5 questions, 2 from 2025, 2 from 2026 and one from 2024.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccog-fusion",
      name: "Sodium fusion extract",
      intuition:
        "Covalent compounds give no ions, so ordinary tests do not see their elements. Hot sodium turns those elements into ions that dissolve in water.",
      definition:
        "- Fusion with Na: C and N give \\(\\mathrm{NaCN}\\), S gives \\(\\mathrm{Na_2S}\\), X gives \\(\\mathrm{NaX}\\).\n" +
        "- **N**: Prussian blue with \\(\\mathrm{FeSO_4}\\) and \\(\\mathrm{Fe^{3+}}\\).\n" +
        "- **S**: violet with sodium nitroprusside, black \\(\\mathrm{PbS}\\) with lead acetate.\n" +
        "- **N and S together**: \\(\\mathrm{NaSCN}\\), blood red with \\(\\mathrm{Fe^{3+}}\\).\n" +
        "- **Halogens**: boil with concentrated \\(\\mathrm{HNO_3}\\) first, then add \\(\\mathrm{AgNO_3}\\). \\(\\mathrm{AgCl}\\) white, \\(\\mathrm{AgBr}\\) pale yellow, \\(\\mathrm{AgI}\\) yellow.",
      formula: {
        label: "Purpose of nitric acid",
        latex: "\\mathrm{NaCN+HNO_3\\to NaNO_3+HCN\\uparrow}",
      },
      authoredExample: {
        prompt: "An extract gives a blood red colour with iron(III) chloride. Which elements are present?",
        steps: [
          "The colour is due to \\(\\mathrm{SCN^-}\\).",
        ],
        answer: "Nitrogen and sulphur",
      },
      selfCheckExample: {
        prompt: "Without boiling with nitric acid, which black solid could form with silver nitrate if the compound has sulphur?",
        steps: [
          "\\(\\mathrm{Na_2S}+\\mathrm{2AgNO_3}\\) gives silver sulphide.",
        ],
        answer: "\\(\\mathrm{Ag_2S}\\)",
      },
      practiceSet: [
        { prompt: "Prussian blue shows which element?", answer: "nitrogen" },
        { prompt: "White precipitate soluble in ammonia: which halogen?", answer: "chlorine" },
        { prompt: "Nitrogen ends up as which salt after fusion?", answer: "sodium cyanide" },
        { prompt: "Colour with sodium nitroprusside shows?", answer: "sulphur" },
      ],
      pyqExampleId: "9317ee89-ffc5-48cf-bbb0-762df49b1517",
      traps: [
        {
          title: "Nitric acid and the solubility of AgCl",
          body: "The acid does not help \\(\\mathrm{AgCl}\\) to form or to dissolve. It removes \\(\\mathrm{CN^-}\\) and \\(\\mathrm{S^{2-}}\\), which would give their own precipitates.",
        },
        {
          title: "Direction of the change",
          body: "Two options were mirror images: covalent to ionic and ionic to covalent. The compound starts covalent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccog-groups",
      name: "Tests for functional groups",
      intuition:
        "Each group has one reagent that gives a clear colour or a solid. Matching questions are built on this list.",
      definition:
        "- **Alcohol**: ceric ammonium nitrate, red.\n" +
        "- **Phenol**: neutral ferric chloride, violet. Bromine water, white solid.\n" +
        "- **Aldehyde**: Tollens' reagent, silver mirror. Fehling's solution, red solid (aliphatic only).\n" +
        "- **Primary aromatic amine**: azo dye test, orange-red dye.\n" +
        "- **Carboxylic acid**: sodium hydrogencarbonate, gas bubbles.\n" +
        "- **Double or triple bond**: Baeyer's reagent, purple colour goes.",
      formula: {
        label: "Silver mirror",
        latex: "\\mathrm{RCHO+2[Ag(NH_3)_2]^++3OH^-\\to RCOO^-+2Ag+4NH_3+2H_2O}",
      },
      authoredExample: {
        prompt: "A liquid gives bubbles with sodium hydrogencarbonate and no colour with ferric chloride. What is it?",
        steps: [
          "Bubbles of carbon dioxide show an acid stronger than carbonic acid.",
        ],
        answer: "A carboxylic acid",
      },
      selfCheckExample: {
        prompt: "Which test separates ethanol from ethanal?",
        steps: [
          "Only the aldehyde reduces Tollens' reagent.",
        ],
        answer: "Tollens' test",
      },
      practiceSet: [
        { prompt: "Violet with neutral ferric chloride?", answer: "phenol" },
        { prompt: "Silver mirror?", answer: "aldehyde" },
        { prompt: "Red with ceric ammonium nitrate?", answer: "alcohol" },
        { prompt: "Azo dye with 2-naphthol?", answer: "primary aromatic amine" },
      ],
      pyqExampleId: "10eb4f7e-d59b-4a58-9176-30817c33847a",
      traps: [
        {
          title: "Phenol is also an OH compound",
          body: "Give ferric chloride to phenol and ceric ammonium nitrate to the alcohol. In two options these are not both right.",
        },
        {
          title: "Aliphatic amine and azo dye",
          body: "Only a primary **aromatic** amine such as aniline gives a stable diazonium salt for the dye.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccog-estimation",
      name: "Estimating carbon and nitrogen",
      intuition:
        "Burn a weighed sample and catch the gas. Its mass or volume tells how much of the element was there.",
      definition:
        "- **Carbon** (Liebig): \\(\\%C=\\dfrac{12}{44}\\times\\dfrac{m(CO_2)}{m}\\times100\\).\n" +
        "- **Hydrogen**: \\(\\%H=\\dfrac2{18}\\times\\dfrac{m(H_2O)}{m}\\times100\\).\n" +
        "- **Nitrogen, Kjeldahl**: \\(\\%N=\\dfrac{1.4\\,NV}{m}\\). N becomes ammonium sulphate.\n" +
        "- Kjeldahl fails for N in a **ring** (pyridine), in **nitro** and in **azo** groups.\n" +
        "- **Nitrogen, Dumas**: works for all, gives \\(\\mathrm{N_2}\\) gas: \\(\\%N=\\dfrac{28}{22400}\\times\\dfrac{V}{m}\\times100\\).\n" +
        "- **Halogen** (Carius): weigh \\(\\mathrm{AgX}\\).",
      formula: {
        label: "Percentage of carbon",
        latex: "\\%C=\\dfrac{12}{44}\\times\\dfrac{m(CO_2)}{m}\\times100",
      },
      authoredExample: {
        prompt: "0.30 g of a compound gives 0.44 g of \\(\\mathrm{CO_2}\\) and 0.18 g of \\(\\mathrm{H_2O}\\). Find %C and %H.",
        steps: [
          "C: \\(\\dfrac{12}{44}\\times0.44=0.12\\) g, so 40%.",
          "H: \\(\\dfrac2{18}\\times0.18=0.02\\) g, so 6.7%.",
        ],
        answer: "40% C and 6.7% H",
      },
      selfCheckExample: {
        prompt: "In Kjeldahl's method 0.5 g of a compound needs 10 mL of 1 N acid for the ammonia. Find %N.",
        steps: [
          "\\(\\dfrac{1.4\\times1\\times10}{0.5}\\).",
        ],
        answer: "28%",
      },
      practiceSet: [
        { prompt: "Kjeldahl for nitrobenzene?", answer: "fails" },
        { prompt: "Method that works for every nitrogen compound?", answer: "Dumas" },
        { prompt: "Carbon in 44 g of \\(\\mathrm{CO_2}\\)?", answer: "12 g" },
        { prompt: "Carius method estimates?", answer: "halogens" },
      ],
      pyqExampleId: "995a07cf-4ed0-4de9-89c8-d51e71dd09d6",
      traps: [
        {
          title: "Percentage of the gas",
          body: "\\(\\dfrac{0.22}{0.48}\\) gives about 46%, the gas compared with the sample. Take only \\(\\dfrac{12}{44}\\) of the gas as carbon.",
        },
        {
          title: "The opposite answer",
          body: "87.5 was an option: it is \\(100-12.5\\), the part that is not carbon.",
        },
        {
          title: "Two statements that cannot both be true",
          body: "One says that pyridine cannot be estimated, the other that it gives ammonium sulphate. Only one of them can hold.",
        },
      ],
    },
  ],
};
