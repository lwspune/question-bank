import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CO_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Hormones in Animals",
  title: "Hormones in Animals: Endocrine Glands and their Jobs",
  oneLineDefinition:
    "Hormones are chemical messengers poured straight into the blood by ductless endocrine glands: insulin from the pancreas controls blood sugar, adrenaline from the adrenals readies the body for danger, and testosterone and oestrogen bring the changes of puberty.",
  whyItMatters:
    "8 questions: six from 2024 and two from 2026, the most of any page. The 2024 paper asked what a hormone is (written) and, as MCQs, the gland for androgen, the hormone of the pancreas, the hormone that controls blood sugar, the gland that controls blood pressure and the hormones behind adolescence. 2026 asked what oestrogen is and the disease caused by too little insulin.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsco-endocrine",
      name: "Hormones and the endocrine glands that make them",
      intuition:
        "A nerve is like a phone call to one person: fast, but it reaches only the cell it is wired to. A hormone is like an announcement on the school loudspeaker: it goes everywhere through the blood, and only the cells it is meant for act on it.",
      definition:
        "- **Hormones** are **chemical messengers**. They are made in **small amounts** by **endocrine glands**.\n" +
        "- Endocrine glands are **ductless**: they pour their hormones **directly into the blood**, which carries them to the **target organs**.\n" +
        "- Hormones control **growth, development** and many body functions, more slowly than nerves but over the whole body.\n" +
        "- The **hypothalamus** in the brain sends **releasing hormones** to the **pituitary**, which then releases its own hormones, such as growth hormone.\n" +
        "- **Testes** make **testosterone** (an **androgen**, the male hormone); **ovaries** make **oestrogen** (estrogen, the female hormone).\n" +
        "- The **adrenal glands** make **adrenaline** (epinephrine) and noradrenaline (norepinephrine).",
      table: {
        columns: ["Gland", "Hormone", "Where it is"],
        rows: [
          { cells: ["Pituitary", "Growth hormone", "Base of the brain"] },
          { cells: ["Thyroid", "Thyroxin", "Neck"] },
          { cells: ["Pancreas", "Insulin", "Below the stomach"] },
          { cells: ["Adrenal", "Adrenaline", "Above each kidney"] },
          { cells: ["Testes", "Testosterone (androgen)", "Males"] },
          { cells: ["Ovaries", "Oestrogen", "Females"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are endocrine glands called ductless glands?", answer: "They have no ducts; their hormones go straight into the blood" },
        { prompt: "Which part of the brain sends releasing hormones to the pituitary?", answer: "The hypothalamus" },
        { prompt: "Which gland makes thyroxin?", answer: "The thyroid gland" },
      ],
      pyqExampleId: "11702d93-19af-4b1b-857b-a91486640d47",
      traps: [
        {
          title: "Androgen from the ovary",
          body: "Androgens such as testosterone are male hormones made by the testes. The ovaries make oestrogen.",
        },
        {
          title: "Epinephrine placed in the pancreas",
          body: "Epinephrine and norepinephrine are other names for adrenaline and noradrenaline, made by the adrenal glands. The pancreas makes insulin.",
        },
        {
          title: "A hormone defined without the gland",
          body: "A full answer says hormones are chemical messengers made by ductless (endocrine) glands, carried by the blood, acting on target organs, with one or two examples.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsco-hormone-jobs",
      name: "What each hormone does, and what goes wrong when it is short",
      intuition:
        "When you are scared, your heart races, you breathe fast and you feel ready to run. That is adrenaline at work. Each hormone has one main job like this, and each shortage has a disease you can name.",
      definition:
        "- **Insulin** (pancreas) **controls the blood sugar level**. If too little insulin is made, sugar in the blood rises: **diabetes**. Some patients are treated with insulin injections.\n" +
        "- **Adrenaline** (adrenal glands) prepares the body for **danger**: the heart beats faster to send more oxygen to the muscles, breathing speeds up, and blood is sent away from the gut and skin to the muscles. It also **raises blood pressure**.\n" +
        "- **Thyroxin** (thyroid) controls the use of **carbohydrates, proteins and fats**. It needs **iodine**; too little iodine causes **goitre**, a swollen neck. Iodised salt prevents it.\n" +
        "- **Growth hormone** (pituitary) controls **growth and development**. If it is short in childhood, the child stays very short: **dwarfism**.\n" +
        "- **Testosterone** in boys and **oestrogen** in girls cause the body changes of **puberty (adolescence)**.",
      table: {
        columns: ["Hormone", "Job", "Disorder if out of balance"],
        rows: [
          { cells: ["Insulin", "Controls blood sugar", "Diabetes (too little)"] },
          { cells: ["Thyroxin", "Use of carbohydrates, proteins and fats", "Goitre (iodine lacking)"] },
          { cells: ["Growth hormone", "Growth of the body", "Dwarfism (too little in childhood)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which gland makes the hormone that controls blood sugar?", answer: "The pancreas (insulin)" },
        { prompt: "Why is iodised salt advised in our diet?", answer: "The thyroid needs iodine to make thyroxin; too little iodine causes goitre" },
        { prompt: "Give two effects of adrenaline on the body.", answer: "Any two of: the heart beats faster, breathing gets faster, blood is sent to the muscles, blood pressure rises" },
      ],
      pyqExampleId: "3bc2488e-f61d-4bdd-9a15-663d4a5db20d",
      traps: [
        {
          title: "Goitre blamed on insulin",
          body: "Goitre comes from too little iodine for thyroxin. Too little insulin causes diabetes; too little growth hormone in childhood causes dwarfism.",
        },
        {
          title: "Only one sex hormone for adolescence",
          body: "Puberty changes come from testosterone in boys AND oestrogen in girls. When both appear as options, \"both\" is the answer.",
        },
        {
          title: "Thyroid chosen for blood pressure",
          body: "Among testis, thymus, thyroid and adrenal, it is the adrenal gland, through adrenaline, that raises blood pressure.",
        },
      ],
    },
  ],
};
