import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_HR_SYSTEMS_NOTE: SubtopicNote = {
  subtopicName: "Reproductive Systems and Gametogenesis",
  title: "Reproductive Systems and Gametogenesis",
  oneLineDefinition:
    "The testis with its Leydig and Sertoli cells and the glands that ready the sperm, the ovary, oviduct, uterus and mammary gland, how sperms and ova are made, and the parts of a sperm.",
  whyItMatters:
    "This page has 7 of the chapter's 12 questions. Two are on the male system (Leydig cells, the glands sperms need), two on the female system (the primary sex organ, the mammary lobes), two on gametogenesis and one on the sperm.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbhr-male",
      name: "The male reproductive system",
      intuition:
        "The testis is a factory with two kinds of worker: cells in the tubules that make and feed the sperms, and cells between the tubules that make the hormone. The sperms then pass through a chain of ducts, and the glands along the way add the fluid that lets them mature and swim.",
      definition:
        "- The **testes** lie outside the abdominal cavity in the **scrotum**, which keeps them 2 to 2.5 °C below body temperature, as spermatogenesis needs.\n" +
        "- Each testis has about 250 testicular lobules, each with one to three highly coiled **seminiferous tubules**. The tubules are lined by **male germ cells** (spermatogonia), which form sperms, and **Sertoli cells**, which nourish the germ cells.\n" +
        "- The regions outside the tubules hold **Leydig (interstitial) cells**, which synthesise and secrete testicular hormones, the **androgens**.\n" +
        "- Male accessory ducts: rete testis, vasa efferentia, **epididymis**, **vas deferens**, ejaculatory duct, urethra.\n" +
        "- Accessory glands: paired **seminal vesicles**, a **prostate** and paired **bulbourethral glands**. Their secretions form the seminal plasma, rich in fructose, calcium and some enzymes; the bulbourethral secretion also lubricates the penis.\n" +
        "- The secretions of the **epididymis, vas deferens, seminal vesicle and prostate** are essential for the **maturation and motility** of sperms.",
      table: {
        columns: ["Cell or gland", "Role"],
        rows: [
          { cells: ["Spermatogonia", "Form sperms"] },
          { cells: ["Sertoli cells", "Nourish the germ cells"] },
          { cells: ["Leydig cells", "Secrete androgens"] },
          { cells: ["Seminal vesicles, prostate", "Seminal plasma (fructose, calcium, enzymes)"] },
          { cells: ["Bulbourethral glands", "Lubricate the penis"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do the testes hang outside the body in the scrotum?",
        steps: ["Spermatogenesis needs a temperature lower than the body's."],
        answer: "To keep them 2 to 2.5 °C below body temperature",
      },
      practiceSet: [
        { prompt: "Which cells nourish the male germ cells?", answer: "Sertoli cells" },
        { prompt: "Which sugar does seminal plasma contain?", answer: "Fructose" },
        { prompt: "Name the paired accessory glands of the male.", answer: "Seminal vesicles and bulbourethral glands" },
      ],
      pyqExampleId: "94679a7b-d5e2-4d07-a780-6db16cfe6d04",
      traps: [
        {
          title: "Leydig cells make hormone, Sertoli cells feed",
          body: "Leydig cells lie between the tubules and secrete androgens. Sertoli cells lie inside the tubules and nourish the germ cells.",
        },
        {
          title: "GnRH and FSH are not testicular",
          body: "GnRH comes from the hypothalamus and FSH from the pituitary. The testis itself, through its Leydig cells, makes androgens.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbhr-female",
      name: "The female reproductive system",
      intuition:
        "The female system has a pair of ovaries that make the ova and the hormones, a pair of tubes that catch an ovum and carry it, the uterus where a baby grows, and the external parts. The mammary glands are part of the system too, for feeding the baby after birth.",
      definition:
        "- The female reproductive system has a pair of **ovaries**, a pair of **oviducts** (fallopian tubes), the **uterus**, the **cervix**, the **vagina** and the external genitalia, along with a pair of **mammary glands**.\n" +
        "- The ovaries produce the female gamete (**ovum**) and several steroid hormones (ovarian hormones). Each ovary has an ovarian stroma with an outer cortex and inner medulla.\n" +
        "- Each **oviduct** has an **infundibulum** with finger-like **fimbriae** that collect the ovum after ovulation, then the wider **ampulla** and the **isthmus**.\n" +
        "- The **uterus** (womb) opens into the vagina through the narrow **cervix**. Its wall has three layers: the outer perimetrium, the middle thick **myometrium** of smooth muscle, and the inner glandular **endometrium**, which changes in each menstrual cycle.\n" +
        "- **Mammary gland**: the glandular tissue of each breast is divided into **15 to 20 mammary lobes**, holding clusters of cells called alveoli that secrete milk. The milk passes through mammary tubules, ducts, the mammary ampulla and the lactiferous duct.",
      table: {
        columns: ["Part", "Feature"],
        rows: [
          { cells: ["Fimbriae", "Collect the ovum after ovulation"] },
          { cells: ["Ampulla", "Wider part of the oviduct"] },
          { cells: ["Myometrium", "Smooth muscle of the uterus"] },
          { cells: ["Endometrium", "Glandular lining; changes each cycle"] },
          { cells: ["Mammary lobes", "15 to 20 per breast"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which layer of the uterine wall contracts strongly during childbirth?",
        steps: ["The middle layer is thick smooth muscle."],
        answer: "The myometrium",
      },
      practiceSet: [
        { prompt: "What collects the ovum after ovulation?", answer: "The fimbriae of the infundibulum" },
        { prompt: "Into how many lobes is each mammary gland divided?", answer: "15 to 20" },
        { prompt: "Which layer of the uterus changes in each cycle?", answer: "The endometrium" },
      ],
      pyqExampleId: "2fc7cee9-41f5-4e1a-ba1d-8bb57a1f02bc",
      traps: [
        {
          title: "Fimbriae belong to the oviduct",
          body: "The finger-like fimbriae are at the infundibulum, the funnel end of the oviduct. They are not part of the ovary or the uterus.",
        },
        {
          title: "Endometrium is the lining, myometrium the muscle",
          body: "The endometrium lines the uterus and is shed in menstruation; the myometrium is the muscle that contracts at birth.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbhr-gametogenesis",
      name: "Spermatogenesis and oogenesis",
      intuition:
        "Both sexes start with diploid germ cells that multiply by mitosis, grow, and then halve their chromosomes by meiosis. The difference is the timing: a male keeps making sperms from puberty, while a female's oogonia are all formed before birth and her oocytes wait, paused in meiosis, for years.",
      definition:
        "- **Spermatogenesis** begins at puberty. **Spermatogonia** (2n, 46 chromosomes) multiply by mitosis; some grow into **primary spermatocytes**.\n" +
        "- A primary spermatocyte completes the first meiotic division to form two equal **secondary spermatocytes**, which complete the second meiotic division to form four **spermatids** (23 chromosomes each).\n" +
        "- Spermatids are transformed into **spermatozoa** (sperms) by **spermiogenesis**; their release from the seminiferous tubules is **spermiation**.\n" +
        "- **Oogenesis** starts during foetal development: millions of **oogonia** form in each foetal ovary, and no more are added after birth.\n" +
        "- Oogonia start meiosis and stop in prophase I as **primary oocytes**. At puberty, a primary oocyte in a tertiary follicle completes meiosis I, forming a large **secondary oocyte** and a tiny first polar body.\n" +
        "- The secondary oocyte completes meiosis II only when a sperm enters it, forming the **ovum** and a second polar body.",
      table: {
        columns: ["Male", "Female"],
        rows: [
          { cells: ["Spermatogonia", "Oogonia"] },
          { cells: ["Primary spermatocyte", "Primary oocyte"] },
          { cells: ["Secondary spermatocyte", "Secondary oocyte"] },
          { cells: ["Spermatid → sperm", "Ovum (after sperm entry)"] },
          { cells: ["Four sperms per primary spermatocyte", "One ovum per primary oocyte"] },
        ],
      },
      selfCheckExample: {
        prompt: "How many sperms come from one primary spermatocyte?",
        steps: ["Meiosis I gives two secondary spermatocytes.", "Meiosis II gives two spermatids from each."],
        answer: "Four",
      },
      practiceSet: [
        { prompt: "When does the secondary oocyte complete meiosis II?", answer: "When a sperm enters it" },
        { prompt: "What is the transformation of spermatids into sperms called?", answer: "Spermiogenesis" },
        { prompt: "When are oogonia formed?", answer: "During foetal development" },
      ],
      pyqExampleId: "04b6b874-67fb-46fc-b64c-d1aee9b367a4",
      traps: [
        {
          title: "Spermiogenesis is not spermiation",
          body: "Spermiogenesis turns spermatids into sperms; spermiation is the release of sperms from the seminiferous tubules.",
        },
        {
          title: "Oocytes before ovum",
          body: "The order is oogonium, primary oocyte, secondary oocyte, ovum. The ovum forms last, only after a sperm enters.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbhr-sperm",
      name: "Structure of a sperm",
      intuition:
        "A sperm is a delivery package built for one trip. The head carries the cargo and the tool to break in, the middle piece is the engine room, and the tail is the propeller.",
      definition:
        "- A sperm is a microscopic structure with a **head**, **neck**, **middle piece** and **tail**, covered by a plasma membrane.\n" +
        "- The **head** has an elongated haploid **nucleus**, covered at the front by a cap-like **acrosome** filled with enzymes that help the sperm enter the ovum.\n" +
        "- The **middle piece** holds numerous **mitochondria**, which produce the **energy** for the movement of the tail.\n" +
        "- The **tail** moves the sperm, giving the motility essential for fertilisation.\n" +
        "- A man ejaculates about 200 to 300 million sperms in a coitus; for normal fertility at least 60% must have normal shape and size, and at least 40% must show vigorous motility.",
      table: {
        columns: ["Part", "Contains or does"],
        rows: [
          { cells: ["Acrosome", "Enzymes for entering the ovum"] },
          { cells: ["Head", "Haploid nucleus"] },
          { cells: ["Middle piece", "Mitochondria: energy for movement"] },
          { cells: ["Tail", "Moves the sperm"] },
        ],
      },
      selfCheckExample: {
        prompt: "What do the acrosome's enzymes help the sperm do?",
        steps: ["The acrosome caps the head that first meets the ovum."],
        answer: "Enter (penetrate) the ovum",
      },
      practiceSet: [
        { prompt: "Which part of the sperm holds the nucleus?", answer: "The head" },
        { prompt: "What share of sperms must show vigorous motility for normal fertility?", answer: "At least 40%" },
        { prompt: "What caps the sperm head?", answer: "The acrosome" },
      ],
      pyqExampleId: "8d877c29-e451-4ccf-8c6d-c783d095e247",
      traps: [
        {
          title: "The acrosome is for entry",
          body: "The acrosome's enzymes dissolve a way into the ovum. They do not make the sperm swim.",
        },
        {
          title: "The nucleus is haploid",
          body: "The sperm nucleus carries one set of chromosomes (23 in humans), so the zygote gets one set from each parent.",
        },
      ],
    },
  ],
};
