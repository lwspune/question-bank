import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_SR_PHULE_NOTE: SubtopicNote = {
  subtopicName: "Phule and the Satyashodhak Circle",
  title: "Phule and the Satyashodhak Circle",
  oneLineDefinition:
    "Jyotirao Phule's schooling and causes, Krishnarao Bhalekar's Deenbandhu, Narayan Meghaji Lokhande, and the books of Maharashtra's reformers.",
  whyItMatters:
    "Seven questions in the bank, and three of them are about books. Learn each book with its author, and Phule's causes with the clues the paper uses for them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscssrph-phule",
      name: "Jyotirao Phule and his circle",
      intuition:
        "Phule learnt the equality of man at a mission school and spent his life on schools for girls, the lower castes and widows.",
      definition:
        "- **Jyotirao Phule** learnt the principle of the **equality of man** at the **Scottish Mission School** in Pune. Missionaries showed him the worth of **education** and **social reform**.\n" +
        "- He opened a **school for girls** in Pune in **1848**, **supported widow remarriage** and fought **female infanticide** (स्त्री भ्रूण हत्या). In **1873** he founded the **Satyashodhak Samaj**.\n" +
        "- **Krishnarao Bhalekar** started the weekly **Deenbandhu** at Pune in **1877**, the start of **non-Brahmin journalism** (ब्राह्मणेतर पत्रकारिता). It answered **Vishnushastri Chiplunkar's** attacks on Phule.\n" +
        "- **Narayan Meghaji Lokhande** later edited Deenbandhu at Bombay and founded the **Bombay Mill Hands' Association** in **1884**.",
      table: {
        columns: ["Person", "Known for"],
        rows: [
          { cells: ["Jyotirao Phule", "Scottish Mission School; widow remarriage; against female infanticide"], pyqExampleId: "b888eca9-dbaf-481b-bf56-31ebeab6c93a" },
          { cells: ["Krishnarao Bhalekar", "Deenbandhu, 1877, the first non-Brahmin paper"], pyqExampleId: "5406ed19-9de4-4f26-8e9f-ba7c00a4b4e7" },
          { cells: ["Narayan Meghaji Lokhande", "Edited Deenbandhu at Bombay; Bombay Mill Hands' Association"], pyqExampleId: "5406ed19-9de4-4f26-8e9f-ba7c00a4b4e7" },
        ],
      },
      pyqExampleId: "b888eca9-dbaf-481b-bf56-31ebeab6c93a",
      selfCheckExample: {
        prompt: "Whose paper began non-Brahmin journalism by answering Chiplunkar's attacks on Phule?",
        steps: [
          "Chiplunkar attacked Phule in his Nibandhmala.",
          "The reply came in Deenbandhu, which Krishnarao Bhalekar started at Pune in 1877.",
        ],
        answer: "Krishnarao Bhalekar.",
      },
      practiceSet: [
        { prompt: "At which school did Phule learn the equality of man?", answer: "The Scottish Mission School, Pune" },
        { prompt: "In which year did Phule found the Satyashodhak Samaj?", answer: "1873" },
        { prompt: "Which workers' body did Narayan Meghaji Lokhande found in 1884?", answer: "The Bombay Mill Hands' Association" },
      ],
      traps: [
        {
          title: "Bhalekar started it, Lokhande carried it on",
          body: "**Lokhande** edited **Deenbandhu** at **Bombay** later. The man who **started** it at Pune in **1877** is **Krishnarao Bhalekar**.",
        },
        {
          title: "Durgaram and Narayan Guru are elsewhere",
          body: "**Durgaram Mancharam** worked in **Surat** and **Narayan Guru** in **Kerala**. The Pune pupil of the **Scottish Mission School** is **Phule**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscssrph-books",
      name: "Reformers and their books",
      intuition:
        "Maharashtra's reformers argued in print, and the paper tests each book against its author.",
      definition:
        "- **Jyotirao Phule**: **Gulamgiri** (1873), **Shetkaryacha Asud** (1883) and **Ishara** (1885).\n" +
        "- **Dadoba Pandurang**: **Dharmavivechan** (धर्मविवेचन).\n" +
        "- **Gopal Hari Deshmukh** (Lokhitwadi): **Jatibhed** and the **Shatapatre**.\n" +
        "- **Vitthal Ramji Shinde**: **Bhartiya Asprushatecha Prashna** (भारतीय अस्पृश्यतेचा प्रश्न).\n" +
        "- **Tukaram Tatya Padval**: **Jatibhed Viveksar** (जातीभेद विवेकसार, 1861), a book against caste published under the name **Ek Hindu**.",
      table: {
        columns: ["Book", "Author"],
        rows: [
          { cells: ["Ishara", "Jyotirao Phule"], pyqExampleId: "f523376a-52ea-4a21-8fe8-fa770164e44c" },
          { cells: ["Dharmavivechan", "Dadoba Pandurang"], pyqExampleId: "f523376a-52ea-4a21-8fe8-fa770164e44c" },
          { cells: ["Jatibhed", "Gopal Hari Deshmukh"], pyqExampleId: "f523376a-52ea-4a21-8fe8-fa770164e44c" },
          { cells: ["Bhartiya Asprushatecha Prashna", "Vitthal Ramji Shinde"], pyqExampleId: "f523376a-52ea-4a21-8fe8-fa770164e44c" },
          { cells: ["Jatibhed Viveksar", "Tukaram Tatya Padval"], pyqExampleId: "9a039c6b-1d5e-43ab-9020-d4a5b5f98869" },
        ],
      },
      pyqExampleId: "f523376a-52ea-4a21-8fe8-fa770164e44c",
      selfCheckExample: {
        prompt: "Who wrote Jatibhed Viveksar, and under what name was it published?",
        steps: [
          "The book attacked caste and appeared in 1861.",
          "It came out under the name Ek Hindu; its author was Tukaram Tatya Padval.",
        ],
        answer: "Tukaram Tatya Padval, as Ek Hindu.",
      },
      practiceSet: [
        { prompt: "Who wrote Bhartiya Asprushatecha Prashna?", answer: "Vitthal Ramji Shinde" },
        { prompt: "Which reformer wrote Dharmavivechan?", answer: "Dadoba Pandurang" },
        { prompt: "Name two books of Jyotirao Phule.", answer: "Any two of Gulamgiri, Shetkaryacha Asud and Ishara" },
      ],
      traps: [
        {
          title: "Jatibhed and Jatibhed Viveksar are different books",
          body: "**Jatibhed** is **Lokhitwadi's**. **Jatibhed Viveksar** is **Tukaram Tatya Padval's**, not Phule's.",
        },
        {
          title: "Ishara is Phule's, not Shinde's",
          body: "Both men wrote against caste. **Ishara** is **Phule's**; **Shinde's** book is **Bhartiya Asprushatecha Prashna**.",
        },
      ],
    },
  ],
};
