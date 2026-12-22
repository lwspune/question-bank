import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CO_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Hormones in Animals",
  title: "Endocrine Glands and Animal Hormones",
  oneLineDefinition:
    "Endocrine glands have no ducts and release hormones straight into the blood: the pituitary makes growth hormone, the thyroid thyroxin, the pancreas insulin, the adrenals adrenaline, and the testes and ovaries the sex hormones.",
  whyItMatters:
    "4 questions, from 2023 and 2025. Two blanks asked which organ makes testosterone (2023) and which gland makes growth hormone (2025). The written answers wanted three glands with their hormones (2023) and the jobs of growth hormone and insulin (2025). Learn the gland, the hormone and the job as one line.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsco-glands",
      name: "Endocrine glands and the hormones they make",
      intuition:
        "Nerves send a message only to the cells they are wired to. A hormone is poured into the blood and reaches every part of the body, but only the cells that can read it respond.",
      definition:
        "- **Hormones** are chemical messengers. They are made by **endocrine glands**.\n" +
        "- Endocrine glands have **no ducts**. They release their hormones **directly into the blood**, which carries them to the organs they act on.\n" +
        "- A hormone acts slowly compared with a nerve impulse, but it reaches cells all over the body.\n" +
        "- The **hypothalamus** in the brain releases hormones that tell the **pituitary** when to release its own hormones, such as growth hormone.\n" +
        "- The amount of each hormone is kept right by **feedback**: for example, when blood sugar rises, the pancreas releases more insulin, and when it falls, the release goes down.",
      table: {
        columns: ["Gland", "Where it is", "Hormone"],
        rows: [
          { cells: ["Pituitary", "At the base of the brain", "Growth hormone"] },
          { cells: ["Thyroid", "In the neck", "Thyroxin"] },
          { cells: ["Pancreas", "Below the stomach", "Insulin"] },
          { cells: ["Adrenal", "On top of each kidney", "Adrenaline"] },
          { cells: ["Testes", "In males", "Testosterone"] },
          { cells: ["Ovaries", "In females", "Oestrogen"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are endocrine glands also called ductless glands?", answer: "They have no ducts and pour their hormones straight into the blood" },
        { prompt: "Which gland makes thyroxin?", answer: "The thyroid gland" },
        { prompt: "Which hormone do the ovaries make?", answer: "Oestrogen" },
      ],
      pyqExampleId: "8d7e7c10-c70d-4e1e-b4c3-be8e38293618",
      traps: [
        {
          title: "A gland named without its hormone",
          body: "\"Name three glands and their hormones\" wants pairs: thyroid with thyroxin, pancreas with insulin, adrenal with adrenaline. A gland alone earns half.",
        },
        {
          title: "Testosterone from the ovaries",
          body: "Testosterone is made by the TESTES in males. The ovaries make oestrogen.",
        },
        {
          title: "Pituitary placed in the neck",
          body: "The pituitary sits at the base of the brain. The thyroid is the gland in the neck.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsco-hormone-effects",
      name: "What each animal hormone does",
      intuition:
        "Every hormone has one main job you can say in a few words. Learn the job with the hormone, and the disease that follows when the hormone is short.",
      definition:
        "- **Growth hormone** (pituitary) controls the **growth and development** of the body. Too little in childhood causes **dwarfism**.\n" +
        "- **Insulin** (pancreas) controls the **sugar level in the blood**. If too little insulin is made, blood sugar rises and the person has **diabetes**.\n" +
        "- **Thyroxin** (thyroid) controls the use of **carbohydrates, proteins and fats** in the body. Making it needs **iodine**; too little iodine can cause **goitre**, a swollen neck, which is why iodised salt is used.\n" +
        "- **Adrenaline** (adrenal glands) prepares the body for an **emergency**: the heart beats faster to send more oxygen to the muscles, breathing gets faster, and blood is moved away from digestion and the skin towards the muscles.\n" +
        "- **Testosterone** and **oestrogen** bring about the changes of puberty in boys and girls.",
      table: {
        columns: ["Hormone", "Its job", "When it is short"],
        rows: [
          { cells: ["Growth hormone", "Growth and development of the body", "Dwarfism in childhood"] },
          { cells: ["Insulin", "Keeps blood sugar in control", "Diabetes"] },
          { cells: ["Thyroxin", "Use of carbohydrates, proteins and fats", "Goitre (when iodine is lacking)"] },
        ],
        caption: "Adrenaline has no shortage disease to learn here: learn its emergency effects instead.",
      },
      practiceSet: [
        { prompt: "What is goitre, and what causes it?", answer: "A swelling of the neck caused by too little iodine, which the thyroid needs to make thyroxin" },
        { prompt: "Which mineral is needed to make thyroxin?", answer: "Iodine" },
        { prompt: "What happens to the heart when adrenaline is released?", answer: "It beats faster" },
      ],
      pyqExampleId: "a1e6e612-58c8-4d9e-a098-d3d686186659",
      traps: [
        {
          title: "Insulin raising blood sugar",
          body: "Insulin LOWERS the sugar level when it rises. Diabetes comes from too LITTLE insulin, not too much.",
        },
        {
          title: "Goitre blamed on iron",
          body: "Goitre comes from a lack of iodine, which the thyroid needs for thyroxin. Lack of iron is a different problem.",
        },
      ],
    },
  ],
};
