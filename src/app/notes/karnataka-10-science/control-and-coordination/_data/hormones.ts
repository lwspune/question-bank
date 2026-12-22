import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CO_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Hormones in Animals",
  title: "Endocrine Glands, Their Hormones and Adrenaline",
  oneLineDefinition:
    "Endocrine glands pour hormones straight into the blood: insulin from the pancreas controls blood sugar, thyroxin from the thyroid controls metabolism, and adrenaline from the adrenal glands readies the body for an emergency.",
  whyItMatters:
    "4 questions. 2024 asked the hormones that regulate blood sugar, the menstrual cycle, the body's response to a sudden situation and metabolism (with two plant tropisms). In 2025 the paper asked how the body responds to adrenaline, and an MCQ analogy linked a swollen neck to too little thyroxin. 2026 asked the glands and functions of insulin and thyroxin.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsco-endocrine-glands",
      name: "Glands, hormones and their functions",
      intuition:
        "Nerves are like phone calls to one person; hormones are like a public announcement. A hormone goes into the blood and reaches every part, but only its target organs respond.",
      definition:
        "- **Hormones** are chemical messengers made by **endocrine glands**, which release them **directly into the blood**. Together these glands form the endocrine system, a second way of control besides the nerves.\n" +
        "- Each hormone is needed in the right amount. The amount is kept right by **feedback**: when blood sugar rises, the pancreas makes more insulin; as the sugar falls, it makes less.\n" +
        "- For a \"name the gland and the function\" answer, write three things for each hormone: the hormone, its gland and one function.",
      table: {
        columns: ["Hormone", "Gland", "Function"],
        rows: [
          {
            cells: ["Insulin", "Pancreas", "Regulates the sugar level in the blood"],
            noteAmber: "Asked in 2024 and 2026.",
          },
          {
            cells: ["Thyroxin", "Thyroid gland", "Regulates carbohydrate, protein and fat metabolism for balanced growth"],
            noteAmber: "Asked in 2024 and 2026.",
          },
          { cells: ["Growth hormone", "Pituitary gland", "Regulates growth and development of the body"] },
          {
            cells: ["Adrenaline", "Adrenal glands", "Prepares the body to face a sudden or scary situation"],
            noteAmber: "Board 2024 asked the hormone that prepares the body to face a situation.",
          },
          { cells: ["Testosterone", "Testes", "Causes the changes of puberty in males"] },
          {
            cells: ["Oestrogen", "Ovaries", "Causes the changes of puberty in females; with progesterone it regulates the menstrual cycle"],
            noteAmber: "Board 2024 asked the hormones that regulate the menstrual cycle.",
          },
          { cells: ["Releasing hormones", "Hypothalamus", "Make the pituitary release its hormones"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the gland that secretes growth hormone.", answer: "The pituitary gland" },
        { prompt: "Which hormone causes the changes of puberty in boys?", answer: "Testosterone" },
        { prompt: "Where do endocrine glands release their hormones?", answer: "Directly into the blood" },
      ],
      pyqExampleId: "39ba8906-308e-45bd-8124-303b3bffb16d",
      traps: [
        {
          title: "Insulin said to come from the liver",
          body: "Insulin is made by the pancreas. Write the gland's exact name for the mark.",
        },
        {
          title: "Thyroxin's job left vague",
          body: "Do not stop at \"growth\". Thyroxin regulates the metabolism of carbohydrates, proteins and fats.",
        },
        {
          title: "Gland named without its hormone, or the reverse",
          body: "When both are asked, give the gland and its function together for each hormone. Half an answer earns half the marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsco-adrenaline",
      name: "Adrenaline and the body's emergency response",
      intuition:
        "A squirrel that sees danger must either fight or run, and both need a lot of energy at once. Adrenaline gets the whole body ready for either in a few seconds.",
      definition:
        "- In fear or an emergency the **adrenal glands** release **adrenaline directly into the blood**.\n" +
        "- Its target organs include the **heart**: the heart beats faster and sends **more oxygen to the muscles**.\n" +
        "- The muscles around the small arteries of the **digestive system and skin contract**, so less blood goes there and more is sent to the **skeletal muscles**.\n" +
        "- The **breathing rate increases**, because the diaphragm and rib muscles contract faster.\n" +
        "- Together these responses make the body ready to deal with the situation. Write each effect on its own line, after naming the gland.",
      authoredExample: {
        prompt: "A student's heart pounds and she breathes fast when a dog suddenly chases her. Explain why.",
        steps: [
          "Fear makes her adrenal glands secrete adrenaline straight into the blood.",
          "Adrenaline reaches the heart, which beats faster and sends more oxygen to the muscles.",
          "The breathing rate rises, as the diaphragm and rib muscles contract faster.",
          "Blood is moved away from the digestive system and skin to the leg and arm muscles, so she can run.",
        ],
        answer: "Adrenaline from the adrenal glands speeds up the heart and breathing and sends blood to the muscles",
      },
      selfCheckExample: {
        prompt: "Why may a person's skin look pale during a sudden fright?",
        steps: [
          "Fright releases adrenaline into the blood.",
          "Muscles around the small arteries of the skin contract.",
          "Less blood flows to the skin, and more goes to the skeletal muscles.",
        ],
        answer: "Adrenaline cuts the blood supply to the skin and sends it to the muscles",
      },
      practiceSet: [
        { prompt: "Name the glands that secrete adrenaline.", answer: "The adrenal glands" },
        { prompt: "How does adrenaline reach the heart?", answer: "It is secreted directly into the blood, which carries it to the heart" },
        { prompt: "What happens to the breathing rate when adrenaline is released?", answer: "It increases" },
      ],
      pyqExampleId: "420d4ba4-3ffb-4970-93ed-531bbf9f3e80",
      traps: [
        {
          title: "Blood sent to the stomach",
          body: "Adrenaline reduces the blood to the digestive system and skin. The blood goes to the skeletal muscles.",
        },
        {
          title: "Adrenaline said to travel along nerves",
          body: "Adrenaline is a hormone. It goes into the blood and reaches its target organs through the blood.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsco-hormone-disorders",
      name: "Too little of a hormone: goitre, diabetes and dwarfism",
      intuition:
        "A hormone in the wrong amount shows up as a clear sign in the body. Board analogies pair each sign with its cause, so learn them in pairs.",
      definition:
        "- **Iodine** is needed by the thyroid gland to make thyroxin. A lack of iodine in the diet can cause **goitre**, whose sign is a **swollen neck**. Iodised salt prevents it.\n" +
        "- Too little **insulin** lets the blood sugar level rise: this is **diabetes**. Patients take less sugar and may need insulin injections.\n" +
        "- Too little **growth hormone** in childhood leads to **dwarfism**.\n" +
        "- In an analogy, keep the same kind of link on both sides: a sign on the left goes with the cause of a sign on the right.",
      table: {
        columns: ["Problem", "Sign", "Cause"],
        rows: [
          {
            cells: ["Goitre", "Swollen neck", "Too little thyroxin, often from lack of iodine in the diet"],
            noteAmber: "Board 2025 asked this pair as an analogy.",
          },
          { cells: ["Diabetes", "High sugar level in the blood", "Too little insulin from the pancreas"] },
          { cells: ["Dwarfism", "Very short height", "Too little growth hormone in childhood"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is iodised salt advised in our diet?", answer: "Iodine is needed by the thyroid to make thyroxin; its lack can cause goitre." },
        { prompt: "A child grows very little because a hormone is short in childhood. Name the hormone.", answer: "Growth hormone" },
      ],
      pyqExampleId: "adf175a0-f856-4058-a193-39907432015e",
      traps: [
        {
          title: "Goitre blamed on too much iodine",
          body: "Goitre comes from too little thyroxin, usually because of too little iodine, not too much.",
        },
        {
          title: "Diabetes linked to extra insulin",
          body: "Blood sugar rises when insulin is too little. More insulin lowers the sugar level.",
        },
      ],
    },
  ],
};
