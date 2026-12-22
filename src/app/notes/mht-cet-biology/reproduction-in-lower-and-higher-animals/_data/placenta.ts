import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_PLACENTA_NOTE: SubtopicNote = {
  subtopicName: "Placenta",
  title: "Placenta: Structure, Umbilical Cord and Hormones",
  oneLineDefinition:
    "The placenta as the link between mother and foetus: its two parts, the three vessels of the umbilical cord, what passes across it, and the hormones it makes.",
  whyItMatters:
    "2 questions, both from 2026 (22 April Shift I and 23 April Shift I): the three blood vessels of the umbilical cord and the hormones the placenta makes to maintain pregnancy. Two facts, two marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-placenta",
      name: "Placenta and umbilical cord",
      intuition:
        "The placenta is a meeting point where the baby's blood vessels lie close to pools of the mother's blood without mixing. Food and oxygen cross one way, waste crosses the other, and the cord is the cable that links the baby to it.",
      definition:
        "The **placenta** is a flattened, **discoidal** organ in the pregnant uterus, a temporary structural and functional link between the foetal and maternal circulation.\n" +
        "- It is the only organ made of tissues of **two individuals**: the **foetal placenta** (chorionic villi) and the **maternal placenta** (uterine wall rich in blood). So the human placenta is **haemochorial**.\n" +
        "- It supplies oxygen, nutrients, hormones and antibodies to the foetus and removes carbon dioxide and excretory wastes.\n" +
        "- **Umbilical cord:** **three** vessels: **two small arteries** carry blood **towards the placenta**, and **one large vein** returns blood **to the foetus**.\n" +
        "- **Hormones of the placenta:** **hCG, progesterone and estrogen**, needed for foetal growth and maintenance of pregnancy. hCG rises to the end of the first trimester and then declines.\n" +
        "- **Relaxin** in late pregnancy comes from the **ovary**, not the placenta; prolactin and oxytocin come from the pituitary.\n\n" +
        "Cord blood, left in the cord and placenta after delivery, is rich in **stem cells**; India's first government cord blood bank opened at Kolkata in 2001.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Shape", "Flattened, discoidal"] },
          { cells: ["Type", "Haemochorial: foetal chorionic villi plus maternal uterine wall"] },
          { cells: ["Umbilical arteries", "Two, small; carry blood to the placenta"] },
          { cells: ["Umbilical vein", "One, large; returns blood to the foetus"] },
          { cells: ["Placental hormones", "hCG, progesterone, estrogen"], pyqExampleId: "5b6d713a-3b2c-4e5c-bdc5-7c5c85dcc0ca" },
        ],
      },
      pyqExampleId: "9b5559cc-1a1f-4eb7-a218-f040063be9a7",
      selfCheckExample: {
        prompt: "Why is the human placenta called haemochorial, and which part of it does the foetus contribute?",
        steps: [
          "The foetus contributes the chorionic villi, the foetal placenta.",
          "The mother contributes the blood-rich part of the uterine wall, the maternal placenta.",
          "The chorionic villi lie bathed in the mother's blood, hence haemochorial.",
        ],
        answer: "Because the foetal chorionic villi are in contact with the mother's blood; the foetus gives the chorionic villi.",
      },
      practiceSet: [
        { prompt: "Which vessel of the umbilical cord carries blood back to the foetus?", answer: "The single large umbilical vein" },
        { prompt: "What is the shape of the human placenta?", answer: "Flattened and discoidal" },
        { prompt: "Which organ secretes relaxin in the later phase of pregnancy?", answer: "The ovary" },
        { prompt: "Name two things the placenta removes from the foetus.", answer: "Carbon dioxide and excretory wastes" },
      ],
      traps: [
        {
          title: "Two arteries, one vein",
          body: "The cord has **two small arteries** and **one large vein**. The reversed option, two veins and one artery, is the common slip.",
        },
        {
          title: "Relaxin and prolactin are not placental",
          body: "An option with relaxin, prolactin or oxytocin among the placental hormones is wrong. The placenta's three are **hCG, estrogen and progesterone**.",
        },
      ],
    },
  ],
};
