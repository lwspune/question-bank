import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_RA_ETHICS_NOTE: SubtopicNote = {
  subtopicName: "Research ethics",
  title: "Research ethics",
  oneLineDefinition:
    "The rules a researcher must keep: no plagiarism (with the UGC 2018 penalties for each level of similarity), honest treatment of participants, and debriefing after any deception.",
  whyItMatters:
    "10 questions, from eight of the 20 shifts. Eight of them give a similarity percentage and ask for the level and the penalty under the UGC plagiarism regulations of 2018, for a student's thesis or a teacher's publication. The other two ask about deception: telling participants something false, and revealing it afterwards.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnraet-levels",
      name: "Similarity levels and penalties for students",
      intuition:
        "Find the band first, then read off the penalty. Every plagiarism question is a lookup in one small table.",
      definition:
        "- The rules come from the **UGC (Promotion of Academic Integrity and Prevention of Plagiarism in Higher Educational Institutions) Regulations, 2018**.\n" +
        "- Plagiarism is measured as the percentage of **similarity**, in four levels: **Level 0** up to 10%, **Level 1** above 10% up to 40%, **Level 2** above 40% up to 60%, **Level 3** above 60%.\n" +
        "- The bands are written as 'above 10% to 40%', so a value on the edge, such as 40%, belongs to the lower level.\n" +
        "- Not counted as similarity: quoted work used with permission or acknowledgement, the references and bibliography, the table of contents, preface and acknowledgements, and generic terms, laws, standard symbols, equations and common knowledge.\n" +
        "- **For a student's thesis or dissertation:** Level 0 brings no penalty. Level 1: submit a **revised script within six months** at most. Level 2: **debarred from submitting a revised script for one year**. Level 3: **registration for the programme is cancelled**.",
      table: {
        columns: ["Level", "Similarity", "Penalty for a student's thesis"],
        rows: [
          { cells: ["Level 0", "Up to 10%", "None: minor similarity"] },
          {
            cells: ["Level 1", "Above 10% up to 40%", "Submit a revised script within six months"],
            pyqExampleId: "9b224ee5-e028-414f-9ad7-badd97e1be3f",
            noteAmber: "30 August 2024, Shift 2: 13% means a revised thesis within six months.",
          },
          { cells: ["Level 2", "Above 40% up to 60%", "Debarred from submitting a revised script for one year"] },
          {
            cells: ["Level 3", "Above 60%", "Registration for the programme cancelled"],
            pyqExampleId: "a27d2a07-19b2-4d9b-b98d-f3c9b64920cb",
            noteAmber: "30 August 2024, Shift 1: 61% is the only option above 60%.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Three Ph.D. theses show 35%, 52% and 64% similarity. What happens to each student under the 2018 regulations?",
        steps: [
          "35% is above 10% and not above 40%: Level 1, a revised script within six months.",
          "52% is above 40% and not above 60%: Level 2, debarred from submitting a revised script for one year.",
          "64% is above 60%: Level 3, registration cancelled.",
        ],
        answer: "35%: revise within six months. 52%: one-year bar. 64%: registration cancelled",
      },
      practiceSet: [
        { prompt: "A thesis shows 8% similarity. What is the penalty?", answer: "None. Up to 10% is Level 0, minor similarity." },
        { prompt: "Is a thesis with exactly 40% similarity at Level 1 or Level 2?", answer: "Level 1, which runs above 10% up to 40%." },
        { prompt: "Which level of similarity cancels a student's registration?", answer: "Level 3, above 60%" },
        { prompt: "Is the bibliography of a thesis counted as similarity?", answer: "No. References and the bibliography are excluded." },
      ],
      pyqExampleId: "8b3e13db-51a5-463c-8627-7a00fc9ab546",
      traps: [
        {
          title: "Level 2 is a bar, not an instant revision",
          body: "Only Level 1 sends the student straight back to revise within six months. At Level 2 the student may not submit a revised script for one year.",
        },
        {
          title: "Count the options against the band",
          body: "These items list five percentages. Mark each one's level before reading the answer choices; a single value placed in the wrong band changes the option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnraet-teachers",
      name: "Penalties for teachers' publications",
      intuition:
        "For teachers the levels are the same; what changes is the price: the manuscript, then increments, then the right to guide research students.",
      definition:
        "- The same four levels apply to a faculty member's **academic and research publications**.\n" +
        "- **Level 0** (up to 10%): no penalty.\n" +
        "- **Level 1** (above 10% up to 40%): **withdraw the manuscript**.\n" +
        "- **Level 2** (above 40% up to 60%): withdraw the manuscript, **denial of one annual increment**, and not allowed to supervise new Master's, M.Phil. or Ph.D. students for **two years**.\n" +
        "- **Level 3** (above 60%): withdraw the manuscript, **denial of two successive annual increments**, and not allowed to supervise new Master's, M.Phil. or Ph.D. students for **three years**.",
      table: {
        columns: ["Level", "Similarity", "Penalty for a teacher's publication"],
        rows: [
          { cells: ["Level 0", "Up to 10%", "None"] },
          { cells: ["Level 1", "Above 10% up to 40%", "Withdraw the manuscript"] },
          {
            cells: ["Level 2", "Above 40% up to 60%", "Withdraw; one annual increment denied; no new research students for two years"],
            pyqExampleId: "5f26330d-c968-4dff-a697-9ce65945067f",
            noteAmber: "29 August 2024, Shift 1: two years without supervising means Level 2, so 44%.",
          },
          { cells: ["Level 3", "Above 60%", "Withdraw; two successive increments denied; no new research students for three years"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "One teacher's article shows 47% similarity and another's shows 66%. For each, how many annual increments are denied, and for how long may they not take new research students?",
        steps: [
          "47% lies above 40% and up to 60%: Level 2, one increment and two years.",
          "66% lies above 60%: Level 3, two successive increments and three years.",
        ],
        answer: "47%: one increment, two years. 66%: two successive increments, three years",
      },
      practiceSet: [
        { prompt: "A teacher's paper shows 25% similarity. What must the teacher do?", answer: "Withdraw the manuscript (Level 1)." },
        { prompt: "For how long is a Level 3 teacher barred from supervising new research students?", answer: "Three years" },
        { prompt: "Which level costs a teacher one annual increment?", answer: "Level 2, above 40% up to 60%" },
        { prompt: "Does a teacher lose an increment at Level 1?", answer: "No. Level 1 only requires withdrawing the manuscript." },
      ],
      pyqExampleId: "0263c2e2-fd2e-4d7e-9e3f-e30bc9ed3dee",
      traps: [
        {
          title: "One increment or two",
          body: "One annual increment is the Level 2 penalty; two successive increments are Level 3. A percentage above 60% never answers a question about one increment.",
        },
        {
          title: "Two years or three",
          body: "The supervision bar is two years at Level 2 and three years at Level 3. Match the years to the level before you match the percentage.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnraet-deception",
      name: "Deception and debriefing",
      intuition:
        "If a study must mislead people, the researcher owes them the truth and peace of mind before they leave.",
      definition:
        "- **Informed consent:** participants are told what the study involves and agree freely; they may **withdraw** at any time, and their data are kept **confidential**.\n" +
        "- **Active deception:** deliberately telling participants something false, for example about the purpose of a session.\n" +
        "- **Passive deception:** withholding information, such as not revealing the full aim of the study.\n" +
        "- **Debriefing** follows any study that used deception. It has two parts: **dehoaxing**, telling participants about the deception or ruses used, and **desensitizing**, removing any stress or discomfort the study caused.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          {
            cells: ["Active deception", "Telling participants something false on purpose"],
            pyqExampleId: "27964221-a83a-43e5-99be-3322b8c390db",
            noteAmber: "23 August 2024, Shift 1.",
          },
          { cells: ["Passive deception", "Withholding information from participants"] },
          { cells: ["Debriefing", "Explaining the study to participants after it ends"] },
          { cells: ["Dehoaxing", "The part of debriefing that reveals the deception"] },
          { cells: ["Desensitizing", "The part of debriefing that removes any stress caused"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Volunteers were told their test score was poor, although it was not. Afterwards the researcher tells them the truth and then talks with them until they feel at ease. Name the two steps.",
        steps: [
          "Telling them the score was false reveals the deception: dehoaxing.",
          "Helping them feel at ease removes the distress the study caused: desensitizing.",
        ],
        answer: "Dehoaxing, then desensitizing (together, debriefing)",
      },
      practiceSet: [
        { prompt: "A researcher does not mention the real aim of a study. Is this active or passive deception?", answer: "Passive deception" },
        { prompt: "Which part of debriefing removes stress caused by the study?", answer: "Desensitizing" },
        { prompt: "When does debriefing take place?", answer: "After the participant's part in the study is over." },
        { prompt: "May a participant leave a study halfway?", answer: "Yes. The right to withdraw is part of informed consent." },
      ],
      pyqExampleId: "b031b339-a7cf-4f23-8de2-e8c7b667f804",
      traps: [
        {
          title: "Dehoaxing reveals, desensitizing reassures",
          body: "Revealing the trick is dehoaxing. Easing the distress it caused is desensitizing. An option offering desensitization for 'telling participants of the deception' is wrong.",
        },
      ],
    },
  ],
};
