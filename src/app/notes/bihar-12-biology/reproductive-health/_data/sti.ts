import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_RH_STI_NOTE: SubtopicNote = {
  subtopicName: "Sexually Transmitted Infections",
  title: "Sexually Transmitted Infections (STIs)",
  oneLineDefinition:
    "The infections passed on through sexual contact, the three that cannot be fully cured, the other routes of HIV and hepatitis-B, why STIs are found late, what they lead to, and how to prevent them.",
  whyItMatters:
    "1 question, a one-mark MCQ from 2025 asking which disease is sexually transmitted, with syphilis and gonorrhoea as two options and 'both' as the answer. Learn the NCERT list well enough to spot any member of it among the options.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbrh-stis",
      name: "The common STIs and their prevention",
      intuition:
        "Some infections pass from one person to another mainly during sex. Caught early, most of them can be cured, but three stay for life. They often begin so quietly, and people feel so ashamed, that many go untreated until real harm is done to the reproductive tract.",
      definition:
        "- Infections passed on through sexual intercourse are called **sexually transmitted infections (STIs)**, **venereal diseases (VD)** or **reproductive tract infections (RTI)**.\n" +
        "- The common ones: **gonorrhoea, syphilis, genital herpes, chlamydiasis, genital warts, trichomoniasis, hepatitis-B** and **HIV**, which leads to AIDS. HIV is the most dangerous of them.\n" +
        "- **Hepatitis-B and HIV** also spread through shared **injection needles** and surgical instruments, **blood transfusion**, and from an **infected mother to the foetus**.\n" +
        "- All except **hepatitis-B, genital herpes and HIV** are **completely curable** when detected early and treated properly.\n" +
        "- The first signs are small ones in the genital region (**itching, a fluid discharge, slight pain, swellings**), and a woman who is infected often shows **no symptoms** at all, so the infection may go unnoticed for a long time.\n" +
        "- Mild early signs and the **social stigma** attached to STIs keep people from timely detection and treatment.\n" +
        "- Left untreated, an STI can later cause **PID (pelvic inflammatory disease)**, **infertility**, an **ectopic pregnancy**, abortion or still birth, and even **cancer of the reproductive tract**.\n" +
        "- Incidence is very high in the **15 to 24 years** age group.\n" +
        "- Prevention: avoid sex with **unknown or multiple partners**, always try to use **condoms**, and in case of doubt see a **qualified doctor** early for detection and complete treatment.",
      table: {
        columns: ["Question the board can ask", "Answer"],
        rows: [
          { cells: ["Three other names for the group", "STI, venereal disease (VD), reproductive tract infection (RTI)"] },
          { cells: ["Not completely curable", "Hepatitis-B, genital herpes and HIV"] },
          { cells: ["Spread also by blood and needles", "Hepatitis-B and HIV"] },
          { cells: ["Age group with the highest incidence", "15 to 24 years"] },
          { cells: ["Later complications", "PID, abortions, still births, ectopic pregnancy, infertility, cancer of the reproductive tract"] },
          { cells: ["Three rules of prevention", "No unknown or multiple partners; use condoms; see a qualified doctor early"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A young woman feels quite well, yet her doctor suspects an STI she caught months ago. Why could it have stayed hidden so long, and what can it lead to if left untreated?",
        steps: [
          "Infected females are often asymptomatic, and early signs of most STIs are mild, so the infection can go unnoticed.",
          "Left untreated, the infection can damage the tract and cause PID, infertility, an ectopic pregnancy, still birth or even cancer there.",
        ],
        answer: "Infected women often show no symptoms; untreated, it can lead to PID, ectopic pregnancy, still births, infertility or even cancer",
      },
      practiceSet: [
        { prompt: "Name the three STIs that are not completely curable.", answer: "Hepatitis-B, genital herpes and HIV" },
        {
          prompt: "Besides sexual contact, give two ways in which hepatitis-B can spread.",
          answer: "Any two: through a needle or surgical tool used on an infected person, through transfused blood, or from a mother who carries it to her foetus",
        },
        { prompt: "Expand PID.", answer: "Pelvic inflammatory disease" },
      ],
      pyqExampleId: "14539f4b-4e9c-4cc1-b792-968ebe2c57a8",
      traps: [
        {
          title: "Pick 'both' when both are on the list",
          body: "Syphilis and gonorrhoea are each sexually transmitted. When an option offers both of them together, a hurried student who picks only one loses the mark.",
        },
        {
          title: "Curable means detected early",
          body: "Most STIs are completely curable only when detected early and treated properly. Hepatitis-B, genital herpes and HIV are not completely curable at all, so never write that every STI can be cured.",
        },
        {
          title: "Two reasons for late detection",
          body: "If asked why STIs go untreated, give both: early symptoms are absent or mild (women are often asymptomatic), and the social stigma keeps people from seeing a doctor.",
        },
      ],
    },
  ],
};
