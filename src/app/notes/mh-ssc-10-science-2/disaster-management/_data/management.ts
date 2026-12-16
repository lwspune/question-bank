import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_DM_MANAGEMENT_NOTE: SubtopicNote = {
  subtopicName: "Disaster Management and Mitigation",
  title: "Disaster Management and Mitigation",
  oneLineDefinition:
    "Disaster management is improving, time to time, our ability to face disasters: it runs through the phases of a disaster, pre-disaster and post-disaster plans, a chain of authorities from the Prime Minister to the Sarpanch, and mock drills that test the plan.",
  whyItMatters:
    "23 questions, eleven of them from board papers: the objectives of disaster management (2019, 2023, 2024, 2025), the facts to think over in the scope of a disaster (2024), the National Disaster Response Force passage (2023), reasons, effects and remedies of a disaster you know (2025), the Collector at the district level (2025), and in 2026 the chairman of the national authority, the missing phase in a concept map and post-disaster management for a gas leak and a flood.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2dm-phases",
      name: "Nature and scope of disaster: the phases",
      intuition:
        "A disaster has a before, a during and a long after. The book lists six phases in all, and picks three that matter most to an ordinary citizen.",
      definition:
        "- To understand the **scope of a disaster**, think over its six phases: **pre-disaster phase, warning phase, emergency phase, rehabilitation phase, recovery phase, reconstruction phase**.\n" +
        "- Of these, only **three** are important for **common citizens**: the **phase of emergency**, the **transitional phase** and the **reconstruction phase**.\n" +
        "- **True rehabilitation** is giving the victims a **permanent means of earning livelihood**: it soothes their mental stress at the earliest.",
      table: {
        columns: ["Phase for citizens", "What happens in it"],
        rows: [
          { cells: ["Phase of emergency", "Maximum lives can be saved by quick action in this phase only: search and rescue, medical help, first aid, restoring communication, removing people from the area. The gravity of the disaster is estimated only in this phase."] },
          {
            cells: ["Transitional phase", "Rehabilitation starts after the disaster subsides: clearing debris, restoring water supply, repairing roads. Institutes offer money and other help."],
            pyqExampleId: "352314d7-7083-4b75-9ca3-8fc798334be8",
          },
          { cells: ["Reconstruction phase", "The most complicated phase; it begins within the transitional phase. Buildings are rebuilt, roads and water supply restored, farming restarted. It takes a long time."] },
        ],
      },
      selfCheckExample: {
        prompt: "After a landslide buries a village school, the debris is cleared and the water supply restored. In which phase does this work fall, and when does the school get rebuilt?",
        steps: [
          "Clearing debris and restoring water supply after the disaster subsides is rehabilitation work.",
          "That is the transitional phase.",
          "Rebuilding the school is reconstruction, the long and complicated last phase.",
        ],
        answer: "Transitional phase; the school is rebuilt in the reconstruction phase",
      },
      practiceSet: [
        { prompt: "In which phase can the gravity of a disaster be estimated?", answer: "The phase of emergency" },
        { prompt: "Which phase does the book call highly complicated?", answer: "The reconstruction phase" },
        { prompt: "What is true rehabilitation of disaster victims?", answer: "Giving them a permanent means of earning livelihood" },
        { prompt: "Name the first two of the six phases in the scope of a disaster.", answer: "Pre-disaster phase and warning phase" },
      ],
      pyqExampleId: "e27c2dfd-59ae-45ec-96f2-841c557c3f72",
      traps: [
        {
          title: "Facts of the scope written as area and population",
          body: "Board 2024 asked four facts to think over in the scope of a disaster. The book's answer is four of its six phases: pre-disaster, warning, emergency, rehabilitation, recovery, reconstruction.",
        },
        {
          title: "Six phases where three are asked",
          body: "For the common citizen the book names only three: emergency, transitional and reconstruction. Do not mix the two lists.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2dm-objectives",
      name: "Disaster management and its objectives",
      intuition:
        "We cannot plan a disaster, but we can plan to lose less in it. That planning, done again and again with better data, is disaster management.",
      definition:
        "- **Disaster management** is achieving, or time to time improving, the **ability to face disasters** through scientific and careful observation and analysis of data. Preparing an action plan from preventive measures, rehabilitation and reconstruction, and executing it, is disaster management.\n" +
        "- It is either **prevention** of disasters, or **making arrangements to face** them, or at least achieving the abilities to face them.\n" +
        "- **Disasters are never planned, but losses due to them can be prevented in a planned manner.** The attempt is to minimize the losses.\n" +
        "- There is a close relationship between disaster management and **public participation**: citizens are the main sufferers, so their direct participation is highly necessary.\n" +
        "- Schemes should change with the **location, time and nature** of the disaster and should not be restricted to a particular period.",
      table: {
        columns: ["Objective", "In simple words"],
        rows: [
          {
            cells: ["Saving of human life during the calamity and release of the people", "Save lives and free trapped people"],
            pyqExampleId: "5950e4b6-9d3e-49e9-9b8d-ddc47b9dc55d",
            noteAmber: "The board asked the objectives in 2019 (four), 2023 (two), 2024 (three) and 2025 (two).",
          },
          { cells: ["Supply of essential commodities to reduce the effect of disaster", "Give people what they need to live"] },
          { cells: ["Restore human life in the region by creating reconciliation", "Bring normal life back"] },
          { cells: ["Rehabilitate disaster victims", "Resettle the victims"] },
          { cells: ["Protective measures so that such a disaster does not come again, and its intensity is reduced", "Prepare for the future"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does the book say there is a close relationship between disaster management and public participation?",
        steps: [
          "Citizens of every country are the main sufferers in any type of disaster.",
          "So their direct participation in disaster management is highly necessary.",
        ],
        answer: "Citizens are the main sufferers, so they must take part directly",
      },
      practiceSet: [
        { prompt: "Define disaster management in one sentence.", answer: "Achieving or time to time improving the ability to face disasters through scientific and careful observation and analysis of data" },
        { prompt: "Complete: Disasters are never planned, but ...", answer: "losses due to them can be prevented in a planned manner" },
        { prompt: "On what three things should a disaster management scheme depend?", answer: "The location, time and nature of the disaster" },
      ],
      pyqExampleId: "786722ed-01d1-4fff-9a4b-db7c232c86ba",
      traps: [
        {
          title: "Objectives in your own vague words",
          body: "Write the book's objectives: save lives, supply essential commodities, restore life, rehabilitate victims, take protective measures. 'Help people' alone earns little.",
        },
        {
          title: "Disasters can be planned for, so they can be stopped",
          body: "Natural disasters cannot be avoided; only their losses can be cut. Man-made disasters can be avoided.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2dm-prepost",
      name: "Pre-disaster and post-disaster management",
      intuition:
        "Before a disaster you study, train and warn; after it you help, sort the relief and get ready again. The disaster management cycle joins the two into a loop.",
      definition:
        "- **Pre-disaster management** is the complete preparation and planning to face any type of disaster.\n" +
        "- **Post-disaster management** is the help and relief work after the disaster strikes.\n" +
        "- The **disaster management cycle** has these aspects: **Preparation** (plan to minimize destruction), **Redemption** (plan to minimize damage to society and country), **Preparedness** (plan for a quick response from the public and administration), **Impact of disaster** (intensity reviewed), **Response** (given immediately after the incidence), **Restoration** (link between after-disaster measures and national development) and **Resurgence** (link between emergency measures and national progress).",
      table: {
        columns: ["Pre-disaster management", "Post-disaster management"],
        rows: [
          {
            cells: ["Identifying the pro-disaster areas", "Providing all types of necessary help to the victims"],
            pyqExampleId: "37db8c46-cd28-4786-b633-49995976b22b",
          },
          { cells: ["Collecting information on the intensity of disaster (predictive intensity maps) and its probable sites (hazard maps)", "Local people saved from the disaster take part in arranging help"] },
          { cells: ["Getting special training for disaster management", "Quick setting up of a help centre; different disasters need different control centres"] },
          { cells: ["Making the public aware through training programmes and mass media", "Sorting the help material, delivering it to victims and reviewing the help all the time"] },
          { cells: ["Done before the disaster: complete preparation and planning", "Being always prepared for disaster rescue"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which maps help in pre-disaster management, and what does each show?",
        steps: [
          "Predictive intensity maps give the intensity of a disaster.",
          "Hazard maps give the probable sites of disasters.",
        ],
        answer: "Predictive intensity maps (intensity) and hazard maps (probable sites)",
      },
      practiceSet: [
        { prompt: "In the disaster management cycle, which aspect is given immediately after the incidence?", answer: "Response" },
        { prompt: "Write any two properties of pre-disaster management.", answer: "Any two of: identifying pro-disaster areas; collecting information through predictive intensity maps and hazard maps; special training; public awareness" },
        { prompt: "Why should local people saved from a disaster help in relief work?", answer: "Post-disaster management prefers their participation in arranging help for the victims" },
      ],
      pyqExampleId: "b07aaec0-8c24-4852-9367-36b06c444925",
      traps: [
        {
          title: "Mixing pre and post lists",
          body: "Training and hazard maps come before a disaster; help centres and sorting relief come after. A pre-and-post answer needs both sides.",
        },
        {
          title: "Swapping the two maps",
          body: "Predictive intensity maps show intensity; hazard maps show probable sites.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2dm-authority",
      name: "Disaster management authority and response force",
      intuition:
        "Control and coordination flow down a chain from the nation to the village, and each level has its own chairman. Special forces and control units step in when a disaster strikes.",
      definition:
        "- The **Disaster Management Act, 2005** has been passed in our country, and an authority has been set up at every level of government.\n" +
        "- **District Disaster Management Authority**: the **Collector** is responsible for disaster management and rehabilitation schemes in the district. He plans, coordinates and controls rehabilitation, gives instructions, reviews the system, and designs schemes for each type of disaster, getting them sanctioned from the state.\n" +
        "- **District-wise Disaster Control Unit**: set up **immediately** after the disaster or on getting news of it. It reviews the disaster, keeps in contact with the army, air force, navy, telecommunication department and paramilitary forces, and coordinates voluntary organizations.\n" +
        "- **National Disaster Response Force**: set up under the 2005 Act; its divisions work in the army, **12 divisions** in all, headquarters in **Delhi**. In Maharashtra it acts through the **State Reserve Police Force**. Its personnel do rescue work in cyclones, cliff-sliding and building collapse.\n" +
        "- Help-lines to remember: **Police 100, Fire fighting force 101, Ambulance 102, Disaster Control Unit 108**.",
      table: {
        columns: ["Level", "Authority", "Chairman"],
        rows: [
          {
            cells: ["National", "National disaster management authority", "Prime Minister"],
            pyqExampleId: "b7192fb0-2648-4c87-aeef-cb140bee3aeb",
            noteAmber: "Board 2026: 'The chairman of National Disaster Management is Sarpanch' is false.",
          },
          { cells: ["State", "State disaster management authority", "Chief Minister"] },
          { cells: ["District", "District disaster management authority", "Collector"] },
          {
            cells: ["Taluka", "Taluka disaster management authority", "Tahsildar"],
            pyqExampleId: "c474510a-d192-4d27-84ce-2ddcd5fe4baf",
          },
          { cells: ["Village", "Village level Committee", "Sarpanch"] },
        ],
      },
      selfCheckExample: {
        prompt: "In Maharashtra, through which force does the National Disaster Response Force act, and where is its headquarters?",
        steps: [
          "In Maharashtra it is in action through the State Reserve Police Force.",
          "Its headquarters is in Delhi.",
        ],
        answer: "State Reserve Police Force; Delhi",
      },
      practiceSet: [
        { prompt: "Who is the chairman of the State disaster management authority?", answer: "The Chief Minister" },
        { prompt: "Who heads the taluka disaster management authority?", answer: "The Tahsildar" },
        { prompt: "Name two agencies the district control unit contacts for help.", answer: "Any two of the army, air force, navy, telecommunication department, paramilitary forces" },
        { prompt: "What is the help-line number of the Disaster Control Unit?", answer: "108" },
      ],
      pyqExampleId: "98f6cf53-0c79-4987-a6d6-e5b32007e8b3",
      traps: [
        {
          title: "Tahsildar for the district",
          body: "The Collector chairs the district authority; the Tahsildar chairs the taluka authority.",
        },
        {
          title: "Authority and control unit are the same",
          body: "The district authority (Collector) plans schemes all the time; the district control unit is set up immediately after a disaster to review it and get help.",
        },
        {
          title: "State Reserve Police as the force's name",
          body: "In Maharashtra the National Disaster Response Force acts through the State Reserve Police Force; the force itself is the National Disaster Response Force.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2dm-mockdrill",
      name: "Mock drill",
      intuition:
        "A mock drill is a rehearsal of a disaster. We pretend the disaster has struck, so that we find the gaps in our plan before a real one does.",
      definition:
        "- A **mock drill** is a practice to check the **preparedness** of facing the disaster as early as possible.\n" +
        "- A virtual situation of disaster is created to check the **reaction time**. Trained personnel carry out their duties so the plan's execution is checked, and so the **efficacy of the system** is checked.\n" +
        "- **Fire fighters** arrange mock drills on fire in schools: extinguishing the fire, rescuing people trapped on higher floors, and rescuing persons whose clothes have caught fire. The **police force** and **voluntary organizations** also arrange them.",
      table: {
        columns: ["Objective of mock drill", "What it gives us"],
        rows: [
          { cells: ["Evaluating the response to the disaster", "We see what we would really do"] },
          { cells: ["Improving coordination between departments of disaster control", "Departments learn to work together"] },
          { cells: ["Identification of own abilities", "We know what we can handle"] },
          {
            cells: ["Improving the ability of quick response to disaster", "Faster action saves more lives"],
            pyqExampleId: "2037ea23-8c5e-4b10-98d9-9ce970cf75b6",
          },
          { cells: ["Checking the competency of the planned actions", "The plan is tested"] },
          { cells: ["Identifying the possible errors and risks", "Mistakes are found in practice, not in a real disaster"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name two demonstrations in a fire mock drill in a school.",
        steps: [
          "Fire fighters show how to extinguish the fire.",
          "They show how to rescue people trapped on higher floors and persons whose clothes have caught fire.",
        ],
        answer: "Extinguishing the fire; rescuing people trapped on higher floors",
      },
      practiceSet: [
        { prompt: "Who arranges mock drills on fire in schools?", answer: "Fire fighters" },
        { prompt: "Besides fire fighters, who else arranges mock drills?", answer: "The police force and voluntary organizations" },
        { prompt: "What does a mock drill check by creating a virtual disaster?", answer: "The reaction time and the efficacy of the system" },
      ],
      pyqExampleId: "64b1130c-6939-44ad-bdf2-524a8a4ca3c9",
      traps: [
        {
          title: "A mock drill is a real disaster",
          body: "It is a virtual or apparent situation, created on purpose to test the plan.",
        },
        {
          title: "Listing demonstrations as objectives",
          body: "Objectives are what a drill achieves (evaluating response, quick response, finding errors); extinguishing a fire is a demonstration.",
        },
      ],
    },
  ],
};
