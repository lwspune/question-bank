import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IC_SOURCES_NOTE: SubtopicNote = {
  subtopicName: "Sources, Secularism and Conventions",
  title: "Sources, Secularism and Conventions",
  oneLineDefinition:
    "Which country each borrowed feature came from, Britain's constitution and modern constitutionalism, what Indian secularism means, and which practices are conventions rather than provisions.",
  whyItMatters:
    "Nine questions in the bank. Three are matching tables of features and countries, so one list of sources answers a third of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsicso-borrowed",
      name: "Borrowed features",
      intuition: "Learn the sources country by country; MPSC pairs them both ways.",
      definition:
        "- **Government of India Act, 1935**: the office of the **Governor**, the federal scheme, emergency provisions.\n" +
        "- **Britain**: **parliamentary government**, **single citizenship**, rule of law.\n" +
        "- **USA**: **judicial review**, Fundamental Rights, the **Vice-President**.\n" +
        "- **Ireland**: **Directive Principles**, the President's **nomination** of Rajya Sabha members.\n" +
        "- **Australia**: the **Concurrent List**. **Canada**: a federation called a **'Union'** with a strong Centre. **South Africa**: the way **Rajya Sabha members are elected**, and amendment procedure.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Governor, judicial review, Directive Principles, parliamentary system", "1935 Act, USA, Ireland, Britain"], pyqExampleId: "e22d10ae-4738-4339-acee-bc879f2da09b" },
          { cells: ["Single citizenship, judicial review, Directive Principles, Concurrent List", "UK, USA, Ireland, Australia"], pyqExampleId: "0d340163-0c6b-4781-9632-e4c3ec74f692" },
          { cells: ["Vice-President USA; 'Union' Canada; Rajya Sabha election South Africa; nomination Ireland", "All four"], pyqExampleId: "ad893a43-f2f4-4dfa-a9a8-44cb72621c83" },
        ],
      },
      pyqExampleId: "e22d10ae-4738-4339-acee-bc879f2da09b",
      selfCheckExample: {
        prompt: "From which constitution did India take the Concurrent List?",
        steps: ["Ireland gave the Directive Principles.", "The shared list of subjects came from a federation in the Pacific."],
        answer: "Australia.",
      },
      practiceSet: [{ prompt: "From where did India borrow the office of the Governor?", answer: "Government of India Act, 1935" }],
      traps: [
        {
          title: "Two Irish ideas",
          body: "Ireland gave both the **Directive Principles** and the **nomination** of Rajya Sabha members for special knowledge.",
        },
        {
          title: "Canada's word",
          body: "Calling India a **'Union'** with a strong Centre is Canadian. Judicial review is American.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsicso-nature",
      name: "Constitutionalism, secularism, conventions",
      intuition: "Some features are written, some are habits; MPSC asks you to tell them apart.",
      definition:
        "- **Britain**: an **unwritten**, the **most flexible** constitution, with **Parliament supreme**. Modern **constitutionalism** (संविधानवाद) began in **America**.\n" +
        "- A democracy may be a **republic** (India, the USA) or not (Britain, a monarchy).\n" +
        "- **Secular** (धर्मनिरपेक्ष) India: **no state religion**, **equal treatment** of all religions, **freedom of faith and worship**, and no religious instruction in wholly state-funded institutions. Its secularism is called a **mosaic**: groups keep their identity inside a composite culture.\n" +
        "- **Conventions**, not provisions: the **Public Accounts Committee chairman** from the Opposition. The Constitution has no domicile rule for a Governor and no religious seat on the Supreme Court.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not correct: Britain unwritten; Parliament supreme; most flexible", "None"], pyqExampleId: "48cebda6-08b3-421c-a992-c2a04b94d194" },
          { cells: ["Country where modern constitutionalism started", "America"], pyqExampleId: "6449bd62-1a36-40b4-a8c0-9c7a07a0f33b" },
          { cells: ["Some democracies are republics; some are not", "Both correct"], pyqExampleId: "2ac41df3-03ef-49f7-8b39-a7fcdedd9178" },
          { cells: ["Why Indian secularism is a mosaic frame", "All four reasons"], pyqExampleId: "c7e336d9-9ead-4719-bb39-450b639a1909" },
          { cells: ["A secular state means", "No preference, equal treatment, freedom of faith"], pyqExampleId: "e6f2e4e0-e140-478f-ba74-855d54853b90" },
          { cells: ["Constitutional provisions: Governor from another state; a Muslim judge; PAC chair from Opposition", "None of them"], pyqExampleId: "d0849183-0392-485a-bd15-ca6fa9e138f0" },
        ],
      },
      pyqExampleId: "d0849183-0392-485a-bd15-ca6fa9e138f0",
      selfCheckExample: {
        prompt: "Which article bars religious instruction in wholly state-funded institutions?",
        steps: ["It is among the freedom of religion articles.", "Article 25 is freedom of conscience; 28 is about instruction."],
        answer: "Article 28.",
      },
      practiceSet: [{ prompt: "Is the rule that the Governor comes from another state a provision or a convention?", answer: "A convention" }],
      traps: [
        {
          title: "Practice is not provision",
          body: "A Governor from outside the state and a PAC chairman from the Opposition are **conventions**. The Constitution says neither.",
        },
        {
          title: "No exception for instruction",
          body: "'Every institution is free to impart religious instruction' is wrong: wholly state-funded ones may not.",
        },
      ],
    },
  ],
};
