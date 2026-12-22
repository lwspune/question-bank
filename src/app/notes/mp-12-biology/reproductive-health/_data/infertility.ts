import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_RH_INFERTILITY_NOTE: SubtopicNote = {
  subtopicName: "Infertility",
  title: "Infertility and Assisted Reproductive Technologies",
  oneLineDefinition:
    "A couple unable to have a child despite unprotected intercourse is infertile; assisted reproductive technologies such as IVF with ZIFT or IUT, GIFT, ICSI and artificial insemination can help.",
  whyItMatters:
    "2 questions: the full form of ZIFT (2024, one word) and a short answer on the test tube baby programme (2026, an OR).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbrh-ivf",
      name: "The test tube baby programme",
      intuition:
        "If the egg and sperm cannot meet inside the body, let them meet in a dish, then put the young embryo back where it can grow.",
      definition:
        "- **Infertility:** a couple **cannot produce children** in spite of unprotected sexual co-habitation. Causes may be **physical, congenital, diseases, drugs, immunological or psychological**.\n" +
        "- In India the woman is often blamed, but **more often than not the problem lies with the male partner**.\n" +
        "- Where the cause cannot be corrected, **assisted reproductive technologies (ART)** help.\n" +
        "- **In vitro fertilisation (IVF)** means fertilisation **outside the body** in conditions much like those inside it, followed by **embryo transfer (ET)**. This is the **test tube baby programme**.\n" +
        "- **Ova** from the wife or a donor and **sperms** from the husband or a donor are collected and made to form a **zygote** in the laboratory.\n" +
        "- The zygote or an early embryo with **up to 8 blastomeres** goes into the **fallopian tube (ZIFT)**; an embryo with **more than 8 blastomeres** goes into the **uterus (IUT)**.\n" +
        "- These methods need **very precise handling**, specialised professionals and **costly instruments**, so only a few centres offer them.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Collect gametes", "Ova from wife or donor, sperm from husband or donor"] },
          { cells: ["Fertilise in vitro", "Zygote formed in the laboratory under body-like conditions"] },
          { cells: ["Transfer up to 8 blastomeres", "Into the fallopian tube: ZIFT"] },
          { cells: ["Transfer more than 8 blastomeres", "Into the uterus: IUT"] },
        ],
        caption: "Board 2026 asked a short answer on the test tube baby programme.",
      },
      selfCheckExample: {
        prompt: "In an IVF clinic an embryo has reached the 16-cell stage. Into which organ should it be transferred, and what is the method called?",
        steps: [
          "The rule: up to 8 blastomeres go to the fallopian tube, more than 8 to the uterus.",
          "A 16-cell embryo has more than 8 blastomeres.",
          "So it goes into the uterus, by intra uterine transfer.",
        ],
        answer: "Into the uterus; the method is intra uterine transfer (IUT)",
      },
      practiceSet: [
        { prompt: "Expand IVF.", answer: "In vitro fertilisation" },
        { prompt: "Expand ART.", answer: "Assisted reproductive technologies" },
        { prompt: "Why are IVF facilities found only in a few centres in India?", answer: "They need very precise handling by specialists and costly instruments" },
      ],
      pyqExampleId: "5a7350f0-aebb-4f73-a9b7-88ba7278dd1c",
      traps: [
        {
          title: "Test tube is only the meeting place",
          body: "The baby does not grow in a test tube. Only fertilisation happens outside; the embryo is put back into the fallopian tube or the uterus to develop.",
        },
        {
          title: "Count the blastomeres",
          body: "Up to 8 blastomeres: fallopian tube (ZIFT). More than 8: uterus (IUT). Swapping the two organs is the common slip.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbrh-acronyms",
      name: "ZIFT, GIFT, ICSI and artificial insemination",
      intuition:
        "Each letter set names what is moved and where it goes: a zygote or a gamete, into the tube or the uterus, or a sperm straight into the egg.",
      definition:
        "- **ZIFT: zygote intra fallopian transfer.** A zygote or embryo with up to 8 blastomeres is put into the fallopian tube.\n" +
        "- **IUT: intra uterine transfer.** An embryo with more than 8 blastomeres is put into the uterus.\n" +
        "- Embryos from **in vivo fertilisation** (inside a female) can also be transferred to a woman who cannot conceive.\n" +
        "- **GIFT: gamete intra fallopian transfer.** An **ovum from a donor** is put into the fallopian tube of a woman who **cannot produce ova** but can give a suitable place for fertilisation and growth.\n" +
        "- **ICSI: intra cytoplasmic sperm injection.** A **sperm is injected directly into the ovum** in the laboratory to form an embryo.\n" +
        "- **AI: artificial insemination.** Used when the male cannot inseminate or has a **very low sperm count**. Semen from the husband or a donor is put into the **vagina** or the **uterus (IUI, intra-uterine insemination)**.",
      table: {
        columns: ["Short form", "Full form", "What is placed where"],
        rows: [
          {
            cells: ["ZIFT", "Zygote intra fallopian transfer", "Zygote or embryo (up to 8 cells) into the fallopian tube"],
            noteAmber: "Board 2024 asked the full form of ZIFT.",
          },
          { cells: ["IUT", "Intra uterine transfer", "Embryo (more than 8 cells) into the uterus"] },
          { cells: ["GIFT", "Gamete intra fallopian transfer", "Donor ovum into the fallopian tube"] },
          { cells: ["ICSI", "Intra cytoplasmic sperm injection", "Sperm injected straight into the ovum"] },
          { cells: ["IUI", "Intra-uterine insemination", "Semen into the uterus"] },
        ],
      },
      selfCheckExample: {
        prompt: "A man's semen has very few sperms, but his wife's reproductive system is normal. Which simple technique can help them, and where is the semen placed?",
        steps: [
          "A very low sperm count can be overcome by artificial insemination.",
          "Semen from the husband (or a donor) is collected.",
          "It is placed in the vagina or directly in the uterus; the second is called IUI.",
        ],
        answer: "Artificial insemination; the semen is placed in the vagina or in the uterus (IUI)",
      },
      practiceSet: [
        { prompt: "Expand GIFT.", answer: "Gamete intra fallopian transfer" },
        { prompt: "In which technique is a sperm injected directly into an ovum?", answer: "ICSI, intra cytoplasmic sperm injection" },
        { prompt: "GIFT helps a woman who cannot do what?", answer: "Produce ova, though she can provide a place for fertilisation and growth" },
      ],
      pyqExampleId: "e42edc13-cf3b-4a5b-8ba5-eb85ede3b100",
      traps: [
        {
          title: "Z for zygote, G for gamete",
          body: "ZIFT moves a zygote; GIFT moves a gamete (a donor ovum). Mixing up the first letter changes the whole method.",
        },
        {
          title: "Fallopian, not 'follicle'",
          body: "The F in ZIFT and GIFT is fallopian (tube). Writing 'follicle' or 'foetal' in the full form loses the mark.",
        },
      ],
    },
  ],
};
