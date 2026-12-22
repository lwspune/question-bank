import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_DV_INFRASTRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Infrastructure and Economic Development",
  title: "Infrastructure and Economic Development",
  oneLineDefinition:
    "Infrastructure is the base of basic facilities on which production depends: economic infrastructure (power, transport, communication, banking, irrigation) and social infrastructure (education, health, housing).",
  whyItMatters:
    "3 questions. The same long answer came twice, the role of infrastructure in economic development (2025 and 2026), and the 2025 paper also asked, as an MCQ, which is non-economic infrastructure.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxdv-infra-kinds",
      name: "Economic and social infrastructure",
      intuition:
        "A factory needs power, roads and a bank before it can make anything. Its workers need schools and hospitals before they can work well. The first set is economic infrastructure; the second is social, or non-economic, infrastructure.",
      definition:
        "- **Infrastructure:** the basic facilities and services on which production and daily life depend.\n" +
        "- **Economic infrastructure** helps production directly: energy and power, transport, communication, banking and finance, irrigation.\n" +
        "- **Social (non-economic) infrastructure** develops people: education, health, housing, water supply and sanitation.",
      table: {
        columns: ["Kind", "Examples", "How it helps"],
        rows: [
          { cells: ["Economic", "Energy, transport, communication, finance, irrigation", "Supports production and trade directly"] },
          {
            cells: ["Social (non-economic)", "Education, health, housing", "Makes people skilled and healthy"],
            noteAmber: "Board 2025 asked which is non-economic infrastructure: education.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Sort these into economic and social infrastructure: a hospital, a power station, a railway line, a school.",
        steps: [
          "A power station and a railway line support production directly: economic.",
          "A hospital and a school develop people: social.",
        ],
        answer: "Economic: power station, railway line. Social: hospital, school.",
      },
      practiceSet: [
        { prompt: "Is irrigation economic or social infrastructure?", answer: "Economic infrastructure" },
        { prompt: "Name two kinds of social infrastructure.", answer: "Health and housing (also education, sanitation)" },
      ],
      pyqExampleId: "a0197903-2294-4a2a-95ad-8743442e669c",
      traps: [
        {
          title: "Finance as social infrastructure",
          body: "Banking and finance give credit for production, so they are economic infrastructure. Education and health are the social kind.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxdv-infra-role",
      name: "Writing the role of infrastructure in development",
      intuition:
        "Picture a village with fertile land but no road, no power and no school. Crops rot before they reach a market and children grow up without skills. Give it a road, a power line, a canal and a school, and production, jobs and incomes all rise.",
      definition:
        "**Points for a long answer, one a line:**\n" +
        "- **Power and energy** run industries, farm pumps and homes.\n" +
        "- **Transport** (roads, railways, ports) carries raw materials and goods and widens the market.\n" +
        "- **Communication** speeds up business and spreads information.\n" +
        "- **Irrigation** raises farm output and lets farmers grow more than one crop.\n" +
        "- **Banking and finance** give credit for investment.\n" +
        "- **Education and health** make workers skilled and productive.\n" +
        "- Building infrastructure creates jobs and draws investment to backward regions.\n" +
        "- End with a line: infrastructure is the foundation of economic development; where it is weak, a region stays backward.",
      formula: {
        label: "Shape of the answer",
        latex: "\\text{meaning} + \\text{two kinds} + \\text{one point per facility} + \\text{conclusion}",
      },
      authoredExample: {
        prompt: "How does a good road network help a farmer?",
        steps: [
          "A road lets the farmer bring seeds and fertiliser to his village cheaply.",
          "It lets him carry his crop to a bigger market quickly, before it spoils.",
          "A bigger market means a better price, so his income rises.",
        ],
        answer: "Roads cut his costs, carry his crop to wider markets in time and so raise his income.",
      },
      selfCheckExample: {
        prompt: "How does irrigation help economic development?",
        steps: [
          "Irrigation gives water when rain fails.",
          "Farmers can grow more and grow more than one crop a year.",
          "Higher farm output raises incomes and supplies raw materials to industry.",
        ],
        answer: "It raises farm output, which raises incomes and feeds industry.",
      },
      practiceSet: [
        { prompt: "How does banking help production?", answer: "It gives credit for investment in farms, shops and factories." },
        { prompt: "How do education and health help an economy?", answer: "They make the workforce skilled, healthy and productive." },
      ],
      pyqExampleId: "f46f1690-ecd3-4c2a-a568-6cf39babdbcd",
      traps: [
        {
          title: "A list of facilities with no link to development",
          body: "Naming roads, power and banks is not enough. Say what each one does for production, markets or workers.",
        },
        {
          title: "Leaving out social infrastructure",
          body: "Education and health are part of infrastructure too. A full answer covers both the economic and the social kind.",
        },
      ],
    },
  ],
};
