import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_BM_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Hormones",
  title: "Hormones: Chemical Messengers of the Body",
  oneLineDefinition:
    "What hormones are, where they are made, their three chemical types, and the work of insulin and glucagon, thyroxine, the adrenal cortex hormones and the sex hormones.",
  whyItMatters:
    "2 questions, both from the 2024 papers: the role of hormones in our body (a 2-mark answer) and a short note on hormones (part of a 5-mark question). Both are answered by a definition followed by four or five hormones, each with the job it does.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcbm-hormones",
      name: "Hormones: types and roles",
      intuition:
        "Organs far apart in the body still have to work together. Hormones are the messages that make this possible: a gland releases a few molecules straight into the blood, the blood carries them everywhere, and only the organ that is meant to respond does. Most hormone work is about keeping things in balance, such as the amount of sugar in the blood.",
      definition:
        "- **Hormones** are molecules that act as **intercellular messengers**. They are produced by **endocrine glands** and poured **directly into the blood stream**, which carries them to the site of action.\n" +
        "- **Chemical nature:** some are **steroids** (estrogens and androgens); some are **polypeptides** (insulin, endorphins); some are **amino acid derivatives** (epinephrine, norepinephrine).\n" +
        "- **Main role:** they keep the **balance of biological activities** in the body.\n" +
        "- **Insulin** is released when the blood glucose level rises fast; **glucagon** tends to raise it. Together they keep the blood glucose level within a narrow range.\n" +
        "- **Epinephrine and norepinephrine** mediate the body's responses to external stimuli. **Growth hormones and sex hormones** play a role in growth and development.\n" +
        "- **Thyroxine** (thyroid gland) is an iodinated derivative of the amino acid tyrosine. Too little gives **hypothyroidism** (lethargy and obesity); too much gives hyperthyroidism. Low iodine in the diet can cause hypothyroidism and enlargement of the thyroid gland, which iodised salt prevents.\n" +
        "- **Adrenal cortex:** **glucocorticoids** control carbohydrate metabolism, modulate inflammatory reactions and act in reactions to stress; **mineralocorticoids** control the excretion of water and salt by the kidney. Poor working of the adrenal cortex can cause **Addison's disease**.\n" +
        "- **Sex hormones** (from the gonads): **testosterone**, the main male sex hormone, for secondary male characteristics; **estradiol**, the main female sex hormone, for secondary female characteristics and the control of the menstrual cycle; **progesterone** prepares the uterus for implantation of the fertilised egg.",
      table: {
        columns: ["Hormone", "Gland or type", "Role in the body"],
        rows: [
          {
            cells: ["Insulin", "Polypeptide", "Lowers a rising blood glucose level"],
            noteAmber: "2024 asked for a short note on hormones as one part of a 5-mark question.",
            pyqExampleId: "f62e0a38-f1f4-49c7-ac56-c079efb84bf2",
          },
          { cells: ["Glucagon", "Works against insulin", "Raises the blood glucose level"] },
          { cells: ["Thyroxine", "Thyroid gland; iodinated tyrosine derivative", "Low level causes hypothyroidism"] },
          { cells: ["Epinephrine, norepinephrine", "Amino acid derivatives", "Responses to external stimuli"] },
          { cells: ["Glucocorticoids", "Adrenal cortex; steroids", "Carbohydrate metabolism, inflammation, stress"] },
          { cells: ["Mineralocorticoids", "Adrenal cortex; steroids", "Excretion of water and salt by the kidney"] },
          { cells: ["Testosterone, estradiol", "Gonads; steroids", "Secondary sex characteristics"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is common salt sold as iodised salt? Name the hormone and the gland involved.",
        steps: [
          "The thyroid gland makes thyroxine, an iodinated derivative of tyrosine, so it needs iodine.",
          "Too little iodine in the diet leads to hypothyroidism and enlargement of the thyroid gland.",
          "Sodium iodide added to table salt supplies the iodine.",
        ],
        answer: "To prevent hypothyroidism and an enlarged thyroid; thyroxine, made by the thyroid gland",
      },
      practiceSet: [
        { prompt: "Name the three chemical types of hormones with one example each.", answer: "Steroids (estrogens), polypeptides (insulin), amino acid derivatives (epinephrine)" },
        { prompt: "What do mineralocorticoids control?", answer: "The excretion of water and salt by the kidney" },
        { prompt: "Which hormone tends to raise the blood glucose level?", answer: "Glucagon" },
      ],
      pyqExampleId: "9ad54370-a94d-4290-96bb-b8fbca813ef5",
      traps: [
        {
          title: "Hormones go into the blood, not into ducts",
          body: "Endocrine glands pour hormones directly into the blood stream. Writing that they travel through ducts mixes them up with digestive juices.",
        },
        {
          title: "\"Role of hormones\" needs named examples",
          body: "One line of definition is not enough. Name at least three hormones and say what each does, such as insulin and glucagon keeping blood glucose in balance.",
        },
      ],
    },
  ],
};
