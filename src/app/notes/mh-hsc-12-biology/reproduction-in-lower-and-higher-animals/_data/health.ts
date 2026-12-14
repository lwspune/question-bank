import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_HEALTH_NOTE: SubtopicNote = {
  subtopicName: "Reproductive Health",
  title: "Reproductive Health and the RCH Programme",
  oneLineDefinition:
    "Reproductive health as WHO defines it, and the goals of India's Reproductive and Child Health Care (RCH) programme with the ways to reach them.",
  whyItMatters:
    "One exercise question: the goals of the RCH programme. Learn the four goals, especially the three health indicators it aims to lower.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-rch",
      name: "Reproductive health and RCH goals",
      intuition:
        "Reproductive health is more than healthy organs. It means people know the facts, have the services they need, and families and children stay safe.",
      definition:
        "**Reproductive health** (WHO) is **total well-being in all aspects of reproduction**: physical, emotional, behavioural and social. India was among the first countries to start national programmes for it, now run as the **Reproductive and Child Health Care (RCH)** programme.\n\n" +
        "**Goals of RCH:**\n" +
        "- Create **awareness** about all aspects of reproduction.\n" +
        "- Provide **facilities** to understand and build up reproductive health.\n" +
        "- **Support** a reproductively healthy society.\n" +
        "- Reduce three critical indicators: the **total infertility rate**, the **infant mortality rate** and the **maternal mortality rate**.\n\n" +
        "**How the goals are reached:** sex education in schools; awareness through audio-visual and print media; teaching birth control, prenatal and postnatal care and breast feeding; awareness of population growth and sex-related crimes; the **ban on amniocentesis for sex determination**; child **immunization** programmes.",
      table: {
        columns: ["Indicator RCH aims to reduce", "Meaning"],
        rows: [
          { cells: ["Total infertility rate", "Couples unable to conceive"] },
          { cells: ["Infant mortality rate", "Deaths of infants"] },
          { cells: ["Maternal mortality rate", "Deaths of mothers in pregnancy and childbirth"] },
        ],
      },
      pyqExampleId: "607564ce-c3d4-4aab-b8d1-b73e93a1b437",
      selfCheckExample: {
        prompt: "A school starts classes on puberty, hygiene and STDs. Which RCH goal does this serve?",
        steps: ["The first RCH goal is awareness about reproduction.", "Sex education in schools is a listed way to reach it."],
        answer: "Creating awareness about reproduction, through sex education in schools.",
      },
      practiceSet: [
        { prompt: "Expand RCH.", answer: "Reproductive and Child Health Care" },
        { prompt: "Name the three health indicators RCH aims to reduce.", answer: "Total infertility rate, infant mortality rate and maternal mortality rate" },
        { prompt: "Why is amniocentesis for sex determination banned?", answer: "It was misused to abort female foetuses" },
      ],
      traps: [
        {
          title: "Health is not just organs",
          body: "WHO's definition covers **emotional, behavioural and social** well-being as well as physical. Mention all of them.",
        },
      ],
    },
  ],
};
