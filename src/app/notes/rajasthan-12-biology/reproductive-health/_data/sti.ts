import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_RH_STI_NOTE: SubtopicNote = {
  subtopicName: "Sexually Transmitted Infections",
  title: "Sexually Transmitted Infections: Names, Spread and Prevention",
  oneLineDefinition:
    "Which diseases count as sexually transmitted, the three that cannot be fully cured, the other routes of HIV and hepatitis-B, why STIs are found late, their later complications, and three rules that prevent them.",
  whyItMatters:
    "2 Rajasthan Board questions, an MCQ in 2023 and another in 2026, and both ask the same thing: pick the disease in the list that is not sexually transmitted. Know NCERT's list of STIs by heart, so that the odd one out stands out at once.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbrh-stis",
      name: "The diseases that count as STIs",
      intuition:
        "A disease is an STI because of how it travels, not because of how serious it is. If it passes from one person to another mainly through sexual intercourse, it is on the list. A disease caught from air, food, water or a mosquito is not, however dangerous it may be.",
      definition:
        "- Infections passed on through sexual intercourse are together called **sexually transmitted infections (STI)**, **venereal diseases (VD)** or **reproductive tract infections (RTI)**.\n" +
        "- The eight STIs NCERT names: **syphilis, gonorrhoea, chlamydiasis, trichomoniasis, genital warts, genital herpes, hepatitis-B**, and **HIV**, the cause of AIDS. HIV is the **most dangerous** of them.\n" +
        "- **HIV and hepatitis-B** have other routes as well: **needles or surgical tools used by an infected person**, **transfusion of blood**, and passage **from mother to foetus**.\n" +
        "- **Hepatitis-B, genital herpes and HIV** cannot be completely cured. All the others are **completely curable** when found early and treated properly.\n" +
        "- Diseases such as tuberculosis, typhoid, malaria or cancer do not spread by sexual contact, so they are **not STIs**.",
      table: {
        columns: ["STI", "Completely curable if found early?"],
        rows: [
          { cells: ["Gonorrhoea", "Yes"] },
          { cells: ["Syphilis", "Yes"] },
          { cells: ["Chlamydiasis", "Yes"] },
          { cells: ["Genital warts", "Yes"] },
          { cells: ["Trichomoniasis", "Yes"] },
          { cells: ["Genital herpes", "No"] },
          { cells: ["Hepatitis-B", "No"] },
          { cells: ["HIV (leading to AIDS)", "No"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A newborn baby is found to carry HIV, though the baby has never had any sexual contact. How did the virus reach the baby?",
        steps: [
          "NCERT says HIV and hepatitis-B can pass from an infected mother to the foetus.",
          "So the mother's infection reached the baby before birth, without any sexual route.",
        ],
        answer: "From the infected mother to the foetus",
      },
      practiceSet: [
        { prompt: "Expand RTI.", answer: "Reproductive tract infection" },
        { prompt: "Which STI does NCERT call the most dangerous?", answer: "HIV infection, which leads to AIDS" },
        {
          prompt: "Name two STIs that cannot be completely cured even if found early.",
          answer: "Any two: hepatitis-B, genital herpes, HIV",
        },
      ],
      pyqExampleId: "c1c65942-7351-4a03-b41a-50e9bca35324",
      traps: [
        {
          title: "Judge by the route, not the danger",
          body: "A serious disease is not an STI unless it spreads by sexual contact. Tuberculosis, typhoid and malaria are not passed on by sexual contact, so none of them is ever on NCERT's list of STIs.",
        },
        {
          title: "Hepatitis-B is on the list",
          body: "Students often file hepatitis-B as a liver or blood disease only. NCERT names it among the common STIs, beside its other routes.",
        },
        {
          title: "Herpes is the curable-looking one that is not",
          body: "Genital herpes sits with hepatitis-B and HIV as the three STIs that cannot be completely cured. Do not group it with gonorrhoea and syphilis here.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbrh-complications",
      name: "Late detection, complications and prevention",
      intuition:
        "An STI often begins quietly. The signs are small, women may have none, and shame keeps people away from a doctor. So the infection stays untreated and later damages the reproductive tract: it can end a pregnancy, cause infertility, or even lead to cancer there. Three simple habits keep a person safe.",
      definition:
        "- **Early symptoms** of most STIs are minor: **itching, fluid discharge, slight pain** and **swellings** in the genital region.\n" +
        "- **Infected females are often asymptomatic**, so the infection may stay undetected for a long time.\n" +
        "- Mild or absent early symptoms and the **social stigma** attached to STIs keep people from timely detection and treatment.\n" +
        "- **Later complications** of an untreated STI: still births, abortions, **PID (pelvic inflammatory diseases)**, a pregnancy outside the uterus (**ectopic pregnancy**), **infertility**, and in the worst case **cancer of the reproductive tract**.\n" +
        "- Incidence is reported to be very high in the age group of **15 to 24 years**.\n" +
        "- **Prevention, three rules:** (i) no sexual contact with **unknown partners or many partners**; (ii) use a **condom** at every coitus; (iii) when unsure, get checked early by a **qualified doctor** and take the full course of treatment.",
      table: {
        columns: ["Point", "What NCERT says"],
        rows: [
          { cells: ["Why found late", "Minor or no early symptoms, and social stigma"] },
          { cells: ["Who may show no signs", "Infected females"] },
          { cells: ["Age group most affected", "15 to 24 years"] },
          {
            cells: ["Later complications", "Still births, abortions, PID, ectopic pregnancy, infertility, reproductive tract cancer"],
          },
          { cells: ["Prevention", "Only a known single partner, a condom each time, an early check by a qualified doctor"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A woman had a mild genital infection two years ago that she never got treated. She now has a pregnancy growing outside the uterus. How could the two be linked?",
        steps: [
          "An untreated STI can lead to complications later.",
          "NCERT names ectopic pregnancy, a pregnancy outside the uterus, among these complications, along with PID and infertility.",
        ],
        answer: "The untreated STI can cause complications later, and ectopic pregnancy is one of them",
      },
      practiceSet: [
        { prompt: "Expand PID.", answer: "Pelvic inflammatory disease" },
        {
          prompt: "Give two reasons why people with an STI often do not get treated in time.",
          answer: "Early symptoms are minor or absent, and there is social stigma attached to STIs",
        },
        {
          prompt: "Write the three simple principles that prevent STIs.",
          answer: "Keep away from unknown or many partners; use a condom every time; if in doubt, get checked early by a qualified doctor and finish the treatment",
        },
      ],
      pyqExampleId: "5b9e2c2f-cb0a-4aea-aa44-bfdc6263b794",
      traps: [
        {
          title: "Cancer is a complication, not an STI",
          body: "Cancer of the reproductive tract can follow an untreated STI, but cancer itself does not pass from person to person. In an \"odd one out\" list, cancer is the disease that is not an STI.",
        },
        {
          title: "No symptoms does not mean no infection",
          body: "Women are often asymptomatic. Writing that an STI always shows clear signs is wrong, and it is the reason the disease is caught late.",
        },
        {
          title: "Give both reasons for late detection",
          body: "When asked why STIs go untreated, write two points: few or no early symptoms, and social stigma. One point alone is half an answer.",
        },
      ],
    },
  ],
};
