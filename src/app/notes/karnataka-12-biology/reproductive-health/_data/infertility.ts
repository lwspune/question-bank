import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_RH_INFERTILITY_NOTE: SubtopicNote = {
  subtopicName: "Infertility",
  title: "Infertility and Assisted Reproductive Technologies",
  oneLineDefinition:
    "What infertility is and its causes, the assisted reproductive technologies (IVF with ZIFT and IUT, GIFT, ICSI, and artificial insemination with IUI), why few couples can use them, and legal adoption.",
  whyItMatters:
    "3 questions, from the 2025 and 2026 Karnataka II PUC papers. A 2025 MCQ asked which ART corrects a low sperm count (IUI), and the 2026 papers set two-mark answers on how ICSI and AI correct infertility and on how ZIFT differs from IUI.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabrh-ivf-zift",
      name: "Infertility, IVF and the transfers: ZIFT, IUT and GIFT",
      intuition:
        "In IVF the ovum and sperm meet in the laboratory, not in the body, and the early embryo is then placed back in the female. Where it goes depends on its size: a very early one into the fallopian tube, a bigger one into the uterus. GIFT is different: it places an ovum, not an embryo, in the tube.",
      definition:
        "- Many couples are **infertile**: they cannot produce children in spite of unprotected sexual co-habitation. Reasons may be **physical, congenital, diseases, drugs, immunological** or even **psychological**.\n" +
        "- In India the female is often blamed, but **more often than not the problem lies in the male partner**.\n" +
        "- Infertility clinics correct some disorders; where that is not possible, couples are helped by **assisted reproductive technologies (ART)**.\n" +
        "- **IVF** (fertilisation outside the body in almost similar conditions as in the body) followed by **embryo transfer (ET)** is the **test tube baby programme**: ova from the wife or a donor and sperms from the husband or a donor form a **zygote in the laboratory**.\n" +
        "- **ZIFT** (zygote intra fallopian transfer): the zygote or early embryo with **up to 8 blastomeres** goes into the **fallopian tube**.\n" +
        "- **IUT** (intra uterine transfer): an embryo with **more than 8 blastomeres** goes into the **uterus**. Embryos formed by **in vivo** fertilisation can also be transferred.\n" +
        "- **GIFT** (gamete intra fallopian transfer): an **ovum from a donor** is placed in the fallopian tube of a female who **cannot produce one** but can provide a suitable environment for fertilisation.",
      table: {
        columns: ["Technique", "What is transferred", "Where", "Fertilisation happens"],
        rows: [
          { cells: ["ZIFT", "Zygote or early embryo, up to 8 blastomeres", "Fallopian tube", "In the laboratory"] },
          { cells: ["IUT", "Embryo with more than 8 blastomeres", "Uterus", "In the laboratory (or in vivo)"] },
          { cells: ["GIFT", "An ovum from a donor", "Fallopian tube", "Inside the female"] },
          {
            cells: ["IUI", "Semen from the husband or a donor", "Uterus", "Inside the female"],
            noteAmber: "Board 2026 asked how ZIFT differs from IUI: ZIFT moves a zygote made in the laboratory, IUI moves only semen.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "An embryo formed in the laboratory has grown to 16 blastomeres before transfer. Name the technique used and where the embryo is placed.",
        steps: [
          "ZIFT takes the zygote or early embryo with up to 8 blastomeres into the fallopian tube.",
          "16 is more than 8, so the embryo goes into the uterus, which is IUT.",
        ],
        answer: "IUT (intra uterine transfer): the embryo is placed in the uterus",
      },
      practiceSet: [
        { prompt: "Expand GIFT.", answer: "Gamete intra fallopian transfer" },
        { prompt: "By what popular name is IVF with embryo transfer known?", answer: "The test tube baby programme" },
        { prompt: "Give three possible causes of infertility.", answer: "Any three: physical, congenital, diseases, drugs, immunological, psychological" },
      ],
      pyqExampleId: "bac4fb80-4059-49bb-b616-8301ad9b0276",
      traps: [
        {
          title: "Embryos do not always go to the uterus",
          body: "An early embryo with up to 8 blastomeres goes into the fallopian tube (ZIFT). Only an embryo with more than 8 goes into the uterus (IUT).",
        },
        {
          title: "GIFT moves a gamete, not a zygote",
          body: "In GIFT a donor's ovum is placed in the fallopian tube and fertilisation happens inside the body. ZIFT places a zygote made in the laboratory.",
        },
        {
          title: "Infertility is not always the female",
          body: "NCERT says the problem more often than not lies in the male partner. Blaming the female alone is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabrh-icsi-insemination",
      name: "ICSI, artificial insemination and IUI",
      intuition:
        "ICSI forms the embryo in the laboratory by placing one sperm straight into the ovum, instead of leaving the sperms to reach it. If the trouble is only that too few sperms reach the female, artificial insemination simply puts collected semen where it is needed.",
      definition:
        "- **ICSI (intra cytoplasmic sperm injection)**: a specialised procedure to form an **embryo in the laboratory**, in which **a sperm is directly injected into the ovum**.\n" +
        "- **Artificial insemination (AI)** corrects infertility due to the **male partner's inability to inseminate** the female or a **very low sperm count** in the ejaculate.\n" +
        "- In AI, **semen** collected from the **husband or a healthy donor** is artificially introduced into the **vagina** or into the **uterus**. Introducing it into the uterus is **IUI (intra-uterine insemination)**.\n" +
        "- All ART needs **extremely high precision** by specialised professionals and **expensive instrumentation**, so few centres offer it and few people can afford it. **Emotional, religious and social factors** also hold couples back.\n" +
        "- **Our laws permit legal adoption**, still one of the best methods for couples looking for parenthood.",
      table: {
        columns: ["Technique", "Used for", "What is done"],
        rows: [
          { cells: ["ICSI", "Forming an embryo in the laboratory", "One sperm injected directly into the ovum in the laboratory"] },
          {
            cells: ["AI", "Male cannot inseminate, or very low sperm count", "Semen of the husband or a donor put into the vagina or uterus"],
          },
          {
            cells: ["IUI", "Very low sperm count", "Semen put directly into the uterus"],
            pyqExampleId: "93b6acd0-1ceb-45a2-be56-f247e1e5913b",
          },
          { cells: ["Legal adoption", "ART not possible or not affordable", "A child adopted under the law"] },
        ],
      },
      selfCheckExample: {
        prompt: "Many techniques of assisted reproduction exist, yet only a few couples in India can use them. Give two reasons.",
        steps: [
          "ART needs extremely high precision handling by specialised professionals and expensive instruments, so only a few centres have it.",
          "Emotional, religious and social factors also deter couples from adopting these methods.",
        ],
        answer: "They are costly and available in very few centres, and emotional, religious and social factors deter couples",
      },
      practiceSet: [
        { prompt: "Expand ICSI.", answer: "Intra cytoplasmic sperm injection" },
        { prompt: "Expand IUI.", answer: "Intra-uterine insemination" },
        { prompt: "Which option does NCERT call one of the best methods for couples looking for parenthood?", answer: "Legal adoption" },
      ],
      pyqExampleId: "1c49fa8b-6b3e-4ba5-940e-ac2442677759",
      traps: [
        {
          title: "IUI puts in semen, not a zygote",
          body: "For a low sperm count the answer is AI or IUI, where semen is placed in the female. GIFT, ZIFT and IUT move ova, zygotes or embryos, so they are the wrong picks.",
        },
        {
          title: "ICSI happens outside the body",
          body: "In ICSI the embryo is formed in the laboratory. In AI fertilisation happens inside the female. Keep the two apart in a two-mark answer.",
        },
        {
          title: "The donor may be the husband or another man",
          body: "In AI the semen comes from the husband or a healthy donor. Writing \"only a donor\" or \"only the husband\" leaves out half the fact.",
        },
      ],
    },
  ],
};
