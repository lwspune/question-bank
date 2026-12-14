import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LS_SABHA_NOTE: SubtopicNote = {
  subtopicName: "Gram Sabha and Sarpanch",
  title: "Gram Sabha and Sarpanch",
  oneLineDefinition:
    "Who sits in the Gram Sabha and who chairs it, the Village Development Committee, and the Maharashtra Village Panchayats Act's rules on the Sarpanch, no-confidence motions, vacancies and resolutions.",
  whyItMatters:
    "Twelve questions in the bank, and most quote the Maharashtra Village Panchayats Act, 1959 section by section: two-thirds, three-fourths, thirty days, six months.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscglssa-sabha",
      name: "Gram Sabha",
      intuition: "The Gram Sabha (ग्रामसभा) is every registered voter of the village; it holds no election of its own.",
      definition:
        "- Members: **all persons registered on the village's electoral roll**, so every voter who turns 18 joins it.\n" +
        "- The **Sarpanch** (सरपंच) presides over the first Gram Sabha after an election and the first of each year; the Upa-Sarpanch (उपसरपंच) only in the Sarpanch's absence.\n" +
        "- The first meeting of every financial year is held **within two months** of its start.\n" +
        "- Its records are kept safe jointly by the **Sarpanch and the Secretary** (the Gram Sevak).\n" +
        "- **Village Development Committee** (ग्राम विकास समिती): 12 to 24 members, at least one-third from the panchayat, at least **half women**; the **Sarpanch** chairs it and the **Gram Sevak** is member-secretary.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Members of the Gram Sabha", "Registered voters of the village"], pyqExampleId: "2dfd5d6a-e896-4da9-946b-d9240574c4c3" },
          { cells: ["Adult citizens; every voter at 18; elections held; all voters members", "All but 'it has elections'"], pyqExampleId: "dea57cc5-5005-47a6-a559-94644bda5987" },
          { cells: ["Records kept by Sarpanch and Upa-Sarpanch; first meeting within two months", "Only the second"], pyqExampleId: "a06ca8fb-2adf-498c-aca8-cfb12aff9cf0" },
          { cells: ["Presides over the first Gram Sabha after the election and of the year", "Sarpanch"], pyqExampleId: "cd2ff2db-536a-4cb8-9f77-af83038061d1" },
          { cells: ["Village Development Committee: correct statements", "One-third panchayat members, half women, Gram Sevak secretary"], pyqExampleId: "4f49d748-2b9a-4753-aebd-b3c13dc9eb7d" },
        ],
      },
      pyqExampleId: "cd2ff2db-536a-4cb8-9f77-af83038061d1",
      selfCheckExample: {
        prompt: "Who is the ex-officio chairman of the Village Development Committee?",
        steps: ["The Gram Sevak is its member-secretary.", "The chair goes to the head of the panchayat."],
        answer: "The Sarpanch.",
      },
      practiceSet: [{ prompt: "Within how long must the first Gram Sabha of a financial year be held?", answer: "Two months" }],
      traps: [
        {
          title: "Secretary, not Upa-Sarpanch",
          body: "The Gram Sabha's records are the joint charge of the **Sarpanch and the Secretary**. The Upa-Sarpanch is not named.",
        },
        {
          title: "Sarpanch chairs the committee",
          body: "In the Village Development Committee the **Sarpanch** is chairman, not the Deputy Sarpanch.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscglssa-sarpanch",
      name: "Sarpanch and panchayat rules",
      intuition: "Each rule is a number: who signs, who receives, how big a majority, how long to wait.",
      definition:
        "- **No-confidence motion** (अविश्वास) against the Sarpanch or Upa-Sarpanch: at least **one-third** of the members give notice to the **Tahsildar**, who calls a meeting within seven days.\n" +
        "- Against a **directly elected Sarpanch**: **two-thirds** to move it, **three-fourths** to pass it, then confirmed by the Gram Sabha by secret ballot. A failed motion cannot return for **two years**, and none can be moved in the panchayat's **last six months**.\n" +
        "- **Vacancies**: a Sarpanch chosen by the members, or the Upa-Sarpanch, within **30 days**; a directly elected Sarpanch within **six months**. A member who lost the seat for missing meetings may stand again.\n" +
        "- **Resolutions**: changed within three months only by **two-thirds** of all members; after that by a simple majority.\n" +
        "- The Sarpanch carries out Gram Sabha resolutions and protects panchayat property; a backward-class person may hold an open or a reserved Sarpanch post.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Backward-class candidate for an open post; open-seat member for a reserved post", "Both correct"], pyqExampleId: "d474ed2d-32db-449d-bd4e-02959e5d0a70" },
          { cells: ["Incorrect about no-confidence against a directly elected Sarpanch", "Barred in the last year"], pyqExampleId: "76b547a6-6b93-476c-8149-6b7665370f90" },
          { cells: ["Notice of a no-confidence motion is given to", "Tahsildar"], pyqExampleId: "8b161981-ca79-4703-8c17-e1e8ce58840a" },
          { cells: ["Vacancies within 30 days; direct Sarpanch within three months; absentee not eligible", "Only the first"], pyqExampleId: "84ef576b-58c1-4be9-bee7-47c829728661" },
          { cells: ["Incorrect duty of the Sarpanch", "Supervising primary schools"], pyqExampleId: "bc296d3d-3f66-4193-8b32-3deece2145f4" },
          { cells: ["Changing a resolution after and within three months", "Both correct"], pyqExampleId: "d693fa3d-0109-4de2-a096-96d10447fdfe" },
        ],
      },
      pyqExampleId: "8b161981-ca79-4703-8c17-e1e8ce58840a",
      selfCheckExample: {
        prompt: "A no-confidence motion against a directly elected Sarpanch fails. How long before another can be moved?",
        steps: ["The Act protects the Sarpanch from repeated motions.", "The wait is longer than a year."],
        answer: "Two years.",
      },
      practiceSet: [{ prompt: "What majority passes a no-confidence motion against a directly elected Sarpanch?", answer: "Three-fourths" }],
      traps: [
        {
          title: "Six months, not a year",
          body: "The bar on a no-confidence motion is the **last six months** of the term.",
        },
        {
          title: "Six months for a direct Sarpanch",
          body: "Thirty days is for a Sarpanch chosen by the members and for the Upa-Sarpanch. A **directly elected** Sarpanch's post is filled within **six months**.",
        },
      ],
    },
  ],
};
