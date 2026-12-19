import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_BM_CARBOHYDRATES_NOTE: SubtopicNote = {
  subtopicName: "Carbohydrates",
  title: "Carbohydrates: Monosaccharides, Disaccharides and Polysaccharides",
  oneLineDefinition:
    "Carbohydrates are polyhydroxy aldehydes or ketones, or compounds that give them on hydrolysis; they are classed as monosaccharides, oligosaccharides (such as disaccharides) and polysaccharides by how many units hydrolysis gives.",
  whyItMatters:
    "6 questions: two from 2023, one from 2024, two from 2025 and one from 2026. A 2025 long answer asks what carbohydrates are and how they are classified. The MCQs ask the sugar in milk and the most abundant carbohydrate (2023), the ketohexose (2024), which one is a disaccharide (2025) and what maltose gives on hydrolysis (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcbm-sugar-classes",
      name: "Classification and the common sugars",
      intuition:
        "Sort a carbohydrate by what water breaks it into. A monosaccharide cannot be broken further; a disaccharide breaks into two units; a polysaccharide into hundreds. Then sort the monosaccharides by their C=O group: aldehyde (aldose) or ketone (ketose).",
      definition:
        "- **Carbohydrates:** optically active polyhydroxy aldehydes or ketones, or compounds that give these on hydrolysis; many fit Cₓ(H₂O)ᵧ.\n" +
        "- **Monosaccharides:** not hydrolysed further. Glucose is an **aldohexose**, fructose a **ketohexose** (C=O at C-2); both C₆H₁₂O₆.\n" +
        "- **Oligosaccharides:** two to ten units. Disaccharides: sucrose → glucose + fructose; maltose → two glucose; lactose → glucose + galactose.\n" +
        "- **Polysaccharides:** many units: starch, cellulose, glycogen.\n" +
        "- **Sugars** (sweet, crystalline, water soluble) against **non-sugars** (polysaccharides); **reducing** sugars reduce Fehling's and Tollens' reagents, sucrose does not.",
      table: {
        columns: ["Carbohydrate", "Class", "Hydrolysis gives"],
        rows: [
          { cells: ["Glucose", "Monosaccharide (aldohexose)", "Not hydrolysed"] },
          { cells: ["Fructose", "Monosaccharide (ketohexose)", "Not hydrolysed"] },
          { cells: ["Sucrose", "Disaccharide", "Glucose + fructose"] },
          { cells: ["Maltose", "Disaccharide", "Glucose + glucose"] },
          { cells: ["Lactose", "Disaccharide", "Glucose + galactose"] },
        ],
      },
      practiceSet: [
        { prompt: "Is glucose an aldose or a ketose?", answer: "An aldose (aldohexose)" },
        { prompt: "What does lactose give on hydrolysis?", answer: "Glucose and galactose" },
        { prompt: "Which common disaccharide is not a reducing sugar?", answer: "Sucrose" },
      ],
      pyqExampleId: "b14593f8-e6d6-4221-a64f-900f9f8d0c3c",
      traps: [
        {
          title: "Maltose as glucose + fructose",
          body: "Maltose gives TWO glucose units. Glucose + fructose comes from sucrose.",
        },
        {
          title: "Glucose as a ketose",
          body: "Glucose has a CHO group (aldohexose); fructose has the C=O at C-2 (ketohexose).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcbm-sugar-sources",
      name: "Where the common carbohydrates are found",
      intuition:
        "Each carbohydrate has one job or one home to remember: lactose in milk, sucrose in cane, starch as the plant's food store, cellulose as the plant's wall.",
      definition:
        "- **Lactose:** milk sugar.\n" +
        "- **Sucrose:** cane sugar and beet sugar.\n" +
        "- **Starch:** food store of plants (amylose + amylopectin); stains blue with iodine.\n" +
        "- **Cellulose:** the cell walls of plants, the **most abundant** carbohydrate (and organic compound) in nature; humans cannot digest it.\n" +
        "- **Glycogen:** animal starch, stored in liver and muscle.",
      table: {
        columns: ["Carbohydrate", "Found in"],
        rows: [
          { cells: ["Lactose", "Milk"] },
          { cells: ["Sucrose", "Sugar cane, sugar beet"] },
          { cells: ["Starch", "Cereals, potatoes"] },
          { cells: ["Cellulose", "Plant cell walls, cotton"] },
          { cells: ["Glycogen", "Liver and muscles of animals"] },
        ],
      },
      practiceSet: [
        { prompt: "Which polysaccharide is called animal starch?", answer: "Glycogen" },
        { prompt: "Which disaccharide is cane sugar?", answer: "Sucrose" },
        { prompt: "Why can humans not use cellulose as food?", answer: "They lack the enzyme to break its β-links" },
      ],
      pyqExampleId: "74fb3eb3-1f74-444e-aea7-00aa17665f6b",
      traps: [
        {
          title: "Glucose as the most abundant carbohydrate",
          body: "Glucose is the commonest sugar in blood and fruit, but CELLULOSE is the most abundant carbohydrate in nature.",
        },
      ],
    },
  ],
};
