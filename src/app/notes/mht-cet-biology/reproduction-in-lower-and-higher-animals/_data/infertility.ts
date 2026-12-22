import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_INFERTILITY_NOTE: SubtopicNote = {
  subtopicName: "Infertility",
  title: "Infertility: Causes and Assisted Reproductive Technologies",
  oneLineDefinition:
    "What infertility is, its common causes, and how IVF, ZIFT, GIFT, ICSI, artificial insemination and IUI each help a couple to have a child.",
  whyItMatters:
    "2 questions: one from 2025 (9 April Shift II) and one from 2026 (22 April Shift I), both on ZIFT. Learn what is placed where in each ART and the two will not catch you.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-art",
      name: "Assisted reproductive technologies",
      intuition:
        "Each technique fixes one broken step. If the egg and sperm cannot meet inside, join them in a dish and put the zygote back. If the sperm cannot get in, inject it. If the sperm cannot be delivered, place it with a syringe.",
      definition:
        "**Infertility** is the inability to conceive naturally after one year of regular unprotected intercourse. Causes may be physical, congenital, disease, immunological or psychological: in females often **PCOS**, hormonal imbalance or endometriosis; in males a **low sperm count**.\n\n" +
        "**Assisted reproductive technologies (ART):**\n" +
        "- **IVF (in vitro fertilization):** egg and sperm are combined **outside the body** in a dish to form a zygote.\n" +
        "- **ZIFT (zygote intra fallopian transfer):** for a **blocked fallopian tube**; the egg is fertilized outside by IVF and the **zygote or early embryo (up to 8 blastomeres)** is placed in the **fallopian tube**.\n" +
        "- **GIFT (gamete intra fallopian transfer):** an **ovum** (from a donor) and sperms are placed in the **fallopian tube** of a female, where fertilization happens inside; success about 30 percent.\n" +
        "- **ICSI (intra cytoplasmic sperm injection):** a **single sperm** is injected into the cytoplasm of an ovum in the laboratory.\n" +
        "- **Artificial insemination (AI):** sperms are placed in the **cervix** when the male cannot inseminate (very low count).\n" +
        "- **IUI (intra uterine insemination):** like AI, but sperms are placed in the **uterine cavity**.",
      table: {
        columns: ["Technique", "What is placed", "Where"],
        rows: [
          { cells: ["ZIFT", "Zygote or early embryo fertilized outside", "Fallopian tube"], pyqExampleId: "2f5a1411-2f0d-44e8-95a6-f5d6ef7460f1" },
          { cells: ["GIFT", "Ovum and sperms (gametes)", "Fallopian tube"] },
          { cells: ["ICSI", "A single sperm", "Cytoplasm of the ovum, in the laboratory"] },
          { cells: ["AI", "Sperms", "Cervix"] },
          { cells: ["IUI", "Sperms", "Uterine cavity"] },
        ],
      },
      pyqExampleId: "6c6f96d3-18af-4ce3-9d5d-dc1061aa01cb",
      selfCheckExample: {
        prompt: "A man's sperms are healthy but too few for natural conception, and the doctor places a collected sample directly into the woman's uterus. Name the technique, and say how it differs from artificial insemination.",
        steps: [
          "Placing collected sperms into the uterine cavity is IUI (intra uterine insemination).",
          "Artificial insemination places them in the cervix instead.",
        ],
        answer: "IUI; sperms go into the uterus in IUI but into the cervix in artificial insemination.",
      },
      practiceSet: [
        { prompt: "In which ART is a single sperm injected into the ovum?", answer: "ICSI" },
        { prompt: "In GIFT, what is transferred into the fallopian tube?", answer: "Gametes: an ovum and sperms" },
        { prompt: "Define infertility.", answer: "Inability to conceive naturally after one year of regular unprotected intercourse" },
        { prompt: "Name one common physical cause of infertility in females.", answer: "Any one: PCOS, hormonal imbalance, endometriosis" },
      ],
      traps: [
        {
          title: "Z for zygote, G for gametes",
          body: "**ZIFT** transfers a **zygote** made outside the body; **GIFT** transfers **gametes**, so fertilization happens inside. Both go into the fallopian tube.",
        },
        {
          title: "Embryo into the uterus is not ZIFT",
          body: "ZIFT places the zygote in the **fallopian tube**. Putting an embryo into the uterus, or sperms into the tube, is a different method.",
        },
      ],
    },
  ],
};
