import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CO_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Hormones in Animals",
  title: "Hormones in Animals",
  oneLineDefinition:
    "Endocrine glands pour hormones straight into the blood, which carries them to their targets: the pituitary controls growth, the thyroid metabolism, the pancreas blood sugar and the adrenals the body's emergency response.",
  whyItMatters:
    "14 questions. An essay on human hormones and their glands is a long answer asked four times (2025, 2026). Insulin, diabetes and blood sugar make up four more, iodine with thyroxine or goitre two, and the rest are notes on growth hormone (2025) and the adrenal gland (2026) and MCQs on adrenaline and the pituitary.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsco-endocrine",
      name: "Endocrine glands and their hormones",
      intuition:
        "Nerves are like phone calls to one person: fast but only to cells they reach. Hormones are like a radio broadcast: slower, but they reach every cell through the blood, and only the cells tuned in respond.",
      definition:
        "- **Hormones:** chemical messengers made by **endocrine (ductless) glands** and released straight into the blood, which carries them to target organs. Tiny amounts are enough.\n" +
        "- Chemical coordination is slower than nervous coordination but reaches every cell and lasts longer.\n" +
        "- A **feedback mechanism** controls how much is released: for example, when blood sugar rises, the pancreas releases more insulin; when it falls, less.\n" +
        "- **Growth hormone** from the pituitary: too little in childhood causes **dwarfism**, too much **gigantism**.",
      table: {
        columns: ["Gland (place)", "Hormone", "Function"],
        rows: [
          { cells: ["Hypothalamus (brain)", "Releasing hormones", "Make the pituitary release its hormones"] },
          { cells: ["Pituitary (base of the brain)", "Growth hormone", "Growth and development; controls other glands"] },
          { cells: ["Thyroid (neck)", "Thyroxine", "Carbohydrate, protein and fat metabolism"] },
          { cells: ["Adrenal (on the kidneys)", "Adrenaline", "Prepares the body for emergencies"] },
          { cells: ["Pancreas (below the stomach)", "Insulin", "Controls blood sugar"] },
          { cells: ["Testes (males)", "Testosterone", "Changes of puberty in boys"] },
          { cells: ["Ovaries (females)", "Oestrogen", "Changes of puberty in girls; menstrual cycle"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are endocrine glands called ductless?", answer: "They release hormones straight into the blood, not through ducts" },
        { prompt: "Where is the pituitary gland?", answer: "At the base of the brain" },
        { prompt: "What happens if too little growth hormone is made in childhood?", answer: "Dwarfism" },
      ],
      pyqExampleId: "fa9e16a6-2120-4539-963b-903999e38243",
      traps: [
        {
          title: "Hormones with no glands",
          body: "An essay on hormones earns its marks from the table: each gland, where it is, its hormone and its job. A list of hormone names alone is thin.",
        },
        {
          title: "The pituitary in the throat",
          body: "The THYROID is in the neck; the PITUITARY is at the base of the brain.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsco-adrenaline",
      name: "Adrenaline, the emergency hormone",
      intuition:
        "A dog barks at you on a dark road. Within seconds your heart pounds and you breathe fast. That is adrenaline getting every muscle ready to fight or run.",
      definition:
        "- The **adrenal glands** sit one on top of each kidney.\n" +
        "- **Adrenaline** is released straight into the blood in fear, danger or excitement (fight or flight).\n" +
        "- **Effects:** the heart beats faster to send more oxygen to the muscles; breathing gets faster; blood to the digestive system and skin is cut down by narrowing small arteries, and sent to the skeletal muscles instead.\n" +
        "- The outer part of the adrenal gland also makes other hormones (such as cortisol and aldosterone).",
      table: {
        columns: ["Body part", "Effect of adrenaline"],
        rows: [
          { cells: ["Heart", "Beats faster"] },
          { cells: ["Breathing", "Faster (diaphragm and rib muscles work harder)"] },
          { cells: ["Digestive system and skin", "Less blood (small arteries narrow)"] },
          { cells: ["Skeletal muscles", "More blood, ready for action"] },
        ],
      },
      practiceSet: [
        { prompt: "Where are the adrenal glands?", answer: "On top of the kidneys" },
        { prompt: "Why is adrenaline called the emergency hormone?", answer: "It prepares the body to fight or run in danger" },
        { prompt: "Name a plant hormone and an animal hormone.", answer: "Auxin (plant); adrenaline (animal)" },
      ],
      pyqExampleId: "305a43ca-c432-4a22-b65d-10b4ba89d550",
      traps: [
        {
          title: "Adrenaline slowing the heart",
          body: "Adrenaline SPEEDS UP the heart and breathing; it slows only digestion.",
        },
        {
          title: "Adrenal glands on the brain",
          body: "Adrenal means \"near the kidney\": they sit on top of the kidneys.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsco-thyroid-insulin",
      name: "Thyroxine, iodine and insulin",
      intuition:
        "Two hormones, two everyday diseases. The thyroid cannot make thyroxine without iodine, and the neck swells (goitre). The pancreas making too little insulin lets sugar pile up in the blood (diabetes).",
      definition:
        "- **Thyroxine** from the thyroid controls carbohydrate, protein and fat metabolism. **Iodine** is needed to make it; lack of iodine causes **goitre**, a swollen neck. Iodised salt prevents it.\n" +
        "- **Insulin** from the pancreas (islets of Langerhans) **lowers blood sugar**: it helps cells take up glucose and the liver store extra as glycogen.\n" +
        "- Too little insulin makes blood sugar rise: **diabetes**. Patients are treated with insulin injections.",
      table: {
        columns: ["Hormone", "Gland", "Deficiency causes"],
        rows: [
          { cells: ["Thyroxine (needs iodine)", "Thyroid", "Goitre"] },
          { cells: ["Insulin", "Pancreas", "Diabetes"] },
          { cells: ["Growth hormone", "Pituitary", "Dwarfism (in childhood)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which element is needed to make thyroxine?", answer: "Iodine" },
        { prompt: "Which hormone controls blood sugar?", answer: "Insulin" },
        { prompt: "Why is iodised salt recommended?", answer: "It supplies iodine for thyroxine and prevents goitre" },
      ],
      pyqExampleId: "50033024-bea3-4603-be74-63ab278c8c0a",
      traps: [
        {
          title: "Goitre from iron",
          body: "Goitre comes from lack of IODINE. Lack of iron causes anaemia.",
        },
        {
          title: "Insulin controlling salt or fat",
          body: "Insulin controls the blood SUGAR level. The MCQ offers fat, protein and salt as traps.",
        },
      ],
    },
  ],
};
