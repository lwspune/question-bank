import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_PLANT_DISEASES_NOTE: SubtopicNote = {
  subtopicName: "Plant Diseases and Pests",
  title: "Plant Diseases and Pests",
  oneLineDefinition:
    "Which organism causes tikka, rust, smut, late blight, canker, mosaic and bunchy top, and how insecticides, herbicides and biological pesticides are used against pests.",
  whyItMatters:
    "Eighteen questions in the bank, the biggest Biology page, and four of them name tikka disease of groundnut. Learn the disease table below.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbipd-diseases",
      name: "Plant diseases and their causes",
      intuition:
        "Each crop disease the exam names has one causal organism; most are fungi, canker is a bacterium, and mosaic and bunchy top are viruses.",
      definition:
        "- **Tikka** disease of **groundnut** (भुईमूग): ***Cercospora*** (*Cercosporidium personatum*).\n" +
        "- **Black stem rust of wheat**: ***Puccinia graminis***. **Loose smut of wheat**: ***Ustilago segetum***. **Leaf spot of turmeric**: ***Taphrina maculans***.\n" +
        "- **Late blight of potato**: ***Phytophthora infestans***.\n" +
        "- **Citrus canker**: the bacterium ***Xanthomonas citri***.\n" +
        "- **Mosaic of tobacco**: chlorophyll destroyed, leaves shrink. **Bunchy top**: a disease of **banana**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Crop of tikka disease", "Groundnut"], pyqExampleId: "9ef3965f-896c-455b-aa99-daebc41b368f" },
          { cells: ["Cause of tikka disease", "Cercospora"], pyqExampleId: "2397fd88-1c11-4283-a476-678e8b0f77e0" },
          { cells: ["Causal organism of tikka disease", "Cercospora personata"], pyqExampleId: "e166f6fb-2ca3-4255-8a54-21d3c98a8d10" },
          { cells: ["Loose smut, stem rust, tikka, turmeric leaf spot", "Ustilago, Puccinia graminis, Cercosporidium, Taphrina"], pyqExampleId: "5569981d-d4b1-4a68-9b91-5bd46512f426" },
          { cells: ["Cause of wheat rust", "Puccinia graminis tritici"], pyqExampleId: "51f2b77b-d011-4cfe-b1d3-c98320cfbae1" },
          { cells: ["Cause of late blight of potato", "Phytophthora infestans"], pyqExampleId: "977faee8-6b2a-4015-9a1f-024eb4422499" },
          { cells: ["Cause of citrus canker", "Xanthomonas citri"], pyqExampleId: "ccc4a40a-da31-4413-ad60-be1fdb870dab" },
          { cells: ["Disease where chlorophyll is destroyed and leaves shrink", "Mosaic of tobacco"], pyqExampleId: "8984aee4-ecd4-4f1e-80bc-4cc540e4bac8" },
          { cells: ["Crop of bunchy top disease", "Banana"], pyqExampleId: "faddabdc-0a96-4374-a5a6-6969bd6a20ff" },
        ],
      },
      pyqExampleId: "5569981d-d4b1-4a68-9b91-5bd46512f426",
      selfCheckExample: {
        prompt: "Is citrus canker caused by a fungus or a bacterium?",
        steps: ["Most crop diseases here are fungal.", "Citrus canker is the exception: Xanthomonas is a bacterium."],
        answer: "A bacterium.",
      },
      practiceSet: [
        { prompt: "Which fungus causes tikka disease of groundnut?", answer: "Cercospora" },
        { prompt: "Which crop gets bunchy top?", answer: "Banana" },
      ],
      traps: [
        {
          title: "Puccinia is rust, Ustilago is smut",
          body: "Rust and smut are both fungi of wheat. **Puccinia** causes **rust**; **Ustilago** causes **smut**. Both appear as wrong options in tikka questions: tikka is **Cercospora**.",
        },
        {
          title: "Xanthomonas is canker",
          body: "In the wheat rust question *Xanthomonas citri* is the decoy. It causes **citrus canker**, a bacterial disease.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbipd-pests",
      name: "Pests and pesticides",
      intuition:
        "A pesticide is named by what it kills; insecticides work on the insect's nerves, and some pesticides are living things.",
      definition:
        "- **Endosulfan**: an **insecticide**. **2,4-D**: a **weedkiller** (herbicide).\n" +
        "- Insecticides act on the insect's **nervous system**.\n" +
        "- When using an insecticide, choose the **type**, its **efficiency** and the **dose**; its colour does not matter.\n" +
        "- **Leafhoppers** (jassids) are **Hemiptera**.\n" +
        "- An **endemic pest** occurs in the **same area year after year**.\n" +
        "- **Azadirachtin** is the insecticide in **neem**. ***Bacillus thuringiensis*** (Bt) and the fungus ***Beauveria bassiana*** are **biological pesticides**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Endosulfan is an", "Insecticide"], pyqExampleId: "a68bc71a-1ad9-47f5-91ee-ad3e022898cb" },
          { cells: ["2,4-D controls", "Weeds"], pyqExampleId: "2c48620d-c931-4b23-9db2-63817b5257e8" },
          { cells: ["Insecticides poison the insect's", "Nervous system"], pyqExampleId: "fdb17b40-53af-4328-82dc-d20023a7a377" },
          { cells: ["Points to weigh when using insecticides", "Type, efficiency, dose (not colour)"], pyqExampleId: "75208772-9665-405c-af6c-38fd821a4ead" },
          { cells: ["Order of leafhoppers (jassids)", "Hemiptera"], pyqExampleId: "b5fa55c8-e927-47fb-a2ab-baf827fce39c" },
          { cells: ["An endemic pest occurs", "In the same area year after year"], pyqExampleId: "1878fdb8-49d9-4e9b-be7b-66c2c54b8aeb" },
          { cells: ["Insecticide in neem", "Azadirachtin"], pyqExampleId: "f362e86d-25f4-49d4-91ee-4f125dbd2b89" },
          { cells: ["Bt a microbial pesticide; Beauveria a fungal pesticide", "Both correct"], pyqExampleId: "7676d455-df60-493a-b503-a61caf50c7af" },
        ],
      },
      pyqExampleId: "f362e86d-25f4-49d4-91ee-4f125dbd2b89",
      selfCheckExample: {
        prompt: "Is DDT a natural or a synthetic insecticide?",
        steps: ["Neem's azadirachtin is the natural one in the list.", "DDT, aldrin and BHC are man-made chlorinated compounds."],
        answer: "Synthetic.",
      },
      practiceSet: [
        { prompt: "What does 2,4-D kill?", answer: "Weeds" },
        { prompt: "On which body system do insecticides act?", answer: "The nervous system" },
      ],
      traps: [
        {
          title: "Endosulfan kills insects",
          body: "The options offer fungicide, bactericide and herbicide too. **Endosulfan** is an **insecticide**; the weedkiller is **2,4-D**.",
        },
        {
          title: "Endemic means every year, in one place",
          body: "Occurring in an area in severe form, or in a few places, is not the definition. An **endemic** pest returns to the **same area year after year**.",
        },
      ],
    },
  ],
};
