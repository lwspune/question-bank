import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_HD_NUTRITION_NOTE: SubtopicNote = {
  subtopicName: "Nutrition, Vitamins and Disorders",
  title: "Nutrition, Vitamins and Disorders",
  oneLineDefinition:
    "Energy from food, the two kinds of malnutrition, goitre, good cholesterol, the vitamins and what each does, blood clotting, and two disorders that are not infections.",
  whyItMatters:
    "Twelve questions in the bank, four of them on vitamins and two of those on vitamin K. Learn what each vitamin does and which dissolve in water.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscghdnu-nutrition",
      name: "Food and malnutrition",
      intuition:
        "Too little protein gives a swollen child, too little of everything a wasted one; a missing mineral shows up as its own disease.",
      definition:
        "- **Protein** gives **4 kcal per gram** (fat gives 9).\n" +
        "- **Kwashiorkor**: lack of **protein**. **Marasmus** (मॉरस्मस): lack of **calories and protein**, with **no oedema**.\n" +
        "- **Goitre** (गलगंड) is most often caused by lack of **iodine**.\n" +
        "- **HDL** is the **good cholesterol**; LDL and VLDL are the bad ones.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Energy from protein per gram", "4 kcal"], pyqExampleId: "c957b8fa-a3a8-4ffa-a1ff-99b365e9df6c" },
          { cells: ["Disease from protein deficiency", "Kwashiorkor"], pyqExampleId: "ab595288-9abf-4656-adf0-d270f27fa7f3" },
          { cells: ["Starving infant, no oedema", "Marasmus"], pyqExampleId: "3fd7f05f-612c-4e1a-8ec2-0f1db077bbc6" },
          { cells: ["Mineral whose lack causes goitre", "Iodine"], pyqExampleId: "c89be32a-8adc-4d52-8340-14fdd62e6994" },
          { cells: ["Good cholesterol", "HDL"], pyqExampleId: "95692393-512a-4846-8778-53a55a69e5fa" },
        ],
      },
      pyqExampleId: "3fd7f05f-612c-4e1a-8ec2-0f1db077bbc6",
      selfCheckExample: {
        prompt: "A child has swollen legs and gets enough calories but little protein. Kwashiorkor or marasmus?",
        steps: ["Marasmus has no swelling and lacks calories too.", "Swelling with a lack of protein is kwashiorkor."],
        answer: "Kwashiorkor.",
      },
      practiceSet: [
        { prompt: "How many kcal does a gram of protein give?", answer: "4" },
        { prompt: "Which cholesterol is called good?", answer: "HDL" },
      ],
      traps: [
        {
          title: "No oedema means marasmus",
          body: "Kwashiorkor is the swollen one. The question that says **no oedema** and a lack of calories wants **marasmus**.",
        },
        {
          title: "Protein is 4, fat is 9",
          body: "The option **9 kcal** is fat. Protein and carbohydrate both give **4 kcal** a gram.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscghdnu-vitamins",
      name: "Vitamins and blood clotting",
      intuition:
        "Vitamins A, D, E and K dissolve in fat; B and C dissolve in water. Each has one job the exam asks about.",
      definition:
        "- **Water-soluble**: **vitamin B-complex and vitamin C** (जीवनसत्त्व). Fat-soluble: A, D, E, K.\n" +
        "- **Vitamin K** helps **blood clot**; its lack is rare in adults but can cause **bleeding in the newborn**.\n" +
        "- **Vitamin E** is an **antioxidant**.\n" +
        "- **Heparin** is the body's **natural anticoagulant**; sodium citrate is added to stored blood.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Water-soluble vitamins", "B-complex and C"], pyqExampleId: "74538634-70f5-4cd6-bb52-6a0454cf6401" },
          { cells: ["Vitamin that helps blood clot", "K"], pyqExampleId: "330e8320-058f-420c-83ed-d9f579b39712" },
          { cells: ["Deficiency rare in adults, bleeding in newborns", "Vitamin K"], pyqExampleId: "d0a3e7d3-a887-4a62-9ee0-a81d165e6b37" },
          { cells: ["Vitamin that is an antioxidant", "E"], pyqExampleId: "877f85c2-3462-4493-a497-7a05a11dca57" },
          { cells: ["Natural anticoagulant", "Heparin"], pyqExampleId: "586f18e8-dd4d-46ab-9538-76f5a7551ec1" },
        ],
      },
      pyqExampleId: "330e8320-058f-420c-83ed-d9f579b39712",
      selfCheckExample: {
        prompt: "Is vitamin D water-soluble or fat-soluble?",
        steps: ["Only B-complex and C dissolve in water.", "D is one of A, D, E and K."],
        answer: "Fat-soluble.",
      },
      practiceSet: [
        { prompt: "Which vitamin is an antioxidant?", answer: "Vitamin E" },
        { prompt: "Which natural substance stops blood clotting?", answer: "Heparin" },
      ],
      traps: [
        {
          title: "K clots, E protects",
          body: "Vitamin E sits beside K in the options. **K** is for clotting; **E** is the antioxidant.",
        },
        {
          title: "Sodium citrate is added, heparin is natural",
          body: "Sodium citrate also stops clotting, but it is a chemical added to stored blood. The **natural** anticoagulant is **heparin**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscghdnu-disorders",
      name: "Disorders that are not infections",
      intuition:
        "Some diseases come from a gene or a hormone, not a germ.",
      definition:
        "- **Colour blindness** (रंगअंधत्व) is an **X-linked** disorder; goitre, Graves disease and Hashimoto disease are thyroid diseases.\n" +
        "- When the kidney tubules fail to take back water, large amounts of dilute urine follow: **diabetes insipidus**. Diabetes mellitus is about blood sugar.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["X-linked disorder", "Colour blindness"], pyqExampleId: "2307169e-08d7-469b-b654-0519a6b7beda" },
          { cells: ["Copious urine when tubular reabsorption fails", "Diabetes insipidus"], pyqExampleId: "f34adec6-e72f-4c86-b9dd-589af58ca642" },
        ],
      },
      pyqExampleId: "f34adec6-e72f-4c86-b9dd-589af58ca642",
      selfCheckExample: {
        prompt: "Name one other X-linked disorder besides colour blindness.",
        steps: ["X-linked disorders pass through the X chromosome.", "Haemophilia is the other common one."],
        answer: "Haemophilia.",
      },
      practiceSet: [{ prompt: "Which diabetes is about water, not sugar?", answer: "Diabetes insipidus" }],
      traps: [
        {
          title: "Insipidus, not mellitus",
          body: "All the other options are forms of **diabetes mellitus**, a sugar disorder. Failure to reabsorb water is **insipidus**.",
        },
        {
          title: "The thyroid diseases are decoys",
          body: "Goitre, Graves and Hashimoto are all thyroid problems, none of them X-linked. The X-linked one is **colour blindness**.",
        },
      ],
    },
  ],
};
