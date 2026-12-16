import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_RH_INFERTILITY_NOTE: SubtopicNote = {
  subtopicName: "Infertility",
  title: "Infertility and Assisted Reproductive Technologies",
  oneLineDefinition:
    "What infertility is and why it happens, the assisted reproductive technologies (IVF with ZIFT and IUT, GIFT, ICSI, AI and IUI), their limits, and legal adoption.",
  whyItMatters:
    "21 questions, and eighteen of them come from board papers in 2023, 2024, 2025 and 2026, eight in 2024 alone. The board's favourite task is to expand the abbreviations ZIFT, IUT, GIFT, ICSI and IUI and explain each, then pick the right technique for a case: a blocked oviduct, a low sperm count, a male who cannot inseminate. Know which techniques involve fertilisation outside the body and which do not.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbrh-infertility",
      name: "Infertility, its causes, and adoption",
      intuition:
        "A couple is infertile when they cannot have children despite trying for a long time. The cause can lie with either partner, and more often than not with the male. Clinics can correct some problems; for the rest there are special techniques, and there is always legal adoption.",
      definition:
        "- **Infertility** is the inability to conceive or produce children even after **2 years of unprotected sexual cohabitation**.\n" +
        "- The reasons could be many: **physical, congenital, diseases, drugs, immunological** or even **psychological**.\n" +
        "- In India the female is often blamed, but **more often than not the problem lies in the male partner**.\n" +
        "- **Infertility clinics** can diagnose and correct some disorders. Where correction is not possible, couples are helped by **assisted reproductive technologies (ART)**.\n" +
        "- ART needs extremely high precision, specialised professionals and **expensive instrumentation**, so it is available only in very few centres; **emotional, religious and social factors** are also deterrents in the adoption of these methods.\n" +
        "- **Our laws permit legal adoption**, and it is as yet one of the best methods for couples looking for parenthood.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Definition", "No children after 2 years of unprotected cohabitation"] },
          {
            cells: ["Where the problem lies", "Either partner; more often than not the male"],
            pyqExampleId: "da0aa950-2b93-42bd-b742-9db1d487afb4",
            noteAmber: "An NCERT exercise has a true/false statement on the definition and cause of infertility.",
          },
          {
            cells: ["Limits of ART", "Precision, cost, few centres; emotional, religious and social deterrents"],
          },
          { cells: ["Alternative", "Legal adoption"] },
        ],
      },
      selfCheckExample: {
        prompt: "A couple has tried for one year without contraception and has no child. Can they yet be called infertile?",
        steps: [
          "Infertility is the inability to conceive or produce children even after 2 years of unprotected sexual cohabitation.",
          "One year is less than two, so the definition is not yet met.",
        ],
        answer: "No: infertility is defined only after two years of unprotected sexual cohabitation",
      },
      practiceSet: [
        { prompt: "Give three possible causes of infertility.", answer: "Any three: physical, congenital, diseases, drugs, immunological, psychological" },
        { prompt: "Expand ART.", answer: "Assisted reproductive technologies" },
        { prompt: "Why are ART facilities available to only a few people?", answer: "They need high precision, specialised professionals and expensive instruments, so only a few centres have them" },
      ],
      pyqExampleId: "e44e977a-3c37-4108-adaf-6f29c6ed47b8",
      traps: [
        {
          title: "Infertility is not always the female",
          body: "NCERT says the problem lies more often than not in the male partner. An answer that blames the female alone is wrong.",
        },
        {
          title: "Two years, unprotected",
          body: "Infertility is defined after 2 years of unprotected sexual cohabitation. Leave out either part and the definition is incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbrh-ivf",
      name: "IVF with embryo transfer: ZIFT, IUT and GIFT",
      intuition:
        "In IVF the egg and sperm meet in a dish in the laboratory, not in the body, and the early embryo is then put back. Where it goes depends on its size: a very early embryo into the fallopian tube, a bigger one into the uterus. GIFT is different: an egg, not an embryo, goes into the tube, and fertilisation happens inside the body.",
      definition:
        "- **In vitro fertilisation (IVF)** is fertilisation **outside the body** in almost similar conditions as in the body, followed by **embryo transfer (ET)**. It is popularly called the **test tube baby programme**.\n" +
        "- Ova from the wife or a donor and sperms from the husband or a donor are induced to form a **zygote under simulated conditions in the laboratory**.\n" +
        "- **ZIFT** (zygote intra fallopian transfer): the zygote or early embryo with **up to 8 blastomeres** is transferred into the **fallopian tube**.\n" +
        "- **IUT** (intra uterine transfer): an embryo with **more than 8 blastomeres** is transferred into the **uterus**.\n" +
        "- Embryos formed by **in vivo fertilisation** (fusion of gametes within the female) can also be used for such transfer.\n" +
        "- **GIFT** (gamete intra fallopian transfer): an **ovum collected from a donor** is transferred into the fallopian tube of another female **who cannot produce one** but can provide a suitable environment for fertilisation and development.",
      table: {
        columns: ["Technique", "What is transferred", "Where"],
        rows: [
          {
            cells: ["ZIFT", "Zygote or early embryo, up to 8 blastomeres", "Fallopian tube"],
            pyqExampleId: "68827ab2-9599-4894-9696-2455ef4453f4",
            noteAmber: "Board 2023 asked you to expand ZIFT, ICSI, IUT and GIFT, and say which is not an IVF procedure.",
          },
          { cells: ["IUT", "Embryo with more than 8 blastomeres", "Uterus"] },
          {
            cells: ["GIFT", "An ovum from a donor", "Fallopian tube of a female who cannot produce one"],
            pyqExampleId: "a76fadb5-d599-4825-ab7b-0178d4eeecd2",
            noteAmber: "Board 2024 asked why IVF is so named, and the difference between GIFT and ZIFT.",
          },
          {
            cells: ["Embryo transfer (ET)", "Not always into the uterus", "Early embryo: fallopian tube; later embryo: uterus"],
            pyqExampleId: "02549210-69ff-43f1-b57a-1aa01c499ee7",
            noteAmber: "An NCERT exercise asks you to correct \"embryos are always transferred into the uterus\".",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A woman cannot produce ova but her fallopian tubes and uterus are healthy. Which technique places a donor's ovum in her body, and where does fertilisation happen?",
        steps: [
          "GIFT transfers an ovum collected from a donor into the fallopian tube of a female who cannot produce one.",
          "The tube provides a suitable environment, so fertilisation happens inside her body.",
        ],
        answer: "GIFT; fertilisation takes place inside her body, in the fallopian tube",
      },
      practiceSet: [
        { prompt: "Expand ZIFT.", answer: "Zygote intra fallopian transfer" },
        { prompt: "Why is IVF called the test tube baby programme?", answer: "Fertilisation takes place outside the body, in the laboratory" },
        { prompt: "Expand GIFT.", answer: "Gamete intra fallopian transfer" },
      ],
      pyqExampleId: "adcb1927-f82b-4140-93a6-d8480510caac",
      traps: [
        {
          title: "GIFT moves a gamete, ZIFT moves a zygote",
          body: "In GIFT an ovum is transferred and fertilisation is in the body. In ZIFT the zygote formed in the laboratory is transferred.",
        },
        {
          title: "The blastomere count decides tube or uterus",
          body: "Up to 8 blastomeres go into the fallopian tube (ZIFT); more than 8 go into the uterus (IUT).",
        },
        {
          title: "IUT is not IUI",
          body: "IUT is intra uterine transfer of an embryo. IUI is intra-uterine insemination of semen. Expand each carefully.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbrh-icsi",
      name: "ICSI and artificial insemination",
      intuition:
        "Some couples' problem is the sperm. In ICSI a single sperm is injected straight into the egg in the laboratory, so the sperm does not need to swim or get through the egg's layers. In artificial insemination, semen is placed into the woman's tract by hand, for men who cannot inseminate or have very few sperms.",
      definition:
        "- **ICSI** (intra cytoplasmic sperm injection) is a specialised procedure to form an embryo **in the laboratory**, in which a **sperm is directly injected into the ovum**.\n" +
        "- **Artificial insemination (AI)** treats infertility due to the **inability of the male partner to inseminate** the female, or **very low sperm counts** in the ejaculate.\n" +
        "- In AI, semen collected from the **husband or a healthy donor** is artificially introduced into the **vagina** or into the **uterus**. When it goes into the uterus, it is **IUI** (intra-uterine insemination).",
      table: {
        columns: ["Technique", "What is done", "Used when"],
        rows: [
          {
            cells: ["ICSI", "A sperm is injected directly into the ovum in the laboratory", "To form an embryo in the laboratory"],
            pyqExampleId: "feccc5b6-7cec-41bf-aad2-ac8643f2cde6",
            noteAmber: "Board 2024 MCQ: identify the technique shown in a diagram of assisted reproduction.",
          },
          {
            cells: ["AI", "Semen from husband or donor put into the vagina or uterus", "Male cannot inseminate, or very low sperm count"],
          },
          {
            cells: ["IUI", "AI with the semen placed in the uterus", "As for AI"],
            pyqExampleId: "578869d7-e652-4a52-a924-e0ebb9d5b69c",
            noteAmber: "Board 2024 asked you to explain IUI and IUT.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In ICSI, which steps of natural fertilisation are skipped?",
        steps: [
          "The sperm is placed directly inside the ovum by injection in the laboratory.",
          "So it does not have to swim to the ovum or pass through the layers around it.",
        ],
        answer: "The sperm's journey to the ovum and its entry through the ovum's layers",
      },
      practiceSet: [
        { prompt: "Expand ICSI.", answer: "Intra cytoplasmic sperm injection" },
        { prompt: "Expand IUI.", answer: "Intra-uterine insemination" },
        { prompt: "A man's sperms cannot reach the ovum on their own. Which laboratory technique can still form an embryo with his sperm?", answer: "ICSI, in which a sperm is injected directly into the ovum" },
      ],
      pyqExampleId: "35ad7ea9-4a15-464f-b44a-15b036fa250a",
      traps: [
        {
          title: "ICSI is in vitro, AI is in vivo",
          body: "In ICSI the embryo forms in the laboratory. In AI the semen is placed in the female and fertilisation happens inside her body.",
        },
        {
          title: "Match the technique to the problem",
          body: "Case questions describe the problem; match it. A male who cannot inseminate or has very low sperm counts is helped by AI; a blocked oviduct needs a transfer that skips the tube.",
        },
      ],
    },
  ],
};
