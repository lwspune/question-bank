import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_RP_HUMAN_NOTE: SubtopicNote = {
  subtopicName: "Reproduction in Human Beings",
  title: "Reproduction in Human Beings",
  oneLineDefinition:
    "At puberty the testes start making sperms and the ovaries release eggs; fertilisation happens in the oviduct, the embryo implants in the uterus and is fed through the placenta, and contraception and safe practices protect reproductive health.",
  whyItMatters:
    "50 questions, forty-one of them from the board papers. The male and female reproductive systems were each asked every year from 2022 to 2026: the job of each organ, why the testes sit in the scrotum, the site of fertilisation and implantation, the placenta, and what happens when the egg is not fertilised. The board also asks about contraceptive methods, sexually transmitted diseases and the ban on prenatal sex determination.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsrp-female",
      name: "The female reproductive system, pregnancy and menstruation",
      intuition:
        "Each month the body gets ready for a baby that may not come: an egg travels down the oviduct and the uterus lines itself with a soft, blood-rich bed. If a sperm meets the egg, the embryo settles into that bed; if not, the bed is shed.",
      definition:
        "- The **ovaries** contain thousands of immature eggs at birth. From **puberty**, one egg matures and is released **every month** by one of the ovaries. The ovaries also make **hormones**.\n" +
        "- The egg is carried to the uterus by the **oviduct (fallopian tube)**. **Fertilisation** happens in the **oviduct**, when a sperm meets the egg.\n" +
        "- The two oviducts join into the elastic, bag-like **uterus**, which opens into the **vagina** through the **cervix**. Sperms enter through the vagina.\n" +
        "- The **zygote** divides and the embryo is **implanted** in the lining of the **uterus**. Each month the lining becomes **thick and spongy**, rich in blood, ready to nourish an embryo.\n" +
        "- The **placenta** is a **disc embedded in the uterine wall**. It has **villi** on the embryo's side, which give a **large surface area** for **glucose and oxygen** to pass from the mother's blood to the embryo, and for **wastes** to pass back. Development takes about **nine months**.\n" +
        "- If the egg is **not fertilised**, it lives about a day; the lining is not needed and breaks down, coming out through the vagina as blood and mucus: **menstruation**, about every month, lasting two to eight days.",
      formula: {
        label: "From egg to embryo",
        latex: "\\text{Ovary (egg)} \\rightarrow \\text{Oviduct (fertilisation)} \\rightarrow \\text{Zygote} \\rightarrow \\text{Uterus (implantation)} \\rightarrow \\text{Embryo fed by placenta}",
      },
      authoredExample: {
        prompt: "Explain the events from the time a sperm reaches the oviduct till the embryo develops. Give the role of the placenta.",
        steps: [
          "The sperm meets the egg in the oviduct and fertilises it, forming a zygote.",
          "The zygote divides and moves to the uterus, where the embryo is implanted in the thick lining.",
          "The placenta, a disc in the uterine wall with villi on the embryo's side, passes glucose and oxygen from the mother's blood to the embryo and takes wastes back.",
        ],
        answer: "Fertilisation in the oviduct, implantation in the uterus, nourishment through the placenta",
      },
      selfCheckExample: {
        prompt: "What happens when the egg is not fertilised?",
        steps: [
          "The thick lining of the uterus is not needed.",
          "It breaks down and is shed through the vagina as blood and mucus.",
        ],
        answer: "Menstruation: the uterine lining is shed",
      },
      practiceSet: [
        { prompt: "Name the site of fertilisation in the human female.", answer: "Oviduct (fallopian tube)" },
        { prompt: "Where does implantation of the embryo take place?", answer: "Uterus" },
        { prompt: "How many chromosomes are there in a human zygote?", answer: "46" },
        { prompt: "What happens if the oviduct is blocked?", answer: "The sperm cannot reach the egg, so fertilisation cannot take place" },
      ],
      pyqExampleId: "9e334d3c-eea4-4f45-bcbb-5d75f6e6bad2",
      traps: [
        {
          title: "Fertilisation in the uterus",
          body: "Fertilisation is in the oviduct; implantation is in the uterus (boards 2025 and 2026).",
        },
        {
          title: "A small surface area for the placenta",
          body: "The villi give a very large surface area; a 'small surface area' statement is the incorrect one (board 2024).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsrp-male",
      name: "Puberty and the male reproductive system",
      intuition:
        "Sperms are made in the testes, which hang outside the body because sperm-making needs it a little cooler than inside. Glands along the way add fluid so the sperms can swim and be fed on their journey.",
      definition:
        "- **Puberty**: as general body growth slows, the reproductive tissues mature. Changes in both: thick hair in the armpits and genital area, thinner hair on legs, arms and face, oily skin and pimples. In girls, the breasts grow and **menstruation** starts; in boys, facial hair (beard, moustache) appears and the **voice cracks**.\n" +
        "- **Testes**: make **sperms** and the hormone **testosterone**, which brings the changes of puberty in boys. They lie **outside the abdominal cavity**, in the **scrotum**, because sperm formation needs a **lower temperature** than the normal body temperature.\n" +
        "- **Vas deferens**: carries the sperms; it unites with a tube from the urinary bladder, and the **urethra** is the common passage for sperms and urine.\n" +
        "- **Seminal vesicles and prostate gland**: add their **secretions**, so the sperms are in a **fluid** that makes their **transport easier** and gives them **nutrition**.\n" +
        "- **Sperms** are tiny, with a long **tail** to swim to the egg; the **egg** is large, round and has no tail, with stored food.",
      table: {
        columns: ["Organ", "Function"],
        rows: [
          { cells: ["Testis", "Makes sperms and testosterone"] },
          {
            cells: ["Scrotum", "Holds the testes at a lower temperature for sperm formation"],
            noteAmber: "Board 2023: both statements true, and the lower temperature explains why the testes are outside.",
          },
          { cells: ["Vas deferens", "Carries sperms from the testis"] },
          { cells: ["Seminal vesicles, prostate", "Add fluid for transport and nutrition of sperms"] },
          { cells: ["Urethra", "Common passage for sperms and urine"] },
          {
            cells: ["Puberty in both", "Reproductive tissues mature as general growth slows"],
            pyqExampleId: "991f73ea-2f9f-4b0a-b0b8-1005b4b2a3c7",
          },
        ],
      },
      practiceSet: [
        { prompt: "Why are the testes located outside the abdominal cavity?", answer: "Sperm formation needs a lower temperature than the body temperature" },
        { prompt: "What is the role of the seminal vesicles and prostate gland?", answer: "Their secretions make sperm transport easier and nourish the sperms" },
        { prompt: "List two changes seen in girls at puberty.", answer: "Breasts grow; menstruation starts (also hair in armpits and genital area)" },
        { prompt: "Give two structural differences between a sperm and an egg.", answer: "A sperm is small with a tail; an egg is large, round, without a tail and has stored food" },
      ],
      pyqExampleId: "18ca4012-0191-4d25-9c18-7d7db3840f5f",
      traps: [
        {
          title: "Vas deferens in the female system",
          body: "The vas deferens is male; it is the odd one out in lists of female organs (board 2024 and the NCERT exercise).",
        },
        {
          title: "Testes for testosterone only",
          body: "The testes make both sperms and testosterone; name both roles.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsrp-contraception",
      name: "Contraception and reproductive health",
      intuition:
        "Contraception works by blocking the meeting of sperm and egg, changing hormones, or keeping a fertilised egg from settling. Only a physical barrier also stops infections passing between partners.",
      definition:
        "- **Sexually transmitted diseases** spread through sexual contact: **bacterial**, such as **gonorrhoea** and **syphilis**; **viral**, such as **warts** and **HIV-AIDS**.\n" +
        "- **Mechanical barriers** (such as the **condom**) stop the sperm reaching the egg and also protect against STDs.\n" +
        "- **Hormonal pills** change the hormonal balance so eggs are not released; they can have **side effects**.\n" +
        "- **Loop or copper-T**, placed in the **uterus**, prevent pregnancy; they can cause **irritation** of the uterus and do **not** protect against STDs.\n" +
        "- **Surgical methods**: blocking the **vas deferens** in males or the **fallopian tube** in females, so sperms or eggs cannot pass.\n" +
        "- **Prenatal sex determination** is **prohibited by law**, because it has been misused for female foeticide, which upsets the male-female ratio.",
      table: {
        columns: ["Method", "How it works", "Note"],
        rows: [
          { cells: ["Condom", "Barrier: sperm cannot reach the egg", "Also protects against STDs"] },
          { cells: ["Oral pills", "Change hormonal balance; no egg released", "Side effects"] },
          { cells: ["Loop, copper-T", "Placed in the uterus to prevent pregnancy", "Irritation of the uterus; no protection from STDs"] },
          { cells: ["Surgery", "Vas deferens or fallopian tube blocked", "Can lead to infection if not done properly"] },
          {
            cells: ["STDs", "Bacterial: gonorrhoea, syphilis. Viral: warts, HIV-AIDS", "Prevented by barrier methods"],
            pyqExampleId: "a8ea91dc-3f18-4eea-b7c6-fd2947444c68",
          },
        ],
      },
      practiceSet: [
        { prompt: "Where is a copper-T placed?", answer: "In the uterus" },
        { prompt: "Will a copper-T protect a woman from STDs?", answer: "No" },
        { prompt: "Name a bacterial and a viral STD.", answer: "Bacterial: gonorrhoea (or syphilis); viral: warts (or HIV-AIDS)" },
        { prompt: "Why is prenatal sex determination banned?", answer: "It was misused for female foeticide, reducing the female-male ratio" },
      ],
      pyqExampleId: "b23c476e-89de-4896-b31a-0ac648bf9329",
      traps: [
        {
          title: "Warts as bacterial",
          body: "Warts and HIV-AIDS are viral; gonorrhoea and syphilis are bacterial (boards 2023 and 2026).",
        },
        {
          title: "Which tube is blocked in surgery",
          body: "Vas deferens in males, fallopian tube in females.",
        },
      ],
    },
  ],
};
