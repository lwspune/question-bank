import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HR_FEMALE_NOTE: SubtopicNote = {
  subtopicName: "The Female Reproductive System",
  title: "The Female Reproductive System",
  oneLineDefinition:
    "The ovaries, the three parts of each oviduct, the three layers of the uterus, the cervix and vagina, the layers around a mature ovum, and the section of an ovary.",
  whyItMatters:
    "4 questions, one in every paper: a fill in the blank on the inner glandular layer of the uterus (2023), a labelled sectional view of the whole system (2024), two parts of a mature ovum (2025), and a sperm with a section of the ovary (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbhr-uterus-layers",
      name: "The uterus and its three layers",
      intuition:
        "Think of the uterus wall as a house wall with paint outside, bricks in the middle and soft wallpaper inside. The outer coat is thin, the middle muscle is thick and strong, and the inner lining is the part that grows and falls away every month.",
      definition:
        "- The **uterus (womb)** is single and shaped like an **inverted pear**. Ligaments hold it to the pelvic wall.\n" +
        "- It opens into the vagina through a narrow **cervix**. The cavity of the cervix, the **cervical canal**, together with the vagina forms the **birth canal**.\n" +
        "- **Perimetrium:** the thin outer membrane.\n" +
        "- **Myometrium:** the thick middle layer of smooth muscle. It contracts strongly when the baby is delivered.\n" +
        "- **Endometrium:** the inner glandular layer lining the uterine cavity. It changes in a cycle every month and sheds in menstruation.",
      table: {
        columns: ["Layer", "Made of", "Known for"],
        rows: [
          { cells: ["Perimetrium", "Thin membrane", "Outer covering"] },
          { cells: ["Myometrium", "Thick smooth muscle", "Strong contractions in childbirth"] },
          {
            cells: ["Endometrium", "Glandular lining", "Monthly cyclic changes; the embryo implants here"],
            noteAmber: "Board 2023 asked this word as a fill in the blank.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which layer of the uterus wall pushes the baby out during delivery, and which layer is shed during menstruation?",
        steps: [
          "Pushing needs muscle, and the muscular layer is the myometrium.",
          "The lining that builds up and breaks down each cycle is the endometrium.",
        ],
        answer: "Myometrium pushes the baby out; endometrium is shed in menstruation",
      },
      practiceSet: [
        { prompt: "What shape does NCERT give the human uterus?", answer: "An inverted pear" },
        { prompt: "Which two parts together form the birth canal?", answer: "The cervical canal and the vagina" },
        { prompt: "Name the outermost layer of the uterus wall.", answer: "The perimetrium" },
      ],
      pyqExampleId: "bcd2c438-d4ab-4b39-981f-e46f0b051c35",
      traps: [
        {
          title: "Myometrium for the glandular layer",
          body: "The myometrium is muscle. The glandular inner lining is the endometrium. A blank that says \"inner glandular layer\" wants endometrium.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhr-female-system-view",
      name: "Sectional view of the female system: ovaries and oviducts",
      intuition:
        "Draw it the way an egg travels. Start at the ovary, go into the funnel with its fringe, along the wide part of the tube, through the narrow part, into the pear shaped uterus, down the cervix and out through the vagina. Every label then has a place on the route.",
      definition:
        "- **Ovaries:** a pair, one on each side of the lower abdomen, each **about 2 to 4 cm long**, joined to the pelvic wall and uterus by ligaments. They make the ovum and the ovarian hormones.\n" +
        "- Each ovary has a thin epithelium around the **ovarian stroma**, which has an outer **cortex** and an inner **medulla**.\n" +
        "- **Fallopian tube (oviduct):** about **10 to 12 cm long**, running from the ovary to the uterus, in three parts:\n" +
        "- **Infundibulum:** the funnel near the ovary, its edge bearing finger-like **fimbriae** that collect the ovum after ovulation.\n" +
        "- **Ampulla:** the wider middle part.\n" +
        "- **Isthmus:** the last part, with a narrow lumen, which joins the uterus.\n" +
        "- Then the **uterus** (perimetrium, myometrium, endometrium), the **cervix** with the cervical canal, and the **vagina**.\n" +
        "- External genitalia: mons pubis, labia majora, labia minora, hymen and clitoris. A pair of **mammary glands** is also part of the system.",
      table: {
        columns: ["Label on the diagram", "What to write beside it"],
        rows: [
          { cells: ["Ovary", "Makes ova and hormones; 2 to 4 cm long"] },
          { cells: ["Infundibulum with fimbriae", "Funnel near the ovary that catches the ovum"] },
          { cells: ["Ampulla", "Wide middle part of the oviduct"] },
          { cells: ["Isthmus", "Narrow part that joins the uterus"] },
          {
            cells: ["Uterus, cervix, vagina", "Uterus with its three layers; cervical canal; vagina opening outside"],
            noteAmber: "Board 2024 asked for this labelled sectional view.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange the parts of the oviduct in the order an ovum meets them after it leaves the ovary: isthmus, ampulla, infundibulum.",
        steps: [
          "The part next to the ovary is the funnel, the infundibulum.",
          "Then the wider ampulla, and last the narrow isthmus that meets the uterus.",
        ],
        answer: "Infundibulum, ampulla, isthmus",
      },
      practiceSet: [
        { prompt: "What is the job of the fimbriae?", answer: "They help collect the ovum after ovulation" },
        { prompt: "About how long is one human fallopian tube?", answer: "About 10 to 12 cm" },
        { prompt: "Name the two zones of the ovarian stroma.", answer: "The outer cortex and the inner medulla" },
      ],
      pyqExampleId: "de52643a-17af-4c83-a775-148e05099a4e",
      traps: [
        {
          title: "Fimbriae on the wrong end",
          body: "The fimbriae fringe the infundibulum, the end beside the ovary. The isthmus is the narrow end that joins the uterus.",
        },
        {
          title: "No figure in a diagram question",
          body: "The 2024 question was marked on a neat labelled drawing. Label at least the ovary, the three parts of the oviduct, the uterus layers, the cervix and the vagina.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhr-ovary-ovum",
      name: "Section of the ovary and the layers of a mature ovum",
      intuition:
        "An ovary section is a growth chart drawn in one picture. Small follicles near the edge grow larger, get a fluid space, become a big Graafian follicle, burst to free the egg, and leave behind the corpus luteum. The egg itself wears two coats: a clear jelly coat and an outer ring of follicle cells.",
      definition:
        "- **Ovary section (labels):** germinal epithelium outside; primary follicle (oocyte with one layer of granulosa cells); secondary follicle (more granulosa layers and a theca); tertiary follicle with a fluid filled **antrum**; **Graafian follicle** holding the secondary oocyte; the oocyte leaving at ovulation; the **corpus luteum**; blood vessels in the stroma.\n" +
        "- **Mature ovum (secondary oocyte), labels:** the **zona pellucida**, a non-cellular layer around it; the **corona radiata**, follicle cells outside the zona; the **perivitelline space** between the zona and the plasma membrane; the plasma membrane, cytoplasm and haploid nucleus.\n" +
        "- **Sperm (labels):** head with the haploid nucleus capped by the **acrosome**; neck; middle piece packed with mitochondria; tail. A plasma membrane covers the whole body.",
      table: {
        columns: ["Part", "Belongs to", "One-line fact"],
        rows: [
          {
            cells: ["Zona pellucida", "Ovum", "Non-cellular coat; blocks extra sperms after the first enters"],
            noteAmber: "Board 2025 asked for any two parts of a mature ovum.",
          },
          { cells: ["Corona radiata", "Ovum", "Ring of follicle cells outside the zona"] },
          { cells: ["Antrum", "Tertiary follicle", "Fluid filled cavity"] },
          {
            cells: ["Corpus luteum", "Ovary after ovulation", "Forms from the burst Graafian follicle; makes progesterone"],
            noteAmber: "Board 2026 asked for a sperm and a section of the ovary.",
          },
          { cells: ["Middle piece", "Sperm", "Mitochondria give energy for swimming"] },
        ],
      },
      selfCheckExample: {
        prompt: "In an ovary section, a follicle shows a large fluid space and two theca layers but has not yet burst. Name the follicle and the space.",
        steps: [
          "A fluid filled cavity called the antrum first appears in the tertiary follicle.",
          "Its theca splits into an inner theca interna and an outer theca externa.",
        ],
        answer: "A tertiary follicle; the space is the antrum",
      },
      practiceSet: [
        { prompt: "What is the corona radiata?", answer: "The layer of follicle cells around the zona pellucida of the ovum" },
        { prompt: "Which part of the sperm carries the mitochondria?", answer: "The middle piece" },
        { prompt: "What fills the antrum of a tertiary follicle?", answer: "Fluid" },
      ],
      pyqExampleId: "96fe3c2d-9bda-4a56-ac5a-b071dee3c98d",
      traps: [
        {
          title: "Calling the zona pellucida cellular",
          body: "The zona pellucida is a non-cellular layer. The cellular layer outside it is the corona radiata.",
        },
        {
          title: "Two figures, one answer",
          body: "The 2026 OR asked for two drawings, a sperm and an ovary section. Leaving one out loses about half the marks, however good the other is.",
        },
      ],
    },
  ],
};
