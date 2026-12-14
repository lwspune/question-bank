import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_INM_GANDHI_NOTE: SubtopicNote = {
  subtopicName: "Gandhi and the Mass Movements",
  title: "Gandhi and the Mass Movements",
  oneLineDefinition:
    "Gandhi in South Africa and Ahmedabad, the Non-Cooperation programme, Mira Behn, the Dandi march, Dharasana and the Gandhi-Irwin Pact.",
  whyItMatters:
    "Eleven questions in the bank. Three name the Civil Disobedience Movement in the question, and two ask who worked beside Gandhi: Anasuya Sarabhai at Ahmedabad and Madeleine Slade. Learn what each movement asked people to do, and who led each satyagraha.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsinmga-early",
      name: "From South Africa to Non-Cooperation",
      intuition:
        "Gandhi learnt satyagraha in South Africa, tried it at Champaran, Kheda and Ahmedabad, then led the Non-Cooperation Movement (असहकार चळवळ) of 1920.",
      definition:
        "- Gandhi started the paper **Indian Opinion** at **Durban, South Africa**, in **1903**.\n" +
        "- In the **Ahmedabad mill workers' struggle** of 1918 his main woman colleague was **Anasuya Sarabhai**.\n" +
        "- The **Non-Cooperation** programme of 1920 asked Indians to boycott **government schools**, **law courts**, **legislatures** and **foreign cloth**. **Refusing tax** was kept back for a later stage.\n" +
        "- **Mira Behn** was **Madeleine Slade**, the daughter of a **British admiral**, who became Gandhi's disciple.",
      table: {
        columns: ["Fact", "Who or what"],
        rows: [
          { cells: ["Indian Opinion launched", "South Africa"], pyqExampleId: "e8b8f1ea-4fb7-4c0e-a759-d954efb2ac54" },
          { cells: ["Ahmedabad mill workers' struggle", "Anasuya Sarabhai"], pyqExampleId: "9fd1ad4b-debd-4421-a8be-966d0e52b659" },
          { cells: ["Mira Behn", "Madeleine Slade, an admiral's daughter"], pyqExampleId: "bd6a160e-43f2-4649-beb7-5b018df282a2" },
          { cells: ["Not in the Non-Cooperation programme", "Refusing to pay tax"], pyqExampleId: "918773c4-3a22-48d5-9601-88f228507e36" },
        ],
      },
      pyqExampleId: "918773c4-3a22-48d5-9601-88f228507e36",
      selfCheckExample: {
        prompt: "Name three boycotts in the Non-Cooperation programme of 1920.",
        steps: [
          "The programme asked Indians to withdraw from the institutions of British rule.",
          "So it called for boycotts of government schools, law courts, legislatures and foreign cloth.",
        ],
        answer: "Any three of: government schools, law courts, legislatures, foreign cloth.",
      },
      practiceSet: [
        { prompt: "Who was Mira Behn before she joined Gandhi?", answer: "Madeleine Slade, the daughter of a British admiral" },
        { prompt: "In which country did Gandhi launch the paper Indian Opinion?", answer: "South Africa (at Durban)" },
        { prompt: "Who worked beside Gandhi in the Ahmedabad mill workers' struggle?", answer: "Anasuya Sarabhai" },
      ],
      traps: [
        {
          title: "No tax refusal in the 1920 programme",
          body: "Schools, courts and foreign cloth were all boycotted in **1920**. **Non-payment of tax** was held back for a later stage, so it is the one that was **not part** of Non-Cooperation.",
        },
        {
          title: "Mira Behn is not Sister Nivedita",
          body: "**Sister Nivedita** was **Margaret Noble**, a disciple of **Vivekananda**. Gandhi's disciple, the admiral's daughter, was **Madeleine Slade (Mira Behn)**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsinmga-civil",
      name: "Civil Disobedience: Dandi, Dharasana and the pact",
      intuition:
        "Civil Disobedience (सविनय कायदेभंग) began with the Dandi march (दांडीयात्रा) of 1930 to break the salt law, and paused with the Gandhi-Irwin Pact (गांधी-आयर्विन करार) of 1931.",
      definition:
        "- **Motilal Nehru** compared the Dandi march to **Rama's march to Lanka**.\n" +
        "- **Sarojini Naidu** led the **Dharasana** satyagraha (धारासना सत्याग्रह) at the salt works in **1930**.\n" +
        "- **Khan Abdul Ghaffar Khan's Red Shirts** ran a non-violent campaign that included refusing taxes; **Rani Gaidinliu** rose in revolt as a girl and spent long years in jail.\n" +
        "- After the movement the Congress was **stronger in the villages** than in 1921 and 1922. The **business community supported the movement**, not the government.\n" +
        "- The **Gandhi-Irwin Pact (1931)** did **not** grant Purna Swaraj and did **not** abolish the salt tax: it only let people make salt for their own use.",
      table: {
        columns: ["Event", "Fact"],
        rows: [
          { cells: ["Dharasana salt satyagraha, 1930", "Led by Sarojini Naidu"], pyqExampleId: "9beabcf6-1501-4b2d-987d-d52841919385" },
          { cells: ["Gandhi-Irwin Pact, 1931", "No Purna Swaraj; salt tax kept"], pyqExampleId: "4f9671ac-8092-4136-ad65-e13af576114d" },
          { cells: ["Business community", "Supported the movement"], pyqExampleId: "2ad2767b-5315-4b59-9aa9-40e32f1a0d03" },
        ],
      },
      pyqExampleId: "9beabcf6-1501-4b2d-987d-d52841919385",
      selfCheckExample: {
        prompt: "Did the Gandhi-Irwin Pact abolish the salt tax?",
        steps: [
          "The pact of 1931 ended the first phase of Civil Disobedience.",
          "It let people living near the coast make salt for their own use, but the salt tax itself stayed.",
        ],
        answer: "No; it only allowed salt to be made for personal use.",
      },
      practiceSet: [
        { prompt: "Who led the satyagraha at the Dharasana salt works in 1930?", answer: "Sarojini Naidu" },
        { prompt: "Whose volunteers were called the Red Shirts?", answer: "Khan Abdul Ghaffar Khan's" },
        { prompt: "In which year was the Gandhi-Irwin Pact signed?", answer: "1931" },
      ],
      traps: [
        {
          title: "The pact gave neither Purna Swaraj nor an end to the salt tax",
          body: "Options that the pact **accepted Purna Swaraj**, **abolished the salt tax** or made **Gandhi resign from the Congress** are all false, so the answer is **none of the above**.",
        },
        {
          title: "Businessmen backed the movement",
          body: "Of the statements about Civil Disobedience, the false one is that the **business community supported the government**. It supported the movement.",
        },
      ],
    },
  ],
};
