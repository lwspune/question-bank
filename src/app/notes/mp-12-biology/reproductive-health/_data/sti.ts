import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_RH_STI_NOTE: SubtopicNote = {
  subtopicName: "Sexually Transmitted Infections",
  title: "Sexually Transmitted Infections and Their Prevention",
  oneLineDefinition:
    "Infections passed on through sexual intercourse are STIs, also called venereal diseases or reproductive tract infections; most are curable if found early, and all can be prevented.",
  whyItMatters:
    "2 questions: names of two sexually transmitted diseases (2023, an OR) and a true or false that syphilis is one (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbrh-sti",
      name: "Common STIs, their spread and prevention",
      intuition:
        "Many STIs begin with mild signs or none, and shame keeps people from the doctor. That delay is what turns a curable infection into infertility or worse.",
      definition:
        "- **Sexually transmitted infections (STIs)**, also called **venereal diseases (VD)** or **reproductive tract infections (RTI)**, are infections passed on through **sexual intercourse**.\n" +
        "- Common STIs: **gonorrhoea, syphilis, genital herpes, chlamydiasis, genital warts, trichomoniasis, hepatitis-B** and **HIV**, which leads to **AIDS**. HIV is the **most dangerous**.\n" +
        "- **Hepatitis-B and HIV** also spread by **shared needles and surgical instruments**, **blood transfusion** and from an **infected mother to the foetus**.\n" +
        "- **All except hepatitis-B, genital herpes and HIV** are **completely curable** if found early and treated properly.\n" +
        "- Early signs are minor: **itching, fluid discharge, slight pain and swelling** in the genital region. Infected **females are often without symptoms**.\n" +
        "- Untreated STIs can lead to **pelvic inflammatory disease (PID)**, **abortions, still births, ectopic pregnancies, infertility** and even **cancer of the reproductive tract**.\n" +
        "- They are most common in the **15 to 24 years** age group.\n" +
        "- **Prevention:** avoid sex with **unknown or multiple partners**; **always use condoms**; in doubt, see a **qualified doctor** early and take the **complete treatment**.",
      table: {
        columns: ["Group", "STIs", "Key fact"],
        rows: [
          {
            cells: ["Curable if found early", "Gonorrhoea, syphilis, chlamydiasis, genital warts, trichomoniasis", "Need early, complete treatment"],
            noteAmber: "Board 2024 set a true or false that syphilis is a sexually transmitted disease: true.",
            pyqExampleId: "e3a6a8d9-b0b8-4aab-9a3f-acde77b0376d",
          },
          { cells: ["Not completely curable", "Hepatitis-B, genital herpes, HIV (AIDS)", "Also spread by blood, needles, mother to foetus"] },
          { cells: ["Complications if untreated", "PID, abortion, still birth, ectopic pregnancy", "Also infertility and reproductive tract cancer"] },
          { cells: ["Prevention", "No unknown or multiple partners; condoms", "See a qualified doctor early"] },
        ],
      },
      selfCheckExample: {
        prompt: "A nurse is pricked by a needle used on a patient with hepatitis-B. Which two STIs named in the book can spread this way, and can her infection be cured completely?",
        steps: [
          "Hepatitis-B and HIV are the STIs that also spread through shared needles, instruments and blood.",
          "These two, with genital herpes, are the ones that are not completely curable.",
          "So if she is infected with hepatitis-B, it cannot be completely cured.",
        ],
        answer: "Hepatitis-B and HIV; hepatitis-B is not completely curable",
      },
      practiceSet: [
        { prompt: "Give two other names for sexually transmitted infections.", answer: "Venereal diseases (VD) and reproductive tract infections (RTI)" },
        { prompt: "In which age group are STIs reported most often?", answer: "15 to 24 years" },
        { prompt: "Name two complications of untreated STIs in women.", answer: "Any two: pelvic inflammatory disease, ectopic pregnancy, still birth, abortion, infertility, reproductive tract cancer" },
      ],
      pyqExampleId: "01738b46-90f7-45ab-8624-410a036dee5a",
      traps: [
        {
          title: "Three are not fully curable",
          body: "Hepatitis-B, genital herpes and HIV cannot be completely cured. Do not write that all STIs are curable with medicine.",
        },
        {
          title: "No symptoms does not mean no infection",
          body: "Infected women often show no symptoms. That is why early testing matters; an answer saying 'STIs always show clear signs' is wrong.",
        },
        {
          title: "Name real STIs",
          body: "For two STIs write names such as syphilis and gonorrhoea. Tuberculosis, typhoid and malaria are not sexually transmitted.",
        },
      ],
    },
  ],
};
