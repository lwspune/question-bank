import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_SR_SATYASHODHAK_NOTE: SubtopicNote = {
  subtopicName: "Satyashodhak Samaj and the Aligarh Movement",
  title: "Satyashodhak Samaj, the Aligarh Movement and the SNDP Yogam",
  oneLineDefinition:
    "Reform movements that worked for groups the older societies barely reached: Jyotiba Phule's Satyashodhak Samaj for the lower castes of Maharashtra, Sir Syed Ahmed Khan's Aligarh Movement for modern education among Muslims, and Sri Narayana Guru's SNDP Yogam for the backward classes of Kerala.",
  whyItMatters:
    "1 question so far: a 3-mark answer in 2026 on the reforms of the Sri Narayana Guru Dharma Paripalana Yogam.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxsr-phule-aligarh",
      name: "Jyotiba Phule and Sir Syed Ahmed Khan",
      intuition:
        "Two reformers looked at two different groups left behind. Phule saw lower castes kept out of schools and temples; Sir Syed saw Muslims falling behind because they kept away from English education. Each chose education as the way up.",
      definition:
        "- **Jyotiba Phule** founded the **Satyashodhak Samaj** (Society of Seekers of Truth) in **1873**. It fought caste discrimination and the domination of priests, and worked for the lower castes and for women.\n" +
        "- His book **Gulamgiri** (Slavery) attacked the caste system. With his wife **Savitribai Phule** he opened a school for girls in **Pune in 1848**.\n" +
        "- **Sir Syed Ahmed Khan** led the **Aligarh Movement** for modern education among Muslims. He urged Muslims to take up English and scientific education.\n" +
        "- He started the **Muhammadan Anglo-Oriental College at Aligarh in 1875**, which became the **Aligarh Muslim University** in 1920.",
      authoredExample: {
        prompt: "Explain the aims of the Aligarh Movement. (2 marks)",
        steps: [
          "Point 1: to spread modern English and scientific education among Muslims.",
          "Point 2: to bring social reform among Muslims through education, led by Sir Syed Ahmed Khan.",
        ],
        answer: "Modern education and social reform among Muslims",
      },
      selfCheckExample: {
        prompt: "Name the society founded by Jyotiba Phule and the book in which he attacked the caste system.",
        steps: [
          "Phule founded the Satyashodhak Samaj.",
          "His book against caste was Gulamgiri.",
        ],
        answer: "Satyashodhak Samaj; Gulamgiri",
      },
      practiceSet: [
        { prompt: "What does Satyashodhak Samaj mean?", answer: "Society of Seekers of Truth" },
        { prompt: "Which college started by Sir Syed Ahmed Khan became the Aligarh Muslim University?", answer: "The Muhammadan Anglo-Oriental College at Aligarh" },
        { prompt: "Who opened a girls' school in Pune with Jyotiba Phule?", answer: "His wife, Savitribai Phule" },
      ],
      traps: [
        {
          title: "Satyashodhak Samaj as a Bengal movement",
          body: "It was a Maharashtra movement of Jyotiba Phule. The Brahmo Samaj was the Bengal one.",
        },
        {
          title: "Aligarh Muslim University in 1875",
          body: "In 1875 Sir Syed started the Muhammadan Anglo-Oriental College. It became the Aligarh Muslim University only in 1920.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxsr-sndp",
      name: "Sri Narayana Guru and the SNDP Yogam",
      intuition:
        "In Kerala, people of the Ezhava community were kept out of temples and schools by caste rules. Narayana Guru did not wait for permission: he built temples open to all, and set up a society to carry the work forward.",
      definition:
        "- **Sri Narayana Guru** was a reformer of **Kerala** who worked for the backward classes, especially the **Ezhavas**.\n" +
        "- His message: **\"One caste, one religion, one God for mankind.\"**\n" +
        "- The **Sri Narayana Guru Dharma Paripalana Yogam (SNDP Yogam)** was founded in **1903** to carry out his work.\n" +
        "- **Its reforms:** opposed caste and untouchability; built temples open to all and worked for everyone's right to enter temples; started schools and spread education; promoted cleanliness and simple, cheap ceremonies; opposed superstitions.",
      table: {
        columns: ["Reform of the SNDP Yogam", "What it changed"],
        rows: [
          { cells: ["Against caste and untouchability", "\"One caste, one religion, one God for mankind\""] },
          { cells: ["Temples open to all", "Backward classes could worship freely"] },
          { cells: ["Schools and education", "Backward classes got education"] },
          { cells: ["Simple, inexpensive ceremonies", "Families were saved from costly rituals and debt"] },
        ],
        caption: "Board 2026 asked the reforms of the SNDP Yogam (3 marks): give three separate reforms.",
      },
      selfCheckExample: {
        prompt: "Write the message of Sri Narayana Guru, and name the community of Kerala for whose uplift he worked most.",
        steps: [
          "His message was \"One caste, one religion, one God for mankind\".",
          "He worked most for the Ezhavas.",
        ],
        answer: "\"One caste, one religion, one God for mankind\"; the Ezhavas",
      },
      practiceSet: [
        { prompt: "In which state did Sri Narayana Guru work?", answer: "Kerala" },
        { prompt: "Write the full form of SNDP.", answer: "Sri Narayana Guru Dharma Paripalana (Yogam)" },
      ],
      pyqExampleId: "934ab926-4ca0-4293-aeae-7758e03beeed",
      traps: [
        {
          title: "SNDP placed outside Kerala",
          body: "Sri Narayana Guru and the SNDP Yogam worked in Kerala. Do not mix them with Phule's Maharashtra movement.",
        },
        {
          title: "Only the message, no reforms",
          body: "\"What are the reforms?\" wants actions: temples open to all, schools, simple ceremonies, a fight against caste. The message alone is one point.",
        },
      ],
    },
  ],
};
