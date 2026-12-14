import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IC_RIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Citizenship and Fundamental Rights",
  title: "Citizenship and Fundamental Rights",
  oneLineDefinition:
    "Single citizenship, how it is lost and Overseas Citizenship, and the rights MPSC tests: remedies, preventive detention, Articles 20 and 21, admission to schools and the right against exploitation.",
  whyItMatters:
    "Nine questions in the bank: three on citizenship, six on Fundamental Rights, most of them statements to mark true or false.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsicri-citizenship",
      name: "Citizenship",
      intuition: "India has one citizenship (नागरिकत्व); the Citizenship Act, 1955 says how it is gained and lost.",
      definition:
        "- **Single citizenship**; **Part II**, Articles 5 to 11; the **Citizenship Act, 1955**.\n" +
        "- Lost by **termination** (voluntarily taking another country's citizenship) or **deprivation**: citizenship got by **fraud**, **disloyalty** to the Constitution, or a registered citizen jailed for **two years** within five years of registration.\n" +
        "- **Overseas Citizenship** (2003 Act) was first for people of Indian origin in **16 listed countries**, among them Finland, Israel, Cyprus and Portugal.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Single citizenship; Act of 1955; Part IV", "First two"], pyqExampleId: "057ff5b5-e0da-484f-8b51-241a296a27cc" },
          { cells: ["Citizenship ends: other citizenship; 18 months' jail; fraud; disloyalty", "All but the jail term"], pyqExampleId: "541eda28-fcc6-44a8-ab46-1023c67ffaa3" },
          { cells: ["Countries listed for Overseas Citizenship", "Finland, Israel, Cyprus, Portugal"], pyqExampleId: "086ba948-02b5-4fd3-844d-7adf7cb017cb" },
        ],
      },
      pyqExampleId: "541eda28-fcc6-44a8-ab46-1023c67ffaa3",
      selfCheckExample: {
        prompt: "Which Part of the Constitution covers citizenship?",
        steps: ["Part III is Fundamental Rights.", "Citizenship comes just before it."],
        answer: "Part II.",
      },
      practiceSet: [{ prompt: "In which year was the Citizenship Act passed?", answer: "1955" }],
      traps: [
        {
          title: "Two years, not 18 months",
          body: "A registered citizen may be deprived after a jail sentence of **two years** within five years of registration.",
        },
        {
          title: "Part II, not Part IV",
          body: "Part IV is the Directive Principles. Citizenship is **Part II**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsicri-rights",
      name: "Fundamental Rights",
      intuition: "Each Fundamental Right (मूलभूत अधिकार) question names an article; know its exact words and limits.",
      definition:
        "- **Article 32**: citizens move the courts; the **Supreme Court** issues writs; **Parliament may empower other courts** without cutting the Supreme Court's power. Enforcement is suspended only by the President under **Article 359** in an Emergency.\n" +
        "- **Article 22**: preventive detention up to **three months** without an advisory board.\n" +
        "- **Article 21**: 'procedure established by law', not 'due process'. **Article 20(2)**: no double punishment, but departmental proceedings are not covered. **Article 20(3)**: no self-incrimination, oral and documentary, in **criminal** cases only.\n" +
        "- **Article 14**: equality before law and equal protection. **Article 29(2)**: no denial of admission to state-run or aided schools on religion, race, caste or language.\n" +
        "- **Articles 23 and 24**: right against exploitation, no **trafficking** or **forced labour**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Constitutional remedies: move courts; SC writs; Parliament suspends; other courts empowered", "All but suspension by Parliament"], pyqExampleId: "71914631-9c55-4afd-9bfa-71757e5e7bf5" },
          { cells: ["Maximum preventive detention under Article 22", "3 months"], pyqExampleId: "3557972c-2cfe-4aef-869a-1da0595663d9" },
          { cells: ["Not correct: Article 21 'due process'; 20(2); 14", "Article 21 statement"], pyqExampleId: "ecdece75-c966-43d5-8878-75707f140d18" },
          { cells: ["Article barring denial of admission on religion, caste or language", "29"], pyqExampleId: "4128395b-9196-4405-8c5c-16b7e99dc417" },
          { cells: ["Right against exploitation", "No trafficking or forced labour"], pyqExampleId: "69ce5054-fbda-408a-a03e-96fce34ade6d" },
          { cells: ["Double jeopardy includes departmental cases; self-incrimination oral and documentary; civil too", "Only the second"], pyqExampleId: "ae010d0b-ff41-41d1-b2d0-00bb2aa4f90c" },
        ],
      },
      pyqExampleId: "ecdece75-c966-43d5-8878-75707f140d18",
      selfCheckExample: {
        prompt: "Does Article 20(3) protect a witness in a civil suit?",
        steps: ["It protects a person accused of an offence.", "Civil proceedings have no accused."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "Which article lets the President suspend enforcement of rights in an Emergency?", answer: "Article 359" }],
      traps: [
        {
          title: "Procedure, not due process",
          body: "Article 21's text says **procedure established by law**. 'Due process' is the American phrase.",
        },
        {
          title: "Parliament cannot suspend Article 32",
          body: "Only the **President**, during an Emergency, can suspend enforcement, under Article 359.",
        },
      ],
    },
  ],
};
