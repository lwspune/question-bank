import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_HUMAN_BODY_NOTE: SubtopicNote = {
  subtopicName: "Blood, Digestion and Hormones",
  title: "Blood, Digestion and Hormones",
  oneLineDefinition:
    "What blood is made of and how it clots, the liver and the duodenum, how the kidney works, the hormones for water, sugar and birth, and how sperm form.",
  whyItMatters:
    "Fifteen questions in the bank, five of them on blood. Learn the share of plasma, the rarest white cell and the last step of clotting.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbihb-blood",
      name: "Blood",
      intuition:
        "Blood is a liquid carrying cells; it clots in a chain of steps that ends with fibrin threads.",
      definition:
        "- **Plasma** is about **55%** of blood; the cells are the rest.\n" +
        "- **Basophils** are the **rarest** white blood cells.\n" +
        "- **Mast cells** release **histamine** in an infection.\n" +
        "- **Fibrinogen to fibrin** is the **final step** of clotting, after many clotting factors.\n" +
        "- **Karl Landsteiner** discovered the **ABO** blood groups.\n" +
        "- **Kupffer cells** are in the **liver**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Share of plasma in blood", "55%"], pyqExampleId: "df355f13-5f03-484f-8ffc-eec636ba0242" },
          { cells: ["White cell with the lowest share", "Basophils"], pyqExampleId: "afff77df-2706-43d4-88dc-87c1111367ee" },
          { cells: ["Cells that release histamine", "Mast cells"], pyqExampleId: "a87de7c8-8448-43a0-a3bc-fbe4860b4835" },
          { cells: ["Fibrinogen to fibrin is", "The final step of clotting"], pyqExampleId: "eca98b93-958c-4f0e-af1b-106ff0cbe0b4" },
          { cells: ["Discoverer of the ABO blood groups", "Karl Landsteiner"], pyqExampleId: "ad8c498c-b854-4e13-bfaa-2b2c43bfc808" },
          { cells: ["Where Kupffer cells occur", "Liver"], pyqExampleId: "c9b890fd-4930-4a7e-8320-f490aa261dd5" },
        ],
      },
      pyqExampleId: "df355f13-5f03-484f-8ffc-eec636ba0242",
      selfCheckExample: {
        prompt: "Which white blood cells are the most common?",
        steps: ["Basophils are the rarest.", "Neutrophils make up the largest share."],
        answer: "Neutrophils.",
      },
      practiceSet: [
        { prompt: "Who discovered the ABO blood groups?", answer: "Karl Landsteiner" },
        { prompt: "Which cells release histamine?", answer: "Mast cells" },
      ],
      traps: [
        {
          title: "55 is plasma, 45 is cells",
          body: "The option **45** is the share of the cells. **Plasma** is the larger part, about **55%**.",
        },
        {
          title: "Kupffer cells are not in the spleen",
          body: "The spleen also clears old cells, which is why it is offered. **Kupffer cells** line the **liver**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbihb-organs",
      name: "Digestion and the kidney",
      intuition:
        "The liver makes bile, the duodenum protects itself from acid, and the kidney filters blood and keeps what the body needs.",
      definition:
        "- **Bile** is made in the **liver**.\n" +
        "- **Brunner's glands** are in the **submucosa of the duodenum**.\n" +
        "- The **kidney** regulates water, salts and blood pH and removes waste.\n" +
        "- Urine forms by **filtration, reabsorption, secretion**, then excretion.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Bile is formed in the", "Liver"], pyqExampleId: "cacbfc53-4b0f-4791-8236-ae0bdfebb700" },
          { cells: ["Brunner's glands occur in", "Submucosa of the duodenum"], pyqExampleId: "3211daaf-4233-46de-9dd7-4579cea43688" },
          { cells: ["Organ for water, salt and pH balance", "Kidney"], pyqExampleId: "84ad9bbd-1bd8-4b19-98d5-05523ede2a90" },
          { cells: ["Steps of renal excretion", "Filtration, reabsorption, secretion, excretion"], pyqExampleId: "404458bf-65b0-403b-a2a4-f3fcded0b9e5" },
        ],
      },
      pyqExampleId: "404458bf-65b0-403b-a2a4-f3fcded0b9e5",
      selfCheckExample: {
        prompt: "Where is bile stored?",
        steps: ["The liver makes bile.", "It is stored in the gall bladder until a meal."],
        answer: "In the gall bladder.",
      },
      practiceSet: [{ prompt: "What is the first step in forming urine?", answer: "Filtration" }],
      traps: [
        {
          title: "Filtration comes first",
          body: "Blood must be **filtered** before anything can be taken back or added. Options starting with secretion or reabsorption are out of order.",
        },
        {
          title: "Duodenum, not stomach",
          body: "**Brunner's glands** guard the **duodenum** against acid arriving from the stomach.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbihb-hormones",
      name: "Hormones and reproduction",
      intuition:
        "Each hormone here has one job the exam asks about: keep water, lower sugar, start birth.",
      definition:
        "- **Vasopressin** (ADH) is released when the blood is **short of water**.\n" +
        "- **Insulin** lowers blood sugar by **glucose uptake, glycogen formation, protein synthesis and fat storage**.\n" +
        "- **Oxytocin** is needed for **natural birth** (parturition).\n" +
        "- Sperm form in order: **spermatogonia, spermatocyte, spermatid, sperm**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Hormone when blood water is low", "Vasopressin"], pyqExampleId: "0be1d0ba-e778-4685-bb20-5df201a1a6b3" },
          { cells: ["How insulin lowers blood glucose", "All four: uptake, glycogen, protein, fat"], pyqExampleId: "4dd30603-559d-43ee-a7c9-75646ccc25a6" },
          { cells: ["Hormone for natural parturition", "Oxytocin"], pyqExampleId: "7035e453-61c9-49e8-9c76-ff4899008387" },
          { cells: ["Order of spermatogenesis", "Spermatogonia, spermatocyte, spermatid, sperm"], pyqExampleId: "192bc7f4-d1c9-4732-9f0a-5ee709529bdf" },
        ],
      },
      pyqExampleId: "0be1d0ba-e778-4685-bb20-5df201a1a6b3",
      selfCheckExample: {
        prompt: "After a large meal, which hormone rises to bring blood sugar down?",
        steps: ["Sugar enters the blood after a meal.", "Insulin moves it into cells and stores."],
        answer: "Insulin.",
      },
      practiceSet: [
        { prompt: "Which hormone starts labour?", answer: "Oxytocin" },
        { prompt: "What does ADH stand for?", answer: "Antidiuretic hormone (vasopressin)" },
      ],
      traps: [
        {
          title: "Creatinine is a waste, not a hormone",
          body: "Renin and angiotensin act on blood pressure and creatinine is a waste product. The water hormone is **vasopressin**.",
        },
        {
          title: "Spermatid before sperm",
          body: "The spermatid **matures into** the sperm, so it comes just before it. The option ending sperm, spermatid has the last two swapped.",
        },
      ],
    },
  ],
};
