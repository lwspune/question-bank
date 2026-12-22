import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_BM_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Hormones",
  title: "Hormones: Intercellular Messengers and the Sex Hormones",
  oneLineDefinition:
    "Hormones are molecules that act as intercellular messengers: endocrine glands pour them into the blood, which carries them to their site of action; chemically they are steroids, polypeptides or amino acid derivatives.",
  whyItMatters:
    "2 questions, both from the 2025 objective part: an MCQ on which molecules act as intercellular messengers, and a one-word answer naming the hormone behind the deep voice in males.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcbm-chemical-messengers",
      name: "What hormones are and their chemical types",
      intuition:
        "A hormone is a letter, not a worker. A gland writes it, the blood posts it, and cells far away read it and change what they do. Enzymes, by contrast, are the workers that speed up the reactions themselves.",
      definition:
        "- **Hormones** are molecules that act as **intercellular messengers**. Endocrine glands produce them and pour them directly into the blood stream, which carries them to the site of action.\n" +
        "- **Chemical types:** steroids (estrogens, androgens), polypeptides (insulin, endorphins) and amino acid derivatives (epinephrine, norepinephrine).\n" +
        "- **Balance of blood sugar:** insulin is released when blood glucose rises fast and brings it down; glucagon raises it. Together they keep it within narrow limits.\n" +
        "- **Thyroxine**, made in the thyroid gland, is an iodinated derivative of the amino acid tyrosine. A low level causes hypothyroidism (lethargy, obesity); too little iodine in the diet enlarges the thyroid, which is why table salt is iodised.\n" +
        "- Epinephrine and norepinephrine mediate the body's responses to outside stimuli.",
      table: {
        columns: ["Chemical type", "Examples"],
        rows: [
          { cells: ["Steroids", "Estrogens, androgens"] },
          { cells: ["Polypeptides", "Insulin, endorphins"] },
          { cells: ["Amino acid derivatives", "Epinephrine, norepinephrine, thyroxine"] },
        ],
      },
      practiceSet: [
        { prompt: "Which hormone raises the level of glucose in the blood?", answer: "Glucagon" },
        { prompt: "Thyroxine is an iodinated derivative of which amino acid?", answer: "Tyrosine" },
        { prompt: "Into what do endocrine glands release their hormones?", answer: "Directly into the blood stream" },
      ],
      pyqExampleId: "ec8bbc72-112b-4ab6-b90a-2d34d6db20d1",
      traps: [
        {
          title: "Choosing enzymes as the messengers",
          body: "Enzymes are catalysts that speed up reactions. The molecules that carry a message through the blood from a gland to other cells are hormones.",
        },
        {
          title: "Insulin raising blood sugar",
          body: "Insulin LOWERS blood glucose and glucagon raises it. Both work together to hold the level steady.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcbm-gonad-hormones",
      name: "Sex hormones and the hormones of the adrenal cortex",
      intuition:
        "Steroid hormones come from two places: the gonads, which shape the body as a boy or girl grows up, and the adrenal cortex, which manages sugar, salt and stress. Match each hormone to its gland and one job.",
      definition:
        "- **Steroid hormones** are made by the adrenal cortex and the gonads (testes in males, ovaries in females).\n" +
        "- **Testosterone**, the major male sex hormone, develops the secondary male characters: deep voice, facial hair and general physical build.\n" +
        "- **Estradiol**, the main female sex hormone, develops the secondary female characters and helps control the menstrual cycle. **Progesterone** prepares the uterus for implantation of the fertilised egg.\n" +
        "- **Adrenal cortex:** glucocorticoids control carbohydrate metabolism, modulate inflammation and act in stress; mineralocorticoids control how much water and salt the kidney excretes. When the adrenal cortex fails, Addison's disease can result (low blood sugar, weakness, poor tolerance of stress).",
      table: {
        columns: ["Hormone", "Made in", "What it does"],
        rows: [
          { cells: ["Testosterone", "Testes", "Male characters: deep voice, facial hair, build"] },
          { cells: ["Estradiol", "Ovaries", "Female characters; controls the menstrual cycle"] },
          { cells: ["Progesterone", "Ovaries", "Prepares the uterus for the fertilised egg"] },
          { cells: ["Glucocorticoids", "Adrenal cortex", "Carbohydrate metabolism, inflammation, stress"] },
          { cells: ["Mineralocorticoids", "Adrenal cortex", "Water and salt excretion by the kidney"] },
        ],
      },
      practiceSet: [
        { prompt: "Which hormone prepares the uterus for implantation of the fertilised egg?", answer: "Progesterone" },
        { prompt: "Name the main female sex hormone.", answer: "Estradiol" },
        { prompt: "Which disease can follow when the adrenal cortex does not work properly?", answer: "Addison's disease" },
      ],
      pyqExampleId: "346ed533-856d-4ac5-9ca8-6dad3efefbed",
      traps: [
        {
          title: "Testosterone placed in the thyroid or adrenal gland",
          body: "Testosterone is made in the testes. The thyroid makes thyroxine, and the adrenal cortex makes glucocorticoids and mineralocorticoids.",
        },
      ],
    },
  ],
};
