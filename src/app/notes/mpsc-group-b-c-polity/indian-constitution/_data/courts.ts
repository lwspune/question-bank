import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_COURTS_NOTE: SubtopicNote = {
  subtopicName: "Supreme Court and High Courts",
  title: "Supreme Court and High Courts",
  oneLineDefinition:
    "High Court judges and their appointment, transfer and retirement, the High Courts' history and benches, the Supreme Court's size, judicial review and judicial control of administration.",
  whyItMatters:
    "Twenty questions in the bank, the most of any page in this chapter: eleven on High Courts, nine on the Supreme Court and the courts' wider role.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicco-high",
      name: "High Courts",
      intuition: "A High Court (उच्च न्यायालय) is the state's top court, but its judges are the President's appointees.",
      definition:
        "- **Article 214**: a High Court for each state. **Article 215**: every High Court is a **court of record**. **Article 216**: a Chief Justice and as many judges as the **President** decides.\n" +
        "- **Article 217**: judges are **appointed by the President**, after consulting the Chief Justice of India; a judge must be a **citizen** and retires at **62**.\n" +
        "- **Transfer** between High Courts: by the President, after consulting the **Chief Justice of India**.\n" +
        "- **Article 224**: **additional judges** for up to two years, and **acting judges**; neither serves beyond **62**.\n" +
        "- **Article 226**: High Courts issue **writs**. **Article 233**: the **Governor** appoints district judges, after consulting the High Court. Each High Court controls its own staff.\n" +
        "- First High Courts **1862** (Calcutta, Bombay, Madras); **Allahabad** was the fourth.\n" +
        "- The **Bombay High Court** has benches at Nagpur, Aurangabad and Panaji, and from 2025 a circuit bench at Kolhapur. **Lakshadweep** comes under the **Kerala** High Court.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Incorrect statement on High Courts", "A judge 'may be' a citizen of India"], pyqExampleId: "01c97313-445a-48f7-8875-cdbab724f849" },
          { cells: ["Transfer of judges is by the President after consulting", "None of the PM, Vice-President, Law Minister"], pyqExampleId: "3b45adc2-68b4-47e5-bbc4-30bd78888ccb" },
          { cells: ["Additional judge up to two years; acting judge; both up to 65", "First two correct"], pyqExampleId: "82f1a74a-1fb1-4339-a5ea-09768ac57c8f" },
          { cells: ["A High Court has a Chief Justice and other judges fixed by", "The President"], pyqExampleId: "f184fbb7-454e-4c29-bcde-935bcf0b71ea" },
          { cells: ["Not correct about a High Court", "The Governor appoints its judges"], pyqExampleId: "6d010873-51dc-4494-8c05-5d605610aec1" },
          { cells: ["Article making every High Court a court of record", "Article 215"], pyqExampleId: "a1ff0c34-a93b-4890-86aa-ee8e6058e7ff" },
          { cells: ["Article under which a High Court issues writs", "Article 226"], pyqExampleId: "c07ddcf7-32d2-41c0-a5ab-098201bccdfa" },
          { cells: ["High Court with the most benches", "Bombay"], pyqExampleId: "0753db08-62e9-48ea-b74c-342f22956128" },
          { cells: ["High Court for Lakshadweep", "Kerala"], pyqExampleId: "7c48a7aa-d80d-42cf-835b-26c8fc4005e8" },
          { cells: ["District Judges are appointed by", "The Governor"], pyqExampleId: "73ef1de4-b779-4366-b9e2-dd9f265dd9d5" },
        ],
      },
      pyqExampleId: "82f1a74a-1fb1-4339-a5ea-09768ac57c8f",
      selfCheckExample: {
        prompt: "At what age does a Supreme Court judge retire?",
        steps: ["A High Court judge retires at 62.", "Supreme Court judges serve three years longer."],
        answer: "65.",
      },
      practiceSet: [{ prompt: "In which year were the first High Courts set up in India?", answer: "1862" }],
      traps: [
        {
          title: "62, not 65",
          body: "High Court judges, additional and acting judges included, retire at **62**. **65** is the Supreme Court.",
        },
        {
          title: "Governor appoints district judges only",
          body: "The Governor appoints **district judges**. High Court judges are appointed by the **President**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicco-supreme",
      name: "Supreme Court and judicial review",
      intuition: "The Supreme Court (सर्वोच्च न्यायालय) checks laws and administration against the Constitution; Parliament decides its size.",
      definition:
        "- **Article 124**: **Parliament** fixes the number of judges by an ordinary law, a **simple majority**.\n" +
        "- **Article 129**: the Supreme Court is a **court of record**; ordinary civil, criminal and revenue courts are not.\n" +
        "- The **99th Amendment** set up the **National Judicial Appointments Commission**; the Court struck it down in 2015.\n" +
        "- **Judicial review** (न्यायालयीन पुनर्विलोकन): testing laws and executive orders of the Centre and states against the Constitution; it keeps the federal balance. **Due process of law** gives courts more room than **procedure established by law**.\n" +
        "- Judicial control of administration comes from the **rule of law**; its main aim is to **safeguard the rights and liberty of citizens**.\n" +
        "- **Gram Nyayalayas**: justice brought near, fast and cheap.\n" +
        "- **Parmanand Katara (1989)**: doctors must give **emergency medical care** first.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Who can increase the number of Supreme Court judges", "Parliament"], pyqExampleId: "f12bebfc-3010-43b5-bc1d-a2e0eaf2a7ed" },
          { cells: ["Majority needed to change the number of judges", "Simple majority"], pyqExampleId: "34999d58-e9d1-4ba4-b09e-4d6aea15448f" },
          { cells: ["Amendment void after the NJAC was struck down", "99th"], pyqExampleId: "9454fdbb-470a-4495-9116-b7146d246e5a" },
          { cells: ["Judicial review: meaning, aim, due process", "All three correct"], pyqExampleId: "1ef56770-3291-42e2-8d49-076fadf0adfa" },
          { cells: ["A court of record among these", "Supreme Court"], pyqExampleId: "414b97a7-f785-4a61-929e-e24dfdc03555" },
          { cells: ["Parmanand Katara case is about", "Medical care"], pyqExampleId: "d0fe4247-1495-4ca9-912b-0d20a1654c5d" },
          { cells: ["Judicial control of administration comes from", "Rule of Law"], pyqExampleId: "2c9e8272-22fd-4a45-ab31-eeb9a015b5bf" },
          { cells: ["Main aim of judicial control of administration", "Safeguard citizens' rights and liberty"], pyqExampleId: "a905c7e5-30e1-4322-94c4-0b3133512a48" },
          { cells: ["Aims of Gram Nyayalayas", "All four"], pyqExampleId: "7a29be15-0f21-44be-a9ea-9fbc8a86e657" },
        ],
      },
      pyqExampleId: "34999d58-e9d1-4ba4-b09e-4d6aea15448f",
      selfCheckExample: {
        prompt: "Which article makes the Supreme Court a court of record?",
        steps: ["Article 215 does this for High Courts.", "The Supreme Court's articles start at 124."],
        answer: "Article 129.",
      },
      practiceSet: [{ prompt: "In which year did the Supreme Court strike down the NJAC?", answer: "2015" }],
      traps: [
        {
          title: "Simple, not special",
          body: "Changing the number of judges is an ordinary law, so a **simple majority** is enough.",
        },
        {
          title: "Due process is wider",
          body: "Courts can test whether a law is **fair** under due process; under procedure established by law they test only whether the procedure was followed.",
        },
      ],
    },
  ],
};
