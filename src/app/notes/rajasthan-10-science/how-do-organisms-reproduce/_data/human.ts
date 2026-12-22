import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_RP_HUMAN_NOTE: SubtopicNote = {
  subtopicName: "Reproduction in Human Beings",
  title: "Reproduction in Human Beings",
  oneLineDefinition:
    "The testes make sperms that leave through the vas deferens and urethra; an ovary releases one egg a month into the oviduct, the uterus builds a lining that is shed as menstruation if no egg is fertilised, and contraception blocks this chain at one of its steps.",
  whyItMatters:
    "8 questions. One is a one-mark part: two diseases caused by bacteria (2024). The written ones ask for labelled diagrams of the male and the female system (2024, a question and its OR), two methods of contraception (2024), why contraceptive devices are used with one example (2025), the reason for menstruation and how long it lasts (2025), and the functions of two male organs (2025) and two female organs (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsrp-human-organs",
      name: "Organs of the male and female systems",
      intuition:
        "Follow the germ cell. In a man the sperm is made in the testis and carried out by a chain of tubes; in a woman the egg leaves the ovary, travels down a tube, and the uterus is where a baby would grow.",
      definition:
        "- **Testes:** make the **sperms** and the hormone **testosterone**. They sit in the **scrotum**, outside the abdomen, because sperms form at a temperature lower than the body's.\n" +
        "- **Vas deferens:** carries sperms from the testis. It unites with a tube from the urinary bladder, so the **urethra** is a common path for sperms and urine.\n" +
        "- **Seminal vesicles and prostate gland:** add a fluid that makes the sperms easier to move and gives them nutrition. The **penis** completes the male system.\n" +
        "- **Ovaries:** hold thousands of immature eggs at birth; from puberty one ovary releases **one egg every month**.\n" +
        "- **Oviduct (fallopian tube):** carries the egg to the uterus. **Fertilisation** happens here.\n" +
        "- **Uterus:** an elastic bag where the two oviducts meet. The embryo is implanted in its lining. It opens into the **vagina** through the **cervix**.\n" +
        "- **Diagram answers:** male, label testis, scrotum, vas deferens, seminal vesicle, prostate gland, urethra, penis; female, label ovary, oviduct, uterus, cervix, vagina.",
      table: {
        columns: ["Organ", "System", "Function"],
        rows: [
          { cells: ["Testis", "Male", "Makes sperms and testosterone"] },
          { cells: ["Vas deferens", "Male", "Carries sperms towards the urethra"] },
          { cells: ["Prostate, seminal vesicle", "Male", "Add fluid for transport and nutrition of sperms"] },
          { cells: ["Ovary", "Female", "Releases one egg a month"] },
          { cells: ["Oviduct", "Female", "Carries the egg; site of fertilisation"] },
          { cells: ["Uterus", "Female", "The embryo is implanted and grows here"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are the testes placed in the scrotum outside the abdomen?", answer: "Sperms form at a temperature lower than normal body temperature" },
        { prompt: "Which tube is the common passage for sperms and urine?", answer: "The urethra" },
        { prompt: "Through which part does the uterus open into the vagina?", answer: "The cervix" },
      ],
      pyqExampleId: "cd62e445-4c7e-44f2-afed-5917c0ab74ce",
      traps: [
        {
          title: "The uterus as the site of fertilisation",
          body: "Sperm and egg meet in the OVIDUCT (fallopian tube). The uterus is where the embryo settles and grows.",
        },
        {
          title: "Organs named without functions",
          body: "\"Explain functions of two organs\" wants each organ AND its job: \"testis, makes sperms and testosterone\". A bare list of names earns little.",
        },
        {
          title: "Organs placed in the wrong system",
          body: "Vas deferens, seminal vesicles and prostate are MALE. Ovary, oviduct, uterus, cervix and vagina are FEMALE. Keep the labels of the two diagrams apart.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsrp-uterus-cycle",
      name: "Fertilisation, the placenta and menstruation",
      intuition:
        "Every month the uterus gets ready, just in case an embryo arrives. If one comes, the lining feeds it through the placenta. If none comes, the lining is thrown away and the cycle starts again.",
      definition:
        "- **If the egg is fertilised:** the zygote divides into a ball of cells, the **embryo**, which is implanted in the lining of the uterus.\n" +
        "- The embryo gets food from the **mother's blood** through the **placenta**, a disc in the uterine wall. Its **villi** give a large surface for **glucose and oxygen** to pass in, and the embryo's **wastes** pass out into the mother's blood.\n" +
        "- **If the egg is not fertilised:** it lives for about **one day**.\n" +
        "- Since one egg is released every month, the uterus prepares every month: its lining becomes **thick and spongy**, ready to nourish an embryo.\n" +
        "- With no embryo the lining is not needed. It slowly breaks down and leaves through the **vagina** as **blood and mucus**. This is **menstruation**.\n" +
        "- It comes roughly **once a month** and usually lasts about **two to eight days**.",
      table: {
        columns: ["Event", "What happens"],
        rows: [
          { cells: ["Egg released", "One egg a month from one ovary"] },
          { cells: ["Egg fertilised", "Embryo implants in the uterus lining, fed through the placenta"] },
          { cells: ["Egg not fertilised", "It lives about one day; the thick lining breaks down"] },
          { cells: ["Menstruation", "The lining leaves as blood and mucus, for about two to eight days"] },
        ],
      },
      practiceSet: [
        { prompt: "How long does an egg that is not fertilised live?", answer: "About one day" },
        { prompt: "Through which tissue does the embryo get glucose and oxygen from the mother?", answer: "The placenta" },
        { prompt: "Why does the lining of the uterus become thick and spongy every month?", answer: "To nourish an embryo if fertilisation takes place" },
      ],
      pyqExampleId: "9bfcb9a7-be0b-4a16-b248-fb41379484a9",
      traps: [
        {
          title: "Frequency given as the duration",
          body: "Menstruation COMES about once a month but LASTS only about two to eight days. A \"duration\" answer gives the days.",
        },
        {
          title: "A reason with no cause",
          body: "The reason for menstruation is that the egg was NOT fertilised, so the thick lining made for an embryo is not needed and is shed. Say that first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsrp-birth-control",
      name: "Contraception and sexually transmitted diseases",
      intuition:
        "Pregnancy needs a sperm to reach an egg. Each method of contraception breaks that path at one point: a barrier, a change in hormones, a device in the uterus, or a blocked tube.",
      definition:
        "- **Why contraception is used:** pregnancy makes big demands on a woman's body and mind, so it lets a couple **avoid unwanted pregnancy**, keep a **gap between children**, protect the **mother's health** and help keep the **population** in check. Condoms also lower the spread of sexually transmitted diseases.\n" +
        "- **Barrier methods:** a **condom** on the penis, or a similar covering in the vagina, stops sperm from reaching the egg.\n" +
        "- **Hormonal (chemical) methods:** **oral pills** change the hormone balance so eggs are not released. They can cause side effects.\n" +
        "- **Devices in the uterus:** the **loop** or the **copper-T** prevents pregnancy, but can irritate the uterus.\n" +
        "- **Surgical methods:** blocking the **vas deferens** in the male (vasectomy) or the **fallopian tube** in the female (tubectomy).\n" +
        "- **Sexually transmitted diseases:** bacterial, **gonorrhoea** and **syphilis**; viral, **warts** and **HIV-AIDS**. Other diseases caused by bacteria are **typhoid, cholera** and **tuberculosis**.",
      table: {
        columns: ["Method", "How it works", "Example"],
        rows: [
          { cells: ["Barrier", "Sperm cannot reach the egg", "Condom"] },
          { cells: ["Hormonal", "Eggs are not released", "Oral pills"] },
          { cells: ["Device in the uterus", "Prevents pregnancy from inside the uterus", "Copper-T, loop"] },
          { cells: ["Surgical", "The vas deferens or fallopian tube is blocked", "Vasectomy, tubectomy"] },
        ],
      },
      practiceSet: [
        { prompt: "How do oral contraceptive pills prevent pregnancy?", answer: "They change the hormone balance so that eggs are not released" },
        { prompt: "Which tube is blocked in a vasectomy?", answer: "The vas deferens" },
        { prompt: "Name two sexually transmitted diseases caused by viruses.", answer: "Warts and HIV-AIDS" },
      ],
      pyqExampleId: "10757aa5-9b07-48fe-a326-a0441fe819a2",
      traps: [
        {
          title: "Copper-T against infection",
          body: "A copper-T only prevents pregnancy. It gives NO protection against sexually transmitted diseases; a condom does, to some extent.",
        },
        {
          title: "HIV given as a bacterial disease",
          body: "HIV-AIDS and warts are caused by VIRUSES. For \"bacteria borne\" diseases write gonorrhoea, syphilis, typhoid, cholera or tuberculosis.",
        },
        {
          title: "A method named, not explained",
          body: "\"Explain two methods\" wants how each one works, such as \"condom, a barrier that stops sperm reaching the egg\", not just the names.",
        },
      ],
    },
  ],
};
