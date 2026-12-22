import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_HR_MALE_NOTE: SubtopicNote = {
  subtopicName: "The Male Reproductive System",
  title: "The Male Reproductive System",
  oneLineDefinition:
    "The testis and its seminiferous tubules, the Sertoli and Leydig cells, the ducts that carry sperms out, the three accessory glands and the penis.",
  whyItMatters:
    "2 questions, both from the Rajasthan Board 2026 paper: a fill in the blank on the hormone Leydig cells make, and an MCQ asking which listed part is not male.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbhr-testis-cells",
      name: "The testis: seminiferous tubules, Sertoli cells and Leydig cells",
      intuition:
        "Think of the testis as a small factory with two kinds of rooms. Inside the coiled tubes, germ cells are turned into sperms while Sertoli cells feed them. In the spaces between the tubes sit the Leydig cells, which do a different job: they make the male hormones.",
      definition:
        "- The two testes lie outside the abdomen in a pouch, the **scrotum**, which keeps them 2 to 2.5 °C cooler than the body. This lower temperature is needed for sperm formation.\n" +
        "- An adult testis is oval, about 4 to 5 cm long and 2 to 3 cm wide. It is divided into about **250 testicular lobules**.\n" +
        "- Each lobule holds one to three tightly coiled **seminiferous tubules**, where sperms are made.\n" +
        "- The tubule is lined by **spermatogonia** (male germ cells, which divide to form sperms) and **Sertoli cells** (which nourish the germ cells).\n" +
        "- The **interstitial spaces** outside the tubules have small blood vessels and **Leydig cells** (interstitial cells). Leydig cells make and secrete the testicular hormones called **androgens**, mainly testosterone.",
      table: {
        columns: ["Cell", "Where it is", "Job"],
        rows: [
          { cells: ["Spermatogonium", "Inner wall of the seminiferous tubule", "Divides to form sperms"] },
          { cells: ["Sertoli cell", "Inner wall of the seminiferous tubule", "Gives nutrition to the germ cells"] },
          {
            cells: ["Leydig cell", "Interstitial space between tubules", "Makes androgens"],
            noteAmber: "Board 2026 asked for the name of this hormone as a fill in the blank.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A student writes that Sertoli cells make testosterone. Correct the statement and say what Sertoli cells actually do.",
        steps: [
          "Testosterone is an androgen, and androgens come from the Leydig cells in the interstitial spaces.",
          "Sertoli cells line the seminiferous tubule and feed the developing germ cells.",
        ],
        answer: "Leydig cells make testosterone; Sertoli cells nourish the germ cells",
      },
      practiceSet: [
        { prompt: "Why are the human testes kept in the scrotum and not inside the abdomen?", answer: "The scrotum keeps them 2 to 2.5 °C below body temperature, which sperm formation needs" },
        { prompt: "About how many lobules does one human testis have?", answer: "About 250" },
        { prompt: "Name the cells found in the interstitial spaces of the testis.", answer: "Leydig cells (interstitial cells), with small blood vessels" },
      ],
      pyqExampleId: "22590787-e68e-4221-803a-fe1ccaca14b8",
      traps: [
        {
          title: "Swapping Sertoli and Leydig",
          body: "Sertoli cells sit inside the tubule and feed germ cells. Leydig cells sit outside the tubules, in the interstitial spaces, and make androgens.",
        },
        {
          title: "Writing estrogen for the testis",
          body: "The testicular hormones are androgens. Estrogens and progesterone are ovarian hormones.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbhr-ducts-glands",
      name: "Male ducts, accessory glands and external genitalia",
      intuition:
        "After the sperms are made they need a road out and a fluid to swim in. The ducts are the road, running from the testis to the urethra. The glands pour in the fluid. An MCQ that mixes in a female part is easy once each name is fixed to its own system.",
      definition:
        "- **Accessory ducts:** rete testis, vasa efferentia, epididymis and vas deferens. The tubules open through the rete testis into the vasa efferentia, which lead to the **epididymis** on the back of each testis.\n" +
        "- The **vas deferens** goes up into the abdomen, loops over the urinary bladder, takes in a duct from the seminal vesicle and opens into the urethra as the **ejaculatory duct**.\n" +
        "- The **urethra** starts at the urinary bladder and runs through the penis to its opening, the urethral meatus.\n" +
        "- **Accessory glands:** a pair of seminal vesicles, one prostate and a pair of bulbourethral glands. Their secretions form the **seminal plasma**, rich in fructose, calcium and some enzymes. The bulbourethral secretion also lubricates the penis.\n" +
        "- **External genitalia:** the penis. Its enlarged tip, the glans penis, is covered by a loose fold of skin, the **foreskin**.",
      table: {
        columns: ["Group", "Parts"],
        rows: [
          { cells: ["Male accessory ducts", "Rete testis, vasa efferentia, epididymis, vas deferens"] },
          { cells: ["Male accessory glands", "Seminal vesicles (2), prostate (1), bulbourethral glands (2)"] },
          { cells: ["Male external genitalia", "Penis, with the glans penis and foreskin"] },
          {
            cells: ["Female parts often mixed in", "Ampulla, isthmus and infundibulum (parts of the fallopian tube)"],
            noteAmber: "Board 2026 asked which listed part is not male: the answer was the ampulla.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Put these in the order a sperm passes through them: epididymis, rete testis, vas deferens, vasa efferentia.",
        steps: [
          "Sperms leave the seminiferous tubules through the rete testis.",
          "Then come the vasa efferentia, the epididymis and finally the vas deferens.",
        ],
        answer: "Rete testis, vasa efferentia, epididymis, vas deferens",
      },
      practiceSet: [
        { prompt: "Which male accessory gland is single and not paired?", answer: "The prostate" },
        { prompt: "Name three substances that make the seminal plasma rich.", answer: "Fructose, calcium and certain enzymes" },
        { prompt: "What is formed where the vas deferens joins the duct of the seminal vesicle?", answer: "The ejaculatory duct, which opens into the urethra" },
      ],
      pyqExampleId: "87bb9749-7e14-4462-8167-913a086e3dcb",
      traps: [
        {
          title: "Calling a gland a duct",
          body: "The seminal vesicle, prostate and bulbourethral gland are glands. The epididymis and vas deferens are ducts. A list question loses marks when the two groups are mixed.",
        },
        {
          title: "Foreskin is male",
          body: "The foreskin is the skin fold over the glans penis, so it belongs to the male system. In a \"not a part of\" MCQ, look for the female tube words: ampulla, isthmus, infundibulum, fimbriae.",
        },
      ],
    },
  ],
};
