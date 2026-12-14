import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_HD_DISEASES_NOTE: SubtopicNote = {
  subtopicName: "Diseases, Medicines and Public Health",
  title: "Diseases, Medicines and Public Health",
  oneLineDefinition:
    "Ebola, sleeping sickness and AIDS, heroin and broad-spectrum antibiotics, India's AIDS programme and doctors per thousand people, and three crop diseases.",
  whyItMatters:
    "Eleven questions in the bank: four on human infections, four on medicines and public health, three on crop diseases.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscshddi-infections",
      name: "Infections and how they spread",
      intuition: "Each infection here is paired with the animal or insect that passes it on, or the cells it destroys.",
      definition:
        "- **Ebola** reaches people from chimpanzees, monkeys and fruit bats, **not mosquitoes**.\n" +
        "- **Sleeping sickness** is a protozoan disease spread by the **tsetse fly**. Kala azar is spread by the sandfly.\n" +
        "- **AIDS** symptoms appear once HIV has multiplied in and destroyed many **helper T-lymphocytes**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Cannot pass Ebola to people", "Mosquitoes"], pyqExampleId: "90016c59-3808-43e4-b84b-7a1043f43236" },
          { cells: ["Protozoan disease spread by the tsetse fly", "Sleeping sickness"], pyqExampleId: "312ccd46-2c70-4cd9-b133-08dc74006af6" },
          { cells: ["Stage at which AIDS symptoms appear", "When HIV destroys many helper T-cells"], pyqExampleId: "e09c9a0a-23e8-4a43-9b6d-0715ded5b75e" },
        ],
      },
      pyqExampleId: "312ccd46-2c70-4cd9-b133-08dc74006af6",
      selfCheckExample: {
        prompt: "Which insect spreads malaria?",
        steps: ["Malaria is caused by the protozoan Plasmodium.", "It is passed on by the female Anopheles mosquito."],
        answer: "The female Anopheles mosquito.",
      },
      practiceSet: [{ prompt: "Which cells does HIV destroy?", answer: "Helper T-lymphocytes" }],
      traps: [
        {
          title: "Mosquitoes do not carry Ebola",
          body: "Chimpanzees, monkeys and fruit bats are Ebola's hosts. A mosquito is the one source it **cannot** come from.",
        },
        {
          title: "AIDS comes late",
          body: "Entering a cell and making viral DNA happen early. Symptoms appear only when **many helper T-cells** have been destroyed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscshddi-medicines",
      name: "Medicines, narcotics and public health",
      intuition: "A drug is classed by what it acts on, and a health programme by what it sets out to prevent.",
      definition:
        "- **Heroin** is made from the latex of the **opium poppy**; coca gives cocaine and hemp gives cannabis.\n" +
        "- **Chloramphenicol** is a **broad-spectrum** antibiotic (प्रतिजीवक), not an antiseptic.\n" +
        "- The **National AIDS Control Programme** aims to prevent new infections; its cost is not shared 80 : 20 by the Centre and States.\n" +
        "- WHO's minimum is **one doctor per 1,000** people; India, in the 2018 paper, had fewer than one.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Plant whose latex gives heroin", "Poppy"], pyqExampleId: "a96e2aff-b0f9-4c81-ba12-d40a058235fa" },
          { cells: ["Chloramphenicol is", "A broad-spectrum antibiotic"], pyqExampleId: "d7dd00db-6864-4516-afe2-dadd17a25f4c" },
          { cells: ["NACP: cost shared 80 : 20; aims to prevent new infections", "Only b"], pyqExampleId: "886c3fb2-3507-4ce9-a910-c83561674fd2" },
          { cells: ["India under one doctor per 1,000; WHO minimum 3 per 1,000", "Only a"], pyqExampleId: "443d6b40-962a-4afc-a653-aa86c3c929e6" },
        ],
      },
      pyqExampleId: "a96e2aff-b0f9-4c81-ba12-d40a058235fa",
      selfCheckExample: {
        prompt: "From which plant does cocaine come?",
        steps: ["Heroin comes from the poppy and cannabis from hemp.", "Cocaine is taken from the leaves of another plant."],
        answer: "The coca plant.",
      },
      practiceSet: [{ prompt: "Is chloramphenicol narrow or broad spectrum?", answer: "Broad spectrum" }],
      traps: [
        {
          title: "Poppy, not coca",
          body: "The coca plant gives **cocaine**. **Heroin** comes from morphine, which comes from the **poppy**.",
        },
        {
          title: "WHO asks for one, not three",
          body: "The WHO minimum is **1 doctor per 1,000** people. The statement giving 3 per 1,000 is the false one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscshddi-crops",
      name: "Crop diseases",
      intuition: "A crop disease is matched to its crop, its cause or the chemical that controls it.",
      definition:
        "- **Tikka** disease attacks **groundnut**.\n" +
        "- **Agrimycin**, an antibiotic, controls **bacterial** diseases of crops.\n" +
        "- **Exanthema**: copper deficiency causing blisters and gum-oozing slits in bark.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Crop attacked by tikka disease", "Groundnut"], pyqExampleId: "a71ab9c6-0daf-47da-97b4-c599e9b052bf" },
          { cells: ["Agrimycin controls", "Bacterial diseases"], pyqExampleId: "7a0cb500-94f8-4460-a90b-f6d9098b7955" },
          { cells: ["Copper deficiency, blistered bark oozing gum", "Exanthema"], pyqExampleId: "4a5e0c28-e765-44c6-95de-3bf920be845f" },
        ],
      },
      pyqExampleId: "7a0cb500-94f8-4460-a90b-f6d9098b7955",
      selfCheckExample: {
        prompt: "A farmer's crop has a fungal leaf spot. Would an antibiotic like agrimycin cure it?",
        steps: ["Antibiotics act on bacteria.", "A fungus needs a fungicide."],
        answer: "No; it needs a fungicide.",
      },
      practiceSet: [{ prompt: "Which crop gets tikka disease?", answer: "Groundnut" }],
      traps: [
        {
          title: "Antibiotics are for bacteria",
          body: "Agrimycin is an antibiotic, so it acts on **bacteria**, not on fungi, viruses or mycoplasma.",
        },
        {
          title: "Tikka is groundnut",
          body: "Tikka is a leaf spot of **groundnut**, not of cotton, wheat or rice.",
        },
      ],
    },
  ],
};
