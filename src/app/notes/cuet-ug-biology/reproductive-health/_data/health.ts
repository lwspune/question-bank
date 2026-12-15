import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_RH_HEALTH_NOTE: SubtopicNote = {
  subtopicName: "MTP, STIs and Assisted Reproduction",
  title: "MTP, STIs and Assisted Reproduction",
  oneLineDefinition:
    "The law on medical termination of pregnancy in India, the common sexually transmitted infections and how they spread, and the assisted reproductive technologies that help infertile couples.",
  whyItMatters:
    "This page has 5 of the chapter's 11 questions. One is on the MTP law, two on sexually transmitted infections (one that is not, one that is curable), and two are match lists of assisted reproductive technologies.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbrh-mtp-sti",
      name: "MTP and sexually transmitted infections",
      intuition:
        "Two areas of reproductive health that need care and law. Termination of pregnancy is allowed only within set limits and with doctors' opinions. Sexually transmitted infections often start with mild signs, so people delay treatment, and the delay is what makes them dangerous.",
      definition:
        "- **Medical termination of pregnancy (MTP)** is the intentional or voluntary termination of pregnancy before full term. About 45 to 50 million MTPs happen in the world every year, about one-fifth of all conceived pregnancies.\n" +
        "- India legalised MTP in **1971**. Under the **MTP (Amendment) Act, 2017**, a pregnancy may be terminated in the first **12 weeks** on the opinion of **one** registered medical practitioner, and between **12 and 24 weeks** on the opinion of **two**, on grounds such as risk to the woman's life or a serious abnormality in the child. MTPs are considered relatively **safe during the first trimester**.\n" +
        "- **Sexually transmitted infections (STIs)**, also called venereal or reproductive tract infections: **gonorrhoea, syphilis, genital herpes, chlamydiasis, genital warts, trichomoniasis, hepatitis-B and HIV**.\n" +
        "- Hepatitis-B and HIV also spread by sharing injection needles or surgical instruments, by blood transfusion, and from an infected mother to the foetus.\n" +
        "- Early symptoms are minor (itching, fluid discharge, slight pain, swellings in the genital region), so they are often ignored. Untreated, STIs can lead to pelvic inflammatory disease, abortions, still births, ectopic pregnancy, infertility and even cancer of the reproductive tract. People aged 15 to 24 are most at risk.\n" +
        "- Prevention: avoid sex with unknown partners or multiple partners, always use condoms, and see a doctor early for any doubt.\n" +
        "- **Filariasis** is spread by the *Culex* mosquito, not sexually.",
      table: {
        columns: ["MTP rule (2017 Act)", "Detail"],
        rows: [
          { cells: ["Legal in India since", "1971"] },
          { cells: ["Up to 12 weeks", "Opinion of one registered medical practitioner"] },
          { cells: ["12 to 24 weeks", "Opinion of two registered medical practitioners"] },
          { cells: ["Safest period", "First trimester"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name two STIs that can also pass from mother to foetus or through shared needles.",
        steps: ["NCERT names two infections that spread through blood as well as sexually."],
        answer: "Hepatitis-B and HIV",
      },
      practiceSet: [
        { prompt: "In which year did India legalise MTP?", answer: "1971" },
        { prompt: "Which age group is most at risk of STIs?", answer: "15 to 24 years" },
        { prompt: "Name a complication of an untreated STI.", answer: "Pelvic inflammatory disease (also ectopic pregnancy, infertility)" },
      ],
      pyqExampleId: "bf3233f4-5a03-493f-94b1-f4867cadc3c4",
      traps: [
        {
          title: "Not after 24 weeks",
          body: "The 2017 Act allows MTP up to 24 weeks, with two practitioners' opinion after 12 weeks. It does not allow MTP beyond 24 weeks on that basis.",
        },
        {
          title: "Filariasis is not an STI",
          body: "Filariasis is spread by the Culex mosquito. Chlamydiasis, genital herpes and trichomoniasis are sexually transmitted.",
        },
        {
          title: "Minor symptoms, serious results",
          body: "STIs often begin with mild itching or discharge. Ignored, they can cause infertility and ectopic pregnancy, so early treatment matters.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbrh-art",
      name: "Infertility and assisted reproductive technologies",
      intuition:
        "Each technique fixes a different broken link. If fertilisation fails inside the body, do it in a dish and put the embryo back; if a sperm cannot get in, inject it; if sperms cannot reach the ovum, place the semen closer. Learn each name by where the gamete or embryo is placed and how far it has developed.",
      definition:
        "- **Infertility**: couples unable to produce children in spite of unprotected sexual co-habitation. The cause may be in the male or the female partner.\n" +
        "- **In vitro fertilisation (IVF)** with **embryo transfer (ET)**, the 'test tube baby' programme: ova from the wife or a donor and sperms from the husband or a donor are fused in the lab, and the zygote or embryo is transferred.\n" +
        "- **ZIFT** (zygote intra fallopian transfer): the zygote or early embryo, **up to 8 blastomeres**, is transferred into the **fallopian tube**.\n" +
        "- **IUT** (intra uterine transfer): an embryo with **more than 8 blastomeres** is transferred into the **uterus**.\n" +
        "- **ICSI** (intra cytoplasmic sperm injection): an embryo is formed in the laboratory by **injecting a sperm directly into the ovum**.\n" +
        "- **Artificial insemination (AI)**: semen collected from the husband or a healthy donor is artificially introduced into the vagina or into the uterus (**IUI**, intra-uterine insemination). It is used when the male cannot inseminate the female or has a very low sperm count.\n" +
        "- These methods need highly trained professionals and are very expensive. **Adoption** is another option.",
      table: {
        columns: ["Technique", "What is transferred", "Where"],
        rows: [
          { cells: ["ZIFT", "Zygote or embryo up to 8 blastomeres", "Fallopian tube"] },
          { cells: ["IUT", "Embryo with more than 8 blastomeres", "Uterus"] },
          { cells: ["ICSI", "Sperm injected into the ovum", "In the laboratory"] },
          { cells: ["IUI", "Semen", "Uterus"] },
        ],
      },
      selfCheckExample: {
        prompt: "A man's sperm count is very low. Which simple technique places his semen directly in the uterus?",
        steps: ["Semen is collected and introduced artificially into the female tract."],
        answer: "Intra-uterine insemination (IUI), a kind of artificial insemination",
      },
      practiceSet: [
        { prompt: "What is the 'test tube baby' programme?", answer: "In vitro fertilisation followed by embryo transfer" },
        { prompt: "In ICSI, where is the sperm placed?", answer: "Directly into the ovum" },
        { prompt: "Name one alternative to these technologies for a childless couple.", answer: "Adoption" },
      ],
      pyqExampleId: "25663922-5f1c-466c-82f5-1fdc5217fdba",
      traps: [
        {
          title: "ICSI injects, IVF mixes",
          body: "In plain IVF the ova and sperms are brought together in the laboratory; in ICSI a single sperm is injected straight into the ovum.",
        },
        {
          title: "IUI moves semen, not an embryo",
          body: "Intra-uterine insemination places semen in the uterus; no embryo is made outside the body.",
        },
        {
          title: "Infertility can be in either partner",
          body: "The cause of infertility may lie with the male or the female partner, not only with the woman.",
        },
      ],
    },
  ],
};
