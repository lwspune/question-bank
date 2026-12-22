import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_RH_MTP_NOTE: SubtopicNote = {
  subtopicName: "Medical Termination of Pregnancy",
  title: "Medical Termination of Pregnancy and the Law",
  oneLineDefinition:
    "MTP is the intentional ending of a pregnancy before full term; it is relatively safe in the first trimester and is allowed in India only on grounds set by law.",
  whyItMatters:
    "2 questions, both asking what MTP is and the period in which it is safe: a 2024 OR and a 2026 short answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbrh-mtp",
      name: "MTP: meaning, safe period and the Act",
      intuition:
        "Ending a pregnancy early is sometimes needed to protect a mother or because the child would be seriously handicapped. The earlier it is done by a qualified doctor, the safer it is.",
      definition:
        "- **Medical termination of pregnancy (MTP)**, or **induced abortion**, is the **intentional or voluntary ending of a pregnancy before full term**.\n" +
        "- Nearly **45 to 50 million** MTPs are done in the world each year, about **one fifth** of all pregnancies conceived.\n" +
        "- India **legalised MTP in 1971**, with strict conditions to stop misuse, especially **female foeticide**.\n" +
        "- **Why MTP:** to end an **unwanted pregnancy** after unprotected intercourse, **failure of a contraceptive** or **rape**, or when continuing would **harm or kill the mother, the foetus or both**.\n" +
        "- **Safety:** MTP is **relatively safe in the first trimester** (up to 12 weeks). **Second-trimester** abortions are **much riskier**.\n" +
        "- **MTP (Amendment) Act, 2017:** in the first 12 weeks, the opinion of **one registered medical practitioner** is needed; between 12 and **24 weeks**, **two** must agree. Grounds: a risk to the **woman's life or grave injury** to her physical or mental health, or a **substantial risk** that the child would be **seriously handicapped**.\n" +
        "- **Dangerous trends:** most MTPs are done **illegally by unqualified quacks**, and **amniocentesis is misused** to find a female foetus before an MTP.",
      table: {
        columns: ["Stage of pregnancy", "Opinion needed under the 2017 Act", "Safety"],
        rows: [
          { cells: ["First trimester (up to 12 weeks)", "One registered medical practitioner", "Relatively safe"] },
          { cells: ["12 to 24 weeks", "Two registered medical practitioners", "Much riskier"] },
        ],
        caption: "Board 2024 and 2026 both asked what MTP is and when it is safe.",
      },
      selfCheckExample: {
        prompt: "A woman is 18 weeks pregnant and a scan shows the child would be seriously handicapped. Under the 2017 Act, whose opinion is needed for an MTP, and is it as safe as an early one?",
        steps: [
          "At 18 weeks she is past the first trimester but under 24 weeks.",
          "In that window the Act needs two registered medical practitioners to agree that a ground exists.",
          "A serious handicap of the child is one of the grounds.",
          "Second-trimester abortions are much riskier than first-trimester ones.",
        ],
        answer: "Two registered medical practitioners must agree; it is riskier than a first-trimester MTP",
      },
      practiceSet: [
        { prompt: "In which year did the Government of India legalise MTP?", answer: "1971" },
        { prompt: "What fraction of all conceived pregnancies in a year end in MTP, worldwide?", answer: "About one fifth" },
        { prompt: "What is another name for MTP?", answer: "Induced abortion" },
      ],
      pyqExampleId: "fc57cf22-6101-41de-b87f-88e23dc4830a",
      traps: [
        {
          title: "Intentional, before full term",
          body: "MTP is a deliberate ending of a pregnancy. A miscarriage that happens on its own is not an MTP, so write 'intentional or voluntary' in the definition.",
        },
        {
          title: "Say the first trimester",
          body: "The safe period is the first trimester. Writing 'up to six months' or 'any time with a doctor' loses the mark.",
        },
        {
          title: "MTP is legal only on grounds",
          body: "India allows MTP only on the grounds in the Act and by registered practitioners. Do not write that it is legal for choosing the baby's sex: that is female foeticide, and it is a crime.",
        },
      ],
    },
  ],
};
