import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_RP_HUMAN_NOTE: SubtopicNote = {
  subtopicName: "Reproduction in Human Beings",
  title: "Reproduction in Human Beings",
  oneLineDefinition:
    "At puberty the testes start making sperms and the ovaries start releasing eggs; the two gametes meet in the oviduct, and the same sexual act can spread diseases and lead to pregnancy, which contraceptive methods prevent.",
  whyItMatters:
    "5 questions. Four are MCQs: the male gamete (2024), the name for the changes of adolescence (2025), family planning methods (2025) and which diseases are sexually transmitted (2026). One is a long written answer on five sexually transmitted diseases with their germs and symptoms (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsrp-puberty-gametes",
      name: "Puberty, gametes and the reproductive organs",
      intuition:
        "While a child is still growing fast, the body spends its effort on growth. When that growth slows in the early teens, the reproductive organs start to mature and the body shows signs of it.",
      definition:
        "- **Puberty:** the period in adolescence when the reproductive tissues mature, as general body growth slows. Signs include new hair growth; in boys, thick facial hair and a cracking voice; in girls, the breasts grow and menstruation begins.\n" +
        "- **Male gamete:** the **sperm**, made in the **testes**. The testes sit in the **scrotum**, outside the abdomen, because sperms need a lower temperature. Testes also make **testosterone**.\n" +
        "- Sperms travel through the **vas deferens** to the **urethra**; the **seminal vesicles** and **prostate gland** add fluid that feeds them and helps them move.\n" +
        "- **Female gamete:** the **egg** (ovum), released by one of the two **ovaries** each month. It passes down the **oviduct** (fallopian tube), where it may meet a sperm.\n" +
        "- The fertilised egg settles in the **uterus**, and the embryo is fed from the mother's blood through the **placenta**.",
      table: {
        columns: ["Item", "Male", "Female"],
        rows: [
          { cells: ["Gamete", "Sperm", "Egg (ovum)"] },
          { cells: ["Organ that makes it", "Testis", "Ovary"] },
          { cells: ["Hormone made there", "Testosterone", "Oestrogen"] },
          { cells: ["Tube that carries it", "Vas deferens", "Oviduct (fallopian tube)"] },
        ],
      },
      practiceSet: [
        { prompt: "Why do the testes lie in the scrotum outside the abdomen?", answer: "Sperm formation needs a temperature lower than the body temperature" },
        { prompt: "In which tube of the female body does fertilisation take place?", answer: "The oviduct (fallopian tube)" },
        { prompt: "What is the role of the prostate gland?", answer: "It adds fluid that nourishes the sperms and helps them move" },
      ],
      pyqExampleId: "463cbcb2-3d7d-4fa3-bd69-5f8788d937a7",
      traps: [
        {
          title: "Ovary as a gamete",
          body: "The ovary is an ORGAN that makes the egg. The gametes are the sperm (male) and the ovum (female).",
        },
        {
          title: "Germination for puberty",
          body: "Germination is a seed sprouting. The changes of adolescence that make a body sexually mature are called PUBERTY.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsrp-std",
      name: "Sexually transmitted diseases",
      intuition:
        "Any disease that can pass between people in close contact can pass during sex. These infections are caused by germs, bacteria or viruses, and safe habits stop most of them.",
      definition:
        "- **Bacterial:** **gonorrhoea** and **syphilis**. **Viral:** **warts** and **HIV-AIDS**.\n" +
        "- Typhoid is NOT one: it spreads through dirty food and water.\n" +
        "- A **condom** on the penis during sex helps prevent the spread of many of these infections to some extent.\n" +
        "- For a long answer, write each disease with its **germ** and two **symptoms**, as in the table, then add how to prevent them.",
      table: {
        columns: ["Disease", "Caused by", "Main symptoms"],
        rows: [
          { cells: ["Gonorrhoea", "Bacterium Neisseria gonorrhoeae", "Burning while passing urine, discharge of pus"] },
          { cells: ["Syphilis", "Bacterium Treponema pallidum", "Painless sores on the genitals, later rashes"] },
          { cells: ["AIDS", "Human immunodeficiency virus (HIV)", "Immunity breaks down, repeated infections, weight loss"] },
          { cells: ["Genital warts", "Human papilloma virus (HPV)", "Warts on the genitals"] },
          { cells: ["Genital herpes", "Herpes simplex virus", "Painful blisters on the genitals"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two sexually transmitted diseases caused by bacteria.", answer: "Gonorrhoea and syphilis" },
        { prompt: "Which virus causes AIDS?", answer: "HIV, the human immunodeficiency virus" },
        { prompt: "Give one way to lower the spread of sexually transmitted diseases.", answer: "Use a condom during sex (and avoid many partners)" },
      ],
      pyqExampleId: "a77acce2-e909-4d2d-968a-68bdedce3cb5",
      traps: [
        {
          title: "Typhoid as a sexually transmitted disease",
          body: "Typhoid spreads through contaminated food and water. Of the usual options, AIDS and gonorrhoea are the sexually transmitted ones.",
        },
        {
          title: "AIDS caused by bacteria",
          body: "AIDS and warts are VIRAL. Gonorrhoea and syphilis are the BACTERIAL ones.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsrp-family-planning",
      name: "Family planning: contraceptive methods",
      intuition:
        "A pregnancy places big demands on a woman's body and mind. Contraceptive methods let a couple choose when to have a child, and each method blocks a different step.",
      definition:
        "- **Barrier methods:** a **condom** on the penis, or a similar covering in the vagina (such as a **diaphragm**), stops sperms reaching the egg. Condoms also lower the spread of infections.\n" +
        "- **Oral pills:** change the **hormonal balance** so that eggs are not released. They can have side effects.\n" +
        "- **Devices in the uterus:** the **loop** or **copper-T** prevent pregnancy, but can cause irritation of the uterus.\n" +
        "- **Surgery:** blocking the **vas deferens** in the male stops sperm transfer; blocking the **fallopian tube** in the female stops the egg reaching the uterus.\n" +
        "- When every option given is a real method, the answer is \"all of these\".",
      table: {
        columns: ["Method", "How it works", "Example"],
        rows: [
          { cells: ["Barrier", "Sperm cannot reach the egg", "Condom, diaphragm"] },
          { cells: ["Hormonal", "Eggs are not released", "Oral pills"] },
          { cells: ["Device in the uterus", "Prevents pregnancy", "Loop, copper-T"] },
          { cells: ["Surgical", "Tube blocked", "Vas deferens or fallopian tube blocked"] },
        ],
      },
      practiceSet: [
        { prompt: "How do oral contraceptive pills prevent pregnancy?", answer: "They change the hormonal balance so that eggs are not released" },
        { prompt: "Which tube is blocked in the surgical method for males?", answer: "The vas deferens" },
        { prompt: "Name one contraceptive that also protects against sexually transmitted diseases.", answer: "The condom" },
      ],
      pyqExampleId: "bfae5ee4-e512-419e-ab0b-7b87063385e4",
      traps: [
        {
          title: "Picking only one barrier",
          body: "Condom and diaphragm are both barriers, and the copper-T and loop are devices in the uterus. All of them are family planning methods.",
        },
      ],
    },
  ],
};
