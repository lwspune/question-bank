import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_DM_PLAN_NOTE: SubtopicNote = {
  subtopicName: "Planning, Resources and Projects",
  title: "Planning, Resources and Projects",
  oneLineDefinition:
    "Situations where you run a project, a fund, an inspection or a land acquisition and must choose how to use land, water, money or people.",
  whyItMatters:
    "These are manager's questions. MPSC rewards winning the trust of the people affected, a lasting and lawful fix, and decisions based on evidence rather than habit.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsdmpl-trust",
      name: "Win the trust of the people affected",
      intuition:
        "A project that people resist will stall. Sit with them, offer a fair deal and set up a way for them to keep watch.",
      definition:
        "- **Full marks:** meet the people, offer better compensation (मोबदला), rehabilitation (पुनर्वसन) and jobs in the project.\n" +
        "- At a poor institute, meet students, parents, teachers and management and appoint a committee to monitor it.\n" +
        "- **Part marks:** sending the project elsewhere, or orders to the management alone.\n" +
        "- **Zero:** threats and legal notices, or punishing the students along with the institute.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["Farmers refuse to give land for a state project; you are the land acquisition officer (भूसंपादन अधिकारी)", "Hold meetings to discuss better compensation, rehabilitation and jobs in the project", "Send legal notices and threaten action"], pyqExampleId: "04047d32-0600-4dee-8f0b-540e5089e24e" },
          { cells: ["An ITI with a big board runs from one flat and calls a scooter garage its lab", "Meet students, parents, teachers and management and appoint a monitoring committee", "De-recognise the institute"], pyqExampleId: "1098a9d6-1a1e-493a-9a7d-fb8fc3fecad0" },
        ],
      },
      pyqExampleId: "04047d32-0600-4dee-8f0b-540e5089e24e",
      selfCheckExample: {
        prompt: "Shopkeepers oppose widening of a market road. As the municipal officer, which step earns full marks?",
        steps: ["Bulldozing the shops is the force option.", "Dropping the plan gives up a public need."],
        answer: "Meet the shopkeepers and offer fair compensation or alternative shops nearby.",
      },
      practiceSet: [
        { prompt: "Name the three things the full-marks land acquisition answer offers farmers.", answer: "Better compensation, rehabilitation and jobs in the project" },
      ],
      traps: [
        {
          title: "Strict action against a bad institute",
          body: "De-recognising a fraudulent institute seems right, but MPSC gives it zero, because the students already admitted lose out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsdmpl-lasting",
      name: "Choose the lasting, lawful fix",
      intuition:
        "Tankers and loan waivers give relief this year. A pipeline or proper training solves the problem for good, if it follows the rules.",
      definition:
        "- **Full marks:** a permanent fix, **subject to every clearance** (State, Centre, environment authorities).\n" +
        "- Train new recruits in the field with organisations that know rural work.\n" +
        "- **Part marks:** one-time relief such as a waiver or free tankers.\n" +
        "- **Zero:** asking people to leave, or sidelining the new recruits.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["Fertile land, three years of poor rain, loans and farmer suicides", "Pipe the river to the area at once, subject to State, Central and environmental clearance", "Ask farmers to migrate"], pyqExampleId: "de3e5d42-85af-49ef-9d60-318c951a0fbf" },
          { cells: ["Bright city recruits on a rural mission lack patience with ground realities", "Arrange fieldwork training with organisations experienced in rural work", "Give them peripheral tasks and go ahead with experienced colleagues"], pyqExampleId: "fd68db94-e2b6-4eaa-b205-f02056d34f43" },
        ],
      },
      pyqExampleId: "de3e5d42-85af-49ef-9d60-318c951a0fbf",
      selfCheckExample: {
        prompt: "A village floods every monsoon. Which is the lasting, lawful fix: (a) relief camps each year, (b) a drainage plan after the needed approvals, (c) move the village?",
        steps: ["(a) is relief only.", "(c) asks people to leave: zero."],
        answer: "(b).",
      },
      practiceSet: [
        { prompt: "What phrase makes a big works option complete in MPSC's key?", answer: "Subject to the clearances from the authorities concerned" },
      ],
      traps: [
        {
          title: "Relief looks kind",
          body: "A loan waiver earns part marks (1.5). The lasting fix earns full marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsdmpl-evidence",
      name: "Decide on evidence, not on habit",
      intuition:
        "When the world changes, study what is new and tell your leaders the facts. Do not hide behind the old rule book, and never run away.",
      definition:
        "- **Full marks:** study new proposals on their merits; present the data to leaders and recommend a change of course or stopping the project.\n" +
        "- **Part marks:** carry on as planned to save what is spent, or delay and hope.\n" +
        "- **Zero:** stick to the rule book out of fear, or resign so that the failure is not yours.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["Young entrepreneurs bring untested ideas for partial funding", "Study how they use research, new needs and technology, then select", "Follow the rule book as for the last 25 years"], pyqExampleId: "f825208d-f733-42ce-a598-2865ee21b14a" },
          { cells: ["A six-month project will miss its goals because the market has shifted", "Present the data to leaders and recommend pivoting or ending it", "Resign so that the failure is not yours"], pyqExampleId: "6323e506-25da-4548-bdaf-7c1a88f417d6" },
        ],
      },
      pyqExampleId: "6323e506-25da-4548-bdaf-7c1a88f417d6",
      selfCheckExample: {
        prompt: "A training scheme you run has low attendance because the timing clashes with harvest. What is the full-marks step?",
        steps: ["Carrying on wastes more.", "The data point to a cause you can fix."],
        answer: "Show the attendance data to your seniors and propose new timings.",
      },
      practiceSet: [
        { prompt: "'Continue as planned so the money spent is not wasted' earns what?", answer: "Part marks: it ignores the new facts" },
      ],
      traps: [
        {
          title: "Sunk cost",
          body: "Money already spent is not a reason to go on. MPSC rewards facing the facts and reporting them.",
        },
      ],
    },
  ],
};
