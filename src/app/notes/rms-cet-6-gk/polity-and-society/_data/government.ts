import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_PS_GOVERNMENT_NOTE: SubtopicNote = {
  subtopicName: "How India Is Governed",
  title: "How India Is Governed",
  oneLineDefinition:
    "Parliament has two Houses: the Lok Sabha, elected by the people every five years, and the Rajya Sabha, elected by the state assemblies; the President heads the State and the Prime Minister heads the Government.",
  whyItMatters:
    "Six questions are here: two EASY, three MODERATE and one HARD. Four are about Parliament (how often the Lok Sabha is elected, which Lok Sabha was sitting, who elects the Rajya Sabha, and the head of the Government), one asks a Supreme Court judge's retirement age and one asks which place is a Union Territory.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6psgo-parliament",
      name: "The two Houses of Parliament",
      intuition:
        "The Lok Sabha is the House of the People: you vote for its members directly. The Rajya Sabha is the Council of States: its members are chosen by the members of each state's assembly, so it speaks for the states.",
      definition:
        "- **Parliament** = the President + the **Lok Sabha** + the **Rajya Sabha**.\n" +
        "- The Lok Sabha is elected for **5 years**. Each new election starts a new numbered Lok Sabha: the **17th** sat from 2019 to 2024 and the **18th** from June 2024.\n" +
        "- The Rajya Sabha is a **permanent House**: it is never dissolved. Each member serves **6 years**, and one-third of them retire every 2 years.\n" +
        "- The **Speaker** runs the Lok Sabha. The **Vice-President** chairs the Rajya Sabha.",
      table: {
        columns: ["Point", "Lok Sabha", "Rajya Sabha"],
        rows: [
          { cells: ["Also called", "House of the People", "Council of States"] },
          { cells: ["Members chosen by", "the people, directly", "elected members of the state Legislative Assemblies"] },
          { cells: ["Term", "5 years for the House", "6 years for each member; the House is never dissolved"] },
          { cells: ["Presiding officer", "Speaker", "Vice-President of India"] },
          { cells: ["Minimum age of a member", "25 years", "30 years"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which House of Parliament is never dissolved?",
        steps: ["Only a third of its members change at a time."],
        answer: "The Rajya Sabha",
      },
      practiceSet: [
        { prompt: "For how many years is a member of the Rajya Sabha elected?", answer: "6 years" },
        { prompt: "Who presides over the Lok Sabha?", answer: "The Speaker" },
        { prompt: "Who chairs the Rajya Sabha?", answer: "The Vice-President of India" },
        { prompt: "What is the minimum age to become a member of the Lok Sabha?", answer: "25 years" },
      ],
      pyqExampleId: "f7c97bbd-e6a9-4198-9277-8694e545b176",
      traps: [
        {
          title: "Which Lok Sabha depends on the year",
          body: "A question about the present Lok Sabha means the one sitting when the paper was set: the 17th until 2024, the 18th after.",
        },
        {
          title: "Nominated members",
          body: "Not every Rajya Sabha member is elected: the President nominates 12 for their work in art, science, literature or social service.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6psgo-heads",
      name: "Heads, judges and Union Territories",
      intuition:
        "India has a head of State, the President, who acts on advice, and a head of Government, the Prime Minister, who runs the country with the Council of Ministers. States have a Governor and a Chief Minister in the same two roles.",
      definition:
        "- The **President** is the **head of State** and the Supreme Commander of the armed forces.\n" +
        "- The **Prime Minister** is the **head of Government**.\n" +
        "- In a state: the **Governor** is the head and the **Chief Minister** leads the government.\n" +
        "- A **Supreme Court** judge retires at **65**; a **High Court** judge at **62**.\n" +
        "- India has **28 states** and **8 Union Territories**. A Union Territory is run by the Centre.",
      table: {
        columns: ["Union Territory", "Remember"],
        rows: [
          { cells: ["Delhi", "the national capital, with its own assembly"] },
          { cells: ["Jammu and Kashmir", "a Union Territory since 2019, with an assembly"] },
          { cells: ["Ladakh", "made a separate Union Territory in 2019"] },
          { cells: ["Puducherry", "has its own assembly"] },
          { cells: ["Chandigarh", "capital of both Punjab and Haryana"] },
          { cells: ["Andaman and Nicobar Islands", "islands in the Bay of Bengal"] },
          { cells: ["Lakshadweep", "islands in the Arabian Sea"] },
          { cells: ["Dadra and Nagar Haveli and Daman and Diu", "two territories joined in 2020"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who is the head of State of India?",
        steps: ["The head of State is a different post from the head of Government."],
        answer: "The President",
      },
      practiceSet: [
        { prompt: "Who leads the government of a state?", answer: "The Chief Minister" },
        { prompt: "Who is the Supreme Commander of India's armed forces?", answer: "The President" },
        { prompt: "At what age does a High Court judge retire?", answer: "62" },
        { prompt: "Is Puducherry a state or a Union Territory?", answer: "A Union Territory" },
      ],
      pyqExampleId: "389a32b7-9bdb-4537-abc7-fab66b9feeca",
      traps: [
        {
          title: "One capital, two states",
          body: "Chandigarh is a Union Territory and also the capital of both Punjab and Haryana.",
        },
        {
          title: "Governor and Chief Minister",
          body: "The Governor is the head of a state, as the President is of India. The Chief Minister leads the state government, as the Prime Minister leads India's.",
        },
      ],
    },
  ],
};
