import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_BIRTH_CONTROL_NOTE: SubtopicNote = {
  subtopicName: "Birth Control",
  title: "Birth Control: Temporary and Permanent Methods, and MTP",
  oneLineDefinition:
    "Contraceptives that prevent fertilization: natural, chemical, barrier, IUD, pill and implant methods; vasectomy and tubectomy; and medical termination of pregnancy.",
  whyItMatters:
    "Four questions. The 2025 board paper asked the permanent method in which the fallopian tube is tied and cut. The exercise asks all methods, two mechanical methods and a note on tubectomy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-temporary",
      name: "Temporary methods",
      intuition:
        "Every contraceptive works by keeping sperm and egg apart: by timing, by a barrier, by killing sperms, by making the uterus unfriendly, or by stopping the egg from being released at all.",
      definition:
        "**Contraceptives** deliberately prevent fertilization. An ideal one is available, user friendly, effective and has few side effects.\n\n" +
        "- **Natural (safe period, rhythm):** avoid intercourse around ovulation (day 14); a week before and after menses is taken as safe. High failure.\n" +
        "- **Coitus interruptus (withdrawal):** fails because pre-ejaculation fluid may hold sperms.\n" +
        "- **Lactational amenorrhea:** no ovulation during intense breast feeding. High failure.\n" +
        "- **Chemical (spermicides):** foams, tablets, jellies, creams that kill sperms in the vagina.\n" +
        "- **Mechanical (barrier):** **condom** (Nirodh; also protects against STDs and AIDS); **diaphragm, cervical caps and vaults** covering the cervix; **IUDs** placed in the uterus by a doctor: **Lippes loop** (macrophages engulf sperms), **copper IUDs** Cu-T, Cu7, Multiload 375 (suppress sperm motility), **hormone IUDs** LNG-20, Progestasert (uterus unsuitable for implantation).\n" +
        "- **Oral pills:** progesterone and estrogen **inhibit ovulation** and alter cervical mucus. **Saheli** is a non-steroidal pill taken **once a week**.\n" +
        "- **Implants:** a matchstick-sized rod under the skin of the upper arm; works like pills for 3 to 4 years.",
      table: {
        columns: ["Method", "How it works"],
        rows: [
          { cells: ["Condom", "Stops semen entering the female tract"], pyqExampleId: "b88cde5f-27ae-473c-a848-aa7b59945531" },
          { cells: ["Diaphragm, cervical cap", "Blocks sperms at the cervix"] },
          { cells: ["Copper IUD", "Suppresses sperm motility"] },
          { cells: ["Hormone IUD", "Uterus unsuitable for implantation"] },
          { cells: ["Oral pill", "Inhibits ovulation"] },
        ],
      },
      pyqExampleId: "a7481b74-0a6e-4dec-a197-2b6222344575",
      selfCheckExample: {
        prompt: "Which temporary method also protects against STDs, and why can the others not?",
        steps: ["Only the condom stops body fluids from passing between partners.", "Pills, IUDs and spermicides act on gametes, not on infection."],
        answer: "The condom, because it is a physical barrier to body fluids.",
      },
      practiceSet: [
        { prompt: "How does a Lippes loop work?", answer: "It makes macrophages gather in the uterus and engulf sperms" },
        { prompt: "How often is Saheli taken?", answer: "Once a week" },
        { prompt: "Why does lactational amenorrhea prevent pregnancy?", answer: "Ovulation does not occur during intense lactation" },
      ],
      traps: [
        {
          title: "The pill stops ovulation; the IUD stops sperms or implantation",
          body: "Oral pills **inhibit ovulation**. IUDs act **in the uterus**: on sperms (copper, Lippes loop) or on implantation (hormone IUDs).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-permanent",
      name: "Permanent methods and MTP",
      intuition:
        "Permanent methods cut the road the gametes travel: the vas deferens in men, the fallopian tube in women. Nothing else in the body changes.",
      definition:
        "**Permanent methods (sterilization)** are surgical:\n" +
        "- **Vasectomy** (men): a small part of the **vas deferens** is tied and cut.\n" +
        "- **Tubectomy** (women): a small part of the **fallopian tube** is tied and cut.\n" +
        "Both block the transport of gametes and so prevent pregnancy.\n\n" +
        "**Medical termination of pregnancy (MTP)** is intentional termination before full term (induced abortion). It is safest in the **first trimester**. The MTP Act of **1971** (amended 2017) allows termination within 12 weeks, or between 12 and 20 weeks on a registered doctor's opinion of risk; only the woman's consent is needed.\n\n" +
        "**Amniocentesis** collects amniotic fluid with foetal cells to check chromosomes; its misuse for sex determination is illegal (the PC-PNDT Act).",
      table: {
        columns: ["Method", "Who", "Tube tied and cut"],
        rows: [
          { cells: ["Vasectomy", "Male", "Vas deferens"] },
          { cells: ["Tubectomy", "Female", "Fallopian tube"], pyqExampleId: "3b58670b-fc9d-4c17-95c5-a5abb9b0f507" },
        ],
      },
      pyqExampleId: "7d8f5897-4084-4fae-98db-136e9b0d7f99",
      selfCheckExample: {
        prompt: "After a vasectomy, does the man still make sperms and testosterone?",
        steps: ["Only the vas deferens is cut; the testes are untouched.", "Sperms are made but cannot travel past the cut."],
        answer: "Yes, both are still made, but sperms cannot reach the semen.",
      },
      practiceSet: [
        { prompt: "Name the permanent birth control method in women.", answer: "Tubectomy" },
        { prompt: "In which trimester is MTP safe?", answer: "The first trimester" },
        { prompt: "What is amniocentesis?", answer: "Collecting amniotic fluid with foetal cells to study the foetus's chromosomes" },
      ],
      traps: [
        {
          title: "Vasectomy for men, tubectomy for women",
          body: "**Vas**ectomy cuts the **vas** deferens (male); **tub**ectomy cuts the fallopian **tube** (female).",
        },
      ],
    },
  ],
};
