import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_RH_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population Explosion and Birth Control",
  title: "Population Explosion and Birth Control",
  oneLineDefinition:
    "Why India's population grew so fast, what makes a contraceptive ideal, and the natural, barrier, IUD, hormonal and surgical methods of birth control with how each one prevents conception.",
  whyItMatters:
    "8 questions, the most in this chapter, every year from 2024 to 2026. Five are one-mark MCQs (a reason for the population explosion, a method with no medicine or device, the device that also stops STIs, tubectomy, and implants), and three are three-mark answers: how IUDs act in 2025 and again in 2026, and the natural methods in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabrh-growth-ideal",
      name: "Population growth and the ideal contraceptive",
      intuition:
        "Better health care meant fewer mothers and babies died and people lived longer, while births did not fall as fast. So the population shot up. The fix is smaller families, which needs contraceptives that people trust and can use easily.",
      definition:
        "- World population: about **2 billion in 1900**, about **6 billion by 2000**, **7.2 billion in 2011**. India: about **350 million at independence**, close to a billion by 2000, and past **1.2 billion in May 2011**.\n" +
        "- Probable reasons: a rapid **decline** in the **death rate, maternal mortality rate (MMR) and infant mortality rate (IMR)**, and an **increase in the number of people in the reproducible age**.\n" +
        "- The 2011 census put the growth rate at less than 2 per cent (20 per 1000 per year), still a rate at which the population can rise rapidly.\n" +
        "- Measures: motivating smaller families with contraceptives (\"Hum Do Hamare Do\", the one child norm), raising the marriageable age to **18 years for females** and **21 years for males**, and incentives to couples with small families.\n" +
        "- An **ideal contraceptive** is user-friendly, easily available, effective and **reversible**, with no or least side-effects, and does not interfere with the sexual drive, desire or the sexual act.\n" +
        "- The methods: **natural (traditional), barrier, IUDs, oral contraceptives, injectables, implants and surgical methods**.",
      table: {
        columns: ["Point", "What NCERT says"],
        rows: [
          {
            cells: ["Reasons for the explosion", "Fall in death rate, MMR and IMR; more people in the reproducible age"],
            pyqExampleId: "71131ce8-f666-45f6-a8d8-1f8c9f79f45a",
          },
          { cells: ["Marriageable age", "18 years for females, 21 years for males"] },
          { cells: ["Ideal contraceptive", "User-friendly, easily available, effective, reversible, least side-effects"] },
          { cells: ["Possible ill-effects", "Nausea, abdominal pain, breakthrough bleeding, irregular menstrual bleeding, even breast cancer"] },
        ],
      },
      selfCheckExample: {
        prompt: "Over ten years a district's infant mortality rate falls sharply, while the number of babies born each year stays the same. Will its population now grow faster or slower? Give the reason.",
        steps: [
          "A fall in IMR means more of the babies born survive.",
          "More survivors later add to the number of people in the reproducible age, which NCERT names as a reason for rapid growth.",
        ],
        answer: "Faster: fewer infants die, so more people survive into the reproducible age",
      },
      practiceSet: [
        { prompt: "What was India's population at the time of independence, roughly?", answer: "About 350 million" },
        { prompt: "What is the legal marriageable age for males in India?", answer: "21 years" },
        { prompt: "Which feature of an ideal contraceptive do surgical methods lack?", answer: "Reversibility: their reversibility is very poor" },
      ],
      pyqExampleId: "71131ce8-f666-45f6-a8d8-1f8c9f79f45a",
      traps: [
        {
          title: "Rates fell, they did not rise",
          body: "The population exploded because the death rate, MMR and IMR came DOWN. An option saying any of them rose describes something that would slow growth, so it is the wrong pick.",
        },
        {
          title: "Contraceptives are not a health need",
          body: "NCERT says contraceptives are not regular requirements for reproductive health: they act against a natural event, conception. Use them on medical advice.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabrh-no-device",
      name: "Natural and barrier methods",
      intuition:
        "Natural methods use nothing at all: the couple avoids the days, or the moment, when sperm could reach an ovum. Barrier methods put a thin wall of rubber between them. Natural methods cause almost no side-effects but fail often; a condom alone also guards against infections.",
      definition:
        "- Natural methods work on **avoiding the chances of ovum and sperms meeting**. No medicine or device is used, so side-effects are almost nil, but **chances of failure are high**.\n" +
        "- **Periodic abstinence**: no coitus from **day 10 to day 17** of the menstrual cycle, when ovulation could be expected. This is the **fertile period**.\n" +
        "- **Withdrawal (coitus interruptus)**: the male withdraws the penis from the vagina just before ejaculation, so insemination is avoided.\n" +
        "- **Lactational amenorrhoea**: ovulation and the cycle do not occur during **intense lactation** after parturition, as long as the mother breast-feeds fully. It works only up to a maximum of **six months** after parturition.\n" +
        "- **Condoms**: thin rubber or latex sheaths covering the penis, or the vagina and cervix, just before coitus, so semen does not enter the female tract. **Nirodh** is a popular male brand. They also protect from **STIs and AIDS**, are **disposable** and can be self-inserted.\n" +
        "- **Diaphragms, cervical caps and vaults**: rubber barriers that **cover the cervix** and block the entry of sperms. They are **reusable**, and **spermicidal creams, jellies and foams** are used with them.",
      table: {
        columns: ["Method", "How it prevents conception", "Medicine or device?"],
        rows: [
          { cells: ["Periodic abstinence", "No coitus in the fertile period, day 10 to day 17", "None"] },
          {
            cells: ["Withdrawal (coitus interruptus)", "Penis withdrawn just before ejaculation", "None"],
            pyqExampleId: "dc5ad502-7445-4bbb-a2b4-222edee1f2f4",
          },
          { cells: ["Lactational amenorrhoea", "No ovulation during intense lactation, up to six months", "None"] },
          {
            cells: ["Condom", "Sheath keeps semen out of the female tract; also stops STIs", "Barrier device, disposable"],
            pyqExampleId: "1d5b0673-15bb-4a2c-94e8-d6c62b9e2f74",
          },
          { cells: ["Diaphragm, cervical cap, vault", "Cover the cervix and block sperms", "Barrier device, reusable"] },
        ],
      },
      selfCheckExample: {
        prompt: "Four months after delivery, a mother starts giving her baby bottle feeds along with the breast. Can she still rely on lactational amenorrhoea? Explain.",
        steps: [
          "The method works because ovulation does not occur during intense lactation, that is, while the mother breast-feeds the child fully.",
          "Once feeding is no longer full, intense lactation ends, even though she is within six months.",
        ],
        answer: "No: it works only while she breast-feeds fully (and at most six months after parturition)",
      },
      practiceSet: [
        { prompt: "Why are days 10 to 17 of the menstrual cycle called the fertile period?", answer: "Ovulation could be expected then, so the chances of fertilisation are very high" },
        { prompt: "Name a popular brand of condom for males.", answer: "Nirodh" },
        { prompt: "What is used along with diaphragms and cervical caps to raise their efficiency?", answer: "Spermicidal creams, jellies and foams" },
      ],
      pyqExampleId: "3a1a5a60-20ab-4b91-9a96-c94dd5b05781",
      traps: [
        {
          title: "Saheli is a pill, not a natural method",
          body: "When an MCQ asks for a method with no medicine or device, Saheli, condoms and caps are all out. Saheli is an oral pill; condoms and caps are devices. Only the natural methods qualify.",
        },
        {
          title: "Only the condom guards against STIs",
          body: "IUDs, pills, Saheli and implants prevent conception but give no protection from STIs. The condom does both.",
        },
        {
          title: "Name all three natural methods",
          body: "A three-mark answer wants periodic abstinence, withdrawal and lactational amenorrhoea, each with its key fact (day 10 to 17; just before ejaculation; up to six months).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabrh-iud-action",
      name: "Intra uterine devices (IUDs) and how they act",
      intuition:
        "An IUD is a small device that sits inside the uterus. Its mere presence makes the uterus engulf sperms. Copper ones also release ions that weaken sperms. Hormone ones also make the uterus unfit to receive an embryo and the cervix hostile to sperms.",
      definition:
        "- IUDs are inserted by **doctors or expert nurses** in the **uterus through the vagina**.\n" +
        "- Kinds: **non-medicated** (Lippes loop), **copper releasing** (CuT, Cu7, Multiload 375) and **hormone releasing** (Progestasert, LNG-20).\n" +
        "- Action 1: IUDs **increase phagocytosis of sperms** within the uterus.\n" +
        "- Action 2: the **Cu ions** released **suppress sperm motility and the fertilising capacity** of sperms.\n" +
        "- Action 3: hormone releasing IUDs, in addition, make the **uterus unsuitable for implantation** and the **cervix hostile to the sperms**.\n" +
        "- IUDs are ideal for females who want to **delay pregnancy and/or space children**, and are one of the most widely accepted methods of contraception in India.",
      table: {
        columns: ["Kind of IUD", "Examples", "How it acts"],
        rows: [
          { cells: ["Non-medicated", "Lippes loop", "Increases phagocytosis of sperms in the uterus"] },
          { cells: ["Copper releasing", "CuT, Cu7, Multiload 375", "Cu ions suppress sperm motility and fertilising capacity"] },
          {
            cells: ["Hormone releasing", "Progestasert, LNG-20", "Uterus unsuitable for implantation; cervix hostile to sperms"],
            noteAmber: "Asked as a three-mark answer in 2025 and 2026: give all three actions, each with its kind of IUD.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A woman wants an IUD that will also make her cervix hostile to sperms. Which kind should she be given? Name one example.",
        steps: [
          "Making the cervix hostile to sperms is an extra action of hormone releasing IUDs only.",
          "NCERT's hormone releasing IUDs are Progestasert and LNG-20.",
        ],
        answer: "A hormone releasing IUD, such as Progestasert or LNG-20",
      },
      practiceSet: [
        { prompt: "Name one non-medicated IUD.", answer: "Lippes loop" },
        { prompt: "Through which route is an IUD placed, and where does it sit?", answer: "Through the vagina, into the uterus" },
        { prompt: "For which women are IUDs ideal?", answer: "Those who want to delay pregnancy and/or space children" },
      ],
      pyqExampleId: "c58f4e76-60bb-42f8-aaab-278df1b26924",
      traps: [
        {
          title: "LNG-20 is a hormone IUD",
          body: "LNG-20 and Progestasert release hormones. CuT, Cu7 and Multiload 375 release copper. Mixing the two lists is a common one-mark slip.",
        },
        {
          title: "Copper weakens sperms, hormones change the uterus",
          body: "Cu ions suppress sperm motility and fertilising capacity. Making the uterus unsuitable for implantation and the cervix hostile is the hormone IUD's work.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabrh-hormone-surgery",
      name: "Pills, injectables, implants and sterilisation",
      intuition:
        "Hormonal methods give small doses of progestogens, alone or with estrogen, so no ovum is released and sperms struggle to get in. Pills do this day by day; injections and implants do the same for much longer. Sterilisation instead cuts or ties the tube the gametes travel in, for couples who want no more children.",
      definition:
        "- **Oral pills**: small doses of **progestogens** or **progestogen-estrogen combinations**, taken **daily for 21 days**, starting preferably within the **first five days** of the cycle, then a **gap of 7 days** (menstruation occurs), then repeated.\n" +
        "- Pills **inhibit ovulation and implantation** and **alter the quality of cervical mucus** to prevent or retard entry of sperms.\n" +
        "- **Saheli**: a **non-steroidal**, **once a week** pill with very few side-effects and high contraceptive value, developed at **CDRI, Lucknow**.\n" +
        "- **Injections and implants** under the skin: progestogens alone or with estrogen; the **same mode of action as pills**, but **much longer effective periods**.\n" +
        "- **Emergency contraception**: progestogens, progestogen-estrogen combinations or IUDs **within 72 hours of coitus**, after rape or casual unprotected intercourse.\n" +
        "- **Sterilisation** is a **terminal method**: it **blocks gamete transport**. **Vasectomy** (male): a small part of the **vas deferens** is removed or tied up through a small incision on the **scrotum**. **Tubectomy** (female): a small part of the **fallopian tube** is removed or tied up through a small incision in the **abdomen** or through the **vagina**.\n" +
        "- Surgical methods are **highly effective** but their **reversibility is very poor**.",
      table: {
        columns: ["Method", "Key fact"],
        rows: [
          { cells: ["Oral pills", "Daily for 21 days, then a 7-day gap; inhibit ovulation and implantation"] },
          { cells: ["Saheli", "Non-steroidal, once a week, CDRI Lucknow"] },
          {
            cells: ["Injections and implants", "Same action as pills; much longer effective period"],
            pyqExampleId: "036d320c-5a82-4ea2-8aa6-57983e7424e0",
          },
          {
            cells: ["Tubectomy", "Part of the fallopian tube removed or tied (female)"],
            pyqExampleId: "58df79d9-d795-4f7a-9c2a-e622dbf74972",
          },
          { cells: ["Vasectomy", "Part of the vas deferens removed or tied (male)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Years after a vasectomy, a man's testes still make sperms, yet his wife does not conceive. Explain why.",
        steps: [
          "In vasectomy a small part of the vas deferens is removed or tied up.",
          "Sterilisation blocks gamete transport, so the sperms cannot travel out in the semen to reach an ovum.",
        ],
        answer: "The cut or tied vas deferens blocks the transport of sperms, so they never reach an ovum",
      },
      practiceSet: [
        { prompt: "Where was Saheli developed?", answer: "At the Central Drug Research Institute (CDRI), Lucknow" },
        { prompt: "Within how many hours of coitus must an emergency contraceptive be used?", answer: "72 hours" },
        { prompt: "Through which incision is vasectomy done?", answer: "A small incision on the scrotum" },
      ],
      pyqExampleId: "036d320c-5a82-4ea2-8aa6-57983e7424e0",
      traps: [
        {
          title: "Tubectomy is female, vasectomy is male",
          body: "Tubectomy works on the fallopian tube; vasectomy on the vas deferens. An option pairing the fallopian tube with vasectomy, or the cervix with either, is wrong.",
        },
        {
          title: "Sterilisation stops transport, not production",
          body: "After surgery the testes still make sperms and the ovaries still release ova. The method blocks gamete transport.",
        },
        {
          title: "Saheli is weekly and non-steroidal",
          body: "Ordinary pills are hormonal and taken daily for 21 days. Saheli is non-steroidal and taken once a week.",
        },
      ],
    },
  ],
};
