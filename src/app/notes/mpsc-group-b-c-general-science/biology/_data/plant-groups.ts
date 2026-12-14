import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_PLANT_GROUPS_NOTE: SubtopicNote = {
  subtopicName: "Plant Groups",
  title: "Plant Groups",
  oneLineDefinition:
    "Thallophytes, bryophytes, pteridophytes and gymnosperms with one example each, the classes of algae and their colours, and lichens.",
  whyItMatters:
    "Fourteen questions in the bank, four of them on bryophytes. Learn the ladder from algae to seed plants and what each step adds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbipg-ladder",
      name: "From algae to seed plants",
      intuition:
        "Each group up the ladder adds one thing: bryophytes come onto land, pteridophytes add vessels, gymnosperms add seeds.",
      definition:
        "- **Thallophytes**: algae (शैवाल) and fungi (बुरशी), a simple body with no true roots, stems or leaves.\n" +
        "- **Bryophytes**: **non-vascular**, with **rhizoids** instead of roots; they need **water to reproduce**, so they are the **amphibians of the plant kingdom** (उभयचर). Eichler split them into **Hepaticae and Musci**.\n" +
        "- **Pteridophytes** (ferns): **vascular**, make **spores**, **no seeds**.\n" +
        "- **Gymnosperms**: **naked seeds**. Angiosperms: seeds inside a fruit.\n" +
        "- Examples: algae *Chlamydomonas*, bryophyte *Funaria*, pteridophyte *Lycopodium*, gymnosperm *Cycas*.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Group of algae and fungi", "Thallophytes"], pyqExampleId: "6d6cd6b5-ae79-44a4-9c65-cc57381b77f9" },
          { cells: ["Amphibians of the plant kingdom", "Bryophytes"], pyqExampleId: "6313c8d8-08c3-45ea-9f54-cde0dcddedde" },
          { cells: ["Bryophytes differ from pteridophytes in being", "Non-vascular"], pyqExampleId: "8329b78f-e657-4d45-b5e1-1c11c0c117a1" },
          { cells: ["Incorrect about bryophytes", "Rhizopus is an example (it is a fungus)"], pyqExampleId: "2cbbee3e-f54a-4f2d-8ab0-b73390ac3fe1" },
          { cells: ["Eichler's division of Bryophyta", "Hepaticae and Musci"], pyqExampleId: "ffbbeffc-34a8-404c-bd5b-cb334bdaa3d1" },
          { cells: ["Vascular, spores, no seeds", "Pteridophyta"], pyqExampleId: "80386a05-f620-4b7d-91bc-62158420741c" },
          { cells: ["Ferns are classified in", "Pteridophyta"], pyqExampleId: "e3137632-7cdd-4976-8e36-8e2bcbd7c0f2" },
          { cells: ["Plants with naked seeds", "Gymnosperms"], pyqExampleId: "e26c385b-371e-4913-b89a-c021204d7909" },
          { cells: ["Algae, bryophyte, pteridophyte, gymnosperm", "Chlamydomonas, Funaria, Lycopodium, Cycas"], pyqExampleId: "93615b86-de53-471b-9167-799f9e1e984d" },
        ],
      },
      pyqExampleId: "80386a05-f620-4b7d-91bc-62158420741c",
      selfCheckExample: {
        prompt: "A plant has xylem and phloem and bears seeds that are not inside a fruit. Which group is it in?",
        steps: ["Vascular tissue rules out bryophytes.", "Seeds rule out pteridophytes; seeds without a fruit mean gymnosperms."],
        answer: "Gymnosperms.",
      },
      practiceSet: [
        { prompt: "Which group are called the amphibians of the plant kingdom?", answer: "Bryophytes" },
        { prompt: "Name a gymnosperm.", answer: "Cycas" },
      ],
      traps: [
        {
          title: "Rhizopus is a fungus",
          body: "Rhizopus sounds like rhizoids, which bryophytes do have. But **Rhizopus** is bread mould, so the statement that it is a bryophyte is the incorrect one.",
        },
        {
          title: "Ferns have vessels but no seeds",
          body: "Bryophytes have **no vessels**; ferns have vessels but **no seeds**. Vascular with spores and no seeds is **Pteridophyta**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbipg-algae",
      name: "Algae and lichens",
      intuition:
        "Algae are sorted by colour, and each colour class has a textbook example.",
      definition:
        "- **Chlorophyceae** (green): *Spirogyra*; the order **Chaetophorales** is in **Chlorophyta**.\n" +
        "- **Phaeophyceae** (brown): *Sargassum*. **Rhodophyceae** (red): *Polysiphonia*.\n" +
        "- **Xanthophyceae** (**yellow-green**): *Botrydium*.\n" +
        "- **Myxophyceae** (blue-green) lead among algae in **fixing nitrogen**.\n" +
        "- A **lichen** is an alga and a fungus living together, so it is called a **dual plant**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Green, brown, red, yellow-green algae", "Spirogyra, Sargassum, Polysiphonia, Botrydium"], pyqExampleId: "76765b65-e5bb-43de-a8dd-80b0a1fb87df" },
          { cells: ["Yellow-green algae", "Xanthophyceae"], pyqExampleId: "c5995e22-626d-4e49-b99e-bc0cb3070c42" },
          { cells: ["Algae that lead in nitrogen fixation", "Myxophyceae"], pyqExampleId: "8b5cfcd4-fa9d-4d7f-ac11-db3187ed2ff8" },
          { cells: ["Class of Chaetophorales", "Chlorophyta"], pyqExampleId: "8ebb2877-a967-4e21-9674-e2af66380190" },
          { cells: ["Dual plant", "Lichens"], pyqExampleId: "f4a554eb-e18d-4a09-beab-2d9a98d4811e" },
        ],
      },
      pyqExampleId: "76765b65-e5bb-43de-a8dd-80b0a1fb87df",
      selfCheckExample: {
        prompt: "Which colour of alga is Sargassum?",
        steps: ["Sargassum is in Phaeophyceae.", "Phaeophyceae are the brown algae."],
        answer: "Brown.",
      },
      practiceSet: [
        { prompt: "Which algae fix the most nitrogen?", answer: "Blue-green (Myxophyceae)" },
        { prompt: "What two organisms make a lichen?", answer: "An alga and a fungus" },
      ],
      traps: [
        {
          title: "Xantho is yellow, cyano is blue",
          body: "**Xanthophyceae** are the yellow-green algae; **Cyanophyceae** are blue-green. The Greek root gives the colour.",
        },
        {
          title: "Lichens, not fungi",
          body: "Fungi alone are one organism. The **dual** plant is the **lichen**, an alga and a fungus together.",
        },
      ],
    },
  ],
};
