import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_MH_WOMEN_NOTE: SubtopicNote = {
  subtopicName: "Women Reformers and Maharshi Karve",
  title: "Women Reformers and Maharshi Karve",
  oneLineDefinition:
    "Maharshi Karve's marriage, honours and institutions, and the women of Maharashtra who wrote, edited, taught and healed: Pandita Ramabai, Ramabai Ranade, Tarabai Shinde, Tanhubai Birje and Anandibai Joshi.",
  whyItMatters:
    "Nine questions in the bank. Three are about Maharshi Karve and two are four-pair matches of a woman with her work, so one table of names and works answers most of this page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgmhwo-karve",
      name: "Maharshi Dhondo Keshav Karve",
      intuition:
        "Karve did what he preached: he married a widow, built homes and schools for widows, and founded the first women's university. India gave him every honour it had.",
      definition:
        "- Karve **married a widow**, Godubai, who became **Anandibai (Baya) Karve**. She had been the **first pupil of Pandita Ramabai's Sharada Sadan**.\n" +
        "- He founded a **home for widows** (विधवागृह) and later the women's university that became **S.N.D.T. University**.\n" +
        "- His honours: the **Padma Vibhushan (1955)**, the **Bharat Ratna (1958)**, honorary **D. Litt.** degrees and an honorary **LL. D.** from the University of Bombay.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Married a widow", "Godubai, later Anandibai (Baya) Karve"], pyqExampleId: "d5b8f34c-ede5-47b1-a640-14af04769c00" },
          { cells: ["Wife's earlier link", "First pupil of Sharada Sadan"], pyqExampleId: "d500a209-c7f5-4e48-afa5-4f75effdb115" },
          { cells: ["Honours", "Padma Vibhushan 1955; Bharat Ratna 1958; D. Litt.; LL. D."], pyqExampleId: "25eee58b-b476-456f-b86c-a0dd4ca24e1b" },
        ],
      },
      pyqExampleId: "25eee58b-b476-456f-b86c-a0dd4ca24e1b",
      selfCheckExample: {
        prompt: "Who was the first pupil of Sharada Sadan, and whom did she marry?",
        steps: [
          "Pandita Ramabai opened Sharada Sadan in 1889; its first widowed pupil was Godubai.",
          "Godubai married Dhondo Keshav Karve and became Anandibai (Baya) Karve.",
        ],
        answer: "Godubai, later Anandibai Karve, who married Maharshi Karve.",
      },
      practiceSet: [
        { prompt: "In which year did Maharshi Karve receive the Bharat Ratna?", answer: "1958" },
        { prompt: "Which social reformer of Maharashtra married a widow?", answer: "Maharshi Dhondo Keshav Karve" },
        { prompt: "Which university grew out of Karve's women's university?", answer: "S.N.D.T. University" },
      ],
      traps: [
        {
          title: "Karve received all four honours",
          body: "Bharat Ratna, Padma Vibhushan, D. Litt. and LL. D.: Karve held **all four**. An option dropping any of them is wrong.",
        },
        {
          title: "Ramabai founded Sharada Sadan; Baya Karve studied there",
          body: "**Pandita Ramabai** was the founder, so she cannot be its first student. The first pupil was **Anandibai (Baya) Karve**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhwo-women",
      name: "Women reformers and their work",
      intuition:
        "Each woman has one signature work. MPSC's matches pair them up, so learn the pairs as a list.",
      definition:
        "- **Pandita Ramabai**: founded **Sharada Sadan** (शारदा सदन, 1889); received the **Kaisar-e-Hind** medal from the British Government.\n" +
        "- **Ramabai Ranade**: formed the **Hindu Ladies Social Club**.\n" +
        "- **Tarabai Shinde**: wrote **Stri-Purush Tulana** (1882).\n" +
        "- **Tanhubai Birje**: **India's first woman editor**.\n" +
        "- **Janakka Shinde**: the **Nirashrit Seva Sadan**.\n" +
        "- **Anandibai Joshi**: the **first Indian woman to earn a medical degree in America** (Pennsylvania, 1886).",
      table: {
        columns: ["Woman", "Work"],
        rows: [
          { cells: ["Pandita Ramabai", "Sharada Sadan; Kaisar-e-Hind"], pyqExampleId: "86256357-f8d7-4c5c-b4ad-32b1850118c2" },
          { cells: ["Ramabai Ranade", "Hindu Ladies Social Club"], pyqExampleId: "fdf18f68-bd64-4d0e-8279-98238eb9b52b" },
          { cells: ["Tarabai Shinde", "Stri-Purush Tulana"] },
          { cells: ["Tanhubai Birje", "First woman editor"] },
          { cells: ["Janakka Shinde", "Nirashrit Seva Sadan"], pyqExampleId: "fde8945a-3725-4f7f-aafe-30dd3e42bdb5" },
          { cells: ["Anandibai Joshi", "First Indian woman doctor trained in America"], pyqExampleId: "afec7f44-8150-45e3-8afe-a9ab3c8f6959" },
        ],
      },
      pyqExampleId: "fdf18f68-bd64-4d0e-8279-98238eb9b52b",
      selfCheckExample: {
        prompt: "Who wrote Stri-Purush Tulana, and who was India's first woman editor?",
        steps: [
          "Stri-Purush Tulana (1882) was written by Tarabai Shinde.",
          "India's first woman editor was Tanhubai Birje.",
        ],
        answer: "Tarabai Shinde; Tanhubai Birje.",
      },
      practiceSet: [
        { prompt: "Which award did the British Government give Pandita Ramabai?", answer: "The Kaisar-e-Hind" },
        { prompt: "Who formed the Hindu Ladies Social Club?", answer: "Ramabai Ranade" },
        { prompt: "Who was the first Indian woman to earn a medical degree in America?", answer: "Anandibai Joshi" },
        { prompt: "With which institution is Janakka Shinde linked?", answer: "The Nirashrit Seva Sadan" },
      ],
      traps: [
        {
          title: "Two Ramabais, two works",
          body: "**Pandita Ramabai** founded **Sharada Sadan**; **Ramabai Ranade** formed the **Hindu Ladies Social Club**. The matches swap them.",
        },
        {
          title: "Kaisar-e-Hind, not Kaisar-e-Hindu",
          body: "The medal is **Kaisar-e-Hind**. **Kaisar-e-Hindu** in the options is a made-up name.",
        },
      ],
    },
  ],
};
