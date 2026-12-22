import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_RH_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population Explosion and Birth Control",
  title: "Population Explosion and Birth Control",
  oneLineDefinition:
    "How fast the population of India and the world grew and why, what makes a contraceptive ideal, the seven groups of birth control methods, and the IUDs and pills Bihar Board names most.",
  whyItMatters:
    "6 questions, the most in this chapter: four from 2024 and one each from 2025 and 2026. Bihar Board asks one-mark MCQs on the 2001 census growth rate, the word demography, the hormone IUD and the non-steroidal pill, a 2-mark answer on how pills work (2024) and a short note on IUDs inside a 5-mark question (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbrh-growth",
      name: "Population growth, demography and the ideal contraceptive",
      intuition:
        "Fewer people now die young: mothers survive childbirth, babies survive infancy, and adults live longer. Births did not fall as fast, so the numbers climbed. The cure the book offers is smaller families, which means contraceptives that couples trust and can stop using when they want a child.",
      definition:
        "- **Demography** is the scientific study of human populations: their size, density, birth and death rates, age structure and growth.\n" +
        "- The **world** had about **2 billion** people in 1900, about **6 billion** by 2000 and **7.2 billion** in 2011.\n" +
        "- **India** had about **350 million** people at independence, came close to **a billion** by 2000 and passed **1.2 billion in May 2011**.\n" +
        "- Growth rate: the **2001 census** put it at about **1.7 per cent** (17 per 1000 per year), which board MCQs round to about 2 per cent. The present NCERT book quotes the **2011 census**: **less than 2 per cent** (20 per 1000 per year).\n" +
        "- Probable reasons: a fast fall in the **death rate**, the **maternal mortality rate (MMR)** and the **infant mortality rate (IMR)**, and more people of **reproducible age**.\n" +
        "- Steps taken: smaller families with contraceptives (**Hum Do Hamare Do**, and a **one child norm** among many young urban couples), the legal marriageable age raised to **18 years for females** and **21 years for males**, and incentives for couples with small families. The **RCH programme** lowered the growth rate only marginally.\n" +
        "- An **ideal contraceptive** is user-friendly, easily available, effective and **reversible**, has no or least side-effects, and does not interfere with sexual drive, desire or the sexual act.\n" +
        "- The methods form seven groups: **natural or traditional, barrier, IUDs, oral pills, injectables, implants and surgical**.\n" +
        "- **Natural**: periodic abstinence (no coitus from **day 10 to 17**, the fertile period), withdrawal (coitus interruptus) and lactational amenorrhea (works only up to **six months** after parturition). **Barrier**: condoms (Nirodh for males), diaphragms, cervical caps and vaults. **Surgical**: vasectomy and tubectomy, a terminal method that is highly effective but poorly reversible.",
      table: {
        columns: ["Number to remember", "Value"],
        rows: [
          { cells: ["India's population at independence", "About 350 million"] },
          { cells: ["India's population in May 2011", "More than 1.2 billion"] },
          { cells: ["Growth rate, 2001 census", "About 1.7 per cent (17 per 1000 per year)"] },
          { cells: ["Growth rate, 2011 census", "Less than 2 per cent (20 per 1000 per year)"] },
          { cells: ["Legal marriageable age", "18 years for females, 21 years for males"] },
          { cells: ["Fertile period avoided in periodic abstinence", "Day 10 to day 17 of the cycle"] },
          { cells: ["Lactational amenorrhea works for", "At most six months after parturition"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A couple wants a method they can drop the moment they decide to have a baby. Which property of an ideal contraceptive are they asking for, and does vasectomy have it?",
        steps: [
          "Being able to stop the method and conceive again is reversibility, one of the features of an ideal contraceptive.",
          "Vasectomy is a terminal method: highly effective, but its reversibility is very poor.",
        ],
        answer: "Reversibility; vasectomy does not have it, so it does not suit this couple",
      },
      practiceSet: [
        { prompt: "Roughly how many people lived in India at independence?", answer: "About 350 million" },
        {
          prompt: "Apart from contraceptives, name two steps India took to slow population growth.",
          answer: "Raising the marriageable age (18 years for females, 21 for males) and incentives for couples with small families",
        },
        {
          prompt: "Which days of the menstrual cycle does a couple avoid in periodic abstinence, and why?",
          answer: "Day 10 to day 17, the fertile period, when ovulation is expected and fertilisation is most likely",
        },
      ],
      pyqExampleId: "7c5baaf5-d04d-46a6-808f-04c1a1f2f813",
      traps: [
        {
          title: "Check which census the question names",
          body: "The 2001 census gave a growth rate of about 1.7 per cent, so the option 'approximately 2%' is right for it. The 2011 figure in the present book is 'less than 2 per cent'. Do not pick 3 per cent or more for either.",
        },
        {
          title: "Marriage ages: 18 and 21, female first",
          body: "The legal marriageable age is 18 years for a female and 21 years for a male. Swapping them is a common one-mark slip.",
        },
        {
          title: "Falling deaths, not rising births",
          body: "The book's reasons for the population explosion are a fall in the death rate, MMR and IMR, and more people of reproducible age. Do not write that the birth rate suddenly rose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbrh-iud",
      name: "Intra uterine devices (IUDs)",
      intuition:
        "An IUD is a small device left inside the uterus. Even the plain kind makes the uterus treat sperms as intruders and eat them up. A copper kind also slows the sperms and spoils their power to fertilise, and a hormone kind goes further: the uterus cannot take an embryo and the cervix keeps sperms out.",
      definition:
        "- IUDs are put into the **uterus through the vagina** by **doctors or expert nurses**.\n" +
        "- **Non-medicated IUD**: **Lippes loop**.\n" +
        "- **Copper releasing IUDs**: **CuT, Cu7, Multiload 375**.\n" +
        "- **Hormone releasing IUDs**: **Progestasert, LNG-20**.\n" +
        "- Every IUD **increases phagocytosis of sperms** inside the uterus. The **Cu ions** from copper IUDs **suppress sperm motility and the fertilising capacity** of sperms.\n" +
        "- A hormone releasing IUD, in addition, makes the **uterus unsuitable for implantation** and the **cervix hostile to sperms**.\n" +
        "- IUDs are the ideal contraceptive for women who want to **delay pregnancy or space children**, and one of the most widely accepted methods in India.",
      table: {
        columns: ["Device", "Kind", "What it adds to phagocytosis"],
        rows: [
          { cells: ["Lippes loop", "Non-medicated", "Nothing more: phagocytosis of sperms alone"] },
          { cells: ["CuT and Cu7", "Copper releasing", "Cu ions cut sperm motility and fertilising capacity"] },
          { cells: ["Multiload 375", "Copper releasing", "Cu ions cut sperm motility and fertilising capacity"] },
          { cells: ["Progestasert", "Hormone releasing", "Uterus unfit for implantation, cervix hostile to sperms"] },
          { cells: ["LNG-20", "Hormone releasing", "Uterus unfit for implantation, cervix hostile to sperms"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A doctor fits a device that releases a hormone inside the uterus. Name two effects it has that a Lippes loop does not have.",
        steps: [
          "A Lippes loop is non-medicated: it only increases phagocytosis of sperms in the uterus.",
          "A hormone releasing IUD also makes the uterus unsuitable for implantation and the cervix hostile to sperms.",
        ],
        answer: "It makes the uterus unsuitable for implantation and the cervix hostile to sperms",
      },
      practiceSet: [
        { prompt: "Name the non-medicated IUD.", answer: "Lippes loop" },
        { prompt: "What do the copper ions released by a CuT do to sperms?", answer: "They suppress sperm motility and the fertilising capacity of sperms" },
        { prompt: "For which women does NCERT call IUDs the ideal contraceptive?", answer: "Women who want to delay pregnancy or space children" },
      ],
      pyqExampleId: "d4d957f8-7304-4cd3-baac-e322b111f97d",
      traps: [
        {
          title: "Copper acts on sperms, not on the ovum",
          body: "Cu ions suppress the motility and fertilising capacity of sperms. They do not destroy the ovum or stop ovulation; stopping ovulation is what pills do.",
        },
        {
          title: "A short note on IUDs has four parts",
          body: "Bihar Board's 2026 paper set a note on IUDs inside a 5-mark 'any two' question. Write who inserts them and where, the three kinds with an example each, how each acts, and who should use them. A neat labelled sketch of a Copper T adds credit when a diagram is asked.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbrh-pills",
      name: "Oral pills, Saheli, injectables and implants",
      intuition:
        "Pills give a woman small doses of the same kind of hormones her body uses to run the cycle. Taken on a fixed plan, they keep the egg from being released, keep an embryo from settling, and thicken the mucus at the cervix. Saheli is the odd one out: it is not a steroid and is taken once a week.",
      definition:
        "- Oral pills hold small doses of **progestogens** alone or **progestogen-estrogen combinations**.\n" +
        "- One tablet a day for **21 days** makes a course, best begun within the **first five days** of the cycle. Then comes a **7-day break**, in which menstruation occurs, and the next course follows the same plan for as long as she wants no pregnancy.\n" +
        "- They work in three ways: they **inhibit ovulation**, **inhibit implantation**, and **change the cervical mucus** so that sperms cannot enter or are slowed.\n" +
        "- Pills are very effective, have lesser side-effects and are well accepted by women.\n" +
        "- **Saheli**, developed at the **Central Drug Research Institute (CDRI), Lucknow**, is a **non-steroidal**, **once a week** pill with very few side-effects and high contraceptive value.\n" +
        "- **Injections** and **implants** under the skin hold progestogens alone or with estrogen. They act like pills, but each dose works for **much longer**.\n" +
        "- **Emergency contraception**: progestogens, progestogen-estrogen combinations or IUDs used **within 72 hours of coitus** (rape or casual unprotected intercourse).",
      table: {
        columns: ["Point", "Ordinary pill", "Saheli"],
        rows: [
          { cells: ["What it contains", "Progestogens, alone or with estrogen", "A non-steroidal preparation"] },
          { cells: ["How often it is taken", "Daily for 21 days, then a 7-day gap", "Once a week"] },
          { cells: ["Side-effects", "Lesser side-effects", "Very few side-effects"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A woman starts her course of daily pills on day 3 of her cycle. On which day of the cycle does she take the last tablet of the course, and how long is the break that follows?",
        steps: [
          "The course is one tablet a day for 21 days, so the last one is taken 20 days after the first.",
          "Day 3 plus 20 gives day 23.",
          "A gap of 7 days follows, during which menstruation occurs.",
        ],
        answer: "Day 23; then a break of 7 days before the next course",
      },
      practiceSet: [
        { prompt: "Which institute developed Saheli, and where is it?", answer: "The Central Drug Research Institute (CDRI), in Lucknow" },
        { prompt: "Within how many hours of coitus must emergency contraception be used?", answer: "Within 72 hours" },
        { prompt: "How do contraceptive implants differ from pills?", answer: "They act in the same way, but their effective period is much longer" },
      ],
      pyqExampleId: "5f92486d-6c81-4221-adce-accf309beb7e",
      traps: [
        {
          title: "Saheli is the pill, the others are IUDs",
          body: "When an MCQ asks for the non-steroidal pill, the answer is Saheli. LNG-20 and Progestasert are hormone releasing IUDs and Lippes loop is a non-medicated IUD, though they appear in the options beside it.",
        },
        {
          title: "Name all three actions of the pill",
          body: "A 2-mark answer on how pills work needs all three: they inhibit ovulation, inhibit implantation, and alter the cervical mucus. Writing 'they kill sperms' earns nothing.",
        },
        {
          title: "Saheli is weekly and non-steroidal",
          body: "Do not describe Saheli as a daily hormone pill. It is a once a week pill with a non-steroidal preparation.",
        },
      ],
    },
  ],
};
