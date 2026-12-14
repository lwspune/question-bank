import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_PARLIAMENT_NOTE: SubtopicNote = {
  subtopicName: "President, Parliament and Emergency",
  title: "President, Parliament and Emergency",
  oneLineDefinition:
    "The President and Vice-President, the Council of Ministers and the Attorney General, the three emergencies, and Parliament's houses, motions, committees and money articles.",
  whyItMatters:
    "Nineteen questions in the bank: nine on the Union executive and emergencies, ten on Parliament and its money. Most give an article number and ask what it says.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicpa-executive",
      name: "President, ministers and emergencies",
      intuition: "The President (राष्ट्रपती) acts on the advice of ministers who answer to the Lok Sabha; the article numbers carry the marks.",
      definition:
        "- **President**: elected by the **elected members of both Houses and of the state Legislative Assemblies** (not by MPs alone). Article 54 election, 55 manner of election, **58 qualifications**, **61 impeachment** for violating the Constitution. He can **dissolve the Lok Sabha** and **address Parliament**.\n" +
        "- **Vice-President**: Article 63; Article 64 makes him Chairman of the Rajya Sabha; must be **35** and qualified for the **Rajya Sabha** (Article 66).\n" +
        "- **Council of Ministers**: Article 74 aids and advises the President; **Article 75** makes it **collectively responsible to the Lok Sabha**. The word **'Cabinet'** appears only in **Article 352**.\n" +
        "- **Attorney General** (महान्यायवादी): **Article 76**; first was **M. C. Setalvad**; may be heard in every court, and may **speak and take part** in either House and its committees, but **cannot vote**.\n" +
        "- **Emergencies**, Articles 352 to 360: **352 national**, **356 state** (President's rule), **360 financial**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["President elected by MPs only; can dissolve Lok Sabha; can address Parliament", "Only the last two"], pyqExampleId: "f796b2ed-2514-4548-b042-b83342047759" },
          { cells: ["Article 58 gives qualifications; impeachment for violating the Constitution", "Both correct"], pyqExampleId: "b0294a72-70f3-4da2-8c69-d471e696b8a5" },
          { cells: ["Vice-President: citizen; 45 years; qualified for Lok Sabha: incorrect ones", "The age and the House"], pyqExampleId: "5511445e-4869-4138-a082-ac00b64c4df5" },
          { cells: ["Article making ministers responsible to the Lok Sabha", "Article 75"], pyqExampleId: "5c5321a8-93ca-4334-adc8-09de54abb41f" },
          { cells: ["Article where the word 'Cabinet' appears", "Article 352"], pyqExampleId: "9c39a9b2-9a8b-46a0-8ea6-a16d9cdea65e" },
          { cells: ["Attorney General can take part, sit on a committee, speak, vote", "All but vote"], pyqExampleId: "d7022a93-d2aa-476c-bdf9-b160e852e485" },
          { cells: ["Setalvad first; heard in all courts; can vote in Parliament: incorrect", "Only the vote"], pyqExampleId: "343f877e-3011-4e65-9495-758e3b15f425" },
          { cells: ["Correctly matched article", "Attorney General, Article 76"], pyqExampleId: "de6a1b47-c1c1-4751-842b-cb6133fedb7b" },
          { cells: ["352 to 360 emergencies; 356 state; 360 national", "First two correct"], pyqExampleId: "d3d142d8-08e5-46a3-bf5c-c91469a496fb" },
        ],
      },
      pyqExampleId: "5511445e-4869-4138-a082-ac00b64c4df5",
      selfCheckExample: {
        prompt: "What is the minimum age to be elected President of India?",
        steps: ["Article 58 sets the qualifications.", "The age is the same as for the Vice-President."],
        answer: "35 years.",
      },
      practiceSet: [{ prompt: "Which article provides for a financial emergency?", answer: "Article 360" }],
      traps: [
        {
          title: "Rajya Sabha, not Lok Sabha",
          body: "The Vice-President chairs the Rajya Sabha, so he must be qualified for the **Rajya Sabha**, at **35**, not 45.",
        },
        {
          title: "360 is financial",
          body: "Article **352** is the national emergency. **360** is the financial emergency.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicpa-parliament",
      name: "Parliament and its money",
      intuition: "Parliament (संसद) is the President plus two Houses; its money work runs on four article numbers.",
      definition:
        "- **Article 79**: Parliament is the President and the two Houses; Article 81 is the Lok Sabha.\n" +
        "- The **Provisional Parliament** (1950 to 1952) had **one House**. Rajya Sabha members serve **six years**, like US Senators.\n" +
        "- The **Fourth Schedule** allots Rajya Sabha seats; seats go by population, so small Union Territories get none. In 2017 only **Delhi and Puducherry** of the seven had seats.\n" +
        "- A **Constitution Amendment Bill** must pass **each House separately by a special majority**.\n" +
        "- A **no-confidence motion** is not in the Constitution; it can be moved **only in the Lok Sabha**.\n" +
        "- **Public Accounts Committee** (लोकलेखा समिती): 22 members, **7 from the Rajya Sabha**; an opposition chairman is a **convention**, not a rule.\n" +
        "- Money: **112 Annual Financial Statement** (budget), **151 audit reports**, **267 Contingency Fund**, **280 Finance Commission**.\n" +
        "- **Odisha** has Lok Sabha seats reserved for Scheduled Tribes.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Only Delhi and Puducherry in the Rajya Sabha, because others are too small", "Both true; the reason explains it"], pyqExampleId: "22a7d883-e763-4e6d-93eb-db2eac29e416" },
          { cells: ["Must pass each House separately by special majority", "Constitution Amendment Bill"], pyqExampleId: "623cf1fc-bf56-4b25-84d0-1cff421901c6" },
          { cells: ["No-confidence motion: not in the Constitution; Lok Sabha only; both Houses", "First two correct"], pyqExampleId: "967c1625-63b4-4d76-9362-03b66318e221" },
          { cells: ["State with ST seats in the Lok Sabha", "Odisha"], pyqExampleId: "89303905-ed45-4e60-b824-7fb05c786425" },
          { cells: ["PAC has 7 Rajya Sabha members; rules say an opposition chairman: incorrect", "Only the second"], pyqExampleId: "e93d78ab-f842-4747-8c98-08fe747071e0" },
          { cells: ["Provisional Parliament one House; Rajya Sabha term like the US Senate", "Both correct"], pyqExampleId: "df32d0f2-abd7-4f7c-a4fd-380a030b09de" },
          { cells: ["Article for the Union Budget", "Article 112"], pyqExampleId: "81e9faab-0a60-4df8-920c-9fb89eba10aa" },
          { cells: ["Annual financial statement laid before both Houses under", "Article 112"], pyqExampleId: "9cec0e97-ed3f-4f45-a8dd-7ce0c1963f4b" },
          { cells: ["Articles 112, 151, 267, 280", "Budget, audit reports, Contingency Fund, Finance Commission"], pyqExampleId: "81e23552-fd68-4939-9634-04cef6bf3873" },
          { cells: ["Schedule allotting Rajya Sabha seats", "Fourth Schedule"], pyqExampleId: "946a54b0-f004-42bc-8868-92da52f6f84d" },
        ],
      },
      pyqExampleId: "81e23552-fd68-4939-9634-04cef6bf3873",
      selfCheckExample: {
        prompt: "Which article sets up the Finance Commission?",
        steps: ["The money articles of Parliament are 112 to 117.", "The commission that shares taxes with states comes much later, in Part XII."],
        answer: "Article 280.",
      },
      practiceSet: [{ prompt: "How many members does the Public Accounts Committee have?", answer: "22 (15 Lok Sabha, 7 Rajya Sabha)" }],
      traps: [
        {
          title: "Convention, not rule",
          body: "The PAC chairman comes from the **opposition by convention**. No rule of the Lok Sabha says so.",
        },
        {
          title: "No joint sitting for amendments",
          body: "A Constitution Amendment Bill needs **each House separately**. A joint sitting cannot pass it.",
        },
      ],
    },
  ],
};
