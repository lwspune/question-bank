import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HR_FEMALE_NOTE: SubtopicNote = {
  subtopicName: "The Female Reproductive System",
  title: "The Female Reproductive System and the Mammary Gland: Diagrams",
  oneLineDefinition:
    "The ovaries, the four parts of the fallopian tube, the uterus with its three wall layers, the cervix and vagina, and the lobes, alveoli and ducts of the mammary gland, all as the board's labelled diagrams.",
  whyItMatters:
    "3 questions here, all from board papers and all 5-mark diagrams: the sectional view of the female reproductive system in 2024 and again in 2026 Exam 1, and the sectional view of the mammary gland in 2025.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhr-femaleorgans",
      name: "Ovary, fallopian tube, uterus, cervix and vagina",
      intuition:
        "Draw the system as a letter T upside down. The uterus is the stem, shaped like a pear standing on its tip. From its top corners the fallopian tubes run out to the sides and open as funnels with fingers near each ovary. At the bottom the uterus narrows into the cervix and then the vagina. Label from the outside in and you will not miss a part.",
      definition:
        "- The **ovaries** are the primary female sex organs. They make the **ovum** and several **steroid hormones**. Each is about **2 to 4 cm** long and is held to the pelvic wall and the uterus by **ligaments**.\n" +
        "- Each **fallopian tube (oviduct)** is about **10 to 12 cm** long, from the ovary to the uterus.\n" +
        "- Nearest the ovary is the funnel-shaped **infundibulum**. Its edges carry finger-like **fimbriae**, which collect the ovum after ovulation.\n" +
        "- Next comes the wider **ampulla**, and last the **isthmus**, which has a narrow lumen and joins the uterus.\n" +
        "- The **uterus** (womb) is single and shaped like an inverted pear. It opens into the vagina through the narrow **cervix**. The cervical canal and the vagina together form the **birth canal**.\n" +
        "- The uterine wall has three layers: the thin outer **perimetrium**, the thick middle smooth-muscle **myometrium**, which contracts strongly during delivery, and the inner glandular **endometrium**, which changes in a cycle every month.",
      table: {
        columns: ["Part", "Where it is", "What it does"],
        rows: [
          { cells: ["Fimbriae", "Edges of the infundibulum, beside the ovary", "Collect the ovum after ovulation"] },
          { cells: ["Isthmus", "Last part of the fallopian tube", "Joins the tube to the uterus"] },
          {
            cells: ["Myometrium", "Middle layer of the uterine wall", "Strong contractions push the baby out"],
            noteAmber: "Board 2024 asked the labelled diagram of the female reproductive system.",
            pyqExampleId: "8228a10a-4292-4878-b0e8-40aca280d2d9",
          },
          { cells: ["Endometrium", "Inner lining of the uterine cavity", "Changes through the menstrual cycle"] },
          { cells: ["Cervix", "Narrow lower end of the uterus", "Opens into the vagina; its canal is part of the birth canal"] },
        ],
      },
      selfCheckExample: {
        prompt: "An ovum is released from the ovary and later reaches the uterus. Name the parts of the fallopian tube it passes through, in order.",
        steps: [
          "The fimbriae at the edge of the infundibulum catch the ovum, so it enters the infundibulum first.",
          "It then moves into the wider ampulla.",
          "Last it passes through the narrow isthmus, which joins the uterus.",
        ],
        answer: "Infundibulum, ampulla, isthmus",
      },
      practiceSet: [
        { prompt: "Which layer of the uterine wall is made of smooth muscle?", answer: "The myometrium" },
        { prompt: "Which two passages together make up the birth canal?", answer: "The cervical canal and the vagina" },
        { prompt: "About how long is each fallopian tube?", answer: "About 10 to 12 cm" },
      ],
      pyqExampleId: "f855b04a-df1d-4860-a397-934d1686ab21",
      traps: [
        {
          title: "Swapping ampulla and isthmus",
          body: "The ampulla is the wide part near the infundibulum. The isthmus is the narrow part that meets the uterus. Label the wide part ampulla.",
        },
        {
          title: "Calling the outer layer the muscle layer",
          body: "The perimetrium is a thin outer membrane. The thick muscle is the myometrium, in the middle.",
        },
        {
          title: "A sketch with no labels",
          body: "Marks in a diagram question go to the labels. Draw clean pointer lines and write each name neatly at its end, and give at least as many labels as the question asks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhr-breast",
      name: "The mammary gland: lobes, alveoli and the milk ducts",
      intuition:
        "Picture a bunch of grapes on branching stems. The grapes are the alveoli, which make milk. The thin stems are the mammary tubules. They join into thicker mammary ducts, the ducts meet in a wider ampulla, and the lactiferous duct carries the milk to the nipple. Draw it the way milk flows.",
      definition:
        "- The **mammary glands** are paired (the breasts) and hold **glandular tissue** with a variable amount of **fat**.\n" +
        "- The glandular tissue of each breast is divided into **15 to 20 mammary lobes**.\n" +
        "- Each lobe holds clusters of cells called **alveoli**. Alveolar cells **secrete milk**, which is stored in the cavities (lumens) of the alveoli.\n" +
        "- The alveoli open into **mammary tubules**. The tubules of each lobe join to form a **mammary duct**. Several mammary ducts join into a wider **mammary ampulla**, which is connected to the **lactiferous duct**, and milk comes out at the **nipple**.\n" +
        "- **For the diagram:** show the gland lying on the ribs and chest muscle, embedded in fat, with the lobes, alveoli, tubules, ducts, ampulla and lactiferous duct leading to the nipple, and the pigmented areola around the nipple.",
      table: {
        columns: ["Order of milk flow", "Structure"],
        rows: [
          { cells: ["First", "Alveolus (makes and stores milk)"] },
          { cells: ["Second", "Mammary tubule"] },
          { cells: ["Third", "Mammary duct"] },
          { cells: ["Fourth", "Mammary ampulla"] },
          { cells: ["Fifth", "Lactiferous duct, opening at the nipple"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the mammary gland, which cells make milk, and where is the milk kept until the baby feeds?",
        steps: [
          "Each mammary lobe holds clusters of cells called alveoli.",
          "The cells of the alveoli secrete milk, and the milk is stored in the cavities (lumens) of the alveoli.",
        ],
        answer: "The cells of the alveoli; it is stored in the lumens of the alveoli",
      },
      practiceSet: [
        { prompt: "How many mammary lobes does the glandular tissue of each breast have?", answer: "15 to 20" },
        { prompt: "What do several mammary ducts join to form?", answer: "A wider mammary ampulla" },
        { prompt: "Name the duct through which milk reaches the nipple.", answer: "The lactiferous duct" },
      ],
      pyqExampleId: "d68936d9-3537-42da-9adc-72d8362f6aa1",
      traps: [
        {
          title: "Milk made in the ducts",
          body: "The ducts only carry milk. Milk is made by the cells of the alveoli and stored in their lumens.",
        },
        {
          title: "Tubule and duct in the wrong order",
          body: "Tubules are the small branches from the alveoli; they join to form a mammary duct. Do not draw the duct before the tubule.",
        },
      ],
    },
  ],
};
