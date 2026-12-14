import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_SOURCES_NOTE: SubtopicNote = {
  subtopicName: "Sources and Features",
  title: "Sources and Features",
  oneLineDefinition:
    "Which country each borrowed feature came from, the facts of the signing and coming into force, and why India is called federal with a strong centre.",
  whyItMatters:
    "Nine questions in the bank, six on where features were borrowed from. A table of countries and their features answers most of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicso-sources",
      name: "Borrowed features",
      intuition: "Learn one line per country; the matching questions only ever pair a feature with its source.",
      definition:
        "- **Britain**: parliamentary and cabinet government, **rule of law**, **single citizenship**.\n" +
        "- **USA**: **Fundamental Rights**, judicial review, the Preamble, the method of removing the President.\n" +
        "- **Ireland**: **Directive Principles**, the **method of electing the President**.\n" +
        "- **Canada**: a **federation with a strong centre**, a Union of States.\n" +
        "- **Australia**: the **Concurrent List**, the **joint sitting** of the two Houses.\n" +
        "- **USSR**: the ideals of **social, economic and political justice**, and Fundamental Duties.\n" +
        "- **Japan**: **procedure established by law**.\n" +
        "- **Dates**: 284 members signed the Constitution on **24 January 1950**; it came into force on **26 January 1950**. The 42nd Amendment (1976) added 'Secular'.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Preamble; single citizenship; strong Centre; election of the President", "USA; UK; Canada; Ireland"], pyqExampleId: "b0000bd7-285b-4b5c-99b9-ae3903be885c" },
          { cells: ["Not borrowed from the British Constitution", "Concurrent List"], pyqExampleId: "95cb8072-4eb0-4853-bf3d-ae4e3170d485" },
          { cells: ["Directive Principles; Fundamental Rights; Concurrent List; Union of States", "Ireland; USA; Australia; Canada"], pyqExampleId: "a136e497-0e6f-4c0e-b623-f43618c91e6c" },
          { cells: ["288 signed on 26 Jan 1950; procedure from USA; joint sitting from Britain", "None of these is correct"], pyqExampleId: "2d59f891-8279-4416-bdb2-d5e8ed0f822a" },
          { cells: ["Not true: date, Secular, 1976, justice from USSR", "The Constitution was implemented on 26 Nov 1949"], pyqExampleId: "83d48a68-5e60-43f1-8ed4-927f782aec91" },
        ],
      },
      pyqExampleId: "a136e497-0e6f-4c0e-b623-f43618c91e6c",
      selfCheckExample: {
        prompt: "From which country's constitution did India take the idea of Fundamental Duties?",
        steps: ["Duties of citizens were written into the Soviet constitution.", "India added them in 1976."],
        answer: "The USSR.",
      },
      practiceSet: [
        { prompt: "From which country did India borrow the Directive Principles?", answer: "Ireland" },
        { prompt: "Which country gave the idea of a joint sitting of the two Houses?", answer: "Australia" },
      ],
      traps: [
        {
          title: "Procedure is Japan's",
          body: "'Procedure established by law' came from **Japan**. The USA has 'due process of law', a wider idea.",
        },
        {
          title: "Adopted is not enforced",
          body: "26 November 1949 is the date of **adoption**. The Constitution came into force on **26 January 1950**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicso-federal",
      name: "Federal and unitary features",
      intuition: "India has a federal frame (संघराज्य) with a strong centre bolted on; sort each feature into one of the two.",
      definition:
        "- **Federal features**: two sets of government, **division of powers**, a written and supreme Constitution, an **independent judiciary**, **bicameralism**, judicial review.\n" +
        "- **Unitary features**: a **single Constitution**, single citizenship, a **single integrated judiciary**, **All India Services**, a strong centre, emergency powers.\n" +
        "- **K. C. Wheare** called India a **unitary state with subsidiary federal features** rather than a federal state with subsidiary unitary features.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Does not support that India is a federal state", "Single Constitution"], pyqExampleId: "288a8799-6e5a-467b-b12f-803381b5203a" },
          { cells: ["K. C. Wheare on the Indian federal system", "Unitary state with subsidiary federal features"], pyqExampleId: "1da1182c-0c43-4a46-be22-7b56d19999b9" },
          { cells: ["Not federal features among All India Services, single judiciary, independent judiciary, division of powers", "All India Services and single judiciary"], pyqExampleId: "33c1d796-3c87-4dbd-9ddc-b1913ea63365" },
        ],
      },
      pyqExampleId: "33c1d796-3c87-4dbd-9ddc-b1913ea63365",
      selfCheckExample: {
        prompt: "Is single citizenship a federal or a unitary feature?",
        steps: ["In a full federation, like the USA, a person is a citizen of both the nation and a state.", "India gives only one citizenship, of India."],
        answer: "A unitary feature.",
      },
      practiceSet: [{ prompt: "Who described India as quasi-federal, a unitary state with subsidiary federal features?", answer: "K. C. Wheare" }],
      traps: [
        {
          title: "Independent, not single",
          body: "An **independent** judiciary is federal; a **single, integrated** judiciary is unitary. The words look alike.",
        },
        {
          title: "Bicameralism is federal",
          body: "The Rajya Sabha represents the states, so **bicameralism** supports federalism. A single Constitution does not.",
        },
      ],
    },
  ],
};
