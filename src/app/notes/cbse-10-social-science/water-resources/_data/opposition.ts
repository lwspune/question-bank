import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_WR_OPPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Opposition to Multi-purpose Projects",
  title: "Opposition to Multi-purpose Projects",
  oneLineDefinition:
    "Large dams are criticised for harming river life, sediment flow and floodplains, displacing people and causing disputes.",
  whyItMatters:
    "6 questions. Board papers asked how big dams fail to control floods and the movement in Gujarat in 2023, the Krishna-Godavari states in 2025, and irrigation and floods in passages in 2026. One comes from the NCERT exercise.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxwr-dam-problems",
      name: "Ecological and social problems of large dams",
      intuition:
        "Stop a river and you stop more than water: you stop the silt it carries and the fish that swim it.",
      definition:
        "- **River flow:** damming affects natural and sediment flow; silt collects at the reservoir bottom, leaving rockier stream beds and poorer habitats.\n" +
        "- **Fish:** rivers are cut into pieces, so aquatic animals cannot migrate to spawn.\n" +
        "- **Floodplains:** reservoirs submerge vegetation and soil; downstream plains lose the silt that fertilised them.\n" +
        "- **Floods:** sedimentation has triggered floods, and water released in heavy rain worsens them (Maharashtra and Gujarat, 2006).\n" +
        "- **Others:** earthquakes, water borne diseases, pests and pollution.\n" +
        "- **Farming:** irrigation has shifted many farmers to water intensive and commercial crops, causing salinisation of soil.\n" +
        "- **People:** large scale displacement and loss of livelihood.",
      formula: {
        label: "Sediment chain",
        latex: "\\text{dam} \\rightarrow \\text{silt trapped} \\rightarrow \\text{poorer river bed and floodplain}",
      },
      authoredExample: {
        prompt: "Why are fish and other river animals harmed by dams? Explain in two points.",
        steps: [
          "Dams fragment the river, so fish cannot move to their spawning grounds.",
          "Poor sediment flow leaves rocky beds with little shelter.",
        ],
        answer: "They block migration and spoil the river habitat.",
      },
      selfCheckExample: {
        prompt: "How does damming change the bed of a river below?",
        steps: ["Sediment flow becomes poor, as silt settles in the reservoir.", "The stream bed turns rockier."],
        answer: "It becomes rockier, with poorer habitat for river life.",
      },
      practiceSet: [
        { prompt: "Which soil problem follows when irrigation shifts farmers to water intensive crops?", answer: "Salinisation" },
        { prompt: "In which two states did dam water releases worsen floods in 2006?", answer: "Maharashtra and Gujarat" },
      ],
      pyqExampleId: "6c90021d-1937-4b3a-807b-d25709623599",
      traps: [
        {
          title: "Dams always stop floods",
          body: "The book says big dams have mostly failed to control floods during excessive rain, and sometimes triggered them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxwr-movements",
      name: "Movements and water disputes",
      intuition:
        "Where water is shared, somebody gets less. Protests and inter-state quarrels follow.",
      definition:
        "Dams have been resisted by the people they uproot and have set states against one another over water.",
      table: {
        columns: ["Issue", "What happened"],
        rows: [
          {
            cells: ["Narmada Bachao Andolan", "Opposed the Sardar Sarovar dam on the Narmada in Gujarat"],
            noteAmber: "Board 2023 asked for the movement against the Gujarat project.",
          },
          { cells: ["Krishna-Godavari dispute", "Karnataka and Andhra Pradesh object to Maharashtra diverting more water at Koyna"] },
          { cells: ["Effect of the diversion", "Less water downstream, harming agriculture and industry"] },
        ],
      },
      selfCheckExample: {
        prompt: "At which place in Maharashtra is the water diverted that the other states object to?",
        steps: ["It is at Koyna, for a multi-purpose project."],
        answer: "Koyna",
      },
      practiceSet: [
        { prompt: "What is the main complaint of the downstream states in the Krishna-Godavari dispute?", answer: "Less water flows down to them" },
        { prompt: "Which dam did the Narmada Bachao Andolan oppose?", answer: "Sardar Sarovar" },
      ],
      pyqExampleId: "5ff0e42b-8bea-47e2-bcdb-7cff936628af",
      traps: [
        {
          title: "Naming only the state that diverts",
          body: "A dispute has two sides. Say which state diverts the water and which states object, and why.",
        },
      ],
    },
  ],
};
