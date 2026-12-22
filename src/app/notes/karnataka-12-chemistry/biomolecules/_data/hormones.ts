import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_BM_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Hormones",
  title: "Hormones: Blood Sugar Control, the Adrenal Cortex and the Gonads",
  oneLineDefinition:
    "Hormones are intercellular messengers that endocrine glands pour into the blood; insulin and glucagon hold blood glucose steady, and the steroid hormones of the adrenal cortex and the gonads control metabolism, salt and water balance and sexual development.",
  whyItMatters:
    "2 questions: a 2-mark answer from 2024 naming the two hormones that regulate blood glucose, and a 2025 fill in the blank on the metabolism glucocorticoids control. The 2026 Exam 1 paper also asked, as the last part of its 5-mark question, the hormone that mediates responses to external stimuli (filed on the Carbohydrates page).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacbm-sugar-hormones",
      name: "Hormones as messengers, and insulin and glucagon",
      intuition:
        "Blood glucose is kept like the water in a tank with two taps. When the level rises fast, insulin opens the outlet and brings it down; when it falls, glucagon opens the inlet and raises it. Between them the level stays within a narrow band.",
      definition:
        "- **Hormones** are molecules that act as **intercellular messengers**. Endocrine glands make them and pour them **directly into the blood stream**, which carries them to the site of action.\n" +
        "- **Chemical nature:** steroids (estrogens, androgens), polypeptides (insulin, endorphins) and amino acid derivatives (epinephrine, norepinephrine).\n" +
        "- **Insulin** is released when blood glucose rises fast and lowers it. **Glucagon** raises the glucose level. The two together keep blood glucose within narrow limits.\n" +
        "- **Thyroxine**, made in the thyroid gland, is an iodinated derivative of the amino acid **tyrosine**. Too little causes **hypothyroidism** (lethargy, obesity); too much causes hyperthyroidism. A diet low in iodine enlarges the thyroid, so sodium iodide is added to table salt (iodised salt).",
      table: {
        columns: ["Chemical type", "Examples"],
        rows: [
          { cells: ["Steroids", "Estrogens, androgens"] },
          { cells: ["Polypeptides", "Insulin, endorphins"] },
          { cells: ["Amino acid derivatives", "Epinephrine, norepinephrine, thyroxine"] },
        ],
      },
      selfCheckExample: {
        prompt: "Classify estrogen, endorphin and norepinephrine by their chemical nature.",
        steps: [
          "Estrogens are sex hormones made by the ovaries: they are steroids.",
          "Endorphins are chains of amino acids: they are polypeptides, like insulin.",
          "Norepinephrine is built from a single amino acid: it is an amino acid derivative, like epinephrine.",
        ],
        answer: "Estrogen: steroid. Endorphin: polypeptide. Norepinephrine: amino acid derivative.",
      },
      practiceSet: [
        { prompt: "From which amino acid is thyroxine derived?", answer: "Tyrosine" },
        { prompt: "What condition does an abnormally low level of thyroxine cause?", answer: "Hypothyroidism (lethargy and obesity)" },
        { prompt: "Why is sodium iodide added to table salt?", answer: "To prevent hypothyroidism and enlargement of the thyroid caused by too little iodine" },
      ],
      pyqExampleId: "0553b154-ffc4-4cbf-96cb-47b36dd4d9e9",
      traps: [
        {
          title: "Insulin raising blood sugar",
          body: "Insulin LOWERS blood glucose and glucagon RAISES it. Name both and say which way each acts, for the full 2 marks.",
        },
        {
          title: "Calling a hormone an enzyme",
          body: "Hormones carry a message from a gland to distant cells through the blood. Enzymes catalyse reactions. Insulin is a hormone, not an enzyme.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacbm-steroid-glands",
      name: "Hormones of the adrenal cortex and the gonads, and epinephrine",
      intuition:
        "Steroid hormones come from two places. The adrenal cortex manages the body's housekeeping: sugar, inflammation, stress, salt and water. The gonads shape the body as a boy or girl grows up. Epinephrine, an amino acid derivative and not a steroid, is the alarm bell for outside danger.",
      definition:
        "- **Steroid hormones** are made by the **adrenal cortex** and the **gonads** (testes in males, ovaries in females).\n" +
        "- **Glucocorticoids** (adrenal cortex) **control carbohydrate metabolism**, modulate inflammatory reactions and act in reactions to stress.\n" +
        "- **Mineralocorticoids** (adrenal cortex) control how much water and salt the kidney excretes.\n" +
        "- If the adrenal cortex fails, **Addison's disease** may follow: low blood sugar (hypoglycaemia), weakness and a greater susceptibility to stress. It is fatal unless treated.\n" +
        "- **Testosterone**, the major male sex hormone, develops the deep voice, facial hair and body build. **Estradiol**, the main female sex hormone, develops the female characters and helps control the menstrual cycle; **progesterone** prepares the uterus for the fertilised egg.\n" +
        "- **Epinephrine and norepinephrine** mediate the body's responses to external stimuli.",
      table: {
        columns: ["Hormone", "Gland", "Job"],
        rows: [
          { cells: ["Glucocorticoids", "Adrenal cortex", "Carbohydrate metabolism, inflammation, stress"] },
          { cells: ["Mineralocorticoids", "Adrenal cortex", "Excretion of water and salt by the kidney"] },
          { cells: ["Testosterone", "Testes", "Male characters: deep voice, facial hair, build"] },
          { cells: ["Estradiol", "Ovaries", "Female characters, menstrual cycle"] },
          { cells: ["Progesterone", "Ovaries", "Prepares the uterus for the fertilised egg"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which hormones control the excretion of water and salt by the kidney, and which disease can follow if the gland making them fails?",
        steps: [
          "Water and salt excretion is the job of the mineralocorticoids.",
          "They are made in the adrenal cortex, the same gland that makes the glucocorticoids.",
          "Failure of the adrenal cortex can cause Addison's disease.",
        ],
        answer: "Mineralocorticoids, from the adrenal cortex; its failure can cause Addison's disease.",
      },
      practiceSet: [
        { prompt: "Name the main female sex hormone.", answer: "Estradiol" },
        { prompt: "Which hormone develops the deep voice and facial hair in males?", answer: "Testosterone" },
        { prompt: "Which hormones mediate the body's responses to external stimuli?", answer: "Epinephrine and norepinephrine" },
      ],
      pyqExampleId: "36c7f0ee-ac9d-4564-9d99-932a73f12e3c",
      traps: [
        {
          title: "Glucocorticoids and salt balance swapped",
          body: "Glucocorticoids control carbohydrate metabolism; mineralocorticoids control water and salt. The blank 'glucocorticoids control the ___ metabolism' wants carbohydrate.",
        },
        {
          title: "Testosterone placed in the adrenal cortex",
          body: "Testosterone is made in the testes. The adrenal cortex makes the glucocorticoids and mineralocorticoids.",
        },
      ],
    },
  ],
};
