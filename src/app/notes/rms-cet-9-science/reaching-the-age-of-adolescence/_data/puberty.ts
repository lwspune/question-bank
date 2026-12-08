import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_AD_PUBERTY_NOTE: SubtopicNote = {
  subtopicName: "Adolescence, Hormones and Sex Determination",
  title: "Adolescence, Hormones and Sex Determination",
  oneLineDefinition:
    "Adolescence is the stretch of years, about 11 to 19, when the body becomes able to reproduce; hormones from the endocrine glands drive these changes, and a baby's sex is set by the chromosome in the father's sperm.",
  whyItMatters:
    "All 11 questions of the chapter are on this page: five on glands and hormones (insulin, thyroxine and iodine, exocrine and dual-purpose glands), three on changes at puberty and the menstrual cycle, and three on chromosomes and how sex is decided.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9adpu-hormones",
      name: "Glands and hormones",
      intuition:
        "Some glands send their juice down a tube to where it is used, like saliva into the mouth: these are exocrine glands. Others have no tube and pour chemical messengers, hormones, straight into the blood, which carries them all over the body: these are endocrine glands.",
      definition:
        "- **Exocrine glands** have ducts: salivary, sweat, tear glands.\n" +
        "- **Endocrine glands** are ductless and release **hormones** into the blood.\n" +
        "- **Dual-purpose glands** do both jobs: the **pancreas** (digestive juice + insulin), **testes** (sperm + testosterone) and **ovaries** (eggs + oestrogen).\n" +
        "- The **pituitary** controls many other glands; the thyroid needs **iodine** to make thyroxine, and too little causes **goitre**.",
      table: {
        columns: ["Gland", "Hormone", "Job"],
        rows: [
          { cells: ["Pituitary", "Growth hormone and others", "Growth; controls other glands"] },
          { cells: ["Thyroid", "Thyroxine (needs iodine)", "Body's rate of working; tadpole to frog"] },
          { cells: ["Pancreas", "Insulin", "Controls blood sugar"] },
          { cells: ["Adrenal", "Adrenaline", "Readies the body for stress or anger"] },
          { cells: ["Testes", "Testosterone", "Changes of puberty in boys"] },
          { cells: ["Ovaries", "Oestrogen", "Changes of puberty in girls"] },
        ],
      },
      selfCheckExample: {
        prompt: "A person's body makes too little insulin. Which gland is not working well?",
        steps: ["Read the insulin row."],
        answer: "The pancreas",
      },
      practiceSet: [
        { prompt: "Which gland is ductless: sweat gland or adrenal gland?", answer: "Adrenal gland" },
        { prompt: "Which mineral prevents goitre?", answer: "Iodine" },
        { prompt: "Which hormone helps a tadpole become a frog?", answer: "Thyroxine" },
        { prompt: "Which hormone prepares the body to face danger?", answer: "Adrenaline" },
      ],
      pyqExampleId: "2aba92a1-c109-42a2-b75c-af3208cafda5",
      traps: [
        {
          title: "Calling the thyroid exocrine",
          body: "The thyroid has no duct; it sends thyroxine into the blood. Ducts belong to exocrine glands such as sweat and tear glands.",
        },
        {
          title: "Forgetting the gland that only makes hormones",
          body: "The adrenal and the thyroid make hormones only. A gland is dual-purpose only when it also makes something other than a hormone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9adpu-puberty",
      name: "Changes at puberty",
      intuition:
        "Puberty is when the body becomes able to reproduce. Hormones start it and each change follows in a set order, a little differently for boys and girls, at ages that vary from child to child.",
      definition:
        "- **Adolescence**: about ages 11 to 19. **Puberty**: the changes that make reproduction possible.\n" +
        "- Changes: a growth spurt, a deeper voice in boys (larger voice box, the **Adam's apple**), broader shoulders in boys and a wider pelvis in girls, more active sweat and oil glands (pimples).\n" +
        "- In girls, the **first menstrual flow** is **menarche**; menstruation stops for good at **menopause** (about 45 to 50).\n" +
        "- If an egg is **not fertilised**, it is shed with the thickened lining of the uterus and its blood: this is **menstruation**, about once every 28 to 30 days.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Menarche", "The first menstrual flow"] },
          { cells: ["Menstruation", "Monthly shedding of an unfertilised egg and the uterus lining"] },
          { cells: ["Menopause", "Menstruation stops for good"] },
          { cells: ["Adam's apple", "The enlarged voice box in boys"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the stopping of menstruation for good called?",
        steps: ["Read the table."],
        answer: "Menopause",
      },
      practiceSet: [
        { prompt: "At about what ages is a person an adolescent?", answer: "About 11 to 19" },
        { prompt: "What makes the voice of boys deeper at puberty?", answer: "A larger voice box (Adam's apple)" },
        { prompt: "Why do many teenagers get pimples?", answer: "Sweat and oil glands become more active" },
        { prompt: "About how often does menstruation happen?", answer: "About once every 28 to 30 days" },
      ],
      pyqExampleId: "7889f846-3a37-4662-a88c-d332e80bb99a",
      traps: [
        {
          title: "Menarche and menopause",
          body: "MenARCHE is the start (think 'arch', the beginning of a bridge); menoPAUSE is when it stops.",
        },
        {
          title: "Thinking a fertilised egg is shed",
          body: "Menstruation happens when the egg is NOT fertilised. A fertilised egg stays in the uterus and grows.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9adpu-sex",
      name: "Chromosomes and sex determination",
      intuition:
        "Every body cell has 23 pairs of chromosomes; one pair decides sex. A mother can pass on only an X. A father passes on either an X or a Y, so the sperm that reaches the egg decides whether the baby is a girl or a boy.",
      definition:
        "- Human body cells: **46 chromosomes = 23 pairs**: **22 pairs of autosomes** and **1 pair of sex chromosomes**.\n" +
        "- Female: **XX**. Male: **XY**.\n" +
        "- An egg or a sperm carries **half**: 22 single autosomes + one sex chromosome.\n" +
        "- Every **egg** carries **X**. A **sperm** carries **X or Y**.\n" +
        "- Egg X + sperm X → **XX, girl**; egg X + sperm Y → **XY, boy**.",
      table: {
        columns: ["Egg", "Sperm", "Child"],
        rows: [
          { cells: ["X", "X", "XX: girl"] },
          { cells: ["X", "Y", "XY: boy"] },
        ],
      },
      selfCheckExample: {
        prompt: "How many chromosomes does a human egg carry?",
        steps: ["Half of 46."],
        answer: "23",
      },
      practiceSet: [
        { prompt: "How many pairs of autosomes does a human body cell have?", answer: "22" },
        { prompt: "What sex chromosomes does a boy have?", answer: "XY" },
        { prompt: "Can an egg carry a Y chromosome?", answer: "No, every egg carries X" },
        { prompt: "A sperm with an X chromosome fertilises an egg. Boy or girl?", answer: "Girl (XX)" },
      ],
      pyqExampleId: "ef61dad3-87cb-4fb0-bd21-533012347dbf",
      traps: [
        {
          title: "46 pairs",
          body: "46 is the number of CHROMOSOMES; the number of PAIRS is 23.",
        },
        {
          title: "Pairs in a sperm",
          body: "A sperm or an egg carries single chromosomes, not pairs: 22 autosomes and one sex chromosome.",
        },
      ],
    },
  ],
};
