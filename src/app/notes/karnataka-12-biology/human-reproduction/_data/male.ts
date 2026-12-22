import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HR_MALE_NOTE: SubtopicNote = {
  subtopicName: "The Male Reproductive System",
  title: "The Male Reproductive System: Testes, Ducts and Glands",
  oneLineDefinition:
    "The testes in the scrotum with their seminiferous tubules, Sertoli cells and Leydig cells, the duct path from rete testis to urethra, and the accessory glands that make seminal plasma.",
  whyItMatters:
    "3 questions here, all from board papers: an MCQ on the cells that secrete androgens (2026 Exam 1), the names of the male accessory glands (2025), and the labelled diagram of the whole system as a 5-mark question (2026 Exam 2).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhr-testiscells",
      name: "Inside the testis: tubules, Sertoli cells and Leydig cells",
      intuition:
        "Think of the testis as many coiled pipes packed in a bag. The walls of each pipe make sperm, helped by Sertoli cells that feed them. The packing between the pipes holds the Leydig cells, which make the male hormones. Ask one question for any cell: is it inside the pipe or between the pipes?",
      definition:
        "- A pair of **testes** lies outside the abdomen in a pouch called the **scrotum**, which keeps them **2 to 2.5 °C below** the normal body temperature. Sperm formation needs this lower temperature.\n" +
        "- An adult testis is oval, about **4 to 5 cm long and 2 to 3 cm wide**, and is divided into about **250 testicular lobules**.\n" +
        "- Each lobule holds **one to three highly coiled seminiferous tubules**, where sperms are made.\n" +
        "- The inside of each tubule is lined by **male germ cells (spermatogonia)**, which form sperms by meiosis, and **Sertoli cells**, which **nourish the germ cells**.\n" +
        "- Outside the tubules lie the **interstitial spaces**, with small blood vessels and **Leydig (interstitial) cells**. Leydig cells **synthesise and secrete androgens**, such as testosterone.",
      table: {
        columns: ["Cell", "Position", "Work"],
        rows: [
          { cells: ["Spermatogonia", "Lining the inside of the seminiferous tubule", "Divide and go through meiosis to form sperms"] },
          { cells: ["Sertoli cells", "Lining the inside of the seminiferous tubule", "Give nutrition to the germ cells"] },
          {
            cells: ["Leydig cells", "Interstitial spaces between the tubules", "Make and release androgens"],
            noteAmber: "Board 2026 asked which cells secrete androgens.",
            pyqExampleId: "b8666a2f-95b2-431e-92f1-71203e1782fa",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A boy's testes stay inside his abdomen and never come down into the scrotum. Why would he make few or no sperms?",
        steps: [
          "The scrotum holds the testes at a temperature 2 to 2.5 °C lower than inside the body.",
          "Sperm formation needs this lower temperature, so testes kept at full body temperature cannot form sperms properly.",
        ],
        answer: "Inside the abdomen the testes are too warm; spermatogenesis needs the 2 to 2.5 °C lower temperature of the scrotum",
      },
      practiceSet: [
        { prompt: "About how many testicular lobules does an adult human testis have?", answer: "About 250" },
        { prompt: "Name the cells of the seminiferous tubule that feed the developing germ cells.", answer: "Sertoli cells" },
        { prompt: "Where in the testis are small blood vessels found?", answer: "In the interstitial spaces outside the seminiferous tubules" },
      ],
      pyqExampleId: "b8666a2f-95b2-431e-92f1-71203e1782fa",
      traps: [
        {
          title: "Picking Sertoli cells for androgens",
          body: "Sertoli cells sit right beside the germ cells, so a hurried student picks them. They only nourish the germ cells. Androgens come from the Leydig cells.",
        },
        {
          title: "Placing Leydig cells inside the tubule",
          body: "Leydig cells are interstitial cells: they lie between the tubules. The tubule's own lining has only spermatogonia and Sertoli cells.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhr-maletract",
      name: "Accessory ducts, accessory glands and the diagram",
      intuition:
        "A sperm made in a tubule has a long road out, and glands along the way pour in the fluid it swims in. Learn the road once in order and you can label the diagram, name the ducts and name the glands from the same picture in your head.",
      definition:
        "- **Male sex accessory ducts:** rete testis, vasa efferentia, epididymis and vas deferens. They **store and carry sperms** from the testis to the outside.\n" +
        "- The seminiferous tubules open into the **vasa efferentia through the rete testis**. The vasa efferentia leave the testis and open into the **epididymis**, which runs along the back (posterior) surface of each testis.\n" +
        "- The epididymis leads to the **vas deferens**, which goes up into the abdomen and **loops over the urinary bladder**. It receives a duct from the **seminal vesicle** and opens into the **urethra** as the **ejaculatory duct**.\n" +
        "- The **urethra** starts at the urinary bladder and runs through the **penis** to its opening, the **urethral meatus**. The swollen tip of the penis is the **glans penis**, covered by a loose fold of skin, the **foreskin**.\n" +
        "- **Male accessory glands:** paired **seminal vesicles**, one **prostate** and paired **bulbourethral (Cowper's) glands**. Their secretions form the **seminal plasma**, rich in **fructose, calcium and certain enzymes**. The bulbourethral secretion also **lubricates the penis**.\n" +
        "- **For the diagram:** draw the testis in the scrotum with the epididymis on it, the vas deferens rising and looping over the bladder, the seminal vesicle behind the bladder, the prostate below the bladder around the urethra, the bulbourethral gland below the prostate, and the urethra running through the penis.",
      table: {
        columns: ["Gland", "How many", "What its secretion does"],
        rows: [
          {
            cells: ["Seminal vesicle", "A pair", "Adds to the seminal plasma; its duct joins the vas deferens"],
            noteAmber: "Board 2025 asked the names of the male accessory glands.",
            pyqExampleId: "46e2983b-0be5-4504-b8a1-ab23dcfa4082",
          },
          { cells: ["Prostate", "One", "Adds to the seminal plasma; it surrounds the urethra below the bladder"] },
          { cells: ["Bulbourethral (Cowper's) gland", "A pair", "Adds to the seminal plasma and lubricates the penis"] },
        ],
      },
      selfCheckExample: {
        prompt: "A sperm has just left the epididymis. Name, in order, the passages it travels through until it leaves the body.",
        steps: [
          "From the epididymis it enters the vas deferens, which loops over the urinary bladder.",
          "The vas deferens takes in the duct of the seminal vesicle and becomes the ejaculatory duct.",
          "The ejaculatory duct opens into the urethra, which runs through the penis and opens at the urethral meatus.",
        ],
        answer: "Vas deferens, ejaculatory duct, urethra, out at the urethral meatus",
      },
      practiceSet: [
        { prompt: "Which duct carries sperms from the rete testis to the epididymis?", answer: "The vasa efferentia" },
        { prompt: "Name three things the seminal plasma is rich in.", answer: "Fructose, calcium and certain enzymes" },
        { prompt: "What is the external opening of the urethra called?", answer: "The urethral meatus" },
        { prompt: "Which structure covers the glans penis?", answer: "The foreskin, a loose fold of skin" },
      ],
      pyqExampleId: "afb66e93-f9a8-4e6c-a720-ac40c4091cdd",
      traps: [
        {
          title: "Calling the prostate a pair",
          body: "Seminal vesicles and bulbourethral glands come in pairs, but there is only one prostate. Write \"a prostate\" in the list.",
        },
        {
          title: "Vasa efferentia and vas deferens mixed up",
          body: "The vasa efferentia come first, from the rete testis to the epididymis. The vas deferens comes after the epididymis and loops over the bladder.",
        },
        {
          title: "A diagram with labels in the wrong place",
          body: "The diagram question gives marks for correct labels, not for the number of lines. Put the epididymis on the testis and the prostate below the bladder; a label pointing at the wrong organ earns nothing.",
        },
      ],
    },
  ],
};
