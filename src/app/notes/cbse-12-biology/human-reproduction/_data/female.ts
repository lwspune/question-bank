import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_HR_FEMALE_NOTE: SubtopicNote = {
  subtopicName: "The Female Reproductive System",
  title: "The Female Reproductive System and the Mammary Gland",
  oneLineDefinition:
    "The ovaries, the parts of the fallopian tube, the three layers of the uterine wall, the cervix, vagina and external genitalia, and the lobes, alveoli and ducts of the mammary gland.",
  whyItMatters:
    "12 questions, and eight of them come from board papers in 2023, 2025 and 2026. The board asks the three layers of the uterus and what the endometrium and myometrium do, where the fimbriae are and what they collect, what holds the ovary in place (ligaments, not tendons), and statement MCQs on the ovary, the uterus and the mammary gland. Most marks here go to exact names in the right order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbhr-organs",
      name: "Ovary, fallopian tube, uterus and external genitalia",
      intuition:
        "Trace the egg's road. It leaves the ovary, is caught by the fimbriae on the funnel of the fallopian tube, moves through the wide ampulla and the narrow isthmus, and reaches the uterus. The uterus wall has three layers: a thin outer skin, a thick muscle that pushes the baby out, and an inner lining that changes every month.",
      definition:
        "- The **ovaries** are the primary female sex organs: they produce the **ovum** and several **steroid hormones**. Each is about **2 to 4 cm** long, connected to the pelvic wall and uterus by **ligaments**, and covered by a thin epithelium enclosing the **ovarian stroma** (peripheral **cortex**, inner **medulla**).\n" +
        "- The **oviducts (fallopian tubes)**, uterus and vagina are the female accessory ducts. Each fallopian tube is about **10 to 12 cm** long. Near the ovary is the funnel-shaped **infundibulum**, whose edges bear finger-like **fimbriae** that help **collect the ovum after ovulation**. Then comes the wider **ampulla**, and the last part, the **isthmus**, with a narrow lumen, joins the uterus.\n" +
        "- The **uterus** (womb) is single and shaped like an inverted pear. It opens into the vagina through a narrow **cervix**; the cervical canal and vagina form the **birth canal**.\n" +
        "- The uterine wall has three layers: the external thin membranous **perimetrium**, the middle thick smooth-muscle **myometrium**, which shows **strong contractions during delivery**, and the inner glandular **endometrium**, which **undergoes cyclical changes during the menstrual cycle**.\n" +
        "- The external genitalia are the mons pubis, labia majora, labia minora, hymen and clitoris. The presence or absence of the **hymen** is **not a reliable indicator of virginity** or sexual experience.",
      table: {
        columns: ["Layer of the uterus", "Made of", "Role"],
        rows: [
          { cells: ["Perimetrium", "Thin membrane", "External covering"] },
          {
            cells: ["Myometrium", "Thick layer of smooth muscle", "Strong contractions during delivery of the baby"],
            pyqExampleId: "f50e6081-7b9e-445d-b6dd-f6fb7fdae54f",
            noteAmber: "Board 2026 assertion-reason: the Reason gave the delivery contractions to the perimetrium, so it is false.",
          },
          {
            cells: ["Endometrium", "Inner glandular layer", "Cyclical changes in the menstrual cycle; the blastocyst implants in it"],
            pyqExampleId: "7379a9ff-1995-426d-b78b-16b4e2980d54",
            noteAmber: "Board 2026 asked you to name the muscular and glandular layers of the uterus with one function of each.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name the three parts of the fallopian tube from the ovary to the uterus, and the structure on the first part that catches the ovum.",
        steps: [
          "Closest to the ovary is the funnel-shaped infundibulum, then the wider ampulla, then the narrow isthmus that joins the uterus.",
          "The edges of the infundibulum carry the finger-like fimbriae, which collect the ovum after ovulation.",
        ],
        answer: "Infundibulum, ampulla, isthmus; the fimbriae of the infundibulum",
      },
      practiceSet: [
        { prompt: "What forms the birth canal?", answer: "The cervical canal together with the vagina" },
        { prompt: "Name the two zones of the ovarian stroma.", answer: "A peripheral cortex and an inner medulla" },
        { prompt: "Which part of the fallopian tube has a narrow lumen and joins the uterus?", answer: "The isthmus" },
      ],
      pyqExampleId: "6eea58c1-3ed8-4a3b-b980-1151118ff084",
      traps: [
        {
          title: "Ovaries held by tendons",
          body: "The ovary is connected to the pelvic wall and uterus by ligaments. Tendons join muscle to bone.",
        },
        {
          title: "Perimetrium and myometrium swapped",
          body: "The perimetrium is the thin outer membrane. The thick muscular myometrium is the layer that contracts during delivery.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbhr-mammary",
      name: "The mammary gland",
      intuition:
        "Milk is made in tiny sacs and flows down a branching set of pipes to the nipple. Start small: alveoli, then tubules, then a duct for each lobe, then the ampulla, then the lactiferous duct.",
      definition:
        "- A functional mammary gland is characteristic of **all female mammals**. The mammary glands are paired structures (breasts) with glandular tissue and a variable amount of fat.\n" +
        "- The glandular tissue of each breast is divided into **15 to 20 mammary lobes** containing clusters of cells called **alveoli**.\n" +
        "- The cells of the alveoli **secrete milk**, which is **stored in the lumens of the alveoli**.\n" +
        "- The alveoli open into **mammary tubules**. The tubules of each lobe join to form a **mammary duct**. Several mammary ducts join to form a wider **mammary ampulla**, which is connected to the **lactiferous duct**, opening at the nipple.",
      table: {
        columns: ["Part", "What it does"],
        rows: [
          { cells: ["Mammary lobes (15 to 20)", "Divisions of the glandular tissue of each breast"] },
          { cells: ["Alveoli", "Clusters of cells that secrete milk and store it in their lumens"] },
          { cells: ["Mammary tubules and mammary duct", "Tubules of a lobe join into one mammary duct"] },
          {
            cells: ["Mammary ampulla and lactiferous duct", "Wider ampulla, then the lactiferous duct opening at the nipple"],
            pyqExampleId: "21cf11fe-e91e-4ea7-a9de-612513b5c008",
            noteAmber: "Board 2025 assertion-reason: the mammary glands secrete milk for the young (both statements true, but R does not explain A).",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange in the order milk flows: mammary duct, alveolus, lactiferous duct, mammary tubule, mammary ampulla.",
        steps: [
          "Milk is made and stored in the alveolus, which opens into a mammary tubule.",
          "Tubules join into a mammary duct; ducts join into the mammary ampulla, which connects to the lactiferous duct.",
        ],
        answer: "Alveolus, mammary tubule, mammary duct, mammary ampulla, lactiferous duct",
      },
      practiceSet: [
        { prompt: "Where is milk stored in the mammary gland?", answer: "In the cavities (lumens) of the alveoli" },
        { prompt: "What do the mammary tubules of each lobe join to form?", answer: "A mammary duct" },
        { prompt: "What is connected to the mammary ampulla?", answer: "The lactiferous duct, which opens at the nipple" },
      ],
      pyqExampleId: "aa0a00a6-3521-48e8-a173-427478ed05fb",
      traps: [
        {
          title: "Lobes are not alveoli",
          body: "The glandular tissue of each breast is divided into mammary lobes; the alveoli are the clusters of cells inside each lobe.",
        },
        {
          title: "Milk stored in the ducts",
          body: "Milk is stored in the lumens of the alveoli. The ducts only carry it to the nipple.",
        },
      ],
    },
  ],
};
