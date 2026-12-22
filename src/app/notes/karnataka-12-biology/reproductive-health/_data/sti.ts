import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_RH_STI_NOTE: SubtopicNote = {
  subtopicName: "Sexually Transmitted Infections",
  title: "Sexually Transmitted Infections (STIs)",
  oneLineDefinition:
    "The common sexually transmitted infections, the three that cannot be fully cured, the other routes of hepatitis-B and HIV, why STIs go undetected, their later complications and the three rules that prevent them.",
  whyItMatters:
    "1 question, a one-mark MCQ in the 2026 Exam 1 paper: which STI can be completely cured. Learn the three exceptions by heart, and every other STI on NCERT's list is the answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabrh-sti-cure",
      name: "The common STIs, cure and prevention",
      intuition:
        "Several infections pass mainly through sexual contact. Caught early, most are cured completely. Three are not: hepatitis-B, genital herpes and HIV. The danger is that early signs are mild or absent, so people do not see a doctor until damage is done.",
      definition:
        "- Infections passed through sexual intercourse are **sexually transmitted infections (STIs)**, also called **venereal diseases (VD)** or **reproductive tract infections (RTI)**.\n" +
        "- Common STIs: **gonorrhoea, syphilis, genital herpes, chlamydiasis, genital warts, trichomoniasis, hepatitis-B** and **HIV** leading to AIDS. HIV infection is the most dangerous.\n" +
        "- **Hepatitis-B and HIV** also spread by shared **injection needles** and surgical instruments, **blood transfusion**, and from an **infected mother to the foetus**.\n" +
        "- **Except for hepatitis-B, genital herpes and HIV**, the others are **completely curable** if detected early and treated properly.\n" +
        "- Early symptoms are minor: **itching, fluid discharge, slight pain, swellings** in the genital region. Infected **females may often be asymptomatic**, and **social stigma** keeps people from timely treatment.\n" +
        "- Later complications: **pelvic inflammatory diseases (PID)**, abortions, still births, **ectopic pregnancies**, **infertility** or even **cancer of the reproductive tract**.\n" +
        "- Incidence is very high in the **15-24 years** age group. Prevention: avoid sex with **unknown or multiple partners**; always try to use **condoms**; in case of doubt, see a **qualified doctor** for early detection and complete treatment.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Completely curable if found early", "Gonorrhoea, syphilis, chlamydiasis, genital warts, trichomoniasis"],
            pyqExampleId: "60dce93b-79d8-4a1b-a1e1-96454f6e1042",
          },
          { cells: ["Not completely curable", "Hepatitis-B, genital herpes, HIV"] },
          { cells: ["Other routes of hepatitis-B and HIV", "Shared needles or surgical instruments, blood transfusion, mother to foetus"] },
          { cells: ["Later complications", "PID, abortions, still births, ectopic pregnancy, infertility, cancer of the reproductive tract"] },
        ],
      },
      selfCheckExample: {
        prompt: "A 19-year-old woman has no symptoms after unprotected sex with an unknown partner, and thinks a check-up is pointless. Give two reasons why she should see a doctor.",
        steps: [
          "Infected females are often asymptomatic, so an infection can stay undetected for long.",
          "Untreated STIs can later cause PID, ectopic pregnancy, infertility and other complications, while most are completely curable when found early.",
        ],
        answer: "Infected women often show no symptoms, and early detection cures most STIs before complications such as PID or infertility set in",
      },
      practiceSet: [
        { prompt: "Give two other names for STIs.", answer: "Venereal diseases (VD) and reproductive tract infections (RTI)" },
        { prompt: "Name the two STIs that also spread through shared injection needles and blood transfusion.", answer: "Hepatitis-B and HIV" },
        { prompt: "In which age group is the incidence of STIs very high?", answer: "15-24 years" },
      ],
      pyqExampleId: "60dce93b-79d8-4a1b-a1e1-96454f6e1042",
      traps: [
        {
          title: "Three are not fully curable",
          body: "Hepatitis-B, genital herpes and HIV cannot be completely cured. In an MCQ on a curable STI, cross these three out first; any other STI on NCERT's list is the answer.",
        },
        {
          title: "Hepatitis-B is an STI too",
          body: "Hepatitis-B sounds like a liver disease, so students leave it out. NCERT lists it among the STIs and among the three that are not completely curable.",
        },
        {
          title: "No symptoms is not no infection",
          body: "Infected females are often asymptomatic. An answer on why STIs go undetected needs two reasons: mild or absent early symptoms, and social stigma.",
        },
      ],
    },
  ],
};
