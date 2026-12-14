import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_FERTILIZATION_NOTE: SubtopicNote = {
  subtopicName: "Fertilization",
  title: "Fertilization: Capacitation, Acrosome Reaction and Syngamy",
  oneLineDefinition:
    "The fusion of sperm and ovum in the ampulla: capacitation, the sperm's entry through the egg coverings, the block to polyspermy, and why fertilization matters.",
  whyItMatters:
    "Five exercise questions: the whole process, capacitation, where fertilization and implantation occur, the ampulla blank and the single nucleus of the zygote.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-capacitation",
      name: "Site of fertilization and capacitation",
      intuition:
        "A fresh sperm cannot fertilize at once. It needs a few hours in the female tract to be switched on, and then it must swim up to the middle of the oviduct where the egg is waiting.",
      definition:
        "**Fertilization (syngamy)** is the fusion of the haploid sperm and ovum into a diploid **zygote**. In humans it is **internal** and occurs in the **ampulla** of the fallopian tube. **Implantation** later occurs in the **endometrium**, usually at the **fundus** of the uterus.\n\n" +
        "Semen is deposited in the vagina (**insemination**): 2 to 4 ml with 200 to 400 million sperms. The egg reaches the ampulla 12 to 24 hours after ovulation.\n\n" +
        "**Capacitation** is the process by which sperms in the female tract become **capable of fertilization**:\n" +
        "- About 50% of the sperms in the vagina are immobilized or destroyed.\n" +
        "- The rest are capacitated over **5 to 6 hours**: the acrosome membrane thins, **Ca²⁺ enters**, and the tails start rapid whiplash movements.\n" +
        "- Capacitated sperms swim up at 1.5 to 3.0 mm per minute, helped by prostaglandins and by uterine contractions under the female's **oxytocin**; they may reach the ampulla within 5 minutes.\n" +
        "- Sperms stay viable 24 to 48 hours; the ovum about 24 hours.",
      table: {
        columns: ["Event", "Place"],
        rows: [
          { cells: ["Insemination", "Vagina"] },
          { cells: ["Capacitation", "Female reproductive tract"] },
          { cells: ["Fertilization", "Ampulla of the fallopian tube"], pyqExampleId: "d3e95a4e-b140-4698-a280-c8043d4913b5" },
          { cells: ["Implantation", "Endometrium, usually at the fundus"], pyqExampleId: "9676caa7-85b1-4ab1-9e91-5af6588b41eb" },
        ],
      },
      pyqExampleId: "a0fdcd9c-fd8c-4c4e-b660-864947ea7877",
      selfCheckExample: {
        prompt: "Sperms taken straight from semen fail to fertilize eggs in a dish. What step have they missed?",
        steps: ["Sperms must be activated in the female tract before they can fertilize.", "That activation takes 5 to 6 hours."],
        answer: "Capacitation.",
      },
      practiceSet: [
        { prompt: "Sperm fertilizes the ovum in the ... of the fallopian tube.", answer: "Ampulla" },
        { prompt: "How long does capacitation take?", answer: "5 to 6 hours" },
        { prompt: "Which ion enters the sperm during capacitation?", answer: "Calcium (Ca²⁺)" },
        { prompt: "How long does an ovum remain viable?", answer: "About 24 hours" },
      ],
      traps: [
        {
          title: "Fertilization and implantation are in different organs",
          body: "Fertilization is in the **oviduct (ampulla)**; implantation is in the **uterus (fundus)**, about 7 days later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-sperm-entry",
      name: "Entry of sperm and fusion of nuclei",
      intuition:
        "Many sperms reach the egg but only one gets in. Its enzymes cut through the coverings, the egg pulls it in, and at that instant the egg seals itself against every other sperm.",
      definition:
        "**Entry of the sperm:**\n" +
        "- Only a few hundred sperms reach the ampulla, and **one** fertilizes the egg.\n" +
        "- The acrosome releases **hyaluronidase** and corona penetrating enzymes, which dissolve the **corona radiata**.\n" +
        "- **Fertilizin** of the zona pellucida binds **antifertilizin** of the sperm (species specific).\n" +
        "- **Acrosome reaction:** at the zona pellucida (animal pole) the acrosome ruptures and releases **acrosin (zona lysin)**. The egg forms a **fertilization cone**; the membranes fuse and the sperm nucleus and centrioles enter.\n" +
        "- **Cortical reaction:** the vitelline membrane becomes the **fertilization membrane**, blocking **polyspermy**.\n\n" +
        "**Activation and fusion:** the egg completes **meiosis II**, gives out the second polar body and forms the female pronucleus. The pronuclei fuse (**syngamy, karyogamy**) into a **synkaryon**, so the zygote has **one diploid nucleus**. The sperm's proximal centriole forms the first spindle.\n\n" +
        "**Significance:** completes oogenesis; restores the diploid number; supplies centrioles; brings variation; **determines sex**.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Corona penetration", "Hyaluronidase dissolves the corona radiata"] },
          { cells: ["Acrosome reaction", "Acrosin digests the zona pellucida"] },
          { cells: ["Cortical reaction", "Fertilization membrane blocks polyspermy"] },
          { cells: ["Syngamy", "Pronuclei fuse into one diploid nucleus"], pyqExampleId: "0f2261c3-ca20-49bb-b20d-b1efee8d3177" },
        ],
      },
      pyqExampleId: "2a3bea29-c4ed-49a2-bb8f-5b9ee3dbb392",
      selfCheckExample: {
        prompt: "Why does a zygote have one nucleus and not two?",
        steps: ["The coverings of the male and female pronuclei degenerate.", "The two pronuclei fuse into one synkaryon."],
        answer: "Because the two pronuclei fuse (syngamy) into a single diploid nucleus.",
      },
      practiceSet: [
        { prompt: "How is polyspermy prevented?", answer: "The cortical reaction turns the vitelline membrane into a fertilization membrane" },
        { prompt: "Name the enzyme that dissolves the corona radiata.", answer: "Hyaluronidase" },
        { prompt: "Give two points of significance of fertilization.", answer: "Any two: restores the diploid number, completes oogenesis, supplies centrioles, brings variation, determines sex" },
      ],
      traps: [
        {
          title: "The egg finishes meiosis only after the sperm enters",
          body: "Meiosis II of the oocyte resumes **on contact with the sperm**. The second polar body appears during fertilization, not at ovulation.",
        },
      ],
    },
  ],
};
