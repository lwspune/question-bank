import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_PREGNANCY_NOTE: SubtopicNote = {
  subtopicName: "Pregnancy",
  title: "Pregnancy: Gestation and the Three Trimesters",
  oneLineDefinition:
    "The 266 day gestation from fertilization to birth, divided into three trimesters, and the difference between an embryo and a foetus.",
  whyItMatters:
    "One exercise question: the difference between a foetus and an embryo. The answer is the eight week line, which this page sets out with the trimesters.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-trimesters",
      name: "Trimesters, embryo and foetus",
      intuition:
        "Pregnancy is three stages of three months. The first builds every organ in miniature; the second grows them fast; the third adds weight and gets the baby ready to be born.",
      definition:
        "**Pregnancy (gestation)** is carrying one or more embryos in the uterus, from fertilization to parturition. It lasts **266 days** from fertilization, or **280 days** counted from the last menstrual cycle.\n\n" +
        "- **First trimester (to week 12):** the main period of **organogenesis**. The embryo is nourished directly by the endometrium for 2 to 4 weeks. The heartbeat is heard from week 6. By the **end of week 8** the major adult structures are formed in rudiment, and the embryo is now called a **foetus** (about 3 cm). Progesterone is high, the menstrual cycle stops, and the mother has morning sickness.\n" +
        "- **Second trimester (weeks 13 to 26):** rapid growth to about 30 cm; brain development begins. hCG declines, the corpus luteum regresses and the **placenta takes over progesterone** production. Ultrasound at 18 to 20 weeks; the mother feels movements.\n" +
        "- **Third trimester (week 27 to birth):** the foetus reaches 3 to 4 kg and about 50 cm; eyes open; it becomes ready for parturition.",
      table: {
        columns: ["Stage", "Period", "Called"],
        rows: [
          { cells: ["First 8 weeks", "Fertilization to end of week 8", "Embryo"] },
          { cells: ["From week 9", "After major structures form", "Foetus"] },
          { cells: ["First trimester", "To week 12", "Organogenesis"] },
          { cells: ["Second trimester", "Weeks 13 to 26", "Rapid growth"] },
          { cells: ["Third trimester", "Week 27 to birth", "Weight gain"] },
        ],
      },
      pyqExampleId: "37098860-5f9e-4d47-9cc7-d648ba6aa1f3",
      selfCheckExample: {
        prompt: "An unborn child is 10 weeks old. Is it an embryo or a foetus, and why?",
        steps: ["The embryo becomes a foetus at the end of week 8.", "By then the major structures have formed."],
        answer: "A foetus, because it is past eight weeks and its major organs have formed.",
      },
      practiceSet: [
        { prompt: "How long does human pregnancy last from fertilization?", answer: "About 266 days" },
        { prompt: "In which trimester does organogenesis mainly occur?", answer: "The first trimester" },
        { prompt: "From when does the placenta take over progesterone production?", answer: "The second trimester (end of the first trimester)" },
      ],
      traps: [
        {
          title: "266 or 280 days",
          body: "**266 days** is counted from fertilization; **280 days** (266 + 14) is counted from the last menstrual cycle. Say which one you mean.",
        },
      ],
    },
  ],
};
