import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LS_SEVAK_NOTE: SubtopicNote = {
  subtopicName: "Gram Sevak, Zilla Parishad and Funds",
  title: "Gram Sevak, Zilla Parishad and Funds",
  oneLineDefinition:
    "The Gram Sevak's post and duties, where a Gram Panchayat's money comes from and how it is audited, and the Zilla Parishad and Panchayat Samiti Act's officers and sections.",
  whyItMatters:
    "Nine questions in the bank. The Gram Sevak question turns on one fact: he works for the panchayat but is an employee of the Zilla Parishad.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscglsse-sevak",
      name: "Gram Sevak and village funds",
      intuition: "The Gram Sevak (ग्रामसेवक) is the panchayat's secretary, but the Zilla Parishad hires and pays him.",
      definition:
        "- Appointed by the **Chief Executive Officer** of the Zilla Parishad; a **Zilla Parishad employee**, paid by it, not a servant of the panchayat.\n" +
        "- **Secretary** of the Gram Panchayat and of the Gram Sabha. Duties include using panchayat funds properly, writing the Gram Sabha report and collecting taxes.\n" +
        "- Panchayat income: **house tax**, water tax and pilgrim tax, a share of the village's land revenue, and **state grants** for schemes.\n" +
        "- Audit: of every 100 Gram Panchayats a Deputy Auditor audits in a year, at least **20** must be main panchayats.\n" +
        "- **Rashtriya Gram Swaraj Abhiyan**: a central scheme to build panchayats' capacity to prepare **Gram Panchayat Development Plans**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not correct about the Gram Sevak", "Paid by the panchayat; its servant"], pyqExampleId: "572274b9-5f39-4e1b-9637-2fc9df95a6ff" },
          { cells: ["Not a function of the Gram Sevak", "None of these"], pyqExampleId: "536c1871-3f83-4c1a-993b-8a8d5c2f2812" },
          { cells: ["Sources of Gram Panchayat income", "All three"], pyqExampleId: "14a9d571-7d60-4bba-857f-b385aacd4ca7" },
          { cells: ["Fee a Gram Panchayat can collect", "House tax"], pyqExampleId: "ac938271-d8b4-4b22-baae-4f0642e9b28c" },
          { cells: ["Main panchayats in every 100 audited", "20"], pyqExampleId: "18896e65-151a-4628-8b0a-67d7a6e26570" },
          { cells: ["Rashtriya Gram Swaraj Abhiyan is", "A scheme for Gram Panchayat Development Plans"], pyqExampleId: "ac290a7f-0457-4a68-9640-a08d989e0f55" },
        ],
      },
      pyqExampleId: "ac938271-d8b4-4b22-baae-4f0642e9b28c",
      selfCheckExample: {
        prompt: "Who appoints the Gram Sevak?",
        steps: ["He is a Zilla Parishad employee.", "Zilla Parishad staff are appointed by its top officer."],
        answer: "The Chief Executive Officer of the Zilla Parishad.",
      },
      practiceSet: [{ prompt: "Whose secretary is the Gram Sevak, besides the Gram Panchayat?", answer: "The Gram Sabha" }],
      traps: [
        {
          title: "Works for the panchayat, paid by the ZP",
          body: "Options saying the Gram Sevak is paid by the panchayat or is its servant are the **wrong** ones.",
        },
        {
          title: "Income tax is not a panchayat tax",
          body: "Income tax and customs are Union taxes. The panchayat's own tax is on **houses and land**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscglsse-district",
      name: "Zilla Parishad and Panchayat Samiti",
      intuition: "The 1961 Act runs the district (जिल्हा परिषद) and block (पंचायत समिती) tiers; MPSC asks its section numbers.",
      definition:
        "- **Maharashtra Zilla Parishads and Panchayat Samitis Act, 1961**: section **76** powers of the Panchayat Samiti chairman, **78** the Zilla Parishad's committees, **95** the **Chief Executive Officer**, **97** appointment of the **Block Development Officer** (गटविकास अधिकारी).\n" +
        "- Maharashtra has **34 Zilla Parishads**. In the 2015 paper, 226 Municipal Councils was correct and 25 Municipal Corporations was not.\n" +
        "- A Zilla Parishad meets at least once a month; its President calls a special meeting on a written request from one-fifth of the members.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Committees, BDO, Samiti chairman, CEO", "Sections 78, 97, 76, 95"], pyqExampleId: "61003beb-c340-4279-bb6f-c4529e82f8f5" },
          { cells: ["34 Zilla Parishads; 226 Municipal Councils; 25 Municipal Corporations", "First two correct"], pyqExampleId: "6e9328a5-0c62-4dad-a049-f41748c27ff9" },
        ],
      },
      pyqExampleId: "61003beb-c340-4279-bb6f-c4529e82f8f5",
      selfCheckExample: {
        prompt: "Which officer heads the Zilla Parishad's administration?",
        steps: ["The President is the elected head.", "The administrative head is an IAS officer."],
        answer: "The Chief Executive Officer.",
      },
      practiceSet: [{ prompt: "How many Zilla Parishads does Maharashtra have?", answer: "34" }],
      traps: [
        {
          title: "Sections, not articles",
          body: "The paper wrote 'Article', but 76, 78, 95 and 97 are **sections** of the 1961 state Act, not articles of the Constitution.",
        },
        {
          title: "Elected head and officer",
          body: "The **President** chairs the Zilla Parishad; the **CEO** runs its office and appoints its staff.",
        },
      ],
    },
  ],
};
