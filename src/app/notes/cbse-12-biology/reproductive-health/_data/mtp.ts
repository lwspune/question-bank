import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_RH_MTP_NOTE: SubtopicNote = {
  subtopicName: "Medical Termination of Pregnancy",
  title: "Medical Termination of Pregnancy (MTP)",
  oneLineDefinition:
    "What MTP is, when the law of India permits it and up to which week, why it is safest in the first trimester, and how its misuse after sex determination is illegal.",
  whyItMatters:
    "8 questions, and seven of them come from board papers in 2023, 2025 and 2026. The board asks what MTP is, why the government legalised it with strict conditions, up to which week it is relatively safe, and the grounds the law accepts. Two assertion-reason items in 2023 joined MTP with sex determination by amniocentesis, and a 2025 case study asked about a couple worried about genetic disorders in their baby.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbrh-mtp",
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
        "- MTPs are **relatively safe in the first trimester** (up to 12 weeks). Second trimester abortions are much riskier.",
      table: {
        columns: ["Stage of pregnancy", "Legal requirement"],
        rows: [
          {
            cells: ["Up to 12 weeks", "Opinion of one registered medical practitioner"],
            pyqExampleId: "d209518e-a55b-4b46-a45b-fb2205956058",
            noteAmber: "Board 2025 asked why restrictions are imposed on MTP and up to which week it is relatively safe.",
          },
          { cells: ["More than 12 but fewer than 24 weeks", "Opinion of two registered medical practitioners"] },
        ],
      },
      selfCheckExample: {
        prompt: "A woman's doctor says ending her pregnancy now carries far more risk than it would have a few weeks ago. In which trimester is MTP relatively safe, and why does timing matter?",
        steps: [
          "NCERT calls MTPs relatively safe during the first trimester.",
          "Second trimester abortions are much riskier, so the later the MTP, the greater the danger.",
        ],
        answer: "The first trimester; second trimester abortions are much riskier",
      },
      practiceSet: [
        { prompt: "What is another name for MTP?", answer: "Induced abortion" },
        { prompt: "In which year did India legalise MTP?", answer: "1971" },
        { prompt: "Can an abortion happen without any intervention?", answer: "Yes, abortions can happen spontaneously too" },
      ],
      pyqExampleId: "5cd20f85-f694-4151-8a4d-20f92cd6a242",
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
    {
      kind: "reference" as const,
      slug: "cbbrh-misuse",
      name: "Illegal MTPs and female foeticide",
      intuition:
        "Two trends worry doctors. Many abortions are done secretly by untrained people, which can kill the mother. And some families use amniocentesis to find a baby's sex, then abort a healthy girl. Both are against the law.",
      definition:
        "- A majority of MTPs are performed **illegally by unqualified quacks**; these are unsafe and could be fatal.\n" +
        "- **Misuse of amniocentesis** to determine the sex of the unborn child, followed by MTP if the foetus is female, is **totally against the law**.\n" +
        "- Both practices are dangerous for the young mother and the foetus.\n" +
        "- Remedies: effective counselling on avoiding unprotected coitus and on the risks of illegal abortions, and more health care facilities.",
      table: {
        columns: ["Trend", "Why it is a problem"],
        rows: [
          { cells: ["MTP by unqualified quacks", "Unsafe, could be fatal; illegal"] },
          {
            cells: ["Sex determination, then MTP", "Female foeticide; against the law"],
            pyqExampleId: "202c1489-9593-498e-9324-4030b7d59015",
            noteAmber: "Board 2023 assertion-reason: the Reason (amniocentesis also tests for genetic disorders) is true but does not explain the Assertion.",
          },
          {
            cells: ["Testing for genetic disorders", "A legal use of amniocentesis"],
            pyqExampleId: "30da5e41-feeb-4745-8251-357e8b6d00df",
            noteAmber: "Board 2025 case: a couple with a family history of genetic disorders, early in pregnancy.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Two families use amniocentesis. One wants to check for Down syndrome; the other wants to know whether the baby is a girl. Which use is legal?",
        steps: [
          "Testing for genetic disorders such as Down syndrome is the medical use of amniocentesis.",
          "Using it for sex determination is banned, because it leads to female foeticide.",
        ],
        answer: "Only the test for Down syndrome; sex determination by amniocentesis is illegal",
      },
      practiceSet: [
        { prompt: "Who performs most illegal MTPs, according to NCERT?", answer: "Unqualified quacks" },
        { prompt: "Name one step that could reverse the trend of illegal abortions.", answer: "Effective counselling, or more health care facilities" },
      ],
      pyqExampleId: "ad04d2f8-3dee-49c2-8cae-fb308505a669",
      traps: [
        {
          title: "True but not the explanation",
          body: "A true Reason can still fail to explain the Assertion. That amniocentesis detects genetic disorders is true, but it is not why sex determination followed by MTP is illegal: the ban exists to check female foeticide.",
        },
      ],
    },
  ],
};
