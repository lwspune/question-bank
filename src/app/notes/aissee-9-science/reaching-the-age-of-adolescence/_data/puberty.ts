import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_AD_PUBERTY_NOTE: SubtopicNote = {
  subtopicName: "Puberty and Hormones",
  title: "Puberty and Hormones",
  oneLineDefinition:
    "Adolescence brings the body changes of puberty, controlled by hormones that endocrine glands release into the blood; the father's sperm decides a baby's sex, and HIV spreads only through body fluids.",
  whyItMatters:
    "All nine questions of the chapter are on this page: 6 EASY, 2 MODERATE and 1 HARD. Four ask about the changes at puberty (height, acne, menarche and menstruation), three about hormones and their glands (a mismatched pair, what hormones are, and adrenalin), and two about sex chromosomes and how HIV spreads.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9adpu-changes",
      name: "Changes at puberty",
      intuition:
        "Between about 11 and 19 years of age the body changes faster than at any time since babyhood. You grow taller, the voice may crack, pimples appear, and the body becomes able to reproduce. These years are adolescence, and the changes that make the body able to reproduce are puberty.",
      definition:
        "- **Adolescence:** the years from about **11 to 19**, the teenage years. **Puberty** is the set of changes that make the body able to reproduce.\n" +
        "- **Height** increases suddenly. How tall a person grows depends on **genes inherited from both parents**, and on eating the **right kind of food**.\n" +
        "- **Sweat glands and sebaceous (oil) glands** become more active, so many young people get **acne and pimples**.\n" +
        "- Boys' voices become deeper as the **voice box (larynx)** grows; it shows as the **Adam's apple**.\n" +
        "- **Menstruation:** if the egg is not fertilised, the egg and the thickened lining of the uterus are shed with blood, about once every 28 to 30 days.\n" +
        "- **Menarche** is the **first** menstrual flow at puberty. **Menopause** is when menstruation stops, around 45 to 50 years.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Adolescence", "the teenage years, about 11 to 19"] },
          { cells: ["Puberty", "changes that make the body able to reproduce"] },
          { cells: ["Menstruation", "monthly shedding of the egg and the uterus lining"] },
          { cells: ["Menarche", "the first menstrual flow"] },
          { cells: ["Menopause", "the stopping of menstruation, around 45 to 50"] },
          { cells: ["Adam's apple", "the grown voice box seen in boys' throats"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the stopping of menstruation in a woman, around 45 to 50 years of age, called?",
        steps: ["The first flow is menarche; the stopping of the flow is menopause."],
        answer: "Menopause",
      },
      practiceSet: [
        { prompt: "What is the first menstrual flow at puberty called?", answer: "Menarche" },
        { prompt: "Which two kinds of skin glands become more active at puberty, causing acne?", answer: "Sweat glands and sebaceous (oil) glands" },
        { prompt: "On what two things does a person's height at puberty depend?", answer: "Genes from both parents and the right kind of food" },
        { prompt: "What is the grown voice box in a boy's throat called?", answer: "The Adam's apple" },
      ],
      pyqExampleId: "75f0bb56-2db9-458d-addd-d609af7dcfd7",
      traps: [
        {
          title: "Menarche, menstruation, menopause",
          body: "Menarche is the first flow, menstruation is the monthly flow, and menopause is when it stops.",
        },
        {
          title: "Genes come from both parents",
          body: "Height depends on genes from both the mother and the father, together with good food. Exercise alone does not decide it.",
        },
        {
          title: "Sweat and oil glands, not salivary glands",
          body: "Acne comes from the skin's sweat and sebaceous glands. Salivary glands are in the mouth.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9adpu-hormones",
      name: "Hormones and their glands",
      intuition:
        "Your heart pounds before a big race even though you have not started running. A chemical messenger has been poured into your blood and has told the heart to get ready. Such messengers are hormones, and the glands that make them have no ducts: they pour the hormone straight into the blood.",
      definition:
        "- **Hormones** are **chemical substances**. **Endocrine glands** (ductless glands) release them **straight into the blood**, which carries them to a target site.\n" +
        "- **Testosterone** (from the testes) and **oestrogen** (from the ovaries) bring the changes of puberty. The **pituitary** gland controls these glands.\n" +
        "- **Adrenalin** from the **adrenal glands** helps the body cope with **stress, anger, fear or worry**: the heart beats faster and breathing quickens.\n" +
        "- **Thyroxine** from the **thyroid**: too little iodine in food causes **goitre**.\n" +
        "- **Insulin** from the **pancreas**: too little causes **diabetes**.",
      table: {
        columns: ["Gland", "Hormone", "Job"],
        rows: [
          { cells: ["Testes", "testosterone", "male changes at puberty"] },
          { cells: ["Ovaries", "oestrogen", "female changes at puberty"] },
          { cells: ["Adrenal glands", "adrenalin, corticosteroids", "adrenalin: copes with stress, anger, fear"] },
          { cells: ["Thyroid", "thyroxine, calcitonin", "thyroxine: needs iodine; lack causes goitre"] },
          { cells: ["Pancreas", "insulin", "controls sugar in the blood; lack causes diabetes"] },
          { cells: ["Pituitary", "growth hormone", "controls growth and the other glands"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which gland makes insulin?",
        steps: ["Insulin, which controls blood sugar, comes from the pancreas."],
        answer: "The pancreas",
      },
      practiceSet: [
        { prompt: "Where do endocrine glands release their hormones?", answer: "Straight into the blood" },
        { prompt: "Which hormone is made by the ovaries?", answer: "Oestrogen" },
        { prompt: "Which gland makes thyroxine?", answer: "The thyroid" },
        { prompt: "Which gland controls the testes and the ovaries?", answer: "The pituitary" },
      ],
      pyqExampleId: "78e52911-2a8b-4c64-989b-45a1151453d7",
      traps: [
        {
          title: "Calcitonin is a thyroid hormone",
          body: "The pancreas makes insulin. Calcitonin comes from the thyroid, so pancreas with calcitonin is a wrong pair.",
        },
        {
          title: "Hormones are chemicals",
          body: "Hormones are chemical substances carried by the blood. They are not nerves or electrical signals.",
        },
        {
          title: "Adrenalin, not thyroxine, for stress",
          body: "The hormone that prepares the body when one is angry, scared or worried is adrenalin from the adrenal glands.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9adpu-sex",
      name: "Sex chromosomes and HIV",
      intuition:
        "Every egg a mother makes carries an X chromosome. A father's sperm carries either an X or a Y. So it is the sperm that decides: X with X makes a girl, X with Y makes a boy. Separately, a teenager must know how HIV spreads, and how it does not.",
      definition:
        "- Humans have **23 pairs** of chromosomes. One pair are the **sex chromosomes**.\n" +
        "- **Females are XX** and **males are XY**. This XX and XY system is found in **mammals**, not in all animals (in birds it is different, and in some reptiles the egg's temperature decides).\n" +
        "- The egg always carries an **X**. The sperm carries **X or Y**, so the **father's sperm decides** the sex of the baby.\n" +
        "- **HIV** causes **AIDS**. It passes through **body fluids**: sexual contact, **shared syringes**, and from an infected mother to her baby, including through her **milk**.\n" +
        "- HIV does **not** spread by **shaking hands**, hugging, or sharing food or a room.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Female sex chromosomes", "XX"] },
          { cells: ["Male sex chromosomes", "XY"] },
          { cells: ["Decides the baby's sex", "the father's sperm (X or Y)"] },
          { cells: ["HIV spreads by", "sexual contact, shared syringes, infected mother's milk"] },
          { cells: ["HIV does not spread by", "shaking hands, hugging, sharing food"] },
        ],
      },
      selfCheckExample: {
        prompt: "A sperm carrying a Y chromosome fertilises an egg. Will the baby be a boy or a girl?",
        steps: ["The egg gives X and the sperm gives Y, so the zygote is XY."],
        answer: "A boy",
      },
      practiceSet: [
        { prompt: "What are the sex chromosomes of a human female?", answer: "XX" },
        { prompt: "Whose cell decides the sex of a baby: the mother's egg or the father's sperm?", answer: "The father's sperm" },
        { prompt: "Name one way in which HIV passes from one person to another.", answer: "Shared syringes (or sexual contact, or an infected mother's milk)" },
        { prompt: "Does HIV spread by hugging an infected person?", answer: "No" },
      ],
      pyqExampleId: "92880e63-d15f-469d-a8b9-7ef7b54c2464",
      traps: [
        {
          title: "XY is not true of all animals",
          body: "Males XY and females XX is the rule in mammals. Birds and some reptiles decide sex in other ways, so it is not true of all animals or all vertebrates.",
        },
        {
          title: "The mother does not decide the sex",
          body: "Every egg carries X. Whether the baby is XX or XY depends on the sperm.",
        },
        {
          title: "Casual touch is safe",
          body: "HIV needs body fluids such as blood or milk to pass on. Shaking hands with an infected person does not pass it.",
        },
      ],
    },
  ],
};
