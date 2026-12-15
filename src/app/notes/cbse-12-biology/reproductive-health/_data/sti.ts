import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_RH_STI_NOTE: SubtopicNote = {
  subtopicName: "Sexually Transmitted Infections",
  title: "Sexually Transmitted Infections (STIs)",
  oneLineDefinition:
    "The common sexually transmitted infections, the ones that cannot be fully cured, other routes of HIV and hepatitis-B, why STIs go undetected, their later complications, and the principles that prevent them.",
  whyItMatters:
    "9 questions, and seven of them come from board papers in 2023, 2024, 2025 and 2026. The board asks you to name STIs (and which are viral), the early symptoms, why they are not detected in time, the complications if left untreated (PID, infertility, ectopic pregnancy), and the three principles of prevention. Learn NCERT's list of STIs and its list of complications word for word.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbrh-sti",
      name: "The common STIs",
      intuition:
        "Some infections spread mainly through sexual contact. Most can be cured completely if caught early, but three cannot: hepatitis-B, genital herpes and HIV. Two of these, hepatitis-B and HIV, also spread through shared needles, blood and from mother to foetus.",
      definition:
        "- Infections transmitted through sexual intercourse are **sexually transmitted infections (STIs)**, also called **venereal diseases (VD)** or **reproductive tract infections (RTI)**.\n" +
        "- Common STIs: **gonorrhoea, syphilis, genital herpes, chlamydiasis, genital warts, trichomoniasis, hepatitis-B** and **HIV** leading to AIDS. HIV infection is the most dangerous.\n" +
        "- **Hepatitis-B and HIV** can also spread by sharing **injection needles** or surgical instruments with infected persons, by **blood transfusion**, or from an **infected mother to the foetus**.\n" +
        "- Except for **hepatitis-B, genital herpes and HIV**, the other STIs are **completely curable** if detected early and treated properly.\n" +
        "- Early symptoms are minor: **itching, fluid discharge, slight pain, swellings** in the genital region.\n" +
        "- Incidence is very high in the **15-24 years** age group.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Not completely curable", "Hepatitis-B, genital herpes, HIV"],
            pyqExampleId: "84f828d1-e094-4156-830a-ca2a4b94022c",
            noteAmber: "An NCERT exercise asks you to correct \"All sexually transmitted diseases are completely curable\".",
          },
          {
            cells: ["Other routes (HIV, hepatitis-B)", "Shared needles or surgical instruments, blood transfusion, mother to foetus"],
            pyqExampleId: "dbb31db7-ba13-4031-b580-f24d55e1eac9",
            noteAmber: "Board 2024 asked two ways HIV and hepatitis-B reach a healthy person.",
          },
          {
            cells: ["Early symptoms", "Itching, fluid discharge, slight pain, swellings in the genital region"],
            pyqExampleId: "478ac441-c11f-40c9-b8bc-a0b05cd6c6f8",
            noteAmber: "Board 2025 asked two STIs of the human female and two early symptoms.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A patient got hepatitis-B, but had no sexual contact with an infected person. Name two other ways it could have reached the patient.",
        steps: [
          "NCERT says hepatitis-B and HIV also spread through shared injection needles and surgical instruments.",
          "They also spread by transfusion of blood and from an infected mother to the foetus.",
        ],
        answer: "Any two: shared injection needles or surgical instruments, blood transfusion, from an infected mother",
      },
      practiceSet: [
        { prompt: "Give two other names for STIs.", answer: "Venereal diseases (VD) and reproductive tract infections (RTI)" },
        { prompt: "Which three STIs are not completely curable?", answer: "Hepatitis-B, genital herpes and HIV" },
        { prompt: "In which age group is the incidence of STIs very high?", answer: "15-24 years" },
      ],
      pyqExampleId: "e7e082bd-f3e6-488c-8793-c57e017d7d69",
      traps: [
        {
          title: "Not every STI is curable",
          body: "Hepatitis-B, genital herpes and HIV are the exceptions. All the others are completely curable if detected early and treated properly.",
        },
        {
          title: "Not every STI is viral",
          body: "Genital herpes, genital warts, hepatitis-B and HIV are viral. Gonorrhoea is bacterial, so it is the odd one out in a \"not caused by a virus\" question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbrh-prevention",
      name: "Detection, complications and prevention",
      intuition:
        "STIs often start with mild signs or none at all, especially in women, and people are ashamed to see a doctor. So the infection is found late, and by then it can damage the reproductive tract for good. Prevention is simple and works.",
      definition:
        "- Infected **females may often be asymptomatic** and remain undetected for long.\n" +
        "- Absent or mild early symptoms and the **social stigma** attached to STIs deter people from timely detection and treatment.\n" +
        "- Later complications: **pelvic inflammatory diseases (PID)**, abortions, still births, **ectopic pregnancies**, **infertility** or even **cancer of the reproductive tract**.\n" +
        "- Prevention by three simple principles: (i) avoid sex with **unknown or multiple partners**; (ii) always try to use **condoms** during coitus; (iii) in case of doubt, go to a **qualified doctor** for early detection and complete treatment.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          {
            cells: ["Why detected late?", "Few or no early symptoms; social stigma"],
          },
          {
            cells: ["Complications", "PID, abortions, still births, ectopic pregnancy, infertility, cancer of the reproductive tract"],
            pyqExampleId: "f31c8d01-cbf5-4c53-bdd9-407e4c947854",
            noteAmber: "Board 2025 asked two complications in a female if a VD is left untreated.",
          },
          {
            cells: ["Prevention", "Avoid unknown or multiple partners; use condoms; see a qualified doctor early"],
            pyqExampleId: "3d0de493-93c9-48ee-bfab-cd4f7d3d87de",
            noteAmber: "Board 2026 asked the three principles and how sex education helps.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why might a woman with an STI not know she has it until she cannot conceive?",
        steps: [
          "Infected females are often asymptomatic, so the infection stays undetected for long.",
          "Untreated, it can lead to complications such as pelvic inflammatory disease and infertility.",
        ],
        answer: "STIs in females are often without symptoms, and left untreated they can cause infertility",
      },
      practiceSet: [
        { prompt: "Expand PID.", answer: "Pelvic inflammatory disease" },
        { prompt: "Give the three principles to prevent STIs.", answer: "Avoid sex with unknown or multiple partners; always try to use condoms; see a qualified doctor in case of doubt" },
      ],
      pyqExampleId: "eb588f99-0e09-4ebb-a330-016611888afe",
      traps: [
        {
          title: "Stigma is a reason too",
          body: "When asked why STIs go undetected, give two reasons: few or no early symptoms, and the social stigma that keeps people from seeing a doctor.",
        },
        {
          title: "Ectopic pregnancy is a complication",
          body: "NCERT lists ectopic pregnancies among the later complications of STIs, beside PID, still births and infertility.",
        },
      ],
    },
  ],
};
