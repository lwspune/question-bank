import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_CB_MOVEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Social Movements",
  title: "Social Movements and Environmental Protests",
  oneLineDefinition:
    "A social movement is an organised, collective effort by many people, over a long time, to bring about or to resist a change in society. Environmental movements such as Chipko, Appiko and the protest against MRPL fought to protect forests, rivers and clean air.",
  whyItMatters:
    "1 question so far: a 1-mark answer in 2026 asked why the movement against MRPL was launched.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxcb-movement-meaning",
      name: "What a social movement is",
      intuition:
        "A riot flares up in an evening and is over. A movement is different: people meet, plan, choose leaders and keep up their struggle for months or years, because they want to change something for good.",
      definition:
        "- **Social movement:** an organised, collective effort by a large number of people to bring about, or to resist, change in society.\n" +
        "- **Features:** it is organised and planned; it has leaders and a clear aim; it lasts a long time; its members share common ideas.\n" +
        "- **Kinds:** environmental movements, women's movements, peasants' movements, labour movements and Dalit movements.\n" +
        "- **Collective behaviour and social movements differ:** a mob or a riot is sudden, unplanned and short-lived; a movement is planned, organised and long-lasting.",
      authoredExample: {
        prompt: "Distinguish between a riot and a social movement. (2 marks)",
        steps: [
          "Point 1: a riot is sudden and unplanned; a social movement is organised and planned, with leaders.",
          "Point 2: a riot is short-lived and destructive; a movement lasts long and aims at a change in society.",
        ],
        answer: "A riot is sudden, short and destructive; a social movement is planned, long-lasting and aims at social change",
      },
      selfCheckExample: {
        prompt: "Name three kinds of social movements.",
        steps: [
          "Movements are grouped by what they work for: the environment, women's rights, farmers, workers or Dalits.",
        ],
        answer: "Environmental, women's and peasants' movements (also labour and Dalit movements)",
      },
      practiceSet: [
        { prompt: "Write two features of a social movement.", answer: "It is organised, and it lasts a long time (also has leaders, a clear aim, shared ideas)" },
        { prompt: "Is a social movement sudden or planned?", answer: "Planned and organised" },
      ],
      traps: [
        {
          title: "A movement called collective behaviour",
          body: "Mobs and riots are collective behaviour: sudden and short. A movement is planned and long. Keep the two apart.",
        },
        {
          title: "Movements only bring change",
          body: "A movement may also resist a change, such as a dam or a factory that people feel will harm them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxcb-environment",
      name: "Environmental movements",
      intuition:
        "When a forest is cut or a river is dammed, the first to suffer are the villagers who live on it. Many environmental movements began with ordinary people standing in the way.",
      definition:
        "- **Chipko movement (1973):** in the Himalayas of present-day Uttarakhand; villagers hugged trees to stop them being felled. Leaders: **Sunderlal Bahuguna** and **Chandi Prasad Bhatt**.\n" +
        "- **Appiko movement (1983):** in **Uttara Kannada** district of Karnataka, led by **Panduranga Hegde**. Appiko means \"to hug\" in Kannada; villagers hugged trees to save the forests of the Western Ghats.\n" +
        "- **Narmada Bachao Andolan:** led by **Medha Patkar** against big dams on the Narmada, which displace many people.\n" +
        "- **Silent Valley movement:** in Kerala, against a hydroelectric project that would have flooded a rare rainforest.\n" +
        "- **Movement against MRPL:** environmentalists protested against the **Mangalore Refineries and Petrochemicals Limited** because chemical fumes from the proposed oil refinery would destroy the environment.",
      table: {
        columns: ["Movement", "Place", "Against"],
        rows: [
          { cells: ["Chipko", "Uttarakhand Himalayas", "Felling of trees"] },
          { cells: ["Appiko", "Uttara Kannada, Karnataka", "Felling of trees in the Western Ghats"] },
          { cells: ["Narmada Bachao Andolan", "Narmada valley", "Big dams that displace people"] },
          { cells: ["Silent Valley", "Kerala", "A hydroelectric project in a rainforest"] },
          { cells: ["Against MRPL", "Mangalore, Karnataka", "Pollution by chemical fumes from an oil refinery"] },
        ],
        caption: "Board 2026 asked why the movement against MRPL was launched (1 mark).",
      },
      selfCheckExample: {
        prompt: "Which environmental movement of Karnataka is named after the Kannada word for \"hug\", and who led it?",
        steps: [
          "Appiko means \"to hug\" in Kannada.",
          "The Appiko movement in Uttara Kannada was led by Panduranga Hegde.",
        ],
        answer: "The Appiko movement, led by Panduranga Hegde",
      },
      practiceSet: [
        { prompt: "Who led the Narmada Bachao Andolan?", answer: "Medha Patkar" },
        { prompt: "In which state was the Silent Valley movement?", answer: "Kerala" },
        { prompt: "Name a leader of the Chipko movement.", answer: "Sunderlal Bahuguna (also Chandi Prasad Bhatt)" },
      ],
      pyqExampleId: "b2b7b643-7831-4c55-89e9-1534eaac078b",
      traps: [
        {
          title: "Chipko placed in Karnataka",
          body: "Chipko was in the Himalayas of Uttarakhand. Karnataka's tree-hugging movement is Appiko, in Uttara Kannada.",
        },
        {
          title: "MRPL protest as a wage strike",
          body: "The protest against MRPL was an environmental movement: the fear was that chemical fumes from the refinery would destroy the environment.",
        },
        {
          title: "Narmada Bachao Andolan against all water use",
          body: "It opposed big dams on the Narmada because of the people they displace, not irrigation or drinking water as such.",
        },
      ],
    },
  ],
};
