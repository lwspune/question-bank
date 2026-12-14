import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_PLACENTA_NOTE: SubtopicNote = {
  subtopicName: "Placenta",
  title: "Placenta: Structure, Umbilical Cord and Hormones",
  oneLineDefinition:
    "The disc-shaped organ that links foetal and maternal blood: its two parts, the umbilical cord, its exchange role and the hormones it makes.",
  whyItMatters:
    "One exercise question, a fill in the blank for the placenta. Learn its exchange role and its hormones, which other chapters also ask.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-placenta",
      name: "Placenta and its functions",
      intuition:
        "Mother and baby never share blood, yet the baby breathes and eats through her. The placenta is the meeting wall: two blood supplies run side by side, and food, oxygen and waste cross between them.",
      definition:
        "The **placenta** is a flattened, **discoidal** organ in the uterus of a pregnant woman: a temporary structural and functional link between the **foetal and maternal circulations**, attached to the uterine wall and the baby's umbilical cord.\n\n" +
        "- It is the **only organ formed from two individuals**: the **foetal placenta** (chorionic villi) and the **maternal placenta** (uterine wall). The human placenta is **haemochorial**.\n" +
        "- **Exchange:** supplies **oxygen, nutrients, hormones and antibodies** to the foetus and removes its carbon dioxide and wastes.\n" +
        "- **Umbilical cord:** **two small arteries** carry blood to the placenta, **one large vein** returns it to the foetus.\n" +
        "- **Endocrine role:** makes **hCG**, **progesterone**, **estrogen** and **HPL** (human placental lactogen); relaxin comes from the ovary late in pregnancy. hCG rises to the end of the first trimester, then declines.\n\n" +
        "**Cord blood**, left in the cord and placenta after birth, is rich in **stem cells** and can be banked (India's first government cord blood bank, Kolkata, 2001).",
      table: {
        columns: ["Function", "What crosses or is made"],
        rows: [
          { cells: ["Nutrition and respiration", "Oxygen and nutrients to the foetus"] },
          { cells: ["Excretion", "CO₂ and wastes to the mother"] },
          { cells: ["Immunity", "Maternal antibodies to the foetus"] },
          { cells: ["Hormones", "hCG, progesterone, estrogen, HPL"] },
        ],
      },
      pyqExampleId: "cca2fc84-288c-4e1a-b94b-4baf63ee0949",
      selfCheckExample: {
        prompt: "How many blood vessels does the umbilical cord carry, and which way does each send blood?",
        steps: ["Two small arteries take foetal blood to the placenta.", "One large vein brings blood back to the foetus."],
        answer: "Three: two arteries to the placenta and one vein back to the foetus.",
      },
      practiceSet: [
        { prompt: "Why is the human placenta called haemochorial?", answer: "The chorionic villi of the foetus are bathed directly in maternal blood" },
        { prompt: "Which part of the placenta does the foetus contribute?", answer: "The chorionic villi (foetal placenta)" },
        { prompt: "Name two hormones made by the placenta.", answer: "Any two: hCG, progesterone, estrogen, HPL" },
      ],
      traps: [
        {
          title: "Relaxin is from the ovary",
          body: "The placenta makes **hCG, progesterone, estrogen and HPL**. **Relaxin** in late pregnancy is secreted by the **ovary**.",
        },
      ],
    },
  ],
};
