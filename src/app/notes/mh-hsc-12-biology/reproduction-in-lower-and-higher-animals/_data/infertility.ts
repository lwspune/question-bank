import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_INFERTILITY_NOTE: SubtopicNote = {
  subtopicName: "Infertility",
  title: "Infertility and Assisted Reproductive Technologies",
  oneLineDefinition:
    "Infertility and its causes, and the ART that help couples have children: IVF, ZIFT, GIFT, ICSI, artificial insemination, IUI, sperm banks, surrogacy and adoption.",
  whyItMatters:
    "Four questions. The 2024 board paper asked to expand ZIFT; 2026 asked to define infertility and describe ZIFT and GIFT. The exercise asks a note on IVF and the name of the test tube baby technique.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-zift-gift",
      name: "Infertility, ZIFT and GIFT",
      intuition:
        "When the natural meeting of egg and sperm cannot happen, doctors arrange it. ZIFT moves a zygote made in the lab into the tube; GIFT puts the gametes themselves into the tube to meet there.",
      definition:
        "**Infertility** is the inability to conceive naturally after **one year** of regular unprotected intercourse. Causes may be physical, congenital, diseases, immunological or psychological: in women **PCOS**, hormonal imbalance, endometriosis; in men a **low sperm count**. Tobacco, alcohol and drugs can also cause it. Such couples are helped by **assisted reproductive technologies (ART)**.\n\n" +
        "- **ZIFT (Zygote Intrafallopian Transfer):** used when the fallopian tubes are blocked. The egg is taken from the ovary, fertilized outside the body (IVF), and the **zygote** is transferred into the **fallopian tube**.\n" +
        "- **GIFT (Gamete Intrafallopian Transfer):** used when only the entrance or upper part of the oviduct is blocked. **Ova and sperms** are placed directly in the oviduct, where fertilization occurs; the blastocyst reaches the uterus normally. An ovum from a donor can be transferred to another woman. Success about 30%.",
      table: {
        columns: ["Technique", "What is transferred", "Where fertilization happens"],
        rows: [
          { cells: ["ZIFT", "Zygote", "Outside the body (lab)"], pyqExampleId: "584d3748-2778-4de2-b168-1dcbdb4914b2" },
          { cells: ["GIFT", "Ova and sperms (gametes)", "Inside the oviduct"] },
        ],
      },
      pyqExampleId: "a35f816b-5dcf-4a1c-99cd-ba4ebaff0652",
      selfCheckExample: {
        prompt: "In which technique does fertilization occur inside the woman's body: ZIFT or GIFT?",
        steps: ["ZIFT transfers a zygote already formed in the lab.", "GIFT transfers gametes, which then fuse in the oviduct."],
        answer: "GIFT.",
      },
      practiceSet: [
        { prompt: "Expand ZIFT.", answer: "Zygote Intrafallopian Transfer" },
        { prompt: "Expand GIFT.", answer: "Gamete Intrafallopian Transfer" },
        { prompt: "Define infertility.", answer: "Inability to conceive naturally after one year of regular unprotected intercourse" },
      ],
      traps: [
        {
          title: "Z for zygote, G for gametes",
          body: "The first letter tells you what is transferred: **ZIFT** moves a **zygote**, **GIFT** moves **gametes**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-ivf",
      name: "IVF and other ART",
      intuition:
        "IVF is fertilization in a dish. The other techniques differ in what is done outside the body and where the sperm or embryo is placed.",
      definition:
        "- **IVF (in vitro fertilization):** the egg is combined with sperm **outside the body**, in a test tube or glass plate, under simulated laboratory conditions. The zygote or early embryo (up to **8 blastomeres**) is transferred into the fallopian tube. This is the **test tube baby** technique.\n" +
        "- **ICSI:** a single sperm is injected directly into the cytoplasm of an ovum.\n" +
        "- **Artificial insemination (AI):** sperms collected from the male are placed in the **cervix**; fertilization is **in vivo**. Used for a very low sperm count.\n" +
        "- **IUI:** like AI, but sperms go into the **uterine cavity**.\n" +
        "- **Sperm bank:** collects and stores donor semen by **cryopreservation**.\n" +
        "- **Surrogate mother:** the embryo is implanted in a woman who is not the biological mother.\n" +
        "- **Adoption:** a legal process; the adoptive parent must be at least 21 years old.",
      table: {
        columns: ["Technique", "Where sperm or embryo goes"],
        rows: [
          { cells: ["IVF", "Fertilized in a dish; embryo to fallopian tube"], pyqExampleId: "694c70c2-8023-4e09-b6bb-b9911b7d3818" },
          { cells: ["Artificial insemination", "Sperms into the cervix"] },
          { cells: ["IUI", "Sperms into the uterine cavity"] },
          { cells: ["ICSI", "One sperm into the ovum's cytoplasm"] },
        ],
      },
      pyqExampleId: "393f4a40-7805-4261-9c82-4ce2b39634ea",
      selfCheckExample: {
        prompt: "Why is IVF called in vitro and artificial insemination in vivo?",
        steps: ["In IVF the egg and sperm meet in a glass dish.", "In artificial insemination they meet inside the woman's body."],
        answer: "In vitro means in glass, outside the body; in vivo means inside the living body.",
      },
      practiceSet: [
        { prompt: "Test tube baby technique is called ...", answer: "In vitro fertilization" },
        { prompt: "How do IUI and artificial insemination differ?", answer: "IUI places sperms in the uterine cavity; AI places them in the cervix" },
        { prompt: "How are sperms stored in a sperm bank?", answer: "By cryopreservation" },
      ],
      traps: [
        {
          title: "In vitro is outside, in vivo is inside",
          body: "A test tube baby is **in vitro** fertilization. **In vivo** fertilization happens inside the body, as in artificial insemination.",
        },
      ],
    },
  ],
};
