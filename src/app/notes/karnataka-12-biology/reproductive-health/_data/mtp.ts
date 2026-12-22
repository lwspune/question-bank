import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_RH_MTP_NOTE: SubtopicNote = {
  subtopicName: "Medical Termination of Pregnancy",
  title: "Medical Termination of Pregnancy (MTP)",
  oneLineDefinition:
    "What MTP is, when it becomes essential, what the MTP (Amendment) Act, 2017 requires before and after 12 weeks, why the first trimester is the safe stage, and how MTP is misused.",
  whyItMatters:
    "1 question, from the 2024 Karnataka II PUC paper: a two-mark answer on when MTP becomes essential. Name the risk to the mother or the foetus first, then the unwanted pregnancies it is used to end.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabrh-mtp-when",
      name: "When MTP is needed and what the law allows",
      intuition:
        "MTP ends a pregnancy on purpose before full term. Sometimes it is needed to save the mother, or because the foetus is in danger; sometimes the pregnancy was never wanted. Because it can be misused, India allows it only on set grounds, with doctors' opinions, within time limits.",
      definition:
        "- **Medical termination of pregnancy (MTP)**, or **induced abortion**, is the intentional or voluntary termination of pregnancy **before full term**.\n" +
        "- Nearly **45 to 50 million** MTPs are performed in a year all over the world, about **1/5th** of all pregnancies conceived in a year.\n" +
        "- **When essential**: where continuing the pregnancy could be **harmful or even fatal to the mother, to the foetus, or to both**.\n" +
        "- It is also used to end **unwanted pregnancies** due to casual unprotected intercourse, **failure of the contraceptive** used during coitus, or **rape**.\n" +
        "- India **legalised MTP in 1971** with strict conditions, above all to check female foeticide. Under the **MTP (Amendment) Act, 2017**: within the first **12 weeks**, the opinion of **one** registered medical practitioner; after 12 but before **24 weeks**, of **two**.\n" +
        "- Grounds: a risk to the **life of the woman** or grave injury to her physical or mental health; or a substantial risk that the child would be born **seriously handicapped** by physical or mental abnormalities.\n" +
        "- MTPs are **relatively safe in the first trimester** (up to 12 weeks); second trimester abortions are much riskier.\n" +
        "- **Misuse**: many MTPs are done illegally by **unqualified quacks**, which is unsafe and can be fatal; and amniocentesis is misused to find the sex of the foetus, followed by MTP of a female foetus, which is **against the law**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          {
            cells: ["When is MTP essential?", "When the pregnancy could harm or kill the mother, the foetus or both"],
            noteAmber: "Board 2024 asked this for two marks: write this ground first, then the unwanted pregnancies.",
          },
          { cells: ["Other uses", "Unwanted pregnancy after unprotected intercourse, contraceptive failure or rape"] },
          { cells: ["Safe stage", "First trimester, up to 12 weeks"] },
          { cells: ["Up to 12 weeks", "Opinion of one registered medical practitioner"] },
          { cells: ["After 12, before 24 weeks", "Opinion of two registered medical practitioners"] },
        ],
      },
      selfCheckExample: {
        prompt: "A woman is 16 weeks pregnant, and a scan shows the child would be born seriously handicapped. Is MTP permitted, and whose opinion does the law need?",
        steps: [
          "A substantial risk that the child would be seriously handicapped is one of the grounds in the 2017 Act.",
          "16 weeks is more than 12 but fewer than 24, so two registered medical practitioners must agree that the ground exists.",
        ],
        answer: "Yes, on that ground, with the opinion of two registered medical practitioners",
      },
      practiceSet: [
        { prompt: "Give another name for MTP.", answer: "Induced abortion" },
        { prompt: "In which year did India legalise MTP?", answer: "1971" },
        { prompt: "Roughly what fraction of all pregnancies conceived in a year end in MTP worldwide?", answer: "About one-fifth" },
      ],
      pyqExampleId: "e00feb7f-d458-44d5-a567-ffc0368ba91e",
      traps: [
        {
          title: "The safe stage is not the legal limit",
          body: "MTP is relatively safe up to 12 weeks, the first trimester. The 24-week figure is the legal limit with two doctors' opinions, not the safe stage.",
        },
        {
          title: "MTP is not a contraceptive",
          body: "MTP ends a pregnancy that has already begun. Contraceptives stop conception. Do not list MTP among the methods of birth control.",
        },
        {
          title: "Sex-selective MTP is illegal",
          body: "Ending a pregnancy because amniocentesis showed a female foetus is against the law. That misuse is exactly why MTP was legalised only with strict conditions.",
        },
      ],
    },
  ],
};
