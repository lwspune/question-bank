import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_HA_POLYHALOGEN_NOTE: SubtopicNote = {
  subtopicName: "Polyhalogen Compounds",
  title: "Polyhalogen Compounds: Chloroform and Iodoform",
  oneLineDefinition:
    "Chloroform (CHCl₃) is a trihalogen derivative of methane; Zn and water reduce it to methane, and with acetone it gives chloretone; iodoform (CHI₃) is a yellow antiseptic made by the iodoform reaction.",
  whyItMatters:
    "6 questions: two each from 2024 and 2025 and one each from 2023 and 2026. A 2025 short answer asks how to prepare iodoform from acetylene. The MCQs ask what Zn and water reduce chloroform to (2023 and 2024), what chloroform and acetone give (2024 and 2026), and what kind of halogen compound chloroform is (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcha-chloroform",
      name: "Chloroform and its reactions",
      intuition:
        "Chloroform is methane with three hydrogens swapped for chlorine. Bihar asks the same few reactions of it year after year, so a small table of reagent and product covers nearly every MCQ.",
      definition:
        "- **Chloroform:** trichloromethane, CHCl₃, a **trihalogen derivative**. Once used as an anaesthetic; now a solvent.\n" +
        "- **Reduction:** \\(\\text{CHCl}_3 + 6[\\text{H}] \\xrightarrow{\\text{Zn}/\\text{H}_2\\text{O}} \\text{CH}_4 + 3\\text{HCl}\\) (methane).\n" +
        "- **With acetone** (in KOH): \\((\\text{CH}_3)_2\\text{CO} + \\text{CHCl}_3 \\rightarrow (\\text{CH}_3)_2\\text{C(OH)CCl}_3\\), **chloretone**, a hypnotic.\n" +
        "- **Heated with silver powder:** acetylene.\n" +
        "- **In air and light** it is oxidised to poisonous **phosgene**, COCl₂; so it is kept in dark bottles filled to the top.",
      table: {
        columns: ["Chloroform with", "Product"],
        rows: [
          { cells: ["Zn and water", "Methane"] },
          { cells: ["Acetone, KOH", "Chloretone"] },
          { cells: ["Silver powder, heat", "Acetylene"] },
          { cells: ["Air and light", "Phosgene"] },
          { cells: ["Concentrated nitric acid", "Chloropicrin"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is chloroform stored in dark coloured bottles filled to the brim?", answer: "Air and light oxidise it to poisonous phosgene" },
        { prompt: "What does chloroform give when heated with silver powder?", answer: "Acetylene" },
        { prompt: "What is the use of chloretone?", answer: "It is a hypnotic (a sleep-inducing drug)" },
      ],
      pyqExampleId: "70cf8704-1d23-474b-864f-3cde4ed13159",
      traps: [
        {
          title: "Zn and water give acetylene",
          body: "Zn and water REDUCE chloroform all the way to METHANE. Acetylene comes from heating with silver powder.",
        },
        {
          title: "Chloroform as a primary halide",
          body: "Chloroform is classified by its number of halogens: a TRIHALOGEN derivative.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcha-iodoform",
      name: "Iodoform and the iodoform reaction",
      intuition:
        "Any compound with a CH₃CO- group (or CH₃CH(OH)- that can be oxidised to it), warmed with iodine and alkali, gives a yellow solid with a hospital smell: iodoform. Ethanal is the only aldehyde that does it.",
      definition:
        "- **Iodoform:** CHI₃, triiodomethane; yellow solid; antiseptic (it releases free iodine).\n" +
        "- **Iodoform reaction:** a CH₃CO- compound or a CH₃CH(OH)- alcohol, warmed with I₂ and NaOH, gives yellow CHI₃: \\(\\text{CH}_3\\text{CHO} + 3\\text{I}_2 + 4\\text{NaOH} \\rightarrow \\text{CHI}_3 + \\text{HCOONa} + 3\\text{NaI} + 3\\text{H}_2\\text{O}\\).\n" +
        "- **From acetylene, two steps:** hydration with dilute H₂SO₄ and HgSO₄ at 333 K gives ethanal: \\(\\text{HC}{\\equiv}\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{HgSO}_4,\\ \\text{dil. H}_2\\text{SO}_4} \\text{CH}_3\\text{CHO}\\); then the iodoform reaction.\n" +
        "- Ethanol, acetone and propan-2-ol also give the test; methanol and formaldehyde do not.",
      table: {
        columns: ["Compound", "Gives iodoform?"],
        rows: [
          { cells: ["Ethanol", "Yes"] },
          { cells: ["Ethanal", "Yes (the only aldehyde)"] },
          { cells: ["Acetone", "Yes"] },
          { cells: ["Methanol", "No"] },
          { cells: ["Benzaldehyde", "No"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the colour of iodoform?", answer: "Yellow" },
        { prompt: "Which reagents are used in the iodoform test?", answer: "Iodine and sodium hydroxide, warmed" },
        { prompt: "Does propan-1-ol give the iodoform test?", answer: "No: it has no CH₃CH(OH) group" },
      ],
      pyqExampleId: "f9e499ef-5102-4987-8c23-1e423dfb56d7",
      traps: [
        {
          title: "Every aldehyde gives iodoform",
          body: "Only ETHANAL among aldehydes has the CH₃CO group. Methanal and benzaldehyde give no iodoform.",
        },
      ],
    },
  ],
};
