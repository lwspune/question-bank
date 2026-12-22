import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_RP_HUMAN_NOTE: SubtopicNote = {
  subtopicName: "Reproduction in Human Beings",
  title: "Reproduction in Human Beings",
  oneLineDefinition:
    "Testes make sperms and ovaries release one egg a month; a fertilised egg grows in the uterus, fed through the placenta, and an unfertilised egg leads to menstruation.",
  whyItMatters:
    "5 questions, at least one every year. The paper asked why the testes lie in the scrotum (an MCQ in 2023, again in 2025), how menstruation occurs (2025, 2026), the role of the placenta (2024, 2026), how a fertilised egg grows into a foetus (2026) and two methods of contraception (2026). Long answers here pair two or three parts, some from plants.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsrp-male-parts",
      name: "The male reproductive system",
      intuition:
        "Sperms are made in the testes, which hang outside the body in a pouch for a simple reason: sperm-making needs a place a little cooler than the inside of the body.",
      definition:
        "- **Testes:** form the sperms and secrete the hormone **testosterone**, which also brings the changes seen in boys at puberty.\n" +
        "- The testes lie **outside the abdominal cavity in the scrotum** because sperm formation needs a **lower temperature** than normal body temperature.\n" +
        "- **Vas deferens:** carries the sperms; it joins a tube from the urinary bladder, so the **urethra** is a common passage for sperms and urine.\n" +
        "- **Prostate and seminal vesicles:** add secretions, so the sperms move in a fluid that eases transport and gives nutrition.\n" +
        "- A **sperm** is mostly genetic material with a long tail that helps it swim towards the egg.",
      table: {
        columns: ["Part", "Job"],
        rows: [
          { cells: ["Testes", "Make sperms and testosterone"] },
          { cells: ["Scrotum", "Keeps the testes at the lower temperature sperms need"] },
          { cells: ["Vas deferens", "Carries sperms towards the urethra"] },
          { cells: ["Prostate and seminal vesicles", "Add a fluid that carries and nourishes sperms"] },
          { cells: ["Urethra", "Common passage for sperms and urine"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the hormone secreted by the testes.", answer: "Testosterone" },
        { prompt: "Name the two glands that add their secretions to the sperms.", answer: "The prostate and the seminal vesicles" },
        { prompt: "Which tube is a common passage for both sperms and urine?", answer: "The urethra" },
      ],
      pyqExampleId: "ea2d0c31-518b-4b6b-a9ba-5c2cdc86dfa2",
      traps: [
        {
          title: "Protection as the reason",
          body: "The testes lie in the scrotum for TEMPERATURE: sperm formation needs it lower than body temperature. Protection from shocks or making more hormone is not the book's reason.",
        },
        {
          title: "Vas deferens and urethra mixed up",
          body: "The vas deferens carries only sperms. The urethra, after the two join, carries both sperms and urine.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsrp-monthly-cycle",
      name: "The female system and menstruation",
      intuition:
        "Every month the uterus gets ready for a guest that may not arrive. It thickens its lining with blood to feed an embryo; if no fertilised egg comes, the lining is not needed and is shed.",
      definition:
        "- **Ovaries:** at birth a girl's ovaries already hold thousands of immature eggs. From puberty, **one egg a month** is released by one of the ovaries.\n" +
        "- The egg travels through the **oviduct (fallopian tube)**; the two oviducts join the **uterus**, which opens into the **vagina** through the **cervix**.\n" +
        "- **Each month** the uterus lining becomes **thick and spongy**, richly supplied with blood, ready to nourish an embryo.\n" +
        "- If the egg is **not fertilised**, it lives for about **one day**. The lining is then not needed: it breaks down slowly and comes out through the vagina as **blood and mucus**.\n" +
        "- This happens roughly **every month** and is called **menstruation**. It usually lasts about **two to eight days**.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["1. Egg released", "One ovary releases one egg"] },
          { cells: ["2. Uterus prepares", "Lining becomes thick, spongy and rich in blood"] },
          { cells: ["3. No fertilisation", "The egg lives about a day; the lining is not needed"] },
          { cells: ["4. Menstruation", "The lining breaks down and leaves as blood and mucus for about two to eight days"] },
        ],
      },
      practiceSet: [
        { prompt: "Through which tube does the egg travel from the ovary to the uterus?", answer: "The oviduct (fallopian tube)" },
        { prompt: "How long does an unfertilised egg live?", answer: "About one day" },
        { prompt: "Through which part does the uterus open into the vagina?", answer: "The cervix" },
      ],
      pyqExampleId: "7848b367-4e9b-4410-97d0-783f3adcb0f2",
      traps: [
        {
          title: "The cause left out",
          body: "Menstruation happens because the egg is NOT fertilised. An answer that describes bleeding but not why the lining is shed misses the main mark.",
        },
        {
          title: "Both ovaries every month",
          body: "One egg is released each month by ONE of the ovaries, not one egg from each.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsrp-womb-food",
      name: "From zygote to foetus: the placenta",
      intuition:
        "A baby in the womb cannot eat or breathe. Its lifeline is the placenta, a flat disc where the baby's blood vessels lie very close to the mother's blood, close enough to swap food and oxygen for wastes.",
      definition:
        "- Sperms meet the egg in the **oviduct**. The **zygote** divides to form a ball of cells, the **embryo**.\n" +
        "- The embryo is **implanted** in the thick lining of the **uterus**, where it grows and develops organs to become a **foetus**.\n" +
        "- **Placenta:** a **disc** embedded in the uterine wall. It has **villi on the embryo's side**; on the **mother's side are blood spaces** that surround the villi.\n" +
        "- This gives a **large surface area** for **glucose and oxygen** to pass from mother to embryo, and for the embryo's **wastes** to pass into the mother's blood.\n" +
        "- The child develops in about **nine months** and is born by rhythmic contractions of the uterus muscles.",
      table: {
        columns: ["What crosses the placenta", "Direction"],
        rows: [
          { cells: ["Glucose (food)", "Mother to embryo"] },
          { cells: ["Oxygen", "Mother to embryo"] },
          { cells: ["Wastes of the embryo", "Embryo to mother's blood"] },
        ],
      },
      practiceSet: [
        { prompt: "Where in the female body does fertilisation take place?", answer: "In the oviduct (fallopian tube)" },
        { prompt: "On which side of the placenta are the villi?", answer: "The embryo's side; the mother's side has blood spaces" },
        { prompt: "About how long does the child take to develop inside the mother?", answer: "About nine months" },
      ],
      pyqExampleId: "ceb0c30c-a290-42a8-b286-857fa32cb863",
      traps: [
        {
          title: "Villi on the mother's side",
          body: "The villi are on the EMBRYO's side of the placenta. The mother's side has blood spaces that surround them. Swapping the two is a common wrong fact.",
        },
        {
          title: "Only food in a placenta answer",
          body: "A full answer names three things: glucose and oxygen pass in, and wastes pass out. Add why it works: the villi give a large surface area.",
        },
        {
          title: "Fertilisation placed in the uterus",
          body: "The sperm meets the egg in the OVIDUCT. The uterus is where the embryo is implanted and grows.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsrp-family-health",
      name: "Contraception and reproductive health",
      intuition:
        "Pregnancy places big demands on a woman's body and mind. Contraception lets a couple decide when to have a child, and each method works by stopping the sperm and egg from meeting or the egg from being released.",
      definition:
        "- **Mechanical barrier:** a **condom** on the penis, or a similar covering in the vagina, stops sperms reaching the egg. A condom also helps, to some extent, to prevent the spread of sexually transmitted infections.\n" +
        "- **Hormonal pills**, taken orally, change the hormonal balance so that eggs are not released. They can have side effects.\n" +
        "- **Loop or copper-T**, placed in the uterus, prevent pregnancy; they may irritate the uterus.\n" +
        "- **Surgical methods:** blocking the **vas deferens** in the male or the **fallopian tube** in the female.\n" +
        "- **Sexually transmitted diseases:** bacterial (**gonorrhoea, syphilis**) and viral (**warts, HIV-AIDS**).\n" +
        "- Sex-selective abortion of female foetuses is illegal; the female-male sex ratio must be maintained for a healthy society.",
      table: {
        columns: ["Method", "How it works", "Example"],
        rows: [
          { cells: ["Mechanical barrier", "Sperms cannot reach the egg", "Condom"] },
          { cells: ["Hormonal", "Eggs are not released", "Oral pills"] },
          { cells: ["Device in the uterus", "Prevents pregnancy", "Loop, copper-T"] },
          { cells: ["Surgical", "Blocks the tube that carries sperm or egg", "Blocking the vas deferens or fallopian tube"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the contraceptive method that also gives some protection against sexually transmitted diseases.", answer: "The condom" },
        { prompt: "Name two sexually transmitted diseases caused by bacteria.", answer: "Gonorrhoea and syphilis" },
        { prompt: "Which tube is blocked by surgery in the male?", answer: "The vas deferens" },
      ],
      pyqExampleId: "94f164f2-bce4-4a5a-b567-e09dcc056747",
      traps: [
        {
          title: "Copper-T against infection",
          body: "A copper-T prevents pregnancy but gives no protection from sexually transmitted diseases. Only a barrier such as a condom helps with that.",
        },
        {
          title: "Two methods from one group",
          body: "\"List two methods\" is safest with two different kinds, for example a condom (barrier) and oral pills (hormonal), each with a word on how it works.",
        },
      ],
    },
  ],
};
