import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_BM_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Hormones",
  title: "Hormones: Insulin, Thyroxine and Adrenaline",
  oneLineDefinition:
    "Hormones are chemical messengers made by endocrine glands and carried in the blood; insulin from the pancreas lowers blood sugar, thyroxine from the thyroid controls metabolism, adrenaline from the adrenal gland prepares the body for stress.",
  whyItMatters:
    "1 question, a 2023 MCQ: the gland that secretes insulin. The other hormones and glands in the table are its distractors.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcbm-hormones",
      name: "Common hormones and their glands",
      intuition:
        "Learn each hormone as a pair with its gland, plus one line on what it does. Insulin and glucagon both come from the pancreas and pull blood sugar in opposite directions.",
      definition:
        "- **Insulin:** β-cells of the islets of Langerhans in the **pancreas**; lowers blood glucose. Its lack causes diabetes mellitus. It is a protein (polypeptide) hormone.\n" +
        "- **Glucagon:** α-cells of the pancreas; raises blood glucose.\n" +
        "- **Thyroxine:** thyroid gland; an iodine-containing hormone that controls metabolism; lack of iodine gives goitre.\n" +
        "- **Adrenaline:** adrenal gland; raises heart rate in stress.\n" +
        "- Steroid hormones: testosterone, oestrogen, progesterone.",
      table: {
        columns: ["Hormone", "Gland", "Job"],
        rows: [
          { cells: ["Insulin", "Pancreas (β-cells)", "Lowers blood sugar"] },
          { cells: ["Glucagon", "Pancreas (α-cells)", "Raises blood sugar"] },
          { cells: ["Thyroxine", "Thyroid", "Controls metabolism"] },
          { cells: ["Adrenaline", "Adrenal", "Prepares for stress"] },
        ],
      },
      practiceSet: [
        { prompt: "Which hormone contains iodine?", answer: "Thyroxine" },
        { prompt: "Which disease results from too little insulin?", answer: "Diabetes mellitus" },
        { prompt: "Which pancreatic hormone raises blood sugar?", answer: "Glucagon" },
      ],
      pyqExampleId: "c90ec247-c1f9-49d5-94ba-f777d53a6a3a",
      traps: [
        {
          title: "Insulin from the thyroid",
          body: "Insulin comes from the PANCREAS. The thyroid makes thyroxine and the adrenal gland makes adrenaline.",
        },
      ],
    },
  ],
};
