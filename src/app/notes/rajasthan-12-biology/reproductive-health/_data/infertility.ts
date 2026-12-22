import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_RH_INFERTILITY_NOTE: SubtopicNote = {
  subtopicName: "Infertility",
  title: "Infertility and Assisted Reproduction (IVF, ZIFT, IUT, GIFT)",
  oneLineDefinition:
    "When a couple is called infertile and why, the test tube baby method with ZIFT and IUT, GIFT, ICSI and artificial insemination, the limits of these techniques, and legal adoption.",
  whyItMatters:
    "2 Rajasthan Board questions, both full forms: ZIFT as a very short answer in 2023, and IUT in 2025 as a short answer that also wants a line on what the technique does. Write each expansion word for word and add where the embryo goes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbrh-ivf",
      name: "Infertility and the test tube baby: IVF with ZIFT",
      intuition:
        "Some couples cannot have a child even after years of trying. A clinic first looks for a cause it can treat. If none can be fixed, the egg and sperm can be brought together in the laboratory, and the tiny embryo is then put back into the woman's body. Where it goes depends on how many cells it has.",
      definition:
        "- **Infertility:** a couple who, after **2 years** of sexual cohabitation **without any protection**, still cannot conceive or produce a child.\n" +
        "- **Causes** may be **physical, congenital, diseases, drugs, immunological** or even **psychological**.\n" +
        "- People in India tend to blame the woman, yet the cause is found **in the man more often than not**.\n" +
        "- **Infertility clinics** diagnose and treat some disorders. Where treatment cannot correct the problem, **assisted reproductive technologies (ART)** help the couple.\n" +
        "- **In vitro fertilisation (IVF)** means fertilisation **outside the body** in conditions close to those inside it, and then **embryo transfer (ET)**. Its everyday name is the **test tube baby programme**.\n" +
        "- Ova from the wife or a donor and sperms from the husband or a donor are made to form a **zygote in the laboratory**.\n" +
        "- **ZIFT (zygote intra fallopian transfer):** the zygote or an early embryo with **up to 8 blastomeres** is placed in the **fallopian tube**.\n" +
        "- Embryos formed by **in vivo fertilisation**, inside a female, can also be used for such transfer.",
      table: {
        columns: ["Term", "Full form or meaning"],
        rows: [
          { cells: ["ART", "Assisted reproductive technologies"] },
          { cells: ["IVF", "In vitro fertilisation: fertilisation outside the body"] },
          { cells: ["ET", "Embryo transfer"] },
          { cells: ["ZIFT", "Zygote intra fallopian transfer: early embryo, up to 8 blastomeres, into the fallopian tube"] },
          { cells: ["In vivo fertilisation", "Fusion of gametes inside the female"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a clinic, an embryo of 4 blastomeres is formed in the laboratory. Into which organ is it transferred, and what is the technique called?",
        steps: [
          "An embryo with up to 8 blastomeres is transferred into the fallopian tube.",
          "4 is fewer than 8, so the embryo goes into the fallopian tube, and this transfer is ZIFT.",
        ],
        answer: "Into the fallopian tube; the technique is ZIFT, zygote intra fallopian transfer",
      },
      practiceSet: [
        { prompt: "Expand IVF.", answer: "In vitro fertilisation" },
        {
          prompt: "After how long of unprotected cohabitation without a child is a couple called infertile?",
          answer: "2 years",
        },
        {
          prompt: "Give three possible causes of infertility named by NCERT.",
          answer: "Any three: physical, congenital, diseases, drugs, immunological, psychological",
        },
        { prompt: "Why is IVF called the test tube baby programme?", answer: "The ovum is fertilised outside the body, in the laboratory" },
      ],
      pyqExampleId: "2d71bb51-2a40-4f83-a95f-ea7b542df28c",
      traps: [
        {
          title: "Expand every word of ZIFT",
          body: "Z is zygote, I is intra, F is fallopian, T is transfer. Writing \"zygote in female tube\" or dropping \"intra\" loses the mark for a full form.",
        },
        {
          title: "The male partner is often the cause",
          body: "The book is clear that the man is more often the cause. Writing that infertility is always the woman's problem is wrong.",
        },
        {
          title: "IVF and ET are two steps",
          body: "IVF is the fertilisation in the laboratory; embryo transfer is placing the embryo in the body afterwards. A full answer names both.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbrh-other-art",
      name: "IUT, GIFT, ICSI and artificial insemination",
      intuition:
        "Each technique fixes a different problem. A bigger embryo needs the uterus, not the tube. A woman who makes no eggs can receive a donor's egg. Sperms that cannot get into an egg can be injected straight in. Semen that cannot be delivered naturally can be placed by a doctor. Pick the method by asking what exactly has gone wrong.",
      definition:
        "- **IUT (intra uterine transfer):** an embryo with **more than 8 blastomeres**, formed by IVF, is placed in the **uterus** to complete its development.\n" +
        "- **GIFT (gamete intra fallopian transfer):** an **ovum collected from a donor** goes into the fallopian tube of a woman who **makes no ova of her own**, though her body can still host fertilisation and growth of the embryo.\n" +
        "- **ICSI (intra cytoplasmic sperm injection):** an embryo is formed in the laboratory by **injecting a sperm directly into the ovum**.\n" +
        "- **Artificial insemination (AI)** corrects infertility when the male **cannot inseminate** the female or has **very low sperm counts**. Semen from the **husband or a healthy donor** is put into the **vagina**, or into the **uterus**, which is **IUI (intra-uterine insemination)**.\n" +
        "- **Limits:** these techniques need very precise handling by **specialised professionals** and **expensive instruments**, so only a **few centres** offer them and few people can afford them. **Emotional, religious and social** factors also hold couples back.\n" +
        "- **Legal adoption** is permitted by our laws and is still one of the best ways for a couple to become parents.",
      table: {
        columns: ["Problem in the couple", "Technique", "What is placed, and where"],
        rows: [
          { cells: ["Embryo past 8 blastomeres", "IUT", "Embryo into the uterus"] },
          { cells: ["Female makes no ova", "GIFT", "Donor ovum into her fallopian tube"] },
          { cells: ["Sperm cannot enter the ovum", "ICSI", "One sperm injected into the ovum, in the laboratory"] },
          {
            cells: ["Male cannot inseminate, or low sperm count", "AI or IUI", "Semen into the vagina, or into the uterus (IUI)"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A husband's ejaculate has a very low sperm count. The doctor collects his semen and places it directly in his wife's uterus. Name this technique and expand it.",
        steps: [
          "Very low sperm counts are corrected by artificial insemination.",
          "When the semen is put into the uterus, the technique is IUI.",
        ],
        answer: "IUI, intra-uterine insemination, a form of artificial insemination",
      },
      practiceSet: [
        { prompt: "Expand GIFT.", answer: "Gamete intra fallopian transfer" },
        { prompt: "Expand ICSI.", answer: "Intra cytoplasmic sperm injection" },
        {
          prompt: "Give two reasons why assisted reproductive technologies reach only a few couples in India.",
          answer: "Any two: need of specialised professionals, expensive instruments, very few centres, emotional, religious and social factors",
        },
        {
          prompt: "In which technique does fertilisation take place inside the body after a donor's ovum is placed in the fallopian tube?",
          answer: "GIFT",
        },
      ],
      pyqExampleId: "ca453fa2-e7e5-412d-a757-704ca0f24eb9",
      traps: [
        {
          title: "IUT moves an embryo, IUI moves semen",
          body: "In IUT (intra uterine transfer) an embryo is placed in the uterus. In IUI (intra-uterine insemination) semen is placed there. The letters look alike; the techniques do not.",
        },
        {
          title: "The cell count decides tube or uterus",
          body: "An early embryo goes into the fallopian tube (ZIFT); a larger one, past the eight-cell stage, goes into the uterus (IUT). Reversing them is a common slip.",
        },
        {
          title: "GIFT transfers a gamete",
          body: "In GIFT the ovum is moved and fertilisation happens inside the body. In ZIFT and IUT it is an embryo made in the laboratory that is moved.",
        },
      ],
    },
  ],
};
