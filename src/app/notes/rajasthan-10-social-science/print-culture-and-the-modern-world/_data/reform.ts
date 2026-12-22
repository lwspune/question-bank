import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PC_REFORM_NOTE: SubtopicNote = {
  subtopicName: "Religious Reform and Public Debates",
  title: "Religious Reform and Public Debates, and New Voices in Print",
  oneLineDefinition:
    "In nineteenth-century India print carried the arguments of reformers and their opponents to ordinary people, and gave women and low-caste writers a way to speak for themselves.",
  whyItMatters:
    "2 questions, both one-line answers: 2024 asked the language of Rashsundari Debi's autobiography Amar Jiban (Bengali), and 2025 asked who wrote Gulamgiri, 1871 (Jyotiba Phule). Learn each writer with the book and its date.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxpc-debates",
      name: "Print in the debates of reformers and the orthodox",
      intuition:
        "Two sides argued about how people should live and worship. Each printed its views in the language people spoke every day, so the quarrel moved out of small circles into the whole public.",
      definition:
        "- Reformers and the Hindu orthodoxy argued over **widow immolation, monotheism, Brahmanical priesthood and idolatry**. Ideas were printed in the everyday spoken language to reach a wider audience.\n" +
        "- **Rammohun Roy** published the **Sambad Kaumudi** from **1821**; the orthodoxy started the **Samachar Chandrika** to oppose him.\n" +
        "- From **1822**, two Persian newspapers, **Jam-i-Jahan Nama** and **Shamsul Akhbar**, appeared, and the Gujarati **Bombay Samachar**.\n" +
        "- In north India the **ulama** feared that colonial rulers would encourage conversion and change Muslim personal laws. They used cheap **lithographic presses** for Persian and Urdu translations of scriptures. The **Deoband Seminary**, founded in **1867**, published thousands of **fatwas**.\n" +
        "- **Fatwa:** a legal pronouncement on Islamic law, usually by a mufti, on a point where the law is uncertain.",
      formula: {
        label: "How print widened debate",
        latex: "\\text{everyday language} + \\text{cheap print} \\Rightarrow \\text{wider public debate}",
      },
      authoredExample: {
        prompt: "How did print help the religious debates of nineteenth-century India? Give two points.",
        steps: [
          "Reformers and their opponents both printed tracts and newspapers in the language of ordinary people, so arguments reached a wider public; Rammohun Roy's Sambad Kaumudi was answered by the Samachar Chandrika.",
          "The ulama used cheap lithographic presses to print Urdu and Persian translations of scriptures and religious papers; the Deoband Seminary issued thousands of fatwas.",
        ],
        answer: "Print let each side reach many more people in their own language, and let groups like the ulama defend their faith in public",
      },
      selfCheckExample: {
        prompt: "Why did the ulama of north India turn to print in the nineteenth century?",
        steps: [
          "They were anxious about the collapse of Muslim dynasties.",
          "They feared colonial rulers would encourage conversion and change Muslim personal laws.",
          "So they printed translations of holy scriptures and religious tracts to counter this.",
        ],
        answer: "To counter feared conversion and changes to Muslim personal laws, by printing scriptures and religious tracts",
      },
      practiceSet: [
        { prompt: "Which newspaper did Rammohun Roy publish from 1821?", answer: "The Sambad Kaumudi" },
        { prompt: "In which year was the Deoband Seminary founded?", answer: "1867" },
        { prompt: "Name the Gujarati newspaper that appeared in 1822.", answer: "The Bombay Samachar" },
      ],
      traps: [
        {
          title: "Sambad Kaumudi and Samachar Chandrika swapped",
          body: "Sambad Kaumudi was Rammohun Roy's paper. Samachar Chandrika was started by the Hindu orthodoxy to oppose him.",
        },
        {
          title: "Print only for reformers",
          body: "Both sides used print. The orthodox and the ulama printed as much as the reformers did.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxpc-women-writers",
      name: "Women write their own lives",
      intuition:
        "Many girls were kept from reading at home. Some learnt in secret, and later wrote books about the lives women were made to live.",
      definition:
        "- In **East Bengal**, in the early nineteenth century, **Rashsundari Debi**, a young married girl in a very orthodox household, learnt to read **in secret in her kitchen**.\n" +
        "- Later she wrote her autobiography **Amar Jiban**, published in **1876**. It was the **first full-length autobiography published in the Bengali language**.\n" +
        "- From the **1860s**, Bengali women such as **Kailashbashini Debi** wrote about how women were kept at home, in ignorance and doing hard labour.\n" +
        "- In the **1880s**, in present-day Maharashtra, **Tarabai Shinde** and **Pandita Ramabai** wrote with anger about the lives of upper-caste Hindu women, especially widows.\n" +
        "- Urdu, Tamil, Bengali and Marathi printing grew early; **Hindi printing began seriously only from the 1870s**, and much of it was for the education of women.",
      table: {
        columns: ["Writer", "Work or theme", "Time"],
        rows: [
          {
            cells: ["Rashsundari Debi", "Amar Jiban, the first full-length autobiography in Bengali", "Published 1876"],
            noteAmber: "Board 2024 asked the language of Amar Jiban: Bengali.",
            pyqExampleId: "3c4cc89d-b077-4fe8-b828-3f704f8941bf",
          },
          { cells: ["Kailashbashini Debi", "Books on how women were confined and treated unjustly", "From the 1860s"] },
          { cells: ["Tarabai Shinde, Pandita Ramabai", "The miserable lives of upper-caste Hindu women, especially widows", "1880s"] },
        ],
      },
      practiceSet: [
        { prompt: "Where did Rashsundari Debi learn to read?", answer: "In secret, in the kitchen of her orthodox household" },
        { prompt: "In which year was Amar Jiban published?", answer: "1876" },
        { prompt: "From when did Hindi printing begin seriously?", answer: "From the 1870s" },
      ],
      selfCheckExample: {
        prompt: "Name two women of present-day Maharashtra who wrote in the 1880s, and their subject.",
        steps: [
          "Tarabai Shinde and Pandita Ramabai.",
          "They wrote about the miserable lives of upper-caste Hindu women, especially widows.",
        ],
        answer: "Tarabai Shinde and Pandita Ramabai, on the hard lives of upper-caste Hindu women and widows",
      },
      pyqExampleId: "3c4cc89d-b077-4fe8-b828-3f704f8941bf",
      traps: [
        {
          title: "Amar Jiban in Hindi or Marathi",
          body: "Rashsundari Debi lived in East Bengal and wrote Amar Jiban in Bengali.",
        },
        {
          title: "Amar Jiban as a novel",
          body: "It is an autobiography, the first full-length one published in Bengali.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxpc-caste-writers",
      name: "Writing against caste",
      intuition:
        "Print let those at the bottom of the caste order argue back in public, and their books travelled far beyond their own towns.",
      definition:
        "- From the late nineteenth century, **caste discrimination** became a subject of many printed tracts and essays.\n" +
        "- **Jyotiba Phule**, the Maratha pioneer of \"low caste\" protest movements, wrote about the injustices of the caste system in **Gulamgiri (1871)**.\n" +
        "- In the twentieth century **B.R. Ambedkar** in Maharashtra and **E.V. Ramaswamy Naicker (Periyar)** in Madras wrote powerfully on caste, and people all over India read them.\n" +
        "- Local protest movements and sects also printed popular journals and tracts criticising ancient scriptures.",
      table: {
        columns: ["Writer", "Region", "Work or theme"],
        rows: [
          {
            cells: ["Jyotiba Phule", "Maharashtra", "Gulamgiri (1871), on the injustices of caste"],
            noteAmber: "Board 2025 asked who wrote Gulamgiri: Jyotiba Phule.",
            pyqExampleId: "d945c245-4f96-40e3-8016-9f5971707be4",
          },
          { cells: ["B.R. Ambedkar", "Maharashtra", "Writings on caste, twentieth century"] },
          { cells: ["E.V. Ramaswamy Naicker (Periyar)", "Madras", "Writings on caste, twentieth century"] },
        ],
      },
      practiceSet: [
        { prompt: "By what name is E.V. Ramaswamy Naicker better known?", answer: "Periyar" },
        { prompt: "In which century did Ambedkar and Periyar write on caste?", answer: "The twentieth century" },
      ],
      selfCheckExample: {
        prompt: "How did print help the protest against caste discrimination?",
        steps: [
          "Writers printed tracts and essays on caste from the late nineteenth century.",
          "Their books, like those of Ambedkar and Periyar, were read by people all over India.",
        ],
        answer: "It spread the writings of protest leaders across India, so their arguments reached many people",
      },
      pyqExampleId: "d945c245-4f96-40e3-8016-9f5971707be4",
      traps: [
        {
          title: "Gulamgiri by Ambedkar",
          body: "Gulamgiri (1871) is by Jyotiba Phule. Ambedkar wrote in the twentieth century.",
        },
        {
          title: "Periyar in Maharashtra",
          body: "Periyar (E.V. Ramaswamy Naicker) wrote in Madras. Phule and Ambedkar were in Maharashtra.",
        },
      ],
    },
  ],
};
