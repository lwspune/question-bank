import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IC_FEDERAL_NOTE: SubtopicNote = {
  subtopicName: "Federal Character, States and Territory",
  title: "Federal Character, States and Territory",
  oneLineDefinition:
    "Where residuary powers lie, what makes India less federal and how scholars describe it, Articles 1 to 4 on new states, the Parts of the Constitution, Delhi and the special provisions of Article 371.",
  whyItMatters:
    "Ten questions in the bank: three on federalism and seven on states and territory, where Article 3's procedure and Article 371's list come up most.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsicfe-federal",
      name: "How federal is India",
      intuition: "India is a union (संघराज्य) with a strong Centre; the features that strengthen the Centre are the ones that make it less federal.",
      definition:
        "- **Residuary powers**: India, the **Centre**; Canada, the **Centre**; USA, the **states**; the 1935 Act, the **Governor General**.\n" +
        "- Less federal features: residuary powers with the Centre, the President's **veto over state bills**, and the Union's power to change a state's **name, area and boundary without its consent**. The division of powers itself is a federal feature.\n" +
        "- Descriptions: **K. C. Wheare**, 'quasi-federal'; **Morris-Jones**, 'bargaining federalism'; **Granville Austin**, 'cooperative federalism'.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Residuary powers: 1935 Act Governor General; USA states; Canada provinces", "First two"], pyqExampleId: "bae9d437-0ad8-43d6-835b-76815fdd4677" },
          { cells: ["Features whose absence would make India more federal", "Residuary with Centre, veto, boundaries without consent"], pyqExampleId: "ca2af469-4e67-4d6e-8596-bdd6749cd70a" },
          { cells: ["Wheare, Morris-Jones, Strong, Austin on Indian federalism", "All four correct"], pyqExampleId: "215bdc02-d765-4ea1-9758-7a7ff83945b7" },
        ],
      },
      pyqExampleId: "ca2af469-4e67-4d6e-8596-bdd6749cd70a",
      selfCheckExample: {
        prompt: "In which federation are residuary powers left to the states?",
        steps: ["India and Canada give them to the Centre.", "The older federation leaves them with its states."],
        answer: "The USA.",
      },
      practiceSet: [{ prompt: "Who called Indian federalism 'cooperative federalism'?", answer: "Granville Austin" }],
      traps: [
        {
          title: "Canada is centralised",
          body: "Canada, like India, gives residuary powers to the **Centre**, not the provinces.",
        },
        {
          title: "Division of powers is federal",
          body: "Removing the division of powers would make India **less** federal, so it never belongs in the 'if absent, more federal' list.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsicfe-territory",
      name: "States and territory",
      intuition: "Parliament can redraw the map by an ordinary law, but only on the President's recommendation.",
      definition:
        "- **Part I, Articles 1 to 4**: the **Union and its territory**. **Article 2**: admitting or establishing states **not already in** the Union. **Article 3**: forming new states and changing existing ones.\n" +
        "- An Article 3 bill needs the **President's recommendation**, is referred to the **state legislature** for views within a set time, may start in **either House**, and passes by a **simple majority**; Parliament is **not bound** by the state's views.\n" +
        "- **Parts**: I Union and territory, II **citizenship**, III **Fundamental Rights**, IX **Panchayats**.\n" +
        "- **Article 239AA**: the **National Capital Territory of Delhi**.\n" +
        "- **Article 371** series: Maharashtra and Gujarat 371, **Nagaland 371A** (no Act of Parliament on Naga religious or social practices without its Assembly), Assam 371B, Manipur 371C, Sikkim 371F, Mizoram 371G. **Tripura and Jharkhand** have none.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Article 2 new states; Article 3 changes; Article 3 bill only in Lok Sabha", "First two"], pyqExampleId: "0fa096a6-d6fc-4335-b0d4-bc2a5144816e" },
          { cells: ["Not correct about forming a new state", "Needs a special majority"], pyqExampleId: "24e95532-16ce-4bed-9c0f-9f90b5a1d32a" },
          { cells: ["Articles 1 to 4 are about", "The Union and its territory"], pyqExampleId: "7799dd0e-39fb-4c8d-ad3a-9d807d0066a1" },
          { cells: ["Article on the National Capital Territory of Delhi", "239AA"], pyqExampleId: "f8d7f0b3-7920-46e4-848b-2899f112bc05" },
          { cells: ["Part I, III, IX, II", "Union and territory, Fundamental Rights, Panchayati Raj, citizenship"], pyqExampleId: "9905ed1b-35f1-484a-99bd-eb5fdaf19f75" },
          { cells: ["Nagaland: 371A; Naga practices need Assembly approval; Tuensang most developed", "First two"], pyqExampleId: "3e1c92c4-bd68-4e80-ab4e-a87972b35012" },
          { cells: ["States with no special provision under Article 371", "Tripura and Jharkhand"], pyqExampleId: "8bb9b0e9-aa75-46a4-839b-05e4b72f1132" },
        ],
      },
      pyqExampleId: "24e95532-16ce-4bed-9c0f-9f90b5a1d32a",
      selfCheckExample: {
        prompt: "Must Parliament accept a state legislature's views on a bill changing its boundary?",
        steps: ["The bill is referred to the state for views.", "Article 3 does not make those views binding."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "Which Part of the Constitution deals with citizenship?", answer: "Part II" }],
      traps: [
        {
          title: "Simple majority",
          body: "Forming a new state is **not** an amendment under Article 368 (Article 4), so a simple majority is enough.",
        },
        {
          title: "Either House",
          body: "An Article 3 bill may begin in **either** House; only the President's recommendation is required first.",
        },
      ],
    },
  ],
};
