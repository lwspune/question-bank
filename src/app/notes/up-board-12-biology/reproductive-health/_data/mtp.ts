import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_RH_MTP_NOTE: SubtopicNote = {
  subtopicName: "Medical Termination of Pregnancy",
  title: "Medical Termination of Pregnancy (MTP)",
  oneLineDefinition:
    "What MTP is, when the law of India permits it and up to which week, why it is safest in the first trimester, and how its misuse after sex determination is illegal.",
  whyItMatters:
    "3 UP Board questions, in 2023 and 2024: what MTP means, asked twice, and its full form. Know the 12-week and 24-week limits of the law and why MTP is misused.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbrh-mtp",
      name: "MTP and the law",
      intuition:
        "MTP is ending a pregnancy on purpose before full term. It can save a mother's life or spare a child a serious abnormality, but it can also be misused. So India allows it only on certain grounds, with doctors' opinions, and within time limits, and it is safest early in the pregnancy.",
      definition:
        "- **Medical termination of pregnancy (MTP)**, or **induced abortion**, is the intentional or voluntary termination of pregnancy before full term.\n" +
        "- Nearly **45 to 50 million** MTPs are performed in a year all over the world, about **1/5th** of all conceived pregnancies.\n" +
        "- The Government of India **legalised MTP in 1971** with strict conditions to avoid its misuse, especially to check **female foeticides**.\n" +
        "- The **MTP (Amendment) Act, 2017** aims to reduce illegal abortion and the maternal mortality and morbidity it causes. Within the first **12 weeks**, MTP needs the opinion of **one** registered medical practitioner; between **12 and 24 weeks**, of **two**.\n" +
        "- Grounds: continuing the pregnancy would risk the **life of the woman** or grave injury to her physical or mental health; or there is a substantial risk that the child would be born with serious **physical or mental abnormalities**.\n" +
        "- MTPs are used to end unwanted pregnancies after casual unprotected intercourse, **failure of a contraceptive**, or **rape**.\n" +
        "- MTPs are **relatively safe in the first trimester** (up to 12 weeks). Second trimester abortions are much riskier.\n" +
        "- **Misuse**: a majority of MTPs are performed **illegally by unqualified quacks**, which is unsafe and could be fatal; and **amniocentesis** is misused to find the sex of the unborn child, followed by MTP of a female foetus, which is **totally against the law**. Counselling and more health care facilities are the remedies.",
      table: {
        columns: ["Stage of pregnancy", "Legal requirement"],
        rows: [
          {
            cells: ["Up to 12 weeks", "Opinion of one registered medical practitioner"],
          },
          { cells: ["More than 12 but fewer than 24 weeks", "Opinion of two registered medical practitioners"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did India legalise MTP only with strict conditions instead of allowing it freely?",
        steps: [
          "The Government of India legalised MTP with some strict conditions to avoid its misuse.",
          "Such restrictions matter most to check the indiscriminate and illegal female foeticides reported in India.",
        ],
        answer: "To avoid its misuse, above all to check illegal female foeticide",
      },
      practiceSet: [
        { prompt: "What is another name for MTP?", answer: "Induced abortion" },
        { prompt: "In which year did India legalise MTP?", answer: "1971" },
        { prompt: "Can an abortion happen without any intervention?", answer: "Yes, abortions can happen spontaneously too" },
      ],
      pyqExampleId: "a39d0ad4-4f26-4dbe-af34-fab3102ee3ba",
      traps: [
        {
          title: "Up to 12 weeks is the first trimester",
          body: "MTP is relatively safe in the first trimester, up to 12 weeks. Writing \"up to 24 weeks is safe\" confuses the legal limit with the safe stage.",
        },
        {
          title: "Legal is not the same as unrestricted",
          body: "India legalised MTP with strict conditions. Name a ground (risk to the mother, or serious abnormality of the child) when asked when it is permitted.",
        },
      ],
    },
  ],
};
