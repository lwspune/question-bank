import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_RH_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population Explosion and Birth Control",
  title: "Population Explosion and Contraceptive Methods",
  oneLineDefinition:
    "Falling death rates made the population shoot up; contraceptive methods, natural, barrier, IUDs, pills, injectables, implants and surgery, help families stay small.",
  whyItMatters:
    "2 questions: two reasons for the population explosion (2023, a short answer) and the name of the oral contraceptive developed by CDRI Lucknow (2026, a blank).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbrh-explosion",
      name: "Why the population exploded, and the steps taken",
      intuition:
        "Better medicine kept more babies and mothers alive and more people reached the age of having children, but birth rates did not fall as fast.",
      definition:
        "- The world population was about **2 billion in 1900**, about **6 billion by 2000** and **7.2 billion in 2011**.\n" +
        "- India had about **350 million** people at **independence**, came close to **1 billion by 2000** and crossed **1.2 billion in May 2011**.\n" +
        "- **Probable reasons:** a rapid **fall in the death rate**, in the **maternal mortality rate (MMR)** and in the **infant mortality rate (IMR)**, and a **rise in the number of people of reproductive age**.\n" +
        "- The **2011 census** gave a growth rate of **less than 2 per cent**, that is **20 per 1000 per year**, still high enough to cause scarcity of food, shelter and clothing.\n" +
        "- **Steps taken:** smaller families through **contraception** (the slogan **Hum Do Hamare Do**, and a **one child norm** among many young urban couples); the **legal marriage age** raised to **18 for females** and **21 for males**; **incentives** for couples with small families.",
      table: {
        columns: ["Reason or step", "Detail"],
        rows: [
          {
            cells: ["Fall in death rate", "Including maternal (MMR) and infant (IMR) mortality"],
            noteAmber: "Board 2023 asked for two reasons for the population explosion.",
          },
          { cells: ["More people of reproductive age", "More couples able to have children"] },
          { cells: ["Growth rate in 2011", "Less than 2 per cent, 20 per 1000 per year"] },
          { cells: ["Marriage age by law", "18 years for females, 21 for males"] },
          { cells: ["Family size message", "Hum Do Hamare Do; one child norm"] },
        ],
      },
      selfCheckExample: {
        prompt: "A town of 50,000 people grows at 20 per 1000 per year. How many people does it add in one year?",
        steps: [
          "Growth per year = population x rate = 50,000 x 20 / 1000.",
          "50,000 / 1000 = 50, and 50 x 20 = 1,000.",
        ],
        answer: "1,000 people in one year",
      },
      practiceSet: [
        { prompt: "What was India's population at the time of independence, approximately?", answer: "About 350 million" },
        { prompt: "What is the legal minimum marriage age for males in India?", answer: "21 years" },
        { prompt: "Expand IMR.", answer: "Infant mortality rate" },
      ],
      pyqExampleId: "11a2ee54-c905-4c45-9f9d-4708bff675f5",
      traps: [
        {
          title: "Death rate fell, not birth rate rose",
          body: "The main reason is a fall in death, maternal and infant mortality rates, with more people of reproductive age. 'People had more children' is not the reason the book gives.",
        },
        {
          title: "18 for girls, 21 for boys",
          body: "The law raised the marriage age of females to 18 and of males to 21. Swapping the two is a quick slip.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbrh-contraceptives",
      name: "The contraceptive methods",
      intuition:
        "Every method stops one step on the way to pregnancy: the meeting of sperm and egg, the release of the egg, or the settling of the embryo in the uterus.",
      definition:
        "- An **ideal contraceptive** is user-friendly, easily available, effective and **reversible**, with no or few side effects, and does not interfere with sexual desire or the act.\n" +
        "- **Natural methods** keep sperm and ovum apart: **periodic abstinence** from **day 10 to 17** of the cycle (the **fertile period**); **withdrawal (coitus interruptus)**; **lactational amenorrhea**, which works only up to **six months** after delivery while the mother breast-feeds fully.\n" +
        "- **Barriers:** **condoms** for males (**Nirodh**) and females, which also protect against **STIs and AIDS**; **diaphragms, cervical caps and vaults**, reusable, that cover the cervix; spermicidal creams, jellies and foams raise their effect.\n" +
        "- **IUDs**, put in the uterus by a doctor or trained nurse: **non-medicated** (**Lippes loop**), **copper releasing** (**CuT, Cu7, Multiload 375**) and **hormone releasing** (**Progestasert, LNG-20**). They raise **phagocytosis of sperms**; Cu ions cut **sperm motility** and fertilising power; hormone IUDs also make the uterus unfit for implantation and the cervix hostile to sperm. IUDs suit women who want to **delay or space** children.\n" +
        "- **Pills** of progestogen or progestogen with estrogen are taken daily for **21 days**, starting within the **first five days** of the cycle, then a **7-day gap**. They stop **ovulation and implantation** and thicken cervical mucus. **Saheli**, from the **Central Drug Research Institute (CDRI), Lucknow**, is a **non-steroidal**, **once a week** pill.\n" +
        "- **Injectables and implants** under the skin act like pills for longer. Progestogens or IUDs within **72 hours** of coitus work as **emergency contraceptives**.\n" +
        "- **Surgical (sterilisation):** **vasectomy** (part of the vas deferens removed or tied) and **tubectomy** (part of the fallopian tube). Highly effective, **poorly reversible**.",
      table: {
        columns: ["Group", "Examples", "How it prevents pregnancy"],
        rows: [
          { cells: ["Natural", "Periodic abstinence, withdrawal, lactational amenorrhea", "Sperm and ovum do not meet"] },
          { cells: ["Barrier", "Condoms (Nirodh), diaphragm, cervical cap, vault", "Physical block to sperm"] },
          { cells: ["IUD", "Lippes loop; CuT, Cu7, Multiload 375; Progestasert, LNG-20", "Phagocytosis of sperm, low motility, unfit uterus"] },
          {
            cells: ["Oral pill", "Combined pills; Saheli, once a week, non-steroidal", "Stops ovulation and implantation"],
            noteAmber: "Board 2026 asked, as a blank, the name of the pill developed by CDRI Lucknow.",
          },
          { cells: ["Surgical", "Vasectomy, tubectomy", "Blocks gamete transport; poorly reversible"] },
        ],
      },
      selfCheckExample: {
        prompt: "A young mother wants to wait about three years before her second child and does not want to take a tablet every day. Which method suits her best, and how does a copper one work?",
        steps: [
          "IUDs are the ideal choice for women who want to delay or space children, and nothing has to be taken daily.",
          "A copper IUD such as CuT releases copper ions in the uterus.",
          "The ions lower sperm motility and fertilising capacity, and the IUD raises phagocytosis of sperms.",
        ],
        answer: "An IUD such as CuT; its copper ions reduce sperm motility and fertilising capacity",
      },
      practiceSet: [
        { prompt: "Between which days of the menstrual cycle is periodic abstinence advised?", answer: "Day 10 to day 17" },
        { prompt: "Within how many hours of coitus must emergency contraception be used?", answer: "72 hours" },
        { prompt: "Name the male sterilisation method.", answer: "Vasectomy" },
      ],
      pyqExampleId: "f4ffba96-cf16-4c37-9467-8d32a1c54d83",
      traps: [
        {
          title: "Saheli is non-steroidal and weekly",
          body: "Saheli is a once a week, non-steroidal pill from CDRI Lucknow. Ordinary pills are steroid hormones taken daily for 21 days.",
        },
        {
          title: "Lippes loop has no copper",
          body: "Lippes loop is a non-medicated IUD. CuT, Cu7 and Multiload 375 release copper; Progestasert and LNG-20 release hormones.",
        },
        {
          title: "Sterilisation is a terminal method",
          body: "Vasectomy and tubectomy are very effective but their reversibility is poor. Do not list them as methods for spacing children.",
        },
      ],
    },
  ],
};
