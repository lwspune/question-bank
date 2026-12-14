import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_JU_REVIEW_NOTE: SubtopicNote = {
  subtopicName: "Judicial Review and Landmark Cases",
  title: "Judicial Review and Landmark Cases",
  oneLineDefinition:
    "What judicial review means in India compared with Britain and the USA, when judicial activism arises, and the Golaknath, Kesavananda Bharati and Bommai cases.",
  whyItMatters:
    "Eight questions in the bank: four on judicial review and activism, four on landmark cases, two of them on Kesavananda Bharati.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsjure-review",
      name: "Judicial review and activism",
      intuition: "Judicial review (न्यायालयीन पुनर्विलोकन) tests a law against the Constitution, not its wisdom.",
      definition:
        "- **Judicial review**: the courts' power to rule on the **constitutionality of laws and executive orders**. They do not judge a law's **wisdom**.\n" +
        "- The Constitution does not describe it in so many words. In India it works under **procedure established by law**, so it is **narrower** than in the **USA**; **Britain** allows no review of Acts of Parliament.\n" +
        "- **Parliament can** pass laws and amendments to get past a judgement; the **24th Amendment** answered **Golaknath**.\n" +
        "- **Judicial activism** arises when the **legislature fails** its duties, a **hung legislature** leaves the government weak, the government fails to **protect basic rights**, or the ruling party **misuses the courts**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["No review in Britain; India's review narrower than the USA's", "Both correct"], pyqExampleId: "17a76ad7-979f-4771-a410-0d314151220f" },
          { cells: ["Not correct about judicial review", "Parliament cannot override it"], pyqExampleId: "14513fad-7ac1-4388-a45c-c38ff86f4da5" },
          { cells: ["What judicial review implies in India", "Ruling on the constitutionality of laws and orders"], pyqExampleId: "8a71f803-eed1-414d-a448-1c1e218e8c47" },
          { cells: ["Situations that lead to judicial activism", "All four listed"], pyqExampleId: "124e2fd4-dd29-4b5c-ba59-2297d83ccd42" },
        ],
      },
      pyqExampleId: "8a71f803-eed1-414d-a448-1c1e218e8c47",
      selfCheckExample: {
        prompt: "Which country allows no judicial review of its Parliament's Acts?",
        steps: ["It follows parliamentary sovereignty.", "India borrowed its parliamentary system from it."],
        answer: "Britain.",
      },
      practiceSet: [{ prompt: "Do Indian courts judge the wisdom of a law?", answer: "No, only its constitutionality" }],
      traps: [
        {
          title: "Parliament can respond",
          body: "The line that Parliament **cannot** override judicial review by law or amendment is the false one.",
        },
        {
          title: "Not reviewing its own judgements",
          body: "Judicial review is about **laws and orders**, not a court revisiting its earlier judgements.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsjure-cases",
      name: "Landmark cases",
      intuition: "Learn the cases in order: Golaknath, then the 24th Amendment, then Kesavananda Bharati.",
      definition:
        "- **Golaknath (1967)**: Parliament cannot amend Fundamental Rights. Parliament replied with the **24th Amendment (1971)**.\n" +
        "- **Kesavananda Bharati (1973)**: **13 judges** headed by Chief Justice **S. M. Sikri**; by **7 to 6** it laid down the **basic structure** (मूलभूत संरचना) doctrine and overruled Golaknath; an instance of judicial activism. Shankari Prasad (1951) came before it and Minerva Mills (1980) applied it.\n" +
        "- **S. R. Bommai (1994)**: President's Rule can be **challenged in court** and **struck down** if imposed without valid reasons; a state Assembly can be **dissolved** only after **Parliament approves** the proclamation.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Case that prompted the 24th Amendment", "Golaknath"], pyqExampleId: "ff6476f4-010b-4d83-8d7c-a6363db1ceec" },
          { cells: ["Case holding the basic structure cannot be amended", "Kesavananda Bharati"], pyqExampleId: "1cbc8589-7955-454c-a3a4-409f09f0ed86" },
          { cells: ["Bommai: 1994; states may appeal; Court can quash; dissolution needs Parliament", "All four"], pyqExampleId: "0f1d2dd4-a719-4332-906f-4ad0affd0336" },
          { cells: ["Kesavananda: headed by A. N. Ray; 7 to 6; changed Golaknath; activism", "All but the first"], pyqExampleId: "7711e12a-2cfa-46d2-95ad-94b055b75c24" },
        ],
      },
      pyqExampleId: "0f1d2dd4-a719-4332-906f-4ad0affd0336",
      selfCheckExample: {
        prompt: "Who headed the Kesavananda Bharati bench?",
        steps: ["A. N. Ray became Chief Justice after the judgement.", "The bench sat under his predecessor."],
        answer: "Chief Justice S. M. Sikri.",
      },
      practiceSet: [{ prompt: "By what margin was Kesavananda Bharati decided?", answer: "7 to 6" }],
      traps: [
        {
          title: "Sikri, not Ray",
          body: "The 13-judge bench was headed by **S. M. Sikri**; A. N. Ray was one of the dissenters.",
        },
        {
          title: "Golaknath, not Kesavananda",
          body: "The **24th Amendment** answered **Golaknath**; Kesavananda Bharati then tested that amendment.",
        },
      ],
    },
  ],
};
