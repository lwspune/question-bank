import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_RH_INFERTILITY_NOTE: SubtopicNote = {
  subtopicName: "Infertility",
  title: "Infertility and Assisted Reproductive Technologies",
  oneLineDefinition:
    "When a couple is called infertile and why, the test tube baby programme with its two kinds of embryo transfer, GIFT, ICSI, artificial insemination and IUI, the limits of these methods, and legal adoption.",
  whyItMatters:
    "2 questions, one-mark MCQs from 2025 and 2026, and both turn on one rule: how far the embryo has developed decides whether it goes into the fallopian tube (ZIFT) or the uterus (IUT). Learn the full forms and that rule exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbrh-ivf",
      name: "Infertility and the test tube baby programme (ZIFT)",
      intuition:
        "Some couples cannot have a child even after trying for years. If the egg and sperm cannot meet inside the body, a laboratory can bring them together in a dish and then hand the very young embryo back to the mother's body to grow. A zygote or a tiny embryo is put where a natural one would be at that age: the fallopian tube.",
      definition:
        "- A couple is called **infertile** when they cannot conceive or have children although they have lived together with **unprotected sex for 2 years**.\n" +
        "- Its causes may be **physical, congenital, diseases, drugs, immunological** or even **psychological**.\n" +
        "- In India the woman is often blamed, but **more often than not the problem lies in the male partner**. Infertility clinics can diagnose and correct some disorders.\n" +
        "- Where correction is not possible, couples are helped by **assisted reproductive technologies (ART)**.\n" +
        "- In the **test tube baby programme**, **in vitro fertilisation (IVF)** joins egg and sperm **outside the body**, in conditions close to those inside it, and **embryo transfer (ET)** then returns the young embryo.\n" +
        "- The egg comes from the wife or a donor and the sperm from the husband or a donor; they fuse to give a **zygote in the laboratory**.\n" +
        "- **ZIFT (zygote intra fallopian transfer)**: the **zygote or an early embryo with up to 8 blastomeres** is placed in the **fallopian tube** to complete its development.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Collect the gametes", "Ova from the wife or a donor, sperms from the husband or a donor"] },
          { cells: ["Fertilise in vitro", "The zygote forms in the laboratory under simulated conditions"] },
          { cells: ["Transfer early (ZIFT)", "Zygote or embryo of up to 8 blastomeres goes into the fallopian tube"] },
          { cells: ["Development", "The embryo completes its growth inside the mother's body"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "The baby in the test tube baby programme grows inside its mother's body. Why is the programme still called 'test tube', and what does 'in vitro' mean?",
        steps: [
          "In vitro means outside the living body, in glassware in the laboratory.",
          "Only fertilisation and the first divisions happen in the laboratory; the embryo is then transferred back to the mother's body.",
        ],
        answer: "Fertilisation happens outside the body, in the laboratory (in vitro); only the later development is inside the mother",
      },
      practiceSet: [
        { prompt: "Expand ZIFT.", answer: "Zygote intra fallopian transfer" },
        {
          prompt: "After how long a time of unprotected sexual cohabitation without a child is a couple called infertile?",
          answer: "2 years",
        },
        { prompt: "Give three possible causes of infertility.", answer: "Any three: physical, congenital, diseases, drugs, immunological, psychological" },
      ],
      pyqExampleId: "3968768a-e5c9-46d5-a68a-e454a6b33450",
      traps: [
        {
          title: "Do not blame only the woman",
          body: "NCERT says that more often than not the problem lies in the male partner. An answer that names the female as the usual cause is wrong.",
        },
        {
          title: "Zygote and early embryo both qualify",
          body: "ZIFT can transfer either the zygote or an early embryo. An option that names only one of them is narrower than the book; the option naming both is the full answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbrh-art",
      name: "IUT, GIFT, ICSI and artificial insemination",
      intuition:
        "Each technique fixes a different broken step. A bigger embryo is placed straight in the uterus. A woman who makes no eggs can receive a donor's egg in her tube. A sperm that cannot enter an egg is injected into it. Semen that cannot reach the egg is placed in the female tract by hand.",
      definition:
        "- **IUT (intra uterine transfer)**: an embryo with **more than 8 blastomeres** is placed in the **uterus**.\n" +
        "- Embryos formed by **in vivo fertilisation** (fusion of gametes inside the female) can also be used for such transfers.\n" +
        "- **GIFT (gamete intra fallopian transfer)**: an **ovum from a donor** is placed in the fallopian tube of another female who **cannot produce one** but can provide a suitable place for fertilisation and development. Fertilisation then happens inside her body.\n" +
        "- **ICSI (intra cytoplasmic sperm injection)**: a **sperm is injected directly into the ovum** to form an embryo in the laboratory.\n" +
        "- **Artificial insemination (AI)**: for a male who **cannot inseminate** the female or has **very low sperm counts**. Semen from the **husband or a healthy donor** is put into the **vagina** or the **uterus**. Placing it in the uterus is **IUI (intra-uterine insemination)**.\n" +
        "- Limits of ART: it needs great precision, specialised professionals and **expensive instruments**, so only a few centres offer it; **emotional, religious and social factors** also hold people back.\n" +
        "- **Our laws permit legal adoption**, still one of the best options for couples who want to be parents.",
      table: {
        columns: ["Technique", "Full form", "What is placed or done", "Where"],
        rows: [
          { cells: ["IUT", "Intra uterine transfer", "An embryo past the early stage", "Uterus"] },
          { cells: ["GIFT", "Gamete intra fallopian transfer", "A donor's ovum", "Fallopian tube of a female who cannot produce ova"] },
          { cells: ["ICSI", "Intra cytoplasmic sperm injection", "One sperm injected into the ovum", "Laboratory"] },
          { cells: ["AI", "Artificial insemination", "Semen of the husband or a donor", "Vagina or uterus"] },
          { cells: ["IUI", "Intra-uterine insemination", "Semen of the husband or a donor", "Uterus"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A man has a very low sperm count in his ejaculate, but his wife is healthy. Which simple technique can help them, and what is it called when his semen is placed in her uterus?",
        steps: [
          "Very low sperm counts in the ejaculate are corrected by artificial insemination (AI).",
          "Semen collected from the husband is placed in the female tract; when it goes into the uterus, the method is intra-uterine insemination.",
        ],
        answer: "Artificial insemination; placed in the uterus it is IUI, intra-uterine insemination",
      },
      practiceSet: [
        { prompt: "Expand GIFT.", answer: "Gamete intra fallopian transfer" },
        { prompt: "In which technique is a single sperm injected straight into an ovum?", answer: "ICSI, intra cytoplasmic sperm injection" },
        {
          prompt: "Give two reasons why few couples in India use assisted reproductive technologies.",
          answer: "Any two: they need high precision and specialised staff, the instruments are expensive so only a few centres have them, and emotional, religious and social factors deter people",
        },
      ],
      pyqExampleId: "9cd52821-5af4-41d4-81df-c9daa53214ad",
      traps: [
        {
          title: "IUT moves an embryo, IUI moves semen",
          body: "Intra uterine transfer places an embryo in the uterus. Intra-uterine insemination places semen there. The two full forms differ by one word; expand each with care.",
        },
        {
          title: "GIFT transfers a gamete, so fertilisation is inside",
          body: "In GIFT a donor's ovum goes into the fallopian tube and fertilisation happens in the body. In ZIFT and IUT the zygote or embryo was already formed outside.",
        },
      ],
    },
  ],
};
