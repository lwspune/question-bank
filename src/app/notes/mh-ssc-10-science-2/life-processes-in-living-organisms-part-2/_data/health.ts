import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L2_HEALTH_NOTE: SubtopicNote = {
  subtopicName: "Reproductive Health",
  title: "Reproductive Health, Modern Techniques and Population",
  oneLineDefinition:
    "Reproductive health needs cleanliness, rest during menstruation and awareness of sexual diseases such as syphilis and gonorrhoea; IVF, surrogacy and the sperm bank help childless couples, and family planning is the answer to population explosion.",
  whyItMatters:
    "13 questions, eight of them from board papers. The board asked IVF, surrogacy and the sperm bank as short concepts (all three in 2020), why Indians should follow family planning (2020), the disadvantages of a large family (2016), a slogan against female foeticide (2019), the changes in boys at puberty (2018) and the name of a sexual disease (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l2-health",
      name: "Reproductive health and sexual diseases",
      intuition:
        "Health is not only a body free of illness. Reproductive health is often ignored out of shyness or custom, yet simple cleanliness and knowing the warning signs of disease protect it.",
      definition:
        "- **Health** is a person's state of physical, mental and social well-being.\n" +
        "- Awareness of reproductive health is low because of **social customs, traditions, illiteracy and shyness**; women's reproductive health is especially neglected.\n" +
        "- Bleeding occurs during the menstrual cycle, so the **genitals must be kept clean**. Women feel severe pain and weakness and face a higher chance of infection in this period, so they need **rest and special personal hygiene**. Men too must keep their genitals clean.\n" +
        "- **Syphilis and gonorrhoea** are the sexual diseases that occur on a large scale. Both are caused by **bacteria**.\n" +
        "- Board 2018 asked the changes in boys aged 11 to 21 years (puberty). The present book does not cover them, so give that topic less time: growth in height, hair on the face, a deeper voice, and the testes beginning to make sperms.",
      table: {
        columns: ["Disease", "Caused by", "Symptoms in the book"],
        rows: [
          {
            cells: ["Syphilis", "Bacteria", "Chancre (patches) on body parts including the genitals, rash, fever, inflamed joints, alopecia"],
            pyqExampleId: "40c08a03-c7c1-4423-ba8c-1b2a1a04ed87",
          },
          { cells: ["Gonorrhoea", "Bacteria", "Painful, burning urination, pus from the penis and vagina, inflammation of the urinary tract, anus, throat and eyes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give two reasons why awareness of reproductive health is low in our country.",
        steps: [
          "The book names social customs, traditions, illiteracy and shyness.",
          "Any two of these answer the question.",
        ],
        answer: "Social customs and shyness (also traditions, illiteracy)",
      },
      practiceSet: [
        { prompt: "What kind of germ causes gonorrhoea?", answer: "Bacteria" },
        { prompt: "Give one symptom of gonorrhoea.", answer: "Painful, burning sensation during urination" },
        { prompt: "Why do women need rest and special hygiene during menstruation?", answer: "Severe pain, weakness from heavy bleeding and a higher chance of infection" },
      ],
      pyqExampleId: "1ca19bcf-fc2c-41be-96da-390000ee5d84",
      traps: [
        {
          title: "Calling syphilis and gonorrhoea viral",
          body: "Both are caused by bacteria.",
        },
        {
          title: "Mixing up the symptoms",
          body: "Chancre (patches) and alopecia belong to syphilis; burning urination and pus belong to gonorrhoea.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l2-technology",
      name: "IVF, surrogacy and the sperm bank",
      intuition:
        "Each technique fixes a different broken link. IVF moves fertilization out of the body, surrogacy borrows a healthy uterus, and the sperm bank supplies the sperms.",
      definition:
        "- Many couples cannot have children. In **women**: irregular menstrual cycle, difficulty in oocyte production, obstacles in the oviduct, difficulty in implantation. In **men**: no sperms in the semen, slow sperms, abnormal sperms.\n" +
        "- **IVF (In Vitro Fertilization)**: fertilization is brought about **in a test tube** and the embryo is implanted in the woman's uterus at the right time. Used for **low sperm count, obstacles in the oviduct**.\n" +
        "- **Surrogacy**: for a woman with **problems in implantation**. Her oocyte is fertilized in a test tube with her husband's sperms, and the embryo is implanted in the **normal uterus of another woman**, the **surrogate mother**.\n" +
        "- **Sperm bank (semen bank)**: like a blood bank. Semen of men is collected after a thorough physical and medical check-up and stored. It can be used with IVF; the **donor's name is kept secret by law**.",
      table: {
        columns: ["Technique", "How it works", "Helps when"],
        rows: [
          {
            cells: ["IVF", "Fertilization in a test tube; the embryo is implanted in the woman's uterus", "Sperm count is low or the oviduct is blocked"],
            noteAmber: "Board 2020: explain the concept of IVF.",
            pyqExampleId: "e2c7efdb-a129-414b-8674-153b25ed2398",
          },
          { cells: ["Surrogacy", "The couple's embryo, made in a test tube, grows in another woman's normal uterus", "The woman has problems in implantation"] },
          {
            cells: ["Sperm bank", "Semen of checked, healthy men is stored, like blood in a blood bank", "The man has problems in sperm production"],
            noteAmber: "Board 2020: explain the concept of the sperm bank.",
            pyqExampleId: "d68e5b39-f095-4035-a3af-4f0c8d531427",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A man's semen has no sperms at all. Which modern techniques together can help this couple have a child?",
        steps: [
          "The sperms must come from someone else: the sperm bank.",
          "The wife's oocyte is fertilized with that semen by IVF and the embryo is implanted in her own uterus.",
        ],
        answer: "Semen from a sperm bank, used with IVF",
      },
      practiceSet: [
        { prompt: "Which modern technique is similar in idea to a blood bank?", answer: "The sperm bank" },
        { prompt: "Give two reasons in women for not having a child.", answer: "Irregular menstrual cycle; obstacles in the oviduct" },
        { prompt: "Whose name is kept secret by law when semen from a sperm bank is used?", answer: "The semen donor's" },
      ],
      pyqExampleId: "a7127a96-e81d-48b0-bb3c-72a23e0d4870",
      traps: [
        {
          title: "The surrogate mother gives the oocyte",
          body: "In surrogacy the oocyte and sperms come from the couple; the surrogate mother only carries the embryo in her uterus.",
        },
        {
          title: "The whole baby grows in a test tube",
          body: "In IVF only fertilization happens in the test tube. The embryo is implanted in the uterus and develops there.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l2-population",
      name: "Population explosion, family planning and female foeticide",
      intuition:
        "When the number of people grows too fast, jobs, income and natural resources cannot keep up. The book's answer is population control through family planning, along with ending the bias against girls.",
      definition:
        "- **Population explosion**: excessive growth of population within a short duration.\n" +
        "- It brings **unemployment, decreasing per capita income, increasing loan and stress on natural resources**.\n" +
        "- The **only solution** is **population control**, and **family planning is essential** for it.\n" +
        "- The man is totally responsible for whether a couple has a boy or a girl, so blaming the mother for a girl child is wrong. **We must all work to stop female foeticide.**\n" +
        "- Board 2016 asked the disadvantages of a large family, an older-syllabus item: answer it with the same problems (less money per head, stress on resources), seen at the level of one family.",
      table: {
        columns: ["Year", "Population of India (book's table)"],
        rows: [
          { cells: ["1901", "238396327"] },
          { cells: ["1951", "358142161"] },
          { cells: ["1991", "846421039"] },
          { cells: ["2011", "1210854977"] },
        ],
      },
      selfCheckExample: {
        prompt: "India's population was 358142161 in 1951 and 1210854977 in 2011. About how many times did it grow in those sixty years?",
        steps: [
          "Divide: 1210854977 ÷ 358142161 = 3.38 (about).",
          "So the population became more than three times as large.",
        ],
        answer: "About 3.4 times",
      },
      practiceSet: [
        { prompt: "What is population explosion?", answer: "Excessive growth of population within a short duration" },
        { prompt: "Name two problems caused by population explosion.", answer: "Unemployment and stress on natural resources (also falling per capita income, rising loans)" },
        { prompt: "What is the only solution to the problems of population explosion?", answer: "Population control, through family planning" },
      ],
      pyqExampleId: "056d7bcf-8cd6-4a3e-b270-97cf4db390aa",
      traps: [
        {
          title: "A reason that only states the fact",
          body: "For 'Indians should follow family planning', name the problems of a fast-growing population (unemployment, falling per capita income, rising loans, stress on natural resources) and then say that family planning controls the population.",
        },
      ],
    },
  ],
};
