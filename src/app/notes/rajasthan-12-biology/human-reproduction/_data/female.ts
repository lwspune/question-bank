import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_HR_FEMALE_NOTE: SubtopicNote = {
  subtopicName: "The Female Reproductive System",
  title: "The Female Reproductive System",
  oneLineDefinition:
    "The ovaries, the four regions of the fallopian tube, the three layers of the uterus wall, the cervix and vagina, with the job of each and how to label the sectional view.",
  whyItMatters:
    "2 questions, one in 2023 and one in 2025: name three parts of the female system with their functions, and draw its labelled diagram.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbhr-female-parts",
      name: "Parts of the female system and the job of each",
      intuition:
        "Follow the path of the egg. The ovary makes it, the fimbriae catch it, the fallopian tube carries it and is where the sperm meets it, the uterus houses the baby, and the cervix and vagina form the way out at birth. Name a part, then say what it does on that path.",
      definition:
        "- The system has a pair of **ovaries**, a pair of **oviducts**, the **uterus**, **cervix**, **vagina** and the external genitalia, all in the pelvic region. The mammary glands work with them.\n" +
        "- **Ovaries** are the primary female sex organs. They make the **ovum** and the ovarian hormones. Each ovary is 2 to 4 cm long and is held to the pelvic wall and uterus by ligaments.\n" +
        "- Each **fallopian tube** (oviduct) is 10 to 12 cm long. Its regions, from the ovary side: the funnel-shaped **infundibulum** with finger-like **fimbriae** that collect the ovum, the wider **ampulla**, and the narrow **isthmus** that joins the uterus.\n" +
        "- The **uterus** (womb) is single and shaped like an inverted pear. Its wall has three layers: the thin outer **perimetrium**, the thick muscular **myometrium** and the inner glandular **endometrium**.\n" +
        "- The uterus opens into the vagina through the narrow **cervix**. The cervical canal together with the vagina forms the **birth canal**.",
      table: {
        columns: ["Part", "Main function"],
        rows: [
          { cells: ["Ovary", "Makes the ovum and the ovarian hormones (estrogen, progesterone)"] },
          { cells: ["Fimbriae of the infundibulum", "Collect the ovum after ovulation"] },
          { cells: ["Ampulla of the fallopian tube", "Fertilisation takes place here"] },
          { cells: ["Endometrium", "Changes in the menstrual cycle; the embryo implants in it"] },
          { cells: ["Myometrium", "Strong contractions push the baby out at childbirth"] },
          { cells: ["Cervix and vagina", "Together form the birth canal"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which layer of the uterus wall bleeds away in menstruation, and which layer contracts during delivery?",
        steps: [
          "The inner glandular endometrium breaks down in the menstrual phase.",
          "The middle muscular myometrium gives the strong contractions of childbirth.",
        ],
        answer: "Endometrium bleeds away; myometrium contracts",
      },
      practiceSet: [
        { prompt: "Name the primary female sex organs.", answer: "The ovaries" },
        { prompt: "Which part of the oviduct joins the uterus?", answer: "The isthmus, which has a narrow lumen" },
        { prompt: "What is the shape of the human uterus?", answer: "Like an inverted pear" },
      ],
      pyqExampleId: "ba01201a-1eac-43dd-ae1f-458f42bebafa",
      traps: [
        {
          title: "A name without a function",
          body: "\"Write name and function\" wants both. A bare list such as \"ovary, uterus, oviduct\" loses the function marks: add one line of job beside every name.",
        },
        {
          title: "Fertilisation in the uterus",
          body: "Fertilisation takes place in the ampullary region of the fallopian tube. The uterus is where the embryo implants and grows.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbhr-female-diagram",
      name: "Drawing the sectional view of the female system",
      intuition:
        "The diagram looks like a pear with two curved arms. The pear is the uterus with the cervix and vagina below it, the arms are the fallopian tubes, and each arm ends in a fringed funnel beside an ovary. Draw the shape first, then put every label on its own straight line.",
      definition:
        "- Draw the **uterus** in the middle, shaped like an inverted pear, with its cavity shown.\n" +
        "- Show the **three layers** of its wall on one side: perimetrium outside, myometrium in the middle, endometrium lining the cavity.\n" +
        "- From each upper corner draw a **fallopian tube**: isthmus near the uterus, then the wider ampulla, then the funnel-shaped infundibulum ending in fimbriae.\n" +
        "- Put an **ovary** beside each infundibulum.\n" +
        "- Below the uterus draw the narrow **cervix** with the **cervical canal**, opening into the **vagina**.\n" +
        "- Labels to write: ovary, fimbriae, infundibulum, ampulla, isthmus, fallopian tube, uterine cavity, endometrium, myometrium, perimetrium, cervix, cervical canal, vagina.",
      table: {
        columns: ["Region of the drawing", "Labels to put there"],
        rows: [
          { cells: ["Sides (top)", "Ovary, fimbriae, infundibulum"] },
          { cells: ["Arms", "Ampulla, isthmus, fallopian tube"] },
          {
            cells: ["Middle", "Uterine cavity, endometrium, myometrium, perimetrium"],
            noteAmber: "Board 2025 asked for this labelled diagram.",
          },
          { cells: ["Bottom", "Cervix, cervical canal, vagina"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the labelled diagram, which three labels go on the fallopian tube between the ovary and the uterus, in order from the ovary?",
        steps: [
          "The tube starts beside the ovary as a funnel, the infundibulum.",
          "It widens into the ampulla and then narrows into the isthmus before the uterus.",
        ],
        answer: "Infundibulum, ampulla, isthmus",
      },
      practiceSet: [
        { prompt: "Which three layers of the uterus wall should be labelled in the diagram, from outside in?", answer: "Perimetrium, myometrium, endometrium" },
        { prompt: "Where is the cervical canal shown in the diagram?", answer: "In the narrow cervix, between the uterine cavity and the vagina" },
      ],
      pyqExampleId: "2793f69a-3c05-4089-ab19-03eb1717a61c",
      traps: [
        {
          title: "Ovary joined to the tube",
          body: "The ovary is not joined to the fallopian tube. Draw the fimbriae close to it with a small gap: the fimbriae collect the ovum when it is released.",
        },
        {
          title: "Unlabelled layers",
          body: "A uterus drawn as one thick line misses three labels. Show the wall as three bands and label each.",
        },
      ],
    },
  ],
};
