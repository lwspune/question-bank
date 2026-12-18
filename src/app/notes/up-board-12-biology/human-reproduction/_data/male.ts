import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_HR_MALE_NOTE: SubtopicNote = {
  subtopicName: "The Male Reproductive System",
  title: "The Male Reproductive System",
  oneLineDefinition:
    "The testes in the scrotum, the testicular lobules and seminiferous tubules with their Sertoli and Leydig cells, the accessory ducts from rete testis to urethra, and the accessory glands that make seminal plasma.",
  whyItMatters:
    "14 UP Board questions, the most in this chapter, in every year from 2023 to 2026. Leydig cells come up again and again: what they do and which hormone they secrete, twice as an MCQ. The board also asks the Sertoli cells, the three accessory glands, the structure of a seminiferous tubule and a labelled diagram of the whole system.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbhr-testis",
      name: "Testis, seminiferous tubules, Sertoli and Leydig cells",
      intuition:
        "The testis is a factory with two kinds of rooms. Inside the coiled tubules, germ cells turn into sperm while Sertoli cells feed them. In the spaces between the tubules sit the Leydig cells, the hormone makers. Inside the tubule: sperm and food. Between the tubules: androgens.",
      definition:
        "- The testes lie outside the abdominal cavity in a pouch, the **scrotum**, which keeps them **2 to 2.5 °C lower** than the normal internal body temperature, as spermatogenesis needs.\n" +
        "- Each adult testis is oval, about **4 to 5 cm** long and **2 to 3 cm** wide, with a dense covering. It has about **250 testicular lobules**.\n" +
        "- Each lobule contains **one to three highly coiled seminiferous tubules**, in which sperms are produced.\n" +
        "- Each seminiferous tubule is lined on its inside by **male germ cells (spermatogonia)**, which undergo meiosis to form sperm, and **Sertoli cells**, which **provide nutrition to the germ cells**.\n" +
        "- The regions outside the tubules, the **interstitial spaces**, contain small blood vessels and **interstitial (Leydig) cells**, which **synthesise and secrete androgens**; androgens stimulate spermatogenesis. Other immunologically competent cells are also present.",
      table: {
        columns: ["Cell", "Where", "Job"],
        rows: [
          { cells: ["Spermatogonia (male germ cells)", "Inside lining of the seminiferous tubule", "Divide and undergo meiosis to form sperms"] },
          {
            cells: ["Sertoli cells", "Inside lining of the seminiferous tubule", "Nourish the germ cells"],
          },
          {
            cells: ["Leydig (interstitial) cells", "Interstitial spaces outside the tubules", "Synthesise and secrete androgens"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Give the size of an adult human testis and the number of compartments inside it.",
        steps: [
          "Each testis is oval, about 4 to 5 cm long and about 2 to 3 cm wide.",
          "Inside, it is divided into about 250 compartments called testicular lobules.",
        ],
        answer: "About 4 to 5 cm long and 2 to 3 cm wide; about 250 testicular lobules",
      },
      practiceSet: [
        { prompt: "How many seminiferous tubules does each testicular lobule contain?", answer: "One to three highly coiled seminiferous tubules" },
        { prompt: "Why are the testes placed in the scrotum?", answer: "The scrotum keeps them 2 to 2.5 °C below body temperature, which spermatogenesis needs" },
        { prompt: "True or false: spermatozoa get nutrition from Sertoli cells.", answer: "True" },
      ],
      pyqExampleId: "bba6792d-f420-4524-84de-ea68c448badb",
      traps: [
        {
          title: "Sertoli cells do not make androgens",
          body: "Sertoli cells nourish the germ cells. Androgens come from the Leydig cells in the interstitial spaces.",
        },
        {
          title: "Leydig cells are not inside the tubule",
          body: "Leydig cells lie outside the seminiferous tubules. Only germ cells and Sertoli cells line the tubule.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhr-ducts",
      name: "Accessory ducts, accessory glands and seminal plasma",
      intuition:
        "Follow one sperm out of the body: tubule, rete testis, vasa efferentia, epididymis, vas deferens, ejaculatory duct, urethra, out at the urethral meatus. On the way, three kinds of glands add the fluid that carries it.",
      definition:
        "- The **male sex accessory ducts** are the **rete testis, vasa efferentia, epididymis and vas deferens**.\n" +
        "- The seminiferous tubules open into the **vasa efferentia through the rete testis**. The vasa efferentia leave the testis and open into the **epididymis**, along the posterior surface of each testis.\n" +
        "- The epididymis leads to the **vas deferens**, which ascends to the abdomen and loops over the urinary bladder. It receives a duct from the **seminal vesicle** and opens into the **urethra** as the **ejaculatory duct**.\n" +
        "- These ducts **store and transport the sperms** from the testis to the outside through the urethra. The urethra runs from the urinary bladder through the penis to the **urethral meatus**.\n" +
        "- The **penis** is the external genitalia; its enlarged end, the **glans penis**, is covered by the **foreskin**.\n" +
        "- The **male accessory glands** are the **paired seminal vesicles, a prostate and paired bulbourethral glands**. Their secretions make up the **seminal plasma**, rich in **fructose, calcium and certain enzymes**. Bulbourethral secretions also help **lubricate the penis**.",
      table: {
        columns: ["Duct in order", "Connects", "Note"],
        rows: [
          { cells: ["Rete testis", "Seminiferous tubules to vasa efferentia", "Inside the testis"] },
          {
            cells: ["Vasa efferentia", "Rete testis to epididymis", "Leave the testis"],
          },
          { cells: ["Epididymis", "Vasa efferentia to vas deferens", "Along the posterior surface of the testis"] },
          { cells: ["Vas deferens", "Epididymis to the ejaculatory duct", "Loops over the urinary bladder; receives the seminal vesicle's duct"] },
          {
            cells: ["Urethra", "Urinary bladder to the urethral meatus", "Carries sperm (and urine) out through the penis"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name the three accessory glands of the human male, and three things their secretion is rich in.",
        steps: [
          "The accessory glands are the paired seminal vesicles, a prostate and paired bulbourethral glands.",
          "Together their secretions form seminal plasma, rich in fructose, calcium and certain enzymes.",
        ],
        answer: "Seminal vesicles, prostate, bulbourethral glands; fructose, calcium and certain enzymes",
      },
      practiceSet: [
        { prompt: "Into which duct does the vas deferens open, and under what name?", answer: "Into the urethra, as the ejaculatory duct, after receiving a duct from the seminal vesicle" },
        { prompt: "Where is the epididymis located?", answer: "Along the posterior surface of each testis" },
        { prompt: "Name the four male sex accessory ducts in order.", answer: "Rete testis, vasa efferentia, epididymis, vas deferens" },
        { prompt: "Which gland's secretion also helps lubricate the penis?", answer: "The bulbourethral glands" },
      ],
      pyqExampleId: "c0f77908-2cc5-4c9f-8ce7-8d1b8f227060",
      traps: [
        {
          title: "Tubules open into the vas deferens",
          body: "The seminiferous tubules open into the vasa efferentia through the rete testis. The vas deferens comes after the epididymis.",
        },
        {
          title: "Vasa efferentia and vas deferens swapped",
          body: "The vasa efferentia leave the testis and enter the epididymis; the vas deferens leaves the epididymis and loops over the bladder.",
        },
        {
          title: "Counting the glands",
          body: "There are paired seminal vesicles, a single prostate and paired bulbourethral glands. Write \"a prostate\", not \"paired prostates\".",
        },
      ],
    },
  ],
};
