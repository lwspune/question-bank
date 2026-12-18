import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_RH_STI_NOTE: SubtopicNote = {
  subtopicName: "Sexually Transmitted Infections",
  title: "Sexually Transmitted Infections (STIs)",
  oneLineDefinition:
    "The common sexually transmitted infections, the ones that cannot be fully cured, other routes of HIV and hepatitis-B, why STIs go undetected, their later complications, and the principles that prevent them.",
  whyItMatters:
    "2 UP Board questions, in 2023 and 2025, both the same task: name one sexually transmitted disease and describe how it is controlled.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbrh-sti",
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
          },
          {
            cells: ["Other routes (HIV, hepatitis-B)", "Shared needles or surgical instruments, blood transfusion, mother to foetus"],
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
      pyqExampleId: "c071ca9e-8e01-4906-999f-ab23a8990444",
      traps: [
        {
          title: "Not every STI is curable",
          body: "Hepatitis-B, genital herpes and HIV are the exceptions. All the others are completely curable if detected early and treated properly.",
        },
        {
          title: "No symptoms does not mean no infection",
          body: "Many STIs show few or no symptoms in the early stages, so they go unnoticed. Left untreated they can lead to PID, abortions, still births, ectopic pregnancies, infertility or even cancer of the reproductive tract.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbrh-prevention",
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
          },
          {
            cells: ["Prevention", "Avoid unknown or multiple partners; use condoms; see a qualified doctor early"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why should a person who suspects an STI see a qualified doctor at once rather than wait?",
        steps: [
          "Except for hepatitis-B, genital herpes and HIV, STIs are completely curable if detected early and treated properly.",
          "Delay in detection and treatment lets complications set in later.",
        ],
        answer: "Early detection and complete treatment cure most STIs; delay lets complications set in",
      },
      practiceSet: [
        { prompt: "Expand PID.", answer: "Pelvic inflammatory disease" },
        { prompt: "Give the three principles to prevent STIs.", answer: "Avoid sex with unknown or multiple partners; always try to use condoms; see a qualified doctor in case of doubt" },
      ],
      pyqExampleId: "d7b22c8a-a73c-4072-924a-b64061afe81d",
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
