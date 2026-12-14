import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_CH_EVERYDAY_NOTE: SubtopicNote = {
  subtopicName: "Chemistry in Everyday Life",
  title: "Chemistry in Everyday Life",
  oneLineDefinition:
    "Medicines and drugs, Bordeaux mixture, zeolites, coal and glass, the gas in a bulb, cobalt in vitamin B12, and the chemistry of smog, Freons and Minamata disease.",
  whyItMatters:
    "Twelve questions in the bank, each a one-line fact about a substance in daily use or a pollutant. Read the two tables once and revise them before the paper.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgchev-uses",
      name: "Substances and their uses",
      intuition:
        "Each question names a substance and asks what it is made of or what it does; the answer is one fact to learn.",
      definition:
        "- **Aspirin** is **O-acetyl salicylic acid**. **Opioids** bind to receptors in the brain and the gut; morphine is one of them.\n" +
        "- **Bordeaux mixture**, a fungicide, is **copper sulphate and lime**.\n" +
        "- **Zeolites** are used as **catalysts**.\n" +
        "- **Destructive distillation** of coal is done **without air**.\n" +
        "- Spectacle lenses are made of **flint glass**.\n" +
        "- A bulb is filled with inert gas **only to stop the tungsten filament oxidising**.\n" +
        "- **Cobalt** is part of **vitamin B12**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Chemical name of aspirin", "O-Acetyl salicylic acid"], pyqExampleId: "26fec17d-b098-402a-b126-6075522aa698" },
          { cells: ["Drugs that bind to receptors in the brain and gut", "Opioids"], pyqExampleId: "45d14277-6aa7-488d-8424-319cc3685a49" },
          { cells: ["Bordeaux mixture is made from", "Copper sulphate and lime"], pyqExampleId: "70f4cd3b-c036-489b-adbd-a7119c5878d9" },
          { cells: ["Zeolites are used as", "Catalyst"], pyqExampleId: "e1b25215-ba54-4aa3-ae4a-6e4ba55b3aa6" },
          { cells: ["Destructive distillation of coal", "In the absence of air"], pyqExampleId: "88a65b91-6a2f-4cae-9ea5-b631f7746874" },
          { cells: ["Glass of spectacle lenses", "Flint glass"], pyqExampleId: "2cbf3acf-78eb-4166-92ac-db3779a5398f" },
          { cells: ["Why a bulb holds inert gas", "Only to stop the filament oxidising"], pyqExampleId: "e1dd2f0a-966b-4c05-bbb3-8da863f5b76c" },
          { cells: ["Element in vitamin B12", "Cobalt"], pyqExampleId: "3d786e66-491e-4218-9732-09806498b537" },
        ],
      },
      pyqExampleId: "70f4cd3b-c036-489b-adbd-a7119c5878d9",
      selfCheckExample: {
        prompt: "Why is coal heated without air in destructive distillation?",
        steps: ["With air the coal would simply burn.", "Without air it breaks down into coke, coal tar and gases."],
        answer: "So that it breaks down instead of burning.",
      },
      practiceSet: [
        { prompt: "Which metal is part of vitamin B12?", answer: "Cobalt" },
        { prompt: "What is Bordeaux mixture used against?", answer: "Fungi; it is a fungicide" },
      ],
      traps: [
        {
          title: "Lime with copper sulphate, not sulphur",
          body: "**Lime and sulphur** is a different spray. Bordeaux mixture is **copper sulphate and lime**.",
        },
        {
          title: "The inert gas does not raise the melting point",
          body: "It cannot change tungsten's melting point or brighten the light. Its one job is to **stop oxidation**, so only (a) is true.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgchev-pollution",
      name: "Pollutants",
      intuition:
        "Each pollution question names an event or a smog and asks for the chemical behind it.",
      definition:
        "- **Photochemical smog**: hydrocarbons and nitrogen oxides react in sunlight to give **ozone, aldehydes, ketones and peroxyacyl nitrate (PAN)**.\n" +
        "- **Freons** (CFCs) are unreactive, non-toxic and odourless, used as solvents, aerosol propellants and foam-blowing agents, and broken down by UV in the upper atmosphere.\n" +
        "- **Minamata disease** in Japan was **mercury (Hg)** poisoning from fish.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Secondary pollutants of smog", "Ozone, aldehydes, ketones, PAN: all four"], pyqExampleId: "5c2b5365-8d69-4084-b1d9-42ade125e8b3" },
          { cells: ["Incorrect statement about Freons", "None of the three"], pyqExampleId: "4dced38f-642c-43fa-b725-006d6a4a9d21" },
          { cells: ["Element behind the Minamata epidemic", "Hg, mercury"], pyqExampleId: "cb91d428-0a99-42c4-bc68-2439aec4a0c4" },
        ],
      },
      pyqExampleId: "cb91d428-0a99-42c4-bc68-2439aec4a0c4",
      selfCheckExample: {
        prompt: "Which gas in smog is also the gas of the ozone layer?",
        steps: ["Smog's secondary pollutants include ozone.", "High up, the same gas forms the ozone layer."],
        answer: "Ozone.",
      },
      practiceSet: [{ prompt: "What does PAN stand for?", answer: "Peroxyacyl nitrate" }],
      traps: [
        {
          title: "Every statement on Freons is true",
          body: "The question asks for the **incorrect** one, and all three are correct, so the answer is **none of the above**.",
        },
        {
          title: "Smog makes all four",
          body: "Options stop at ozone and aldehydes, or leave out ozone. The full list is **ozone, aldehydes, ketones and PAN**.",
        },
      ],
    },
  ],
};
