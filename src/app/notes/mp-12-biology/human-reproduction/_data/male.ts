import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HR_MALE_NOTE: SubtopicNote = {
  subtopicName: "The Male Reproductive System",
  title: "The Male Reproductive System",
  oneLineDefinition:
    "Why the testes hang in the scrotum, what a seminiferous tubule looks like in section, and the ducts and glands that carry and feed the sperms.",
  whyItMatters:
    "2 questions, both written: the 2024 paper asked why the testes lie outside the abdomen and the name of their pouch, and the 2025 paper asked for a labelled sectional view of seminiferous tubules.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbhr-scrotum-testis",
      name: "The scrotum and the build of a testis",
      intuition:
        "Sperm making is fussy about heat. The body core is a little too warm for it, so the testes are hung outside in a skin bag that runs a few degrees cooler. Once you remember the reason, the name of the bag and the size of the testis follow easily.",
      definition:
        "- The male system sits in the **pelvis region**. It has a pair of testes, accessory ducts, accessory glands and the external genitalia.\n" +
        "- The testes lie outside the abdominal cavity in a pouch called the **scrotum**.\n" +
        "- The scrotum holds the testes at a temperature **2 to 2.5 °C lower** than normal body temperature. Sperms form only at this lower temperature.\n" +
        "- An adult testis is oval, about **4 to 5 cm long and 2 to 3 cm wide**, wrapped in a dense covering.\n" +
        "- Inside, each testis has about **250 compartments, the testicular lobules**. Each lobule holds one to three highly coiled **seminiferous tubules**, where sperms are made.",
      table: {
        columns: ["Question the board asks", "Answer to write"],
        rows: [
          {
            cells: ["Where are the testes held?", "In the scrotum, outside the abdominal cavity"],
            noteAmber: "Board 2024 asked the reason and the name of the pouch together.",
          },
          { cells: ["Why outside the abdomen?", "Sperms form only at 2 to 2.5 °C below body temperature"] },
          { cells: ["Size of an adult testis", "About 4 to 5 cm long, 2 to 3 cm wide"] },
          { cells: ["Lobules in one testis", "About 250, each with one to three seminiferous tubules"] },
        ],
      },
      selfCheckExample: {
        prompt: "A boy's testes stay inside the abdomen and never come down into the scrotum. Would you expect him to make normal sperms? Give the reason in one line.",
        steps: [
          "Inside the abdomen the testes sit at full body temperature.",
          "Sperm formation needs a temperature about 2 to 2.5 °C lower, which only the scrotum gives.",
        ],
        answer: "No; the testes would be too warm, since sperms form only at the lower scrotal temperature",
      },
      practiceSet: [
        { prompt: "Name the pouch that holds the human testes.", answer: "The scrotum" },
        { prompt: "How much cooler than the body does the scrotum keep the testes?", answer: "About 2 to 2.5 °C cooler" },
        { prompt: "How many seminiferous tubules does one testicular lobule hold?", answer: "One to three" },
      ],
      pyqExampleId: "48c348bb-9f70-4fbe-bea3-88f297d92934",
      traps: [
        {
          title: "Giving only half of a two-part question",
          body: "The 2024 question wanted a reason AND a name. Writing \"scrotum\" alone, without the lower temperature, loses half the marks.",
        },
        {
          title: "Saying the scrotum is warmer",
          body: "The scrotum keeps the testes cooler than the body, not warmer. Write the figure: 2 to 2.5 °C lower.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhr-tubule-section",
      name: "Sectional view of seminiferous tubules, with ducts and glands",
      intuition:
        "Read the tubule section from the outside in, like rings of a tree. The youngest germ cells sit at the outer wall and every later stage sits one ring nearer the hollow centre, where the finished sperms float. The tall Sertoli cells run across all the rings, and the Leydig cells sit outside, between tubules.",
      definition:
        "- **Draw:** three or four round tubules cut across, with spaces between them.\n" +
        "- **Inside each tubule, from the wall to the centre:** spermatogonia, primary spermatocytes, secondary spermatocytes, spermatids, and sperms in the **lumen**.\n" +
        "- **Sertoli cells:** large cells reaching from the wall towards the lumen; they nourish the germ cells.\n" +
        "- **Between the tubules (interstitial spaces):** small blood vessels and **Leydig cells (interstitial cells)**, which make androgens.\n" +
        "- **Ducts after the tubule:** rete testis, then vasa efferentia, then epididymis, then vas deferens, which joins the seminal vesicle duct as the **ejaculatory duct** and opens into the urethra.\n" +
        "- **Glands:** a pair of seminal vesicles, one prostate and a pair of bulbourethral glands. Their secretions make the **seminal plasma**, rich in fructose, calcium and some enzymes.",
      table: {
        columns: ["Label", "Position in the section", "Role"],
        rows: [
          { cells: ["Spermatogonium", "Against the outer wall", "Male germ cell that divides"] },
          { cells: ["Spermatid", "Near the lumen", "Becomes a sperm"] },
          { cells: ["Sperm", "Free in the lumen", "Finished male gamete"] },
          { cells: ["Sertoli cell", "From the wall towards the lumen", "Feeds the germ cells"] },
          {
            cells: ["Leydig cell", "Between tubules", "Secretes androgens"],
            noteAmber: "Board 2025 asked for this labelled sectional view.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In a labelled section a student places the Leydig cells inside the lumen of the tubule. Where should they go, and what do they make?",
        steps: [
          "The lumen holds only free sperms.",
          "Leydig cells lie outside the tubules, in the interstitial spaces, beside small blood vessels.",
        ],
        answer: "In the interstitial spaces between tubules; they make androgens",
      },
      practiceSet: [
        { prompt: "Which germ cell lies closest to the wall of a seminiferous tubule?", answer: "The spermatogonium" },
        { prompt: "Name the male accessory gland that is single.", answer: "The prostate" },
        { prompt: "Which duct opens into the urethra after the vas deferens joins the seminal vesicle duct?", answer: "The ejaculatory duct" },
      ],
      pyqExampleId: "d57e1b63-275c-4eea-8c04-b53e2986b443",
      traps: [
        {
          title: "Germ cells drawn in the wrong order",
          body: "Stages run from the wall inward: spermatogonia, primary spermatocytes, secondary spermatocytes, spermatids, sperms. A diagram with sperms at the wall loses the labelling marks.",
        },
        {
          title: "The diagram carries the marks",
          body: "A \"draw a labelled sectional view\" question is marked on the drawing and its labels. A paragraph without a figure, or a figure with only two labels, scores poorly.",
        },
      ],
    },
  ],
};
