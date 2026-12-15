import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_EL_INDIA_NOTE: SubtopicNote = {
  subtopicName: "Indian Laws and Institutions",
  title: "Indian Laws and Institutions",
  oneLineDefinition:
    "India's landmark year for environment law, the main laws and rules with their years, the Forest Research Institute and SAFAR.",
  whyItMatters:
    "Six questions in the bank, four of them on laws and rules. Learn the laws as a timeline.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscselin-laws",
      name: "Laws and rules",
      intuition:
        "India's environment laws (पर्यावरणा संबंधी कायदे) followed the 1972 Stockholm meeting, one act or rule at a time.",
      definition:
        "- **1972**: the National Committee on Environmental Planning and Coordination (NCEPC) was set up, the landmark year.\n" +
        "- **1986**: the **Environment (Protection) Act**.\n" +
        "- **1991**: the **Ecomark** scheme for labelling environment-friendly products.\n" +
        "- **1998**: the **Biomedical Waste** Rules. **2000**: the **Municipal Solid Wastes** Rules.\n" +
        "- Under the **Hazardous Waste Rules, 2008**, the **Ministry of Environment and Forests** is the nodal ministry for hazardous waste crossing India's borders.\n" +
        "- Under the recycled plastics rules, carry bags must be **at least 20 microns** thick.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Landmark year when NCEPC was set up", "1972"], pyqExampleId: "7743fe7a-ccc1-4e4a-a970-0a75e96445ec" },
          { cells: ["Match the Environment Protection Act, ecolabel, biomedical and solid waste rules with years", "1986, 1991, 1998, 2000"], pyqExampleId: "38bf4b54-f854-4d79-bb84-8a50707f108c" },
          { cells: ["Nodal ministry for transboundary hazardous waste", "Environment and Forests"], pyqExampleId: "99383114-5bb0-4ead-a0bd-3145d116cc92" },
          { cells: ["Thickness of recycled-plastic carry bags", "None of the 'less than' options: at least 20 microns"], pyqExampleId: "e0104c49-2642-47f1-a45a-c2ac18e79979" },
        ],
      },
      pyqExampleId: "38bf4b54-f854-4d79-bb84-8a50707f108c",
      selfCheckExample: {
        prompt: "Which 1984 disaster pushed India to pass the Environment (Protection) Act?",
        steps: ["A gas leak at a pesticide plant killed thousands of people.", "It happened in the capital of Madhya Pradesh."],
        answer: "The Bhopal gas tragedy.",
      },
      practiceSet: [{ prompt: "In which year was the Environment (Protection) Act passed?", answer: "1986" }],
      traps: [
        {
          title: "The rules come in order",
          body: "Ecomark (1991) came before the waste rules: **biomedical waste 1998**, then **municipal solid waste 2000**.",
        },
        {
          title: "Not the external affairs ministry",
          body: "Waste crossing borders sounds like foreign affairs, but the nodal ministry is **Environment and Forests**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscselin-bodies",
      name: "Institutions",
      intuition: "Two bodies come up: the Forest Research Institute at Dehradun and SAFAR, the air-quality forecasting system.",
      definition:
        "- The **Forest Research Institute** is at **Dehradun**, Uttarakhand. A forest school opened there in **1878**, the Imperial Forest Research Institute was founded in **1906**, and it became a **deemed university in 1991**.\n" +
        "- **SAFAR** (System of Air Quality and Weather Forecasting and Research) runs in **Delhi, Pune, Mumbai and Ahmedabad**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Statements on the Forest Research Institute", "Only Dehradun and deemed university 1991"], pyqExampleId: "cdcf0d7a-f53d-476c-ae0e-a8a2788b13bd" },
          { cells: ["Four cities of SAFAR", "Delhi, Pune, Ahmedabad, Mumbai"], pyqExampleId: "b5e521e0-2b59-4777-9bf8-4a9cde6c721d" },
        ],
      },
      pyqExampleId: "b5e521e0-2b59-4777-9bf8-4a9cde6c721d",
      selfCheckExample: {
        prompt: "Which Pune institute developed SAFAR?",
        steps: [
          "SAFAR was built by the Pune institute that studies the monsoon and the weather.",
          "That institute works under the Ministry of Earth Sciences.",
        ],
        answer: "The Indian Institute of Tropical Meteorology (IITM), Pune.",
      },
      practiceSet: [{ prompt: "In which city is the Forest Research Institute?", answer: "Dehradun" }],
      traps: [
        {
          title: "1906 is the institute, not the school",
          body: "The forest **school** dates from 1878. **1906** is when the Imperial Forest Research Institute was founded.",
        },
      ],
    },
  ],
};
