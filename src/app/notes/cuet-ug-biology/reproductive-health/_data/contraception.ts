import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_RH_CONTRACEPTION_NOTE: SubtopicNote = {
  subtopicName: "Contraception and Birth Control",
  title: "Contraception and Birth Control",
  oneLineDefinition:
    "The methods of birth control: natural methods, barriers, intra-uterine devices of three kinds, oral pills, injections and implants, and surgical sterilisation of men and women.",
  whyItMatters:
    "This page has 6 of the chapter's 11 questions. They ask which method is not natural, which is not for females, which items are not IUDs, two match lists (IUD types and examples; sterilisation, amniocentesis and maternal mortality), and who developed Saheli.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbrh-natural",
      name: "Natural methods of contraception",
      intuition:
        "Natural methods use no device and no drug: they simply keep the ovum and sperms from meeting, by timing or by behaviour. They cost nothing, but they fail more often than the other methods.",
      definition:
        "- **Periodic abstinence**: the couple avoids coitus from day 10 to day 17 of the menstrual cycle, when ovulation is expected and the chance of fertilisation is high.\n" +
        "- **Coitus interruptus** (withdrawal): the male withdraws his penis from the vagina just before ejaculation, so that the semen is not deposited.\n" +
        "- **Lactational amenorrhea**: absence of menstruation during intense lactation after birth. Ovulation does not occur, so the chance of conception is nearly nil while the mother breastfeeds fully, up to six months after birth.\n" +
        "- These methods have almost no side effects, but their failure rate is high.\n" +
        "- An **ideal contraceptive** is user-friendly, easily available, effective, reversible, with no or least side effects, and does not interfere with sexual drive or desire.",
      table: {
        columns: ["Natural method", "How it works"],
        rows: [
          { cells: ["Periodic abstinence", "Avoid coitus on days 10 to 17"] },
          { cells: ["Coitus interruptus", "Withdrawal before ejaculation"] },
          { cells: ["Lactational amenorrhea", "No ovulation during full breastfeeding"] },
        ],
      },
      selfCheckExample: {
        prompt: "For how long after birth is lactational amenorrhea effective?",
        steps: ["It works only while the mother breastfeeds fully."],
        answer: "Up to about six months",
      },
      practiceSet: [
        { prompt: "On which days does periodic abstinence avoid coitus?", answer: "Days 10 to 17" },
        { prompt: "What is coitus interruptus?", answer: "Withdrawal of the penis before ejaculation" },
        { prompt: "Name one feature of an ideal contraceptive.", answer: "Reversible (also user-friendly, effective, few side effects)" },
      ],
      pyqExampleId: "3eeb45c7-6e4f-4f72-a613-c51694cb1bd8",
      traps: [
        {
          title: "Lactational amenorrhea has a time limit",
          body: "It works only during full breastfeeding, up to about six months after birth, not for the whole period of lactation.",
        },
        {
          title: "Natural does not mean reliable",
          body: "Natural methods have almost no side effects, but their failure rate is high compared with barriers, IUDs and pills.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbrh-barrier-surgical",
      name: "Barriers and surgical methods",
      intuition:
        "A barrier stops the sperm and ovum meeting physically. Surgery cuts the road itself: in the man the tube that carries sperms, in the woman the tube that carries the ovum. Surgery is close to permanent.",
      definition:
        "- **Barrier methods** prevent the ovum and sperms from meeting physically. **Condoms** for males (Nirodh is a popular brand) and for females; **diaphragms, cervical caps and vaults** are reusable rubber barriers inserted into the female tract to cover the cervix. Condoms also protect against sexually transmitted infections.\n" +
        "- **Spermicidal** creams, jellies and foams are usually used along with barriers to increase their efficiency.\n" +
        "- **Surgical methods** (sterilisation) are terminal methods that block gamete transport. In the male, **vasectomy**: a small part of the **vas deferens** is removed or tied up. In the female, **tubectomy**: a small part of the **fallopian tube** is removed or tied up.\n" +
        "- They are very effective, but reversibility is very poor.\n" +
        "- **Maternal mortality rate** and **infant mortality rate** are death rates; their decline, along with a rise in people of reproducible age, drove India's population growth.",
      table: {
        columns: ["Method", "Who", "What is done"],
        rows: [
          { cells: ["Vasectomy", "Male", "Vas deferens cut and tied"] },
          { cells: ["Tubectomy", "Female", "Fallopian tube cut and tied"] },
          { cells: ["Condom", "Male or female", "Barrier; also prevents STIs"] },
          { cells: ["Diaphragm, cervical cap, vault", "Female", "Cover the cervix"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are vasectomy and tubectomy called terminal methods?",
        steps: ["They cut and tie the gamete ducts.", "Reversing them is very difficult."],
        answer: "They are practically permanent: reversibility is very poor",
      },
      practiceSet: [
        { prompt: "Which tube is tied in tubectomy?", answer: "The fallopian tube" },
        { prompt: "Which method also protects against STIs?", answer: "Condoms" },
        { prompt: "What is used with barriers to raise their efficiency?", answer: "Spermicidal creams, jellies or foams" },
      ],
      pyqExampleId: "22c863ad-e287-4ac3-b178-99dbbd3d8d1f",
      traps: [
        {
          title: "Vasectomy is for men only",
          body: "Vasectomy cuts the vas deferens, so it is a male method. The female method is tubectomy.",
        },
        {
          title: "Vaults are barriers, not IUDs",
          body: "Diaphragms, cervical caps and vaults sit over the cervix as barriers; they are not placed inside the uterus.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbrh-iud-pills",
      name: "IUDs, pills, injections and implants",
      intuition:
        "An IUD sits inside the uterus and makes it hostile to sperms or to implantation. Pills, injections and implants work with hormones from inside the body, mostly by stopping ovulation and implantation and by thickening the cervical mucus.",
      definition:
        "- **Intra-uterine devices (IUDs)** are inserted by doctors or nurses into the uterus through the vagina. Three kinds: **non-medicated** (Lippes loop), **copper-releasing** (CuT, Cu7, Multiload 375) and **hormone-releasing** (Progestasert, LNG-20).\n" +
        "- IUDs increase phagocytosis of sperms in the uterus; the released Cu ions suppress sperm motility and fertilising capacity; hormone-releasing IUDs make the uterus unsuitable for implantation and the cervix hostile to sperms. IUDs are ideal for females who want to delay pregnancy or space children.\n" +
        "- **Oral pills** are small doses of progestogens or progestogen-estrogen combinations, taken daily for 21 days starting within the first five days of the cycle. They inhibit ovulation and implantation and alter the cervical mucus.\n" +
        "- **Saheli**, a newer oral contraceptive for females, is non-steroidal and taken **once a week**; it has very few side effects and high contraceptive value.\n" +
        "- Progestogens alone or with estrogen can also be given as **injections** or **implants under the skin**.\n" +
        "- **Emergency contraception**: progestogens, progestogen-estrogen combinations or IUDs within 72 hours of coitus.",
      table: {
        columns: ["IUD type", "Examples"],
        rows: [
          { cells: ["Non-medicated", "Lippes loop"] },
          { cells: ["Copper-releasing", "CuT, Cu7, Multiload 375"] },
          { cells: ["Hormone-releasing", "Progestasert, LNG-20"] },
        ],
      },
      selfCheckExample: {
        prompt: "How do copper-releasing IUDs prevent pregnancy?",
        steps: ["The copper ions act on the sperms in the uterus."],
        answer: "Cu ions suppress sperm motility and fertilising capacity",
      },
      practiceSet: [
        { prompt: "Name a non-medicated IUD.", answer: "Lippes loop" },
        { prompt: "How often is Saheli taken?", answer: "Once a week" },
        { prompt: "Within how many hours of coitus does emergency contraception work?", answer: "72 hours" },
      ],
      pyqExampleId: "0a6114d3-e5ac-4f78-9562-8d6ef01d01df",
      traps: [
        {
          title: "Saheli is a pill, not an IUD",
          body: "Saheli is taken by mouth once a week. Implants go under the skin. Neither is placed in the uterus.",
        },
        {
          title: "LNG-20 releases hormone, Multiload releases copper",
          body: "Of the two IUD names with numbers, LNG-20 is hormone-releasing and Multiload 375 is copper-releasing.",
        },
        {
          title: "Saheli is non-steroidal",
          body: "Most pills are steroid hormones (progestogens, estrogens), but Saheli is non-steroidal.",
        },
      ],
    },
  ],
};
