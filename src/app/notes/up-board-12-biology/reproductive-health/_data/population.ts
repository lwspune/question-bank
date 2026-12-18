import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_RH_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population Explosion and Birth Control",
  title: "Population Explosion and Birth Control",
  oneLineDefinition:
    "Why the population grew so fast, the features of an ideal contraceptive, and the natural, barrier, IUD, hormonal and surgical methods of birth control with how each one works.",
  whyItMatters:
    "10 UP Board questions, the most in this chapter, four of them in 2026. Population explosion and its control is an essay question in 2023 and 2025, and short notes on family planning, IUDs, sterilisation and birth control fill the rest.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbrh-methods",
      name: "Population growth and the ideal contraceptive",
      intuition:
        "Better health care made people live longer and fewer babies die, so the population shot up. The answer is smaller families, and that needs contraceptives people can trust. A good contraceptive works, is easy to get and use, can be stopped when a couple wants a child, and causes little harm.",
      definition:
        "- The world population was about **2 billion in 1900**, about **6 billion by 2000** and **7.2 billion in 2011**. India's crossed **1.2 billion in May 2011**.\n" +
        "- Probable reasons: a rapid decline in the **death rate, maternal mortality rate (MMR) and infant mortality rate (IMR)**, and an increase in the number of people in the reproducible age.\n" +
        "- Measures: motivating smaller families with contraceptives (\"Hum Do Hamare Do\"), raising the marriageable age of females to **18 years** and of males to **21 years**, and incentives to couples with small families.\n" +
        "- An **ideal contraceptive** is user-friendly, easily available, effective and **reversible**, with no or least side-effects, and does not interfere with the sexual drive, desire or the sexual act.\n" +
        "- The methods fall into: **natural/traditional, barrier, IUDs, oral contraceptives, injectables, implants and surgical methods**.\n" +
        "- Examples: barriers (condoms, diaphragms), IUDs (CuT, LNG-20), oral pills (Saheli), surgical (vasectomy, tubectomy).\n" +
        "- Possible ill-effects include nausea, abdominal pain, breakthrough bleeding, irregular menstrual bleeding and even breast cancer.",
      table: {
        columns: ["Method", "Example", "How it works"],
        rows: [
          { cells: ["Natural", "Periodic abstinence, withdrawal, lactational amenorrhea", "Avoids the ovum and sperm meeting"] },
          { cells: ["Barrier", "Condom, diaphragm, cervical cap, vault", "Physically stops sperm reaching the ovum"] },
          { cells: ["IUD", "Lippes loop, CuT, LNG-20", "Phagocytosis of sperms; Cu ions; hormones"] },
          {
            cells: ["Hormonal", "Pills, Saheli, injections, implants", "Inhibit ovulation and implantation; alter cervical mucus"],
          },
          { cells: ["Surgical", "Vasectomy, tubectomy", "Block gamete transport"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the removal of the testes or ovaries never offered as a contraceptive, even though it would surely prevent pregnancy?",
        steps: [
          "An ideal contraceptive must be reversible and have no or least side-effects.",
          "Removing the gonads is permanent and also removes the sex hormones, so it fails both tests.",
        ],
        answer: "It is irreversible and has serious side-effects, so it fails the test of an ideal contraceptive",
      },
      practiceSet: [
        { prompt: "Give two reasons NCERT names for the population explosion.", answer: "Any two: a rapid decline in the death rate, in MMR, in IMR; an increase in people of reproducible age" },
        { prompt: "What is the legal marriageable age of females in India?", answer: "18 years" },
        { prompt: "Give two features of an ideal contraceptive.", answer: "Any two: user-friendly, easily available, effective, reversible, no or least side-effects" },
      ],
      pyqExampleId: "2535461e-3379-41a7-a3cc-f00e4a548a8b",
      traps: [
        {
          title: "Reversible is part of ideal",
          body: "An ideal contraceptive must be reversible. That is why surgical methods, though highly effective, are called terminal methods and are not ideal.",
        },
        {
          title: "Contraceptives are not a regular need",
          body: "NCERT says contraceptives are not regular requirements for reproductive health: they work against a natural event, conception. Do not write that they improve reproductive health by themselves.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbrh-natural",
      name: "Natural and barrier methods",
      intuition:
        "Natural methods use no device or medicine: the couple simply avoids the times or ways in which sperm can reach an egg. Barrier methods put a physical wall between the sperm and the egg. Natural methods have almost no side-effects but fail often; condoms also protect against infections.",
      definition:
        "- **Periodic abstinence**: the couple avoids coitus from **day 10 to 17** of the menstrual cycle, when ovulation is expected. This is the **fertile period**.\n" +
        "- **Withdrawal (coitus interruptus)**: the male withdraws the penis from the vagina just before ejaculation.\n" +
        "- **Lactational amenorrhea**: ovulation and the cycle do not occur during intense lactation after parturition. It is effective only up to a maximum of **six months** after parturition. Natural methods have almost no side-effects, but high chances of failure.\n" +
        "- **Condoms** are barriers of thin rubber or latex that cover the penis in the male, or the vagina and cervix in the female, so semen does not enter the female tract. **Nirodh** is a popular brand for males. Condoms also protect against **STIs and AIDS**; they are disposable and self-inserted.\n" +
        "- **Diaphragms, cervical caps and vaults** are rubber barriers that cover the cervix during coitus. They are **reusable**. **Spermicidal creams, jellies and foams** are used with them to raise their efficiency.",
      table: {
        columns: ["Method", "Key fact"],
        rows: [
          {
            cells: ["Periodic abstinence", "Avoid coitus in the fertile period of the cycle"],
          },
          {
            cells: ["Lactational amenorrhea", "No ovulation during intense lactation; works up to six months"],
          },
          {
            cells: ["Condom (Nirodh)", "Physical barrier; also protects from STIs and AIDS"],
          },
          { cells: ["Diaphragm, cervical cap, vault", "Cover the cervix; reusable; used with spermicides"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mother has been fully breastfeeding her baby for eight months and assumes she cannot conceive. Why is she wrong to rely on this?",
        steps: [
          "Lactational amenorrhea works because ovulation does not occur during intense lactation.",
          "NCERT says it is effective only up to a maximum of six months after parturition.",
        ],
        answer: "The method is reliable only up to six months after parturition, and she is past that",
      },
      practiceSet: [
        { prompt: "Why is the middle of the cycle called the fertile period?", answer: "Ovulation is expected then, so the chances of fertilisation are very high" },
        { prompt: "What is used with diaphragms to increase their efficiency?", answer: "Spermicidal creams, jellies and foams" },
        { prompt: "Which barrier method also protects against STIs?", answer: "The condom" },
      ],
      pyqExampleId: "3b87c691-0dd7-4f12-b6cb-0593efb9f606",
      traps: [
        {
          title: "A condom is a physical barrier",
          body: "Condoms block the semen physically. The chemical help comes from spermicides used with diaphragms and caps.",
        },
        {
          title: "Condoms are disposable, diaphragms are reusable",
          body: "Both male and female condoms are used once. Diaphragms, cervical caps and vaults are reused.",
        },
        {
          title: "Natural does not mean reliable",
          body: "Natural methods have almost no side-effects, but their chances of failure are high. Write both halves when asked to evaluate them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbrh-iud",
      name: "Intra uterine devices (IUDs)",
      intuition:
        "An IUD sits inside the uterus. The plain kind makes the uterus attack sperms. The copper kind releases copper ions that slow sperms down and stop them fertilising. The hormone kind also makes the uterus unfit for implantation and the cervix hostile to sperms.",
      definition:
        "- IUDs are inserted by doctors or expert nurses in the **uterus through the vagina**.\n" +
        "- **Non-medicated IUDs**: e.g. **Lippes loop**.\n" +
        "- **Copper releasing IUDs**: **CuT, Cu7, Multiload 375**.\n" +
        "- **Hormone releasing IUDs**: **Progestasert, LNG-20**.\n" +
        "- IUDs **increase phagocytosis of sperms** within the uterus, and the **Cu ions** released **suppress sperm motility and the fertilising capacity** of sperms.\n" +
        "- Hormone releasing IUDs in addition make the **uterus unsuitable for implantation** and the **cervix hostile to the sperms**.\n" +
        "- IUDs are ideal for females who want to **delay pregnancy and/or space children**, and are one of the most widely accepted methods of contraception in India.",
      table: {
        columns: ["Kind", "Examples", "Extra action"],
        rows: [
          { cells: ["Non-medicated", "Lippes loop", "Phagocytosis of sperms in the uterus"] },
          {
            cells: ["Copper releasing", "CuT, Cu7, Multiload 375", "Cu ions suppress sperm motility and fertilising capacity"],
          },
          {
            cells: ["Hormone releasing", "Progestasert, LNG-20", "Uterus unsuitable for implantation; cervix hostile to sperms"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A woman wants to space her next child by a few years. Which kind of method suits her, and why?",
        steps: [
          "NCERT calls IUDs ideal for females who want to delay pregnancy or space children.",
          "They are reversible: the device can be removed when she wants a child.",
        ],
        answer: "An IUD, since it is ideal for delaying pregnancy and spacing children",
      },
      practiceSet: [
        { prompt: "Who inserts an IUD, and by which route?", answer: "A doctor or an expert nurse, through the vagina into the uterus" },
        { prompt: "What do IUDs increase inside the uterus?", answer: "Phagocytosis of sperms" },
        { prompt: "What do the Cu ions from an IUD do?", answer: "Suppress sperm motility and the fertilising capacity of sperms" },
      ],
      pyqExampleId: "9161c83a-b25e-456c-ba8c-7dec296623de",
      traps: [
        {
          title: "LNG-20 is not a copper IUD",
          body: "LNG-20 and Progestasert release hormones. The copper ones are CuT, Cu7 and Multiload 375.",
        },
        {
          title: "Hostile cervix is the hormone IUD's action",
          body: "Making the uterus unsuitable for implantation and the cervix hostile to sperms are the extra actions of hormone releasing IUDs, not of copper ones.",
        },
        {
          title: "IUDs go in the uterus",
          body: "An IUD is placed in the uterus through the vagina. Diaphragms and caps are the devices that sit over the cervix.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbrh-pills",
      name: "Pills, injectables and implants",
      intuition:
        "Hormonal contraceptives give small doses of progestogens, alone or with estrogen. They stop the egg being released, stop implantation, and thicken the cervical mucus so sperms cannot get in. Pills are taken by mouth; injections and implants do the same job for much longer.",
      definition:
        "- **Oral pills** contain small doses of **progestogens** or **progestogen-estrogen combinations**.\n" +
        "- They are taken **daily for 21 days**, starting preferably within the **first five days** of the menstrual cycle. After a **gap of 7 days** (when menstruation occurs) the same pattern is repeated.\n" +
        "- They **inhibit ovulation and implantation** and **alter the quality of cervical mucus** to prevent or retard the entry of sperms.\n" +
        "- **Saheli**, the new oral pill for females, contains a **non-steroidal** preparation. It is a **once a week** pill with very few side-effects and high contraceptive value, developed at **CDRI, Lucknow**.\n" +
        "- **Injections and implants** under the skin contain progestogens alone or with estrogen. Their mode of action is similar to pills, but their **effective periods are much longer**.\n" +
        "- **Emergency contraception**: progestogens, progestogen-estrogen combinations or IUDs given **within 72 hours of coitus**.",
      table: {
        columns: ["Item", "Key fact"],
        rows: [
          {
            cells: ["Pill schedule", "Daily for 21 days from early in the cycle, a 7-day gap, then repeat"],
          },
          {
            cells: ["Saheli", "Non-steroidal; once a week; CDRI Lucknow"],
          },
          {
            cells: ["Implants and injections", "Same action as pills, much longer effective period"],
          },
          { cells: ["Emergency contraception", "Within 72 hours of coitus"] },
        ],
      },
      selfCheckExample: {
        prompt: "A woman wants hormonal protection but keeps forgetting a daily tablet. Which hormonal option suits her better, and why?",
        steps: [
          "Injections and implants under the skin carry the same hormones as pills and act the same way.",
          "Their effective periods are much longer, so nothing has to be taken each day.",
        ],
        answer: "An injection or an implant: the same action as pills, with a much longer effective period",
      },
      practiceSet: [
        { prompt: "How often is Saheli taken?", answer: "Once a week" },
        { prompt: "Name the two hormone groups in contraceptive pills.", answer: "Progestogens and estrogens" },
        { prompt: "Within how many hours must emergency contraception be used?", answer: "72 hours of coitus" },
      ],
      pyqExampleId: "43d56b46-6d16-4b51-b9f0-0875f299d362",
      traps: [
        {
          title: "Saheli is non-steroidal",
          body: "Saheli contains a non-steroidal preparation and is taken once a week. Ordinary pills are hormonal and daily.",
        },
        {
          title: "Pills do not cause phagocytosis",
          body: "Increased phagocytosis of sperms is how IUDs act. Pills inhibit ovulation and implantation and alter the cervical mucus.",
        },
        {
          title: "Implants last longer than pills",
          body: "Injections and implants act like pills, but their effective periods are much longer, not shorter.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbrh-surgical",
      name: "Sterilisation: vasectomy and tubectomy",
      intuition:
        "Sterilisation cuts or ties the tube that carries the gametes. The testes and ovaries keep working, but the sperms or the ovum cannot travel on, so they never meet. It works very well but is very hard to undo, so it is for couples who want no more children.",
      definition:
        "- **Surgical methods**, also called **sterilisation**, are a **terminal method** advised to prevent any more pregnancies.\n" +
        "- They **block gamete transport** and so prevent conception.\n" +
        "- **Vasectomy** (male): a small part of the **vas deferens** is removed or tied up through a small incision on the **scrotum**.\n" +
        "- **Tubectomy** (female): a small part of the **fallopian tube** is removed or tied up through a small incision in the **abdomen** or through the **vagina**.\n" +
        "- These techniques are **highly effective** but their **reversibility is very poor**.",
      table: {
        columns: ["Feature", "Vasectomy", "Tubectomy"],
        rows: [
          {
            cells: ["Partner", "Male", "Female"],
          },
          {
            cells: ["Tube cut or tied", "Vas deferens", "Fallopian tube"],
          },
          { cells: ["Incision", "On the scrotum", "In the abdomen or through the vagina"] },
        ],
      },
      selfCheckExample: {
        prompt: "After tubectomy, a woman's ovaries still release ova. How then does the method prevent pregnancy?",
        steps: [
          "Tubectomy removes or ties a part of the fallopian tube.",
          "The ovum cannot travel along the tube to meet sperms, so gamete transport is blocked.",
        ],
        answer: "It blocks the transport of the ovum through the fallopian tube, so it never meets a sperm",
      },
      practiceSet: [
        { prompt: "What is sterilisation in the female called?", answer: "Tubectomy" },
        { prompt: "Why is sterilisation called a terminal method?", answer: "It is meant to prevent any more pregnancies, and its reversibility is very poor" },
      ],
      pyqExampleId: "01b49d21-7999-427f-b9c2-3694447b9d1f",
      traps: [
        {
          title: "Surgery stops transport, not formation",
          body: "Surgical methods prevent gamete transport. The testes still make sperms and the ovaries still release ova.",
        },
        {
          title: "Highly effective, poorly reversible",
          body: "Write both properties. Calling sterilisation easily reversible is wrong.",
        },
      ],
    },
  ],
};
