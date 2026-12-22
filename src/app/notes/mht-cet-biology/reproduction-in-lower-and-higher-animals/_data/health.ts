import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_HEALTH_NOTE: SubtopicNote = {
  subtopicName: "Reproductive Health",
  title: "Reproductive Health: RCH Goals, MTP and Amniocentesis",
  oneLineDefinition:
    "What reproductive health means, the goals of the RCH programmes, the aims and time limits of the MTP Act, and what amniocentesis is used for and why its use for sex determination is banned.",
  whyItMatters:
    "2 questions, both from 2025 (both 9 April shifts): the aims of the MTP Act as an EXCEPT question, and a statement pair on amniocentesis and the week limit for ending a pregnancy. Both turn on the same few lines of the book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-mtp-amniocentesis",
      name: "RCH, MTP and amniocentesis",
      intuition:
        "A test that reads the baby's chromosomes can save a family from a serious disorder, but the same test can be misused to find out if the baby is a girl. The law allows the first use and bans the second.",
      definition:
        "**Reproductive health** (WHO) is total wellbeing in all aspects of reproduction: physical, emotional, behavioural and social. India runs the **Reproductive and Child Health Care (RCH)** programmes. Their goals include awareness and facilities for reproductive health and bringing down **infertility, infant mortality and maternal mortality**. Among the ways listed: sex education in schools, and awareness of the **statutory ban on amniocentesis for sex determination**.\n\n" +
        "**MTP (medical termination of pregnancy, induced abortion):** intentional ending of a pregnancy before full term, needed for unwanted pregnancies or a **defective foetus**. It is safe in the **first trimester**.\n" +
        "- The **MTP Act 1971** gives the legal framework for the **MTP (Amendment) Act 2017**.\n" +
        "- Its intention is to **reduce illegal abortions** and the **maternal mortality** that follows them.\n" +
        "- Only the consent of the woman is needed.\n" +
        "- As taught in the book, termination is allowed **within 12 weeks**, or **from 12 to 20 weeks** with a registered medical practitioner's opinion of risk to the mother or the child.\n\n" +
        "**Amniocentesis:** amniotic fluid with foetal cells is drawn with a hollow needle under ultrasound guidance and the chromosomes are studied to detect **abnormalities** of the foetus. Its misuse to find the **sex** of the unborn child is illegal (PC-PNDT Act).",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["MTP Act aims", "Cut illegal abortions and maternal deaths; end unwanted pregnancies"] },
          { cells: ["Week limit in the book", "Within 12 weeks, or 12 to 20 weeks on medical opinion"] },
          { cells: ["Amniocentesis, legal use", "Detects chromosomal defects of the foetus"], pyqExampleId: "2ce582b7-bb1b-4d36-b9fd-78d007e3825c" },
          { cells: ["Amniocentesis, banned use", "Sex determination"] },
          { cells: ["RCH health indicators", "Infertility, infant mortality, maternal mortality"] },
        ],
      },
      pyqExampleId: "4f42975e-4720-412c-80bb-52dcb67cdefb",
      selfCheckExample: {
        prompt: "In amniocentesis, which fluid is drawn, how is the needle guided, and what in the cells is studied?",
        steps: [
          "The fluid drawn is the amniotic fluid, which carries cells shed by the foetus.",
          "The hollow needle is guided by ultrasound.",
          "The chromosomes of the foetal cells are studied for abnormalities.",
        ],
        answer: "Amniotic fluid; under ultrasound; the chromosomes of the foetal cells.",
      },
      practiceSet: [
        { prompt: "In which trimester is MTP considered safe?", answer: "The first trimester" },
        { prompt: "Whose consent is required for an MTP under the Act?", answer: "Only the woman's" },
        { prompt: "Name the programmes under which India runs its reproductive health plans.", answer: "Reproductive and Child Health Care (RCH) programmes" },
        { prompt: "Which Act forms the legal framework for the MTP (Amendment) Act 2017?", answer: "The MTP Act 1971" },
      ],
      traps: [
        {
          title: "Sex determination is never an aim",
          body: "Every option about reducing illegal abortion, maternal deaths or unwanted pregnancy is an aim of the MTP Act. **Amniocentesis for sex determination** is banned, so it is the exception.",
        },
        {
          title: "Up to 20 weeks, not after",
          body: "The book's limit is **20 weeks**. A statement allowing termination **after** 20 weeks is the one to mark false in a book-based paper.",
        },
      ],
    },
  ],
};
