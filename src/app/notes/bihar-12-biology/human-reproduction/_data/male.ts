import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_HR_MALE_NOTE: SubtopicNote = {
  subtopicName: "The Male Reproductive System",
  title: "The Male Reproductive System: Testis, Ducts and Glands",
  oneLineDefinition:
    "Where the testes sit and why, the seminiferous tubules with their germ cells, Sertoli cells and Leydig cells, the chain of ducts a sperm leaves by, and the three accessory glands that make the seminal plasma.",
  whyItMatters:
    "2 questions in this bank, both from the 2026 paper: an MCQ on which cells are found inside the seminiferous tubules, and a 2-mark answer naming the male accessory glands with their roles.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbhr-testis",
      name: "Inside the testis: tubules, Sertoli cells and Leydig cells",
      intuition:
        "Picture the testis as a bag packed with tightly coiled pipes. Sperms are made on the walls of the pipes, where nurse cells (the Sertoli cells) hold and feed them. The packing between the pipes carries small blood vessels and the Leydig cells, which release androgens into the blood. So ask two questions about any cell: is it inside the pipe or between the pipes?",
      definition:
        "- The two testes hang outside the abdomen in a skin pouch, the **scrotum**. It keeps them about **2 to 2.5 °C cooler** than the inside of the body, which sperm production needs.\n" +
        "- An adult testis is oval, about **4 to 5 cm long and 2 to 3 cm wide**, and is divided into about **250 testicular lobules**.\n" +
        "- Every lobule holds **one to three highly coiled seminiferous tubules**. Sperms are made in these tubules.\n" +
        "- The inner lining of each tubule has two kinds of cells: **spermatogonia** (the male germ cells, which go through meiosis and become sperms) and **Sertoli cells** (which **nourish** the dividing germ cells).\n" +
        "- The spaces between the tubules are the **interstitial spaces**. They hold small blood vessels, **Leydig (interstitial) cells**, which **make and release androgens**, and some immune cells.",
      table: {
        columns: ["Cell", "Inside or outside the tubule", "Its work"],
        rows: [
          { cells: ["Spermatogonia", "Inside: on the inner lining", "Divide, then go through meiosis to give sperms"] },
          { cells: ["Sertoli cells", "Inside: on the inner lining", "Feed and support the developing germ cells"] },
          { cells: ["Leydig (interstitial) cells", "Outside: in the interstitial spaces", "Make and release androgens"] },
        ],
      },
      selfCheckExample: {
        prompt: "A slide of a testis shows cells lying in the spaces between the tubules, next to small blood vessels. Name these cells and the hormones they release.",
        steps: [
          "Cells between the seminiferous tubules lie in the interstitial spaces.",
          "The hormone-making cells there are the Leydig (interstitial) cells, and they release androgens.",
        ],
        answer: "Leydig (interstitial) cells; androgens",
      },
      practiceSet: [
        { prompt: "Why do the testes lie in the scrotum and not inside the abdomen?", answer: "The scrotum keeps them about 2 to 2.5 °C cooler than the body, which sperm production needs" },
        { prompt: "How many seminiferous tubules are found in one testicular lobule?", answer: "One to three, highly coiled" },
        { prompt: "Name the cells of the human testis that give nutrition to the germ cells.", answer: "Sertoli cells" },
      ],
      pyqExampleId: "bb6cfd70-e67b-4b3e-927c-32450847e564",
      traps: [
        {
          title: "Interstitial cells inside the tubule",
          body: "Interstitial (Leydig) cells sit between the tubules, as their name says. Inside the tubule are only the spermatogonia and the Sertoli cells.",
        },
        {
          title: "Sertoli cells do not become sperms",
          body: "Sperms come from the spermatogonia. Sertoli cells stay where they are and feed the germ cells while they change.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhr-glands",
      name: "Accessory ducts, accessory glands and semen",
      intuition:
        "A sperm leaves the body through a chain of tubes, and three glands along the way add the liquid it travels in. Remember the glands by number: two seminal vesicles, one prostate and two bulbourethral glands. Sperms plus that liquid make semen.",
      definition:
        "- The **accessory ducts** are the **rete testis, vasa efferentia, epididymis and vas deferens**. They store the sperms and carry them out.\n" +
        "- The path out: seminiferous tubules, then **rete testis**, then **vasa efferentia**, then the **epididymis** on the back of the testis, then the **vas deferens**, which rises into the abdomen and loops over the urinary bladder.\n" +
        "- The vas deferens takes in a duct from the **seminal vesicle** and opens into the **urethra** as the **ejaculatory duct**. The urethra runs through the penis to the **urethral meatus**.\n" +
        "- The **accessory glands** are a **pair of seminal vesicles**, **one prostate** and a **pair of bulbourethral glands** (also called Cowper's glands).\n" +
        "- Their secretions form the **seminal plasma**, which is rich in **fructose, calcium and certain enzymes**. The bulbourethral secretion also **lubricates the penis**.\n" +
        "- The secretions of the epididymis, vas deferens, seminal vesicle and prostate are needed for the **maturation and motility** of sperms. Seminal plasma together with the sperms is **semen**.",
      table: {
        columns: ["Gland", "How many", "Role"],
        rows: [
          { cells: ["Seminal vesicle", "A pair", "Adds to the seminal plasma (fructose, calcium, enzymes); helps maturation and motility of sperms"] },
          { cells: ["Prostate", "One", "Adds to the seminal plasma; helps maturation and motility of sperms"] },
          { cells: ["Bulbourethral (Cowper's) gland", "A pair", "Adds to the seminal plasma; its secretion lubricates the penis"] },
        ],
      },
      selfCheckExample: {
        prompt: "Trace a sperm from the seminiferous tubule to the outside of the body, naming every duct on the way in order.",
        steps: [
          "Seminiferous tubule, then rete testis, then vasa efferentia.",
          "Then the epididymis, then the vas deferens, which opens into the urethra as the ejaculatory duct.",
          "The urethra carries it out through the penis at the urethral meatus.",
        ],
        answer: "Rete testis, vasa efferentia, epididymis, vas deferens, ejaculatory duct, urethra, urethral meatus",
      },
      practiceSet: [
        { prompt: "Which sugar is the seminal plasma rich in?", answer: "Fructose" },
        { prompt: "What is semen made of?", answer: "Sperms together with the seminal plasma" },
        { prompt: "Which duct loops over the urinary bladder?", answer: "The vas deferens" },
      ],
      pyqExampleId: "aa53a14d-d6c4-43b7-b39a-0e0fabe62f76",
      traps: [
        {
          title: "\"Two prostates\"",
          body: "The seminal vesicles and the bulbourethral glands come in pairs, but there is a single prostate. Write \"a prostate\" in a list of glands.",
        },
        {
          title: "Naming glands without roles",
          body: "A \"name the glands with their roles\" answer loses half its marks if it only lists names. Give each gland one line of what its secretion does.",
        },
        {
          title: "Vasa efferentia and vas deferens mixed up",
          body: "The vasa efferentia carry sperms from the rete testis to the epididymis. The vas deferens starts after the epididymis and loops over the bladder.",
        },
      ],
    },
  ],
};
