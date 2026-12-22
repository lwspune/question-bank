import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_RP_HUMAN_NOTE: SubtopicNote = {
  subtopicName: "Reproduction in Human Beings",
  title: "Reproduction in Human Beings",
  oneLineDefinition:
    "The testes make sperms and the ovaries release one egg a month; fertilisation happens in the oviduct, the embryo grows in the uterus fed through the placenta, and an unfertilised egg leads to menstruation.",
  whyItMatters:
    "7 questions. Three are one-mark parts: where the embryo gets its food (2023), the organ that is not female (2025 MCQ) and the job of the placenta (2026). The written ones ask how the embryo is nourished (2024), what menstruation is and how long it lasts (2024), two parts of the male system (2025) and what happens when the egg is not fertilised (2026, 3 marks).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsrp-organs",
      name: "Male and female reproductive organs",
      intuition:
        "Each system is a set of linked parts. In the male, sperms are made and then carried out; in the female, an egg is made, carried to the uterus, and the uterus keeps the baby while it grows.",
      definition:
        "- **Male system:** the **testes** make sperms and the hormone testosterone. They lie outside the abdomen in the **scrotum**, because sperms need a temperature lower than the body's.\n" +
        "- The **vas deferens** carries sperms from the testes. It joins a tube from the urinary bladder, so the **urethra** carries both sperms and urine.\n" +
        "- The **seminal vesicles** and **prostate gland** add fluid that makes the sperms move easily and gives them nutrition. The **penis** completes the system.\n" +
        "- **Female system:** two **ovaries** (one egg a month), the **oviducts** or fallopian tubes (the egg's path, and the place of fertilisation), the **uterus** (where the embryo grows) and the **vagina**, which the uterus opens into through the **cervix**.",
      table: {
        columns: ["System", "Organs"],
        rows: [
          { cells: ["Male", "Testes, vas deferens, seminal vesicles, prostate gland, urethra, penis"] },
          { cells: ["Female", "Ovaries, fallopian tubes (oviducts), uterus, vagina"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are the testes outside the abdomen?", answer: "Sperm formation needs a temperature lower than the normal body temperature" },
        { prompt: "Which tube carries both sperms and urine?", answer: "The urethra" },
        { prompt: "In which part of the female system does fertilisation take place?", answer: "In the fallopian tube (oviduct)" },
      ],
      pyqExampleId: "4bef68c0-ef30-4baa-963a-ed5ac3179eb1",
      traps: [
        {
          title: "Vas deferens in the female system",
          body: "The vas deferens is a MALE organ that carries sperms. The female organs are ovary, fallopian tube, uterus and vagina.",
        },
        {
          title: "Fertilisation in the uterus",
          body: "The sperm meets the egg in the FALLOPIAN TUBE. The embryo then settles in the lining of the uterus.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsrp-placenta",
      name: "How the embryo is fed: the placenta",
      intuition:
        "The embryo cannot eat or breathe on its own. A special tissue in the wall of the uterus works like a shared doorway: food and oxygen come in from the mother's blood, and wastes go out.",
      definition:
        "- The fertilised egg (zygote) divides into a ball of cells, the **embryo**, which is implanted in the lining of the **uterus**.\n" +
        "- The embryo gets nutrition from the **mother's blood** through a special tissue, the **placenta**.\n" +
        "- The placenta is a **disc** embedded in the uterine wall. On the embryo's side it has **villi**; on the mother's side are **blood spaces** around the villi.\n" +
        "- The villi give a **large surface area**, so **glucose and oxygen** pass easily from mother to embryo.\n" +
        "- The embryo's **wastes** pass the other way, into the mother's blood.\n" +
        "- The baby develops in the uterus for about **nine months**.",
      table: {
        columns: ["Direction", "What passes"],
        rows: [
          { cells: ["Mother to embryo", "Glucose and oxygen"] },
          { cells: ["Embryo to mother", "Waste substances"] },
        ],
      },
      practiceSet: [
        { prompt: "What are the finger-like parts on the embryo's side of the placenta called?", answer: "Villi" },
        { prompt: "Why does the placenta need villi?", answer: "They give a large surface area for glucose and oxygen to pass into the embryo" },
        { prompt: "For about how long does a baby develop inside the mother?", answer: "About nine months" },
      ],
      pyqExampleId: "500d1a56-abe1-4a46-bbdf-3965b0f41daf",
      traps: [
        {
          title: "Leaving out the placenta",
          body: "\"From the mother\" is not enough. The embryo's food and oxygen come from the MOTHER'S BLOOD through the PLACENTA: name both.",
        },
        {
          title: "A one-way placenta",
          body: "The placenta also removes the embryo's wastes into the mother's blood. A 2-mark answer names both directions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsrp-menstruation",
      name: "When the egg is not fertilised: menstruation",
      intuition:
        "Each month the uterus gets ready for a baby by building a thick, blood-rich lining. If no fertilised egg arrives, that lining is not needed and the body sheds it.",
      definition:
        "- One of the ovaries releases **one egg every month**, so every month the uterus prepares to receive a fertilised egg. Its lining becomes **thick and spongy**, with a rich blood supply.\n" +
        "- If the egg is **not fertilised**, it lives for about **one day**.\n" +
        "- The lining is then not needed. It slowly breaks down and comes out through the **vagina** as **blood and mucus**.\n" +
        "- This is **menstruation**. It happens roughly **every month** and usually lasts about **two to eight days**.",
      table: {
        columns: ["Fact", "Value"],
        rows: [
          { cells: ["Eggs released", "One a month, by one of the ovaries"] },
          { cells: ["Life of an unfertilised egg", "About one day"] },
          { cells: ["How often menstruation comes", "Roughly once a month"] },
          { cells: ["How long it lasts", "About two to eight days"] },
        ],
      },
      practiceSet: [
        { prompt: "How long does an unfertilised egg live?", answer: "About one day" },
        { prompt: "Why does the lining of the uterus become thick every month?", answer: "To nourish an embryo in case fertilisation takes place" },
        { prompt: "Through which part does the broken lining leave the body?", answer: "The vagina" },
      ],
      pyqExampleId: "f71620b3-ee63-419d-8f21-5d883adec75c",
      traps: [
        {
          title: "Menstruation lasting a month",
          body: "It COMES about once a month but LASTS only about two to eight days. Keep the two numbers apart.",
        },
        {
          title: "The answer that stops at \"menstruation\"",
          body: "\"What happens when the egg is not fertilised\" wants the chain: the egg lives about a day, the thick lining is not needed, it breaks down and leaves as blood and mucus, and this is menstruation.",
        },
      ],
    },
  ],
};
