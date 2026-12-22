import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CO_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Hormones in Animals",
  title: "Endocrine Glands, Sex Hormones and the Feedback Mechanism",
  oneLineDefinition:
    "Endocrine glands pour hormones straight into the blood, each gland with its own hormone and job, and a feedback mechanism decides how much hormone is released and when.",
  whyItMatters:
    "7 questions, at least one every year from 2023 to 2026. Three MCQs give a job and ask for the gland: growth in all organs (2024), metabolism for body growth (2025) and blood sugar (2026). The mechanism that regulates a hormone's action was asked twice, as a one-line answer (2023) and a blank (2025). Two written answers asked for the hormone of the ovaries (2023) and of the testes (2024), each with two functions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsco-gland-hormone-job",
      name: "Endocrine glands, their hormones and functions",
      intuition:
        "A hormone is like a message dropped into a river that flows past every house. The blood carries it everywhere, but only the cells that can read that message act on it.",
      definition:
        "- **Hormones** are chemical messengers made by **endocrine glands**. These glands release them **directly into the blood**, which carries them to the target organs.\n" +
        "- **Thyroxin** needs **iodine** to be made. Lack of iodine can cause **goitre**, a swollen neck, which is why iodised salt is advised.\n" +
        "- A lack of growth hormone in childhood leads to **dwarfism**.\n" +
        "- When insulin is not made in the right amount, the blood sugar level rises and causes **diabetes**.\n" +
        "- **Adrenaline** prepares the body for an emergency: the heart beats faster, breathing speeds up, and more blood goes to the skeletal muscles.",
      table: {
        columns: ["Endocrine gland", "Hormone", "Function"],
        rows: [
          { cells: ["Pituitary gland", "Growth hormone", "Stimulates growth in all organs"], pyqExampleId: "f162449c-db2c-4669-bb91-8b91d8d276b6", noteAmber: "Board 2024 MCQ." },
          { cells: ["Thyroid gland", "Thyroxin", "Regulates metabolism for body growth"], pyqExampleId: "bf187159-3c16-482e-9495-2e5cd0ff6b89", noteAmber: "Board 2025 MCQ." },
          { cells: ["Pancreas", "Insulin", "Regulates blood sugar level"] },
          { cells: ["Adrenal gland", "Adrenaline", "Prepares the body to deal with an emergency"] },
          { cells: ["Hypothalamus", "Releasing hormones", "Stimulates the pituitary gland to release hormones"] },
        ],
      },
      practiceSet: [
        { prompt: "Which mineral does the thyroid gland need to make thyroxin?", answer: "Iodine" },
        { prompt: "What happens to the heart beat when adrenaline is released into the blood?", answer: "The heart beats faster, so more oxygen reaches the muscles" },
        { prompt: "What does a lack of growth hormone in childhood lead to?", answer: "Dwarfism" },
      ],
      pyqExampleId: "27dc1949-bd8e-4b30-9031-4d6f52129ba7",
      traps: [
        {
          title: "Thymus picked for thyroid",
          body: "The options often carry both. Metabolism for body growth is the thyroid's job, through thyroxin. Learn the thyroid with thyroxin as one pair.",
        },
        {
          title: "Adrenal gland for blood sugar",
          body: "The pancreas controls blood sugar through insulin. The adrenal gland makes adrenaline for emergencies.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsco-puberty-hormones",
      name: "Hormones of the testes and the ovaries",
      intuition:
        "Around 10 to 12 years of age the body starts to change quickly. These changes of puberty are switched on by the sex hormones, made in the testes of boys and the ovaries of girls.",
      definition:
        "- The **testes** in males make **testosterone**. The **ovaries** in females make **oestrogen**.\n" +
        "- The changes of puberty are caused by testosterone in males and oestrogen in females.\n" +
        "- A \"name and two functions\" answer has three parts: the hormone's name, then two separate functions.",
      table: {
        columns: ["Gland", "Hormone", "Two functions"],
        rows: [
          { cells: ["Testes", "Testosterone", "Regulates the formation of sperms; brings the changes of puberty in boys, such as a deeper voice and facial hair"] },
          { cells: ["Ovaries", "Oestrogen", "Development of the female sex organs and the changes of puberty in girls; regulates the menstrual cycle"], pyqExampleId: "484121bf-5b21-4ba5-b89d-2306d2f155ec", noteAmber: "Board 2023 asked for the ovaries' hormone and two functions." },
        ],
      },
      practiceSet: [
        { prompt: "Which hormone causes the changes of puberty in girls?", answer: "Oestrogen, made by the ovaries" },
        { prompt: "Name the gland that makes testosterone.", answer: "The testes" },
        { prompt: "At about what age do the changes of puberty begin?", answer: "Around 10 to 12 years of age" },
      ],
      pyqExampleId: "abeef8d1-ab20-4a0d-8eb8-207b198ed9ca",
      traps: [
        {
          title: "Two functions that are really one",
          body: "\"Growth of a beard\" and \"growth of a moustache\" are the same function. Give two different ones: sperm formation and the changes of puberty.",
        },
        {
          title: "Oestrogen from the testes",
          body: "Testosterone comes from the testes and oestrogen from the ovaries. Swapping them loses both marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsco-feedback-loop",
      name: "The feedback mechanism",
      intuition:
        "A hormone must be released in just the right amount: too little or too much harms the body. So the body watches the effect of the hormone and uses that reading to turn the release up or down, like a tank that stops filling when the water reaches the top.",
      definition:
        "- The **timing and amount** of a hormone released are regulated by a **feedback mechanism**.\n" +
        "- **Example, blood sugar:** when the sugar level in blood rises, cells of the **pancreas** detect it and make more insulin. As the sugar level falls, insulin release is reduced.\n" +
        "- In a one-line answer or a blank, the word is **feedback**.",
      formula: {
        label: "Feedback for blood sugar",
        latex: "\\text{Sugar rises} \\rightarrow \\text{more insulin} \\rightarrow \\text{sugar falls} \\rightarrow \\text{less insulin}",
      },
      authoredExample: {
        prompt: "Explain with the example of insulin how a feedback mechanism keeps the blood sugar level in check.",
        steps: [
          "After a meal the sugar level in the blood rises.",
          "Cells of the pancreas detect the rise and make more insulin.",
          "Insulin brings the sugar level down.",
          "As the level falls, the pancreas reduces insulin release. The effect of the hormone itself controls how much is made.",
        ],
        answer: "Rising sugar makes the pancreas release more insulin; falling sugar reduces its release",
      },
      selfCheckExample: {
        prompt: "A person has not eaten for many hours and the blood sugar level is low. Will the pancreas release more insulin or less? Why?",
        steps: [
          "Insulin lowers blood sugar.",
          "The sugar is already low, so the feedback mechanism reduces insulin release.",
        ],
        answer: "Less insulin, because the sugar level has fallen",
      },
      practiceSet: [
        { prompt: "What two things about a hormone does the feedback mechanism regulate?", answer: "The timing and the amount of hormone released" },
        { prompt: "Which cells detect a rise in blood sugar?", answer: "Cells of the pancreas" },
        { prompt: "Why must hormones be released in precise amounts?", answer: "Too little or too much of a hormone has harmful effects on the body" },
      ],
      pyqExampleId: "1dd81fa3-2161-48e6-b000-b3bd48648661",
      traps: [
        {
          title: "Naming a gland instead of the mechanism",
          body: "\"Which mechanism regulates a hormone's action?\" wants the word feedback, not the pituitary or the hypothalamus.",
        },
        {
          title: "Insulin that only ever rises",
          body: "Feedback works both ways. More insulin when sugar is high, and less insulin when sugar is low.",
        },
      ],
    },
  ],
};
