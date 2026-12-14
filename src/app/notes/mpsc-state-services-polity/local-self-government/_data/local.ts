import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_LS_LOCAL_NOTE: SubtopicNote = {
  subtopicName: "Panchayati Raj, Municipalities and Zilla Parishads",
  title: "Panchayati Raj, Municipalities and Zilla Parishads",
  oneLineDefinition:
    "Compulsory and voluntary provisions of the 73rd Amendment, PESA and the Fifth Schedule, the 74th Amendment's municipalities and the Twelfth Schedule, and Maharashtra's Zilla Parishads and tanda Gram Panchayats.",
  whyItMatters:
    "Eleven questions in the bank: seven on the 73rd and 74th Amendments and four on Maharashtra's Zilla Parishads and Gram Panchayats.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscslslo-amendments",
      name: "The 73rd and 74th Amendments",
      intuition: "Some provisions bind every state; others are left to each state's law. MPSC asks which is which.",
      definition:
        "- **Compulsory** under the 73rd Amendment: **direct election** to all seats, a minimum age of **21**, a three-tier structure and a **fixed five-year term**.\n" +
        "- **Voluntary** (left to the states): **financial powers** to levy taxes, **representation of MPs and MLAs** in Panchayats, and the **Gram Sabha's** powers.\n" +
        "- **Article 243M**: Part IX does not apply to **Fifth Schedule** areas; Parliament extended it there by **PESA, 1996**. Ten states have Fifth Schedule areas.\n" +
        "- **74th Amendment**: **three** kinds of municipality: **Nagar Panchayat**, **Municipal Council**, **Municipal Corporation**; it also provides the **Metropolitan Planning Committee** (महानगर नियोजन समिती, Article 243ZE).\n" +
        "- **Twelfth Schedule** (municipalities): fire services, cultural and aesthetic aspects, **cremation grounds**, the interests of the handicapped, the **environment**. **Markets and fairs** and **rural housing** are in the **Eleventh** (Panchayats).\n" +
        "- The **Second Administrative Reforms Commission's** sixth report (local governance) proposed metropolitan transport authorities, a local body **ombudsman**, **directly elected mayors** and District Councils.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Optional provisions under the 73rd Amendment", "Gram Sabha's role and District Planning Committees"], pyqExampleId: "cb0d1253-d5ab-42c8-8608-f0edf1793d1a" },
          { cells: ["Not voluntary: direct elections; financial powers; age 21; MPs and MLAs", "Direct elections and age 21"], pyqExampleId: "ca402306-810e-4dcd-91a2-b77579ac3131" },
          { cells: ["Part IX not in Fifth Schedule areas; seven such states; PESA 1996", "First and third"], pyqExampleId: "5eba38d5-3663-42e8-a242-fe3e76751ca6" },
          { cells: ["Second ARC sixth report recommendations", "All four listed"], pyqExampleId: "1afbb4ac-4b8e-45c3-bf1c-f8b8d7bd32f4" },
          { cells: ["Types of municipality under the 74th Amendment", "Three"], pyqExampleId: "d73bcd35-75b1-469e-b91a-a9a3111a1b1c" },
          { cells: ["Amendment providing the Metropolitan Planning Committee", "74th"], pyqExampleId: "c50d11d3-f90b-4dc7-b613-f78e49633b6e" },
          { cells: ["In the Twelfth Schedule: fire services; crematoria; markets and rural housing; environment", "All but markets and rural housing"], pyqExampleId: "65e4f714-23ac-4734-a2d8-2445deb08de3" },
        ],
      },
      pyqExampleId: "ca402306-810e-4dcd-91a2-b77579ac3131",
      selfCheckExample: {
        prompt: "Is giving Panchayats the power to levy taxes compulsory under the 73rd Amendment?",
        steps: ["Article 243H says a state legislature 'may' authorise it.", "'May' marks a voluntary provision."],
        answer: "No, it is voluntary.",
      },
      practiceSet: [{ prompt: "Which schedule lists the functions of municipalities?", answer: "The Twelfth" }],
      traps: [
        {
          title: "Rural housing is rural",
          body: "**Markets and fairs** and **rural housing** belong to the **Eleventh** Schedule, not the Twelfth.",
        },
        {
          title: "Not seven states",
          body: "Fifth Schedule areas are in **ten** states, Maharashtra among them, so 'seven' is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscslslo-maharashtra",
      name: "Maharashtra's Zilla Parishads and Gram Panchayats",
      intuition: "Maharashtra's Zilla Parishad (जिल्हा परिषद) rules are in its 1961 Act; the paper asks about no-confidence, reservation and tenure.",
      definition:
        "- **No-confidence** (अविश्वास) against Zilla Parishad office-bearers: moved by at least **one-third** of the members and passed by a **two-thirds** majority; for the chairperson of the **Women and Child Welfare** committee, **three-fourths**. The **Chief Executive Officer** does not preside over that meeting.\n" +
        "- **Half** the Zilla Parishad President posts are **reserved for women**. The President chairs the **Water and Sanitation Committee**. The President's term is **not five years**.\n" +
        "- **Tanda Gram Panchayats** (ग्रामपंचायत): the resolution of **9 October 2024** lets a Banjara, Laman or Labhan **tanda** with **700** people form its own Gram Panchayat; it had needed 1,000.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not correct about Zilla Parishad no-confidence motions", "The CEO alone can preside"], pyqExampleId: "59500a15-919e-4c02-a35b-4c2fe441431e" },
          { cells: ["Incorrect about Zilla Parishad elections", "The President's term is five years"], pyqExampleId: "94401dc0-a7fc-490b-afc0-27d24ff04ae2" },
          { cells: ["Minimum population for a tanda Gram Panchayat (2024)", "700"], pyqExampleId: "592d01dc-4677-4ad0-a494-0e15e0130a36" },
        ],
      },
      pyqExampleId: "592d01dc-4677-4ad0-a494-0e15e0130a36",
      selfCheckExample: {
        prompt: "What majority passes a no-confidence motion against a Zilla Parishad President?",
        steps: ["One-third of members must move it.", "The vote needs a larger, special majority."],
        answer: "Two-thirds of the members.",
      },
      practiceSet: [{ prompt: "What share of Zilla Parishad President posts is reserved for women?", answer: "Half" }],
      traps: [
        {
          title: "Three-fourths for one post",
          body: "The higher **three-fourths** bar applies to the **Women and Child Welfare** chairperson, not every office-bearer.",
        },
        {
          title: "700, not 1,000",
          body: "The 2024 resolution lowered the tanda threshold to **700**; 1,000 was the old figure.",
        },
      ],
    },
  ],
};
