import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_BIRTH_CONTROL_NOTE: SubtopicNote = {
  subtopicName: "Birth Control",
  title: "Birth Control: IUDs, Barriers, Pills and Sterilization",
  oneLineDefinition:
    "The temporary and permanent methods of contraception, with each IUD type and how it works, the barrier devices, the pills including Saheli, and vasectomy and tubectomy.",
  whyItMatters:
    "11 questions, all from 2026, the third biggest page of the chapter. Seven are on IUDs alone: which one releases a hormone, what the Lippes loop, Cu-T and LNG-20 each do, their drawbacks, and matching device to action. The rest ask which device males use, what vaults and the diaphragm block, whether Saheli is steroidal, and what diosgenin is used for.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-iuds",
      name: "Intra-uterine devices and how each works",
      intuition:
        "All IUDs sit in the uterus, but each fights the sperm in its own way: the plain plastic loop calls in cells that eat sperms, copper slows the sperms down, and a hormone makes the uterus and cervix unwelcoming.",
      definition:
        "**IUDs** are plastic or metal clinical devices placed in the **uterus** by a doctor or trained nurse.\n" +
        "- **Lippes loop** (non-medicated): a **plastic double 's' loop**. It **attracts macrophages**, which accumulate in the uterine cavity and increase **phagocytosis of sperms**.\n" +
        "- **Copper releasing IUDs:** **Cu-T, Cu-7, Multiload 375**. They **suppress sperm motility** and the fertilizing capacity of sperms.\n" +
        "- **Hormone releasing IUDs:** **LNG-20** and **Progestasert**. They make the **uterus unsuitable for implantation** and the **cervix hostile to sperms**, and delay pregnancy for a longer period.\n\n" +
        "**Drawbacks of IUDs:** spontaneous **expulsion**, occasional **haemorrhage** and chances of **infection**. Their effect ends once the device is removed; they do **not** cause permanent infertility.",
      table: {
        columns: ["IUD", "Type", "Mode of action"],
        rows: [
          { cells: ["Lippes loop", "Non-medicated, plastic double 's'", "Macrophages phagocytose sperms"], pyqExampleId: "460597ed-760c-41ea-a4a1-39f69db5fde8" },
          { cells: ["Cu-T, Cu-7, Multiload 375", "Copper releasing", "Suppress sperm motility and fertilizing capacity"], pyqExampleId: "63f15140-3a52-4c6a-8115-0014710136ca" },
          {
            cells: ["LNG-20, Progestasert", "Hormone releasing", "Uterus unsuitable for implantation; cervix hostile to sperms"],
            noteAmber: "24 April 2026 Shift I: Cu-T is to suppressing sperm motility as LNG-20 is to making the cervix hostile to sperms.",
            pyqExampleId: "9b8f2a3e-f9bb-47ad-aff3-cd23267500ac",
          },
          { cells: ["Any IUD", "Drawbacks", "Expulsion, haemorrhage, infection; reversible"], pyqExampleId: "366d3c2a-ce3a-4333-a496-bc5c9966410e" },
        ],
      },
      pyqExampleId: "a0c0491d-d3d7-4518-a88c-281f91269203",
      selfCheckExample: {
        prompt: "A woman is fitted with an IUD that gives out no copper and no hormone. Which IUD is it likely to be, and how does it prevent pregnancy?",
        steps: [
          "An IUD with no copper and no hormone is non-medicated: the Lippes loop.",
          "It attracts macrophages into the uterine cavity.",
          "The macrophages phagocytose the sperms.",
        ],
        answer: "The Lippes loop; it draws macrophages that phagocytose the sperms.",
      },
      practiceSet: [
        { prompt: "Name the hormone releasing IUD other than LNG-20 given in the book.", answer: "Progestasert" },
        { prompt: "What is the shape of the Lippes loop?", answer: "A plastic double 's' loop" },
        { prompt: "Name three copper releasing IUDs.", answer: "Cu-T, Cu-7 and Multiload 375" },
        { prompt: "Who places an IUD in the uterus?", answer: "A doctor or a trained nurse" },
      ],
      traps: [
        {
          title: "Only LNG-20 carries a hormone",
          body: "Cu-T, Cu-7 and Multiload 375 release **copper**, and the Lippes loop releases nothing. When asked for the **hormone** releasing IUD, pick **LNG-20** (or Progestasert).",
        },
        {
          title: "Hostile cervix is the IUD, altered mucus is the pill",
          body: "**LNG-20** makes the cervix hostile to sperms. **Altering cervical mucus** and inhibiting ovulation are how the **oral pill** works; they are trap options in an IUD question.",
        },
        {
          title: "Reversible, not permanent",
          body: "Expulsion, bleeding and infection are real drawbacks of IUDs. **Permanent infertility** is not; only vasectomy and tubectomy are permanent.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrl-other-methods",
      name: "Natural, barrier, oral and permanent methods",
      intuition:
        "Birth control works at one of a few gates: avoid the fertile days, keep sperm and egg apart with a barrier, stop the egg being released with hormones, or cut the tube that carries the gametes.",
      definition:
        "**Temporary methods:**\n" +
        "- **Natural (rhythm, safe period):** avoid intercourse around ovulation (day 14); high failure. Also **coitus interruptus** and **lactational amenorrhea**.\n" +
        "- **Chemical (spermicides):** foams, tablets, jellies or creams in the vagina kill sperms.\n" +
        "- **Barrier:** a **condom** is a thin rubber sheath over the **penis**, used by **males** (Nirodh); it also guards against STDs and AIDS. The **diaphragm, cervical caps and vaults** are rubber devices used by **females** that **cover the cervix** and **block the entry of sperms**.\n" +
        "- **Physiological (oral) devices:** **pills**, tablets used by females. They contain **progesterone and estrogen**, **inhibit ovulation** and **alter the cervical mucus**. **Saheli** is a **non-steroidal** pill taken **once a week**, now in the National Family Programme. **Diosgenin**, a steroid from the yam *Dioscorea*, is used to make the hormones of birth control pills.\n" +
        "- **Implants:** a matchstick-sized rod under the skin of the upper arm, acting like the pill for 3 to 4 years.\n\n" +
        "**Permanent methods (sterilization):** **vasectomy** in men (part of the **vas deferens** tied and cut) and **tubectomy** in women (part of the **fallopian tube** tied and cut).",
      table: {
        columns: ["Method", "Used by", "How it works"],
        rows: [
          { cells: ["Condom", "Male", "Rubber sheath over the penis keeps semen out"], pyqExampleId: "646a3b4d-5b19-4d42-9ba9-e1649b960b97" },
          { cells: ["Diaphragm, cervical cap, vault", "Female", "Rubber device covers the cervix; blocks sperms"] },
          { cells: ["Oral pill", "Female", "Inhibits ovulation; alters cervical mucus"], pyqExampleId: "67c85304-ebc1-467a-9f72-1c037d86e6ff" },
          { cells: ["Vasectomy", "Male", "Vas deferens tied and cut"] },
          { cells: ["Tubectomy", "Female", "Fallopian tube tied and cut"] },
        ],
      },
      pyqExampleId: "a27b9fe5-c8fa-4382-beb3-30a4afb5d35a",
      selfCheckExample: {
        prompt: "A woman takes a government-supplied pill once a week that is not a steroid. Name the pill, and name the two actions of ordinary combined pills that it is meant to replace.",
        steps: [
          "The weekly non-steroidal oral contraceptive is Saheli.",
          "Ordinary pills, with progesterone and estrogen, inhibit ovulation.",
          "They also alter the quality of the cervical mucus to stop sperms.",
        ],
        answer: "Saheli; ordinary pills inhibit ovulation and alter the cervical mucus.",
      },
      practiceSet: [
        { prompt: "What is the brand name of the condom supplied free by the government?", answer: "Nirodh" },
        { prompt: "For how long does a birth control implant prevent pregnancy?", answer: "3 to 4 years" },
        { prompt: "Which plant gives diosgenin for making birth control hormones?", answer: "The yam, Dioscorea" },
        { prompt: "On which day is ovulation assumed in the rhythm method?", answer: "Day 14" },
      ],
      traps: [
        {
          title: "Saheli is non-steroidal",
          body: "Most pills are steroid hormones, but **Saheli** is **non-steroidal** and weekly. A statement calling it steroidal is the false one.",
        },
        {
          title: "The diaphragm is for the cervix",
          body: "A diaphragm is a rubber cap that covers the **cervix** of the female. The rubber cover for the **penis** is a condom; mixing them is the classic wrong match.",
        },
      ],
    },
  ],
};
