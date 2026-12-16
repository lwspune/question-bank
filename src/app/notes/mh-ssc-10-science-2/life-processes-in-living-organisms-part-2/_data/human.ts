import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L2_HUMAN_NOTE: SubtopicNote = {
  subtopicName: "Human Reproductive System",
  title: "Human Reproductive System, Sex Determination and the Menstrual Cycle",
  oneLineDefinition:
    "The testes make sperms and send them through a chain of ducts joined by three glands; the ovaries release one oocyte a month into the oviduct, where fertilization decides the sex of the child, and the menstrual cycle, run by four hormones, prepares the uterus for the embryo.",
  whyItMatters:
    "38 questions, twenty-five of them from board papers. The board asked the organs, ducts and glands of the male system (nine items, four of them in 2026 alone), the hormones and ovaries of the female system (2024), the sperm's length (2024 and 2026), why the mother is not responsible for a girl child (2025), the Y chromosome (2026), twins (2019) and a five-part question on the menstrual cycle figure in 2023.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l2-male",
      name: "The male reproductive system",
      intuition:
        "Think of it as a factory with a delivery line. The testes make the sperms, a chain of ducts carries them out, and three glands add the fluid they travel in. The sperms mature on the way.",
      definition:
        "- The male system has **testes, ducts and glands**. The testes lie in the **scrotum, outside the abdominal cavity**.\n" +
        "- Testes contain **seminiferous tubules**. Their **germinal epithelium divides by meiosis** to produce **sperms**, from puberty till death.\n" +
        "- Ducts in order: **rete testis, vas efferens, epididymis, vas deferens, ejaculatory duct, urinogenital duct**. Sperms mature as they pass along.\n" +
        "- **Seminal vesicles** pour their secretion into the **ejaculatory ducts**; the **prostate gland** and **Cowper's glands** pour theirs into the **urinogenital duct**.\n" +
        "- **Semen** = sperms + secretions of all these glands. It contains **fructose**, because sperms need a lot of energy. Semen is ejaculated through the penis.\n" +
        "- All organs are **paired** except the **urinogenital duct, prostate gland, penis and scrotum**.",
      table: {
        columns: ["Part", "Detail", "Job"],
        rows: [
          {
            cells: ["Testes", "A pair, in the scrotum", "Produce sperms by meiosis in the seminiferous tubules"],
            noteAmber: "Board 2024: sperms are formed in the testes.",
            pyqExampleId: "dc05851f-d2f5-4b7c-a6aa-6f1540513d58",
          },
          { cells: ["Epididymis", "A pair, each about 6 metres long", "Carries sperms on from the testis"] },
          {
            cells: ["Vas deferens", "A pair of ducts", "Carries sperms from the epididymis to the ejaculatory duct"],
            noteAmber: "Board 2026: one duct of the male system is the vas deferens.",
            pyqExampleId: "c2f98323-3b5e-4200-a861-7272ac02b892",
          },
          { cells: ["Seminal vesicles", "A pair of glands", "Secrete into the ejaculatory ducts"] },
          {
            cells: ["Prostate gland", "Single gland", "Secretes into the urinogenital duct"],
            noteAmber: "Board 2026: two glands of the male system are the prostate gland and the seminal vesicle.",
            pyqExampleId: "3148512b-e86a-474b-ac19-ce19f06d7d9c",
          },
          { cells: ["Cowper's glands", "A pair of glands", "Secrete into the urinogenital duct"] },
          { cells: ["Urinogenital duct and penis", "Single", "Semen passes out through the penis"] },
          {
            cells: ["Hormone of the testes", "Testosterone", "Asked by the board in 2020 and 2026; this chapter does not describe it"],
            pyqExampleId: "9730b9c2-6b85-4df8-8fd4-22d9dbc017f2",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Write, in order, the ducts a sperm passes through from the testis to the outside.",
        steps: [
          "Inside and beside the testis: rete testis, vas efferens, epididymis.",
          "Then the vas deferens carries it up to the ejaculatory duct.",
          "The ejaculatory duct opens into the urinogenital duct, which runs through the penis.",
        ],
        answer: "Rete testis, vas efferens, epididymis, vas deferens, ejaculatory duct, urinogenital duct",
      },
      practiceSet: [
        { prompt: "Where are the testes placed in the body?", answer: "In the scrotum, outside the abdominal cavity" },
        { prompt: "Into which duct do the seminal vesicles pour their secretion?", answer: "The ejaculatory duct" },
        { prompt: "Why does semen contain fructose?", answer: "Sperms need a large amount of energy" },
        { prompt: "Which part of the testis divides by meiosis to make sperms?", answer: "The germinal epithelium of the seminiferous tubules" },
      ],
      pyqExampleId: "1879c15f-454f-492c-9483-1e69195c315f",
      traps: [
        {
          title: "The vas deferens makes sperms",
          body: "Sperms are made only in the testes. The vas deferens and the ejaculatory duct only carry them (board 2025 MCQ).",
        },
        {
          title: "Glands sent to the wrong duct",
          body: "Seminal vesicles open into the ejaculatory ducts; the prostate gland and Cowper's glands open into the urinogenital duct.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l2-female",
      name: "The female reproductive system",
      intuition:
        "A girl is born with millions of immature oocytes already in her ovaries. From puberty one is released each month, caught by the funnel of the oviduct and swept towards the uterus.",
      definition:
        "- **All organs** of the female system are **in the abdominal cavity**: **a pair of ovaries, a pair of oviducts, a single uterus and a vagina**, and **a pair of Bartholin's glands**.\n" +
        "- Every month an ovum is released into the abdominal cavity, **alternately from each ovary**. The **free end of the oviduct is funnel-like** with an opening at its centre; the oocyte enters there and **cilia** on the inner surface push it towards the uterus.\n" +
        "- At birth a female foetus has **2 to 4 million immature oocytes**. One matures and is released each month from puberty to menopause, about **400** in all; the rest degenerate.\n" +
        "- **Menopause** is the stoppage of the female reproductive system, at about **45 to 50 years**, when its controlling hormones stop or become irregular.\n" +
        "- The ovary makes **estrogen** (the developing follicle) and **progesterone** (the corpus luteum).",
      table: {
        columns: ["Part", "Detail from the book"],
        rows: [
          {
            cells: ["Ovaries", "A pair; hold 2 to 4 million immature oocytes at birth"],
            noteAmber: "Board 2024: a female foetus has a pair of ovaries at birth.",
            pyqExampleId: "a97c7ae3-682b-4681-a8be-45aeffa80112",
          },
          { cells: ["Oviducts", "A pair; funnel-like free end; cilia push the oocyte towards the uterus"] },
          { cells: ["Uterus", "Single; the embryo is implanted in it"] },
          { cells: ["Vagina", "Single; leads from the uterus to the outside"] },
          { cells: ["Bartholin's glands", "A pair (the male system has a pair of Cowper's glands)"] },
          {
            cells: ["Hormones of the ovary", "Estrogen and progesterone"],
            noteAmber: "Board 2024: the female system secretes estrogen and progesterone.",
            pyqExampleId: "8f5191ae-c5dd-424b-8127-9d11998a6a54",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A newborn girl's ovaries hold 2 to 4 million immature oocytes. About how many are released in her lifetime, and what happens to the rest?",
        steps: [
          "One oocyte is released each month from puberty to menopause.",
          "That comes to only about 400 oocytes.",
        ],
        answer: "About 400 are released; the remaining oocytes degenerate",
      },
      practiceSet: [
        { prompt: "What pushes the oocyte along the oviduct towards the uterus?", answer: "Cilia on the inner surface of the oviduct" },
        { prompt: "Find the odd one out: ovary, oviduct, Cowper's gland, uterus.", answer: "Cowper's gland (it belongs to the male system)" },
        { prompt: "Which hormone does the developing follicle secrete?", answer: "Estrogen" },
        { prompt: "What is menopause?", answer: "The stoppage of functioning of the female reproductive system" },
      ],
      pyqExampleId: "d9f41a8f-3df4-4a95-bdbb-81577ec9457a",
      traps: [
        {
          title: "Female organs outside the body cavity",
          body: "All female reproductive organs lie in the abdominal cavity. It is the male testes that lie outside it, in the scrotum.",
        },
        {
          title: "Cowper's glands in the female",
          body: "The female system has a pair of Bartholin's glands; Cowper's glands belong to the male system.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss2l2-gametes",
      name: "Gametes, sex determination, fertilization and twins",
      intuition:
        "Every oocyte carries an X. A sperm carries either an X or a Y. So whichever sperm reaches the oocyte first settles whether the baby is a girl or a boy, and that sperm comes from the father.",
      definition:
        "- Germ cells are **diploid (2n)**: **22 pairs of autosomes + 1 pair of sex chromosomes**, that is **44 + XX** (woman) or **44 + XY** (man). The X is in both men and women; the **Y only in men**.\n" +
        "- Meiosis makes **haploid** gametes: **two kinds of sperms, (22 + X) or (22 + Y)**, but **one kind of oocyte, (22 + X)**.\n" +
        "- Sperms finish meiosis before leaving the male tract; an oocyte finishes it **after ovulation, during fertilization in the oviduct**.\n" +
        "- **Fertilization** is internal: of a few million sperms, **one** fertilizes the only ovum in the **oviduct**. X sperm gives **44 + XX, a girl**; Y sperm gives **44 + XY, a boy**. So **the man decides** the sex of the child.\n" +
        "- The zygote divides by mitosis into an embryo, which is pushed to the **uterus** and **implanted**. A **placenta** supplies food; development takes about **nine months**.\n" +
        "- A sperm is only about **60 micrometres** long.\n" +
        "- **Monozygotic twins**: one embryo splits into two groups of cells within 8 days; genetically identical and of the **same gender**. A split after 8 days may give **conjoined (Siamese) twins**. **Dizygotic twins**: two oocytes fertilized by two sperms; genetically different, of the same or different gender.",
      formula: {
        label: "Sex determination in humans",
        latex: "\\underbrace{(22+X)\\ \\text{or}\\ (22+Y)}_{\\text{sperms}} + \\underbrace{(22+X)}_{\\text{oocyte}} \\rightarrow (44+XX)\\ \\text{girl},\\ \\ (44+XY)\\ \\text{boy}",
      },
      authoredExample: {
        prompt: "With a flow chart, show how a boy is formed at fertilization.",
        steps: [
          "Father (44 + XY) makes two kinds of sperms by meiosis: 22 + X and 22 + Y.",
          "Mother (44 + XX) makes only one kind of oocyte: 22 + X.",
          "A Y-carrying sperm fertilizes the oocyte in the oviduct: (22 + Y) + (22 + X).",
          "The zygote is 44 + XY, so the child is a boy.",
        ],
        answer: "Sperm (22 + Y) + oocyte (22 + X) gives a 44 + XY zygote, a boy",
      },
      selfCheckExample: {
        prompt: "Two brothers were born together and look exactly alike. Which type of twins are they? Could one of such twins have been a girl?",
        steps: [
          "Exactly alike means genetically identical, so they came from one embryo: monozygotic twins.",
          "Monozygotic twins always have the same gender.",
        ],
        answer: "Monozygotic twins; no, both are always boys or both girls",
      },
      practiceSet: [
        { prompt: "How many chromosomes does a human oocyte carry, and what are they?", answer: "23: 22 autosomes + X" },
        { prompt: "In which part of the female system does fertilization take place?", answer: "The oviduct" },
        { prompt: "Which organ supplies food to the embryo growing in the uterus?", answer: "The placenta" },
        { prompt: "By which cell division are sperms formed?", answer: "Meiosis" },
      ],
      pyqExampleId: "d7c9c5f8-a4de-4094-819d-9261d1fdac28",
      traps: [
        {
          title: "22 + XY for a child",
          body: "22 + X and 22 + Y are gametes. A zygote, and so a child, has 44 autosomes: 44 + XX or 44 + XY.",
        },
        {
          title: "A sperm length of 55 micrometres",
          body: "The book gives about 60 micrometres for the length of a sperm (board 2024 and 2026 asked it).",
        },
        {
          title: "A boy and a girl as identical twins",
          body: "Twins of different sexes are always dizygotic, since monozygotic twins have the same gender (board 2019).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l2-menstrual",
      name: "The menstrual cycle",
      intuition:
        "Each month the uterus gets a fresh lining ready for an embryo, and the ovary releases an oocyte to match. If no embryo arrives, the lining is shed and the cycle starts again.",
      definition:
        "- From puberty the female system goes through changes that **repeat every 28 to 30 days**: the **menstrual cycle**. It is controlled by **four hormones: FSH, LH, estrogen and progesterone** (FSH and LH come from the pituitary gland).\n" +
        "- Under **FSH**, a follicle in the ovary develops with its oocyte and secretes **estrogen**. Estrogen makes the **endometrium** of the uterus develop (first cycle) or **regenerate**.\n" +
        "- Under **LH**, the fully grown follicle **bursts** and the oocyte is released: **ovulation**. The rest of the follicle forms the **corpus luteum**, which secretes **progesterone** (with estrogen). The endometrial glands then secrete, and the endometrium is **ready for implantation**.\n" +
        "- If the oocyte is **not fertilized within 24 hours**, the corpus luteum becomes the **corpus albicans**; estrogen and progesterone stop; the endometrium breaks down and leaves through the vagina with the unfertilized ovum. Bleeding lasts **about five days**: **menstruation**.\n" +
        "- If an embryo is implanted, the cycle stops until birth and the period of breast feeding. The cycle changes two organs: the **ovary** and the **uterus**.",
      table: {
        columns: ["Days (figure 3.21)", "In the ovary", "In the uterus", "Hormone at work"],
        rows: [
          { cells: ["Days 1 to about 5", "A new follicle begins to grow", "Menstruation: the old endometrium is shed with bleeding", "Estrogen and progesterone have stopped"] },
          {
            cells: ["About days 5 to 13", "The follicle grows and secretes estrogen", "Period of regeneration of the endometrium", "FSH, then estrogen"],
            noteAmber: "Board 2023: the period of regeneration of the endometrium.",
            pyqExampleId: "8423d62c-133d-4845-b616-5dcebf9be566",
          },
          {
            cells: ["Around day 14", "The fully grown follicle bursts: ovulation", "The thick endometrium waits", "LH"],
            noteAmber: "Board 2023: ovulation occurs around day 14 of the cycle.",
            pyqExampleId: "7a905425-cd22-4f5b-92c7-e48f7e52d948",
          },
          {
            cells: ["About days 15 to 28", "The corpus luteum forms and works", "Period of secretions of glands in the endometrium", "Progesterone and estrogen"],
            noteAmber: "Board 2023: the period of secretions of the endometrial glands.",
            pyqExampleId: "650d7ff6-7188-4192-9254-0cc44d37157e",
          },
          { cells: ["No fertilization", "The corpus luteum becomes the corpus albicans", "The endometrium degenerates; a new menstruation begins", "Estrogen and progesterone stop"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does the endometrium break down at the end of a cycle in which the oocyte is not fertilized?",
        steps: [
          "Without fertilization the corpus luteum becomes inactive and turns into the corpus albicans.",
          "So the secretion of estrogen and progesterone stops completely.",
          "The endometrium cannot be kept up without these two hormones.",
        ],
        answer: "Estrogen and progesterone stop, so the endometrium degenerates and is shed",
      },
      practiceSet: [
        { prompt: "Which hormone makes the fully grown follicle burst?", answer: "Luteinizing hormone (LH)" },
        { prompt: "What does the corpus luteum become if the oocyte is not fertilized?", answer: "The corpus albicans" },
        { prompt: "Name the four hormones that control the menstrual cycle.", answer: "FSH, LH, estrogen and progesterone" },
        { prompt: "For about how many days does the bleeding of menstruation last?", answer: "About five days" },
      ],
      pyqExampleId: "cd415a90-3740-4f0f-b6c7-eebf3627370c",
      traps: [
        {
          title: "FSH for ovulation",
          body: "FSH makes the follicle grow. LH makes the fully grown follicle burst and release the oocyte.",
        },
        {
          title: "The cycle and the bleeding as one number",
          body: "The whole cycle repeats every 28 to 30 days; the bleeding of menstruation lasts about five days. Read which one the question asks.",
        },
      ],
    },
  ],
};
