import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BI_PLANT_GROUPS_NOTE: SubtopicNote = {
  subtopicName: "Plant Groups and Crop Diseases",
  title: "Plant Groups and Crop Diseases",
  oneLineDefinition:
    "Bryophytes, Spirogyra and lichens, old and new names of plant families, leaf blight of wheat, citrus canker and a wheat nematode.",
  whyItMatters:
    "Seven questions in the bank, four on plant groups and three on crop diseases. Each answer is one name.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbipg-groups",
      name: "Groups of plants",
      intuition: "Simple plants need water to reproduce; algae (शैवाल) and fungi can even live as partners.",
      definition:
        "- **Bryophytes** (mosses) need water for reproduction: the **amphibians of the plant kingdom**.\n" +
        "- **Spirogyra**: freshwater **pond scum** with **spiral chloroplasts**, family Zygnemataceae.\n" +
        "- In a **lichen** the **fungus** supplies water and minerals and the **alga** makes food.\n" +
        "- Old and new family names: Labiatae = Lamiaceae, Palmae = Arecaceae, Umbelliferae = Apiaceae, **Compositae = Asteraceae**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Amphibians of the plant kingdom", "Bryophyta"], pyqExampleId: "3ffa4a9e-0cab-412c-846e-19bb00c8647e" },
          { cells: ["Spirogyra: pond scum, marine, spiral chloroplast, Zygnemataceae", "a, c and d"], pyqExampleId: "8bb54c96-0563-4ddf-8bab-99925d2bb601" },
          { cells: ["Correct description of a lichen", "Fungus gives water and minerals; alga makes food"], pyqExampleId: "feeac1b8-e7cb-457f-a7b4-746a23dc44ae" },
          { cells: ["Wrong pair of family names", "Compositae and Clusiaceae"], pyqExampleId: "5af26fff-0476-440c-823e-2bacd46a1eb2" },
        ],
      },
      pyqExampleId: "3ffa4a9e-0cab-412c-846e-19bb00c8647e",
      selfCheckExample: {
        prompt: "Ferns have roots, stems and leaves but no seeds. Which division are they in?",
        steps: ["Bryophytes have no true roots.", "Plants with vascular tissue but no seeds are pteridophytes."],
        answer: "Pteridophyta.",
      },
      practiceSet: [{ prompt: "Is Spirogyra found in fresh water or the sea?", answer: "Fresh water" }],
      traps: [
        {
          title: "The fungus gives water",
          body: "Option A reverses the lichen's roles. The **fungus** absorbs water and minerals; the **alga** photosynthesises.",
        },
        {
          title: "Compositae is Asteraceae",
          body: "The sunflower family's new name is **Asteraceae**. Clusiaceae is a different family, so that pair is the wrong one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbipg-diseases",
      name: "Crop diseases",
      intuition: "Each crop disease is paired with one fungus, bacterium or worm.",
      definition:
        "- **Leaf blight of wheat**: the fungus ***Alternaria triticina***. *Ustilago nuda* causes loose smut.\n" +
        "- **Citrus canker** is caused by a **bacterium** (*Xanthomonas*).\n" +
        "- ***Anguina tritici***, a nematode, attacks **wheat**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Fungus behind leaf blight of wheat", "Alternaria triticina"], pyqExampleId: "e23c26b1-e555-4e02-8918-4de14f9edc18" },
          { cells: ["Type of pathogen behind citrus canker", "Bacteria"], pyqExampleId: "4994ddfe-bbc3-4d25-8d5c-b3ba7d33ec2e" },
          { cells: ["Host of the nematode Anguina tritici", "Wheat"], pyqExampleId: "b70bfb6f-8f83-45d8-8afb-870175b8eddd" },
        ],
      },
      pyqExampleId: "4994ddfe-bbc3-4d25-8d5c-b3ba7d33ec2e",
      selfCheckExample: {
        prompt: "Tikka disease of groundnut is caused by a fungus, a bacterium or a virus?",
        steps: ["Tikka is a leaf spot.", "It is caused by Cercospora."],
        answer: "A fungus.",
      },
      practiceSet: [{ prompt: "Which crop does Anguina tritici attack?", answer: "Wheat" }],
      traps: [
        {
          title: "Smut, rust and blight",
          body: "*Ustilago* causes **smut**, *Uromyces* **rust**; leaf blight of wheat is ***Alternaria***.",
        },
        {
          title: "Tritici means wheat",
          body: "The species name *tritici* comes from *Triticum*, wheat. That clue answers the nematode question.",
        },
      ],
    },
  ],
};
