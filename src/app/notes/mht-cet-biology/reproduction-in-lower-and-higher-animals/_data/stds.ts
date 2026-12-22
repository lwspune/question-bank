import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_STDS_NOTE: SubtopicNote = {
  subtopicName: "Sexually Transmitted Diseases",
  title: "Sexually Transmitted Diseases: Syphilis and Gonorrhoea",
  oneLineDefinition:
    "The two major venereal diseases compared: cause, incubation period, sites of infection, symptoms, prevention and the antibiotic used for each.",
  whyItMatters:
    "2 questions, both from 2026 (22 April Shift II and 10 May Shift I): naming gonorrhoea from its symptoms, and the infection site found only in gonorrhoea (the eye). Learn the two diseases side by side.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-syphilis-gonorrhoea",
      name: "Syphilis and gonorrhoea compared",
      intuition:
        "Both are bacterial infections passed on by sex, and both live in moist linings of the body. Syphilis announces itself with a sore and can later reach the heart and brain; gonorrhoea gives pus and burning, and can reach a newborn's eyes.",
      definition:
        "Diseases passed on by sexual intercourse are **STDs**, also called **venereal diseases (VDs)** or **reproductive tract infections (RTIs)**. The major venereal diseases are **syphilis** and **gonorrhoea**, both bacterial.\n\n" +
        "**Syphilis:**\n" +
        "- Cause: *Treponema pallidum*; incubation **3 to 4 weeks**.\n" +
        "- Sites: mucous membranes of the **genital, rectal and oral** regions.\n" +
        "- Symptoms: a primary lesion, the **chancre**, at the site of infection; later skin rashes, mild fever, inflamed joints, loss of hair; paralysis and degenerative changes in the heart and brain.\n" +
        "- Treatment: **penicillin**.\n\n" +
        "**Gonorrhoea:**\n" +
        "- Cause: *Neisseria gonorrhoeae*; incubation **2 to 14 days** in males, **7 to 21 days** in females.\n" +
        "- Sites: mucous membranes of the **urinogenital tract, rectum, throat and eye**.\n" +
        "- Symptoms: in males, partial blockage of the urethra, **pus from the penis**, pain and burning on urination; in females, **pelvic inflammation of the urinary tract**, sterility, arthritis. Babies of infected mothers suffer **gonococcal ophthalmia**.\n" +
        "- Treatment: **cefixime**.\n\n" +
        "**Prevention for both:** sex education and hygiene, condoms, and avoiding unknown or multiple partners.",
      table: {
        columns: ["Feature", "Syphilis", "Gonorrhoea"],
        rows: [
          { cells: ["Bacterium", "Treponema pallidum", "Neisseria gonorrhoeae"] },
          { cells: ["Incubation", "3 to 4 weeks", "2 to 14 days (male), 7 to 21 days (female)"] },
          {
            cells: ["Sites", "Genital, rectal, oral", "Urinogenital tract, rectum, throat, eye"],
            noteAmber: "22 April 2026 Shift II: the eye is the one site infected in gonorrhoea and not in syphilis.",
            pyqExampleId: "f2938487-ae2e-41e7-bed3-589aa5317e59",
          },
          { cells: ["Hallmark", "Chancre", "Pus discharge, burning urination"] },
          { cells: ["Antibiotic", "Penicillin", "Cefixime"] },
        ],
      },
      pyqExampleId: "08c0d595-5f68-4fbe-bed5-d0361c90a60f",
      selfCheckExample: {
        prompt: "A patient has a painless sore on the external genitalia three weeks after an unsafe contact, followed months later by rashes and hair loss. Name the disease, its cause and its antibiotic.",
        steps: [
          "A primary sore (chancre) after an incubation of 3 to 4 weeks, then rashes and hair loss, is syphilis.",
          "It is caused by the bacterium Treponema pallidum.",
          "It is treated with penicillin.",
        ],
        answer: "Syphilis, caused by Treponema pallidum, treated with penicillin.",
      },
      practiceSet: [
        { prompt: "What is the primary lesion of syphilis called?", answer: "Chancre" },
        { prompt: "Which antibiotic does the book give for gonorrhoea?", answer: "Cefixime" },
        { prompt: "What is the incubation period of syphilis?", answer: "3 to 4 weeks" },
        { prompt: "What eye disease do babies of mothers with gonorrhoea suffer?", answer: "Gonococcal ophthalmia" },
      ],
      traps: [
        {
          title: "Pus means gonorrhoea",
          body: "Pus from the penis and partial blockage of the urethra point to **gonorrhoea**. Syphilis is known by its **chancre**; AIDS and hepatitis B do not show these signs.",
        },
        {
          title: "Swap of antibiotics",
          body: "**Penicillin** for syphilis, **cefixime** for gonorrhoea. An option pairing them the other way is wrong.",
        },
      ],
    },
  ],
};
