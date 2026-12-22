import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_RH_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population Explosion and Birth Control",
  title: "Population Growth and the Methods of Birth Control",
  oneLineDefinition:
    "Why India's population grew so fast, what makes a contraceptive ideal, the temporary methods from periodic abstinence to Saheli, and sterilisation, the one terminal method.",
  whyItMatters:
    "2 Rajasthan Board questions, both one-line objective items: a 2025 MCQ on which method is terminal, and a 2026 blank on the city where Saheli was developed. Each tests one exact fact, so learn every method with its named example and whether it can be undone.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbrh-temporary",
      name: "Population growth and the temporary methods",
      intuition:
        "Fewer mothers and babies now die, and people live longer, so births far outnumber deaths. The fix is smaller families, which needs birth control a couple can trust and also stop when they want a child. Every method except surgery can be stopped, and each one works by keeping the sperm and the ovum apart or by stopping ovulation or implantation.",
      definition:
        "- **Growth:** the world had about **2 billion** people in 1900, about **6 billion** by 2000 and **7.2 billion** in 2011. India had roughly **350 million** at independence and passed **1.2 billion in May 2011**.\n" +
        "- **Probable reasons:** a fast fall in the **death rate**, the **maternal mortality rate (MMR)** and the **infant mortality rate (IMR)**, and more people of reproducible age.\n" +
        "- **Steps taken:** motivating small families with contraceptives (\"Hum Do Hamare Do\"), a legal marriage age of **18 for females and 21 for males**, and incentives for small families.\n" +
        "- **An ideal contraceptive** is user-friendly, easy to get, effective and **reversible**, has no or least side-effects, and does not interfere with sexual drive, desire or the act.\n" +
        "- **Natural methods** (periodic abstinence on **day 10 to 17**, withdrawal, lactational amenorrhea for at most **six months** after delivery) need no device, have almost no side-effects, but fail often.\n" +
        "- **Barriers:** condoms (**Nirodh** for males) are disposable and also guard against STIs and AIDS; diaphragms, cervical caps and vaults cover the cervix, are reusable and are used with spermicidal creams, jellies or foams.\n" +
        "- **IUDs:** non-medicated (Lippes loop), copper releasing (CuT, Cu7, Multiload 375) and hormone releasing (Progestasert, LNG-20).\n" +
        "- **Pills:** progestogens or progestogen-estrogen combinations, daily for **21 days** from within the first five days of the cycle, then a **7-day** gap. **Saheli** is a **non-steroidal, once a week** pill developed at the **Central Drug Research Institute (CDRI), Lucknow**.\n" +
        "- **Injections and implants** act like pills but last much longer. **Emergency contraception** must be used **within 72 hours** of coitus.",
      table: {
        columns: ["Group", "Named example", "How it prevents pregnancy"],
        rows: [
          { cells: ["Natural", "Periodic abstinence, coitus interruptus", "Avoids sperm and ovum meeting"] },
          { cells: ["Barrier", "Nirodh, cervical cap", "Stops semen or sperms physically"] },
          { cells: ["Copper IUD", "Multiload 375", "Cu ions lower sperm motility and fertilising power"] },
          { cells: ["Hormone IUD", "Progestasert", "Uterus unfit for implantation, cervix hostile to sperms"] },
          {
            cells: ["Oral pill", "Saheli (weekly, non-steroidal)", "Stops ovulation and implantation, changes cervical mucus"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student writes: \"Saheli is a steroid hormone pill that must be swallowed every day.\" Correct both mistakes in this sentence.",
        steps: [
          "NCERT says Saheli contains a non-steroidal preparation, so it is not a steroid hormone pill.",
          "It is a once a week pill, while ordinary combined pills are the ones taken daily for 21 days.",
        ],
        answer: "Saheli is non-steroidal, and it is taken once a week, not daily",
      },
      practiceSet: [
        { prompt: "Name one copper releasing IUD other than CuT.", answer: "Cu7 or Multiload 375" },
        {
          prompt: "For how many days in a row are ordinary contraceptive pills taken before the gap of seven days?",
          answer: "21 days",
        },
        {
          prompt: "Within how many hours of unprotected coitus must an emergency contraceptive be used?",
          answer: "Within 72 hours",
        },
        {
          prompt: "Give two of the three reasons NCERT gives for the rapid growth of population.",
          answer: "Any two: fall in the death rate, fall in MMR and IMR, more people in the reproducible age",
        },
      ],
      pyqExampleId: "03cc1278-b309-4f57-ba68-405e6cb5c5c2",
      traps: [
        {
          title: "Saheli is weekly and non-steroidal",
          body: "Ordinary pills are hormonal and taken daily. Saheli breaks both rules: it has a non-steroidal preparation and is taken once a week.",
        },
        {
          title: "Lactational amenorrhea has a time limit",
          body: "Full breastfeeding keeps ovulation away only up to about six months after delivery. Writing that it works for the whole period of feeding is wrong.",
        },
        {
          title: "Only the condom guards against STIs",
          body: "Diaphragms, IUDs and pills prevent pregnancy but give no protection from infection. The condom does both, which is why its use has grown.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbrh-terminal",
      name: "Sterilisation, the terminal method",
      intuition:
        "Every other method can be stopped when the couple wants a baby. Sterilisation is meant for a couple who wants no more children: a short piece of the tube that carries the gametes is cut or tied. The gonads keep working, but the sperm or ovum can no longer travel, so they never meet.",
      definition:
        "- **Surgical methods**, also called **sterilisation**, are advised to the male or the female partner as a **terminal method** to prevent any more pregnancies.\n" +
        "- They **block the transport of gametes**, so conception cannot occur.\n" +
        "- **Vasectomy** (male): a small part of the **vas deferens** is removed or tied through a small cut on the **scrotum**.\n" +
        "- **Tubectomy** (female): a small part of the **fallopian tube** is removed or tied through a small cut in the **abdomen** or through the **vagina**.\n" +
        "- They are **highly effective**, but their **reversibility is very poor**. That is why they fail the ideal-contraceptive test of being reversible.\n" +
        "- Periodic abstinence, IUDs, diaphragms, pills and implants are all **temporary**: stop the method and fertility returns.\n" +
        "- Choose any method only with a **qualified medical professional**. Contraceptives are **not regular requirements** for reproductive health, and ill-effects such as nausea, abdominal pain, breakthrough bleeding, irregular menstrual bleeding or even breast cancer should not be ignored.",
      table: {
        columns: ["Feature", "Vasectomy", "Tubectomy"],
        rows: [
          { cells: ["Done on", "The male", "The female"] },
          { cells: ["Tube removed or tied", "Vas deferens", "Fallopian tube"] },
          { cells: ["Where the cut is made", "Scrotum", "Abdomen, or through the vagina"] },
          { cells: ["Gamete that cannot travel", "Sperm", "Ovum"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A man has had a vasectomy. His testes still produce sperms. Explain why his partner does not become pregnant.",
        steps: [
          "In vasectomy a small part of the vas deferens is removed or tied.",
          "Sperms made in the testes can no longer pass along the vas deferens into the semen, so gamete transport is blocked.",
        ],
        answer: "The cut or tied vas deferens stops the sperms from leaving, so no sperm reaches an ovum",
      },
      practiceSet: [
        { prompt: "What is sterilisation of the male called?", answer: "Vasectomy" },
        { prompt: "Which tube is cut or tied in tubectomy?", answer: "The fallopian tube" },
        {
          prompt: "A couple married last year wants children in three years. Why should they not choose sterilisation?",
          answer: "Its reversibility is very poor, so they may not be able to have children later",
        },
      ],
      pyqExampleId: "e9e07cea-5c69-4aa8-ba14-9edccd1fd434",
      traps: [
        {
          title: "A long-lasting method is not terminal",
          body: "An IUD or an implant can work for a long time, but it can be removed and fertility returns. Only sterilisation is the terminal method.",
        },
        {
          title: "Vasectomy for males, tubectomy for females",
          body: "The vas deferens belongs to the male, the fallopian tube to the female. Swapping the two names loses the mark.",
        },
        {
          title: "Transport is blocked, gametes are still made",
          body: "Sterilisation does not stop the testes or ovaries from working. It only stops the gametes from travelling to meet each other.",
        },
      ],
    },
  ],
};
