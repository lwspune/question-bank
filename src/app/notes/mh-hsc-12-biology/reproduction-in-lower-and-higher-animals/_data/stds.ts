import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_STDS_NOTE: SubtopicNote = {
  subtopicName: "Sexually Transmitted Diseases",
  title: "Sexually Transmitted Diseases: Syphilis and Gonorrhoea",
  oneLineDefinition:
    "Diseases spread by sexual contact (STDs, VDs, RTIs): the causative bacteria, symptoms and prevention of syphilis and gonorrhoea.",
  whyItMatters:
    "Two exercise questions: the bacterium behind gonorrhoea, and the cause and symptoms of syphilis. Learn the two names in italics and the chancre.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-stds",
      name: "Syphilis and gonorrhoea",
      intuition:
        "Both are bacterial and both start in the genital lining. Syphilis announces itself with a sore and later spreads through the body; gonorrhoea burns, discharges pus and can leave a person sterile.",
      definition:
        "**Sexually transmitted diseases (STDs)**, also called **venereal diseases (VDs)** or **reproductive tract infections (RTIs)**, spread through sexual intercourse. The major ones are **syphilis** and **gonorrhoea**.\n\n" +
        "**Syphilis**, caused by *Treponema pallidum* (bacterium):\n" +
        "- Incubation 3 to 4 weeks; infects the genital, rectal and oral mucosa.\n" +
        "- A primary sore, the **chancre**, forms at the site of infection.\n" +
        "- Later: skin rashes, mild fever, inflamed joints, hair loss, paralysis, and degenerative changes in the heart and brain.\n\n" +
        "**Gonorrhoea**, caused by *Neisseria gonorrhoeae* (bacterium):\n" +
        "- Incubation 2 to 14 days in males, 7 to 21 days in females; infects the urinogenital tract, rectum, throat and eyes.\n" +
        "- Males: pus from the penis, pain and burning on urination, partial blockage of the urethra.\n" +
        "- Females: pelvic inflammation, sterility, arthritis; babies may get gonococcal ophthalmia.\n\n" +
        "**Prevention:** sex education and hygiene, a **condom**, and avoiding unknown or multiple partners.",
      table: {
        columns: ["Disease", "Causative agent", "Key sign"],
        rows: [
          { cells: ["Syphilis", "*Treponema pallidum*", "Chancre at the site of infection"] },
          { cells: ["Gonorrhoea", "*Neisseria gonorrhoeae*", "Pus discharge, burning urination"], pyqExampleId: "8a34259a-f1d9-46c9-aef3-27bdaed08c7d" },
        ],
      },
      pyqExampleId: "ca30e7de-4b3e-43a4-9a5c-e70137e62e2a",
      selfCheckExample: {
        prompt: "A patient has a painless sore on the genitals three weeks after unprotected contact. Which disease and which organism?",
        steps: ["A primary sore at the site of infection is a chancre.", "The chancre marks syphilis."],
        answer: "Syphilis, caused by *Treponema pallidum*.",
      },
      practiceSet: [
        { prompt: "Gonorrhoea is caused by ... bacteria.", answer: "*Neisseria gonorrhoeae*" },
        { prompt: "What is a chancre?", answer: "The primary sore of syphilis at the site of infection" },
        { prompt: "Give two other names for STDs.", answer: "Venereal diseases (VDs) and reproductive tract infections (RTIs)" },
      ],
      traps: [
        {
          title: "Both are bacteria",
          body: "*Treponema* and *Neisseria* are **bacteria**. AIDS (a virus) is in the Human Health chapter; do not mix them.",
        },
      ],
    },
  ],
};
