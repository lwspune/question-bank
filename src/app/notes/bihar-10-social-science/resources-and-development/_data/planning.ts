import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_RD_PLANNING_NOTE: SubtopicNote = {
  subtopicName: "Resource Planning",
  title: "Resource Planning",
  oneLineDefinition:
    "Resource planning is the judicious use of resources: list what each region has, build the means to develop it, and fit these plans into the national plan.",
  whyItMatters:
    "3 questions. The 2024 and 2025 papers asked MCQs on the Earth Summits (the year of the first, the place of the second), and the 2025 paper asked what resource planning means.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxrd-planning-steps",
      name: "What resource planning is and its three steps",
      intuition:
        "Before cooking for a big family, you check what is in the kitchen, decide who will cook with which tools, and fit the menu to the whole day's plan. Resource planning does the same for a country.",
      definition:
        "- **Planning** is the widely accepted way to use resources judiciously. It matters in India because resources are spread very unevenly.\n" +
        "- Jharkhand, Chhattisgarh and Madhya Pradesh are rich in minerals and coal; Arunachal Pradesh has plenty of water but little infrastructure; Rajasthan has sun and wind but little water; Ladakh lacks water, infrastructure and some vital minerals.\n" +
        "**Three steps of resource planning in India:**\n" +
        "- Identify and make an inventory of resources across regions: surveying, mapping, and measuring them in quality and quantity.\n" +
        "- Build a planning structure with the right technology, skill and institutions to carry out the plans.\n" +
        "- Match the resource development plans with the national development plans.\n" +
        "- India has worked at this since the First Five Year Plan. Resources lead to development only with the right technology and institutions.",
      formula: {
        label: "Resource planning in three steps",
        latex: "\\text{identify and list} \\rightarrow \\text{plan with technology and skill} \\rightarrow \\text{match with national plans}",
      },
      authoredExample: {
        prompt: "Why is resource planning needed in India? Give an example.",
        steps: [
          "Resources in India are spread unevenly: some regions are rich in one resource and poor in another.",
          "For example, Rajasthan has plenty of solar and wind energy but lacks water.",
          "So planning is needed at the national, state, regional and local levels to balance them.",
        ],
        answer:
          "Because resources are unevenly spread (Rajasthan has sun and wind but little water), balanced planning at every level is needed.",
      },
      selfCheckExample: {
        prompt: "Why can a region rich in resources still be economically backward?",
        steps: [
          "Having resources is necessary but not enough.",
          "Without matching technology and institutions, the resources cannot be developed.",
        ],
        answer: "Because resources need suitable technology and institutions before they bring development.",
      },
      practiceSet: [
        { prompt: "Which state has abundant water resources but lacks infrastructure?", answer: "Arunachal Pradesh" },
        { prompt: "From which plan did India start working for the goals of resource planning?", answer: "The First Five Year Plan" },
      ],
      pyqExampleId: "dec269dd-e8fc-483f-88ab-cde81be9de2f",
      traps: [
        {
          title: "Listing resources and stopping there",
          body: "Identifying resources is only the first step. A full answer also gives the planning structure and matching with national plans.",
        },
        {
          title: "Resources alone bring development",
          body: "Resources help development only when technology and institutions change with them. Many resource-rich regions are still backward.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxrd-earth-summits",
      name: "The Earth Summits and Agenda 21",
      intuition:
        "World leaders meet now and then to agree on how to protect the planet while still growing. Remember the first meeting by its city, Rio, and the second by Johannesburg ten years later.",
      definition:
        "- In June 1992, more than 100 heads of state met at **Rio de Janeiro** in Brazil for the **first International Earth Summit**, the United Nations Conference on Environment and Development.\n" +
        "- They signed the Declaration on Global Climatic Change and Biological Diversity, endorsed the global Forest Principles and adopted **Agenda 21**.\n" +
        "- **Agenda 21** aims at global sustainable development in the 21st century: fighting environmental damage, poverty and disease through global co-operation. Every local government should draw up its own local Agenda 21.\n" +
        "- The **second** Earth Summit, the World Summit on Sustainable Development, was held at **Johannesburg** (South Africa) in 2002.",
      table: {
        columns: ["Summit", "Place and year", "What came of it"],
        rows: [
          {
            cells: ["First Earth Summit", "Rio de Janeiro, Brazil, June 1992", "Agenda 21, Forest Principles, declaration on climate change and biodiversity"],
          },
          {
            cells: ["Second Earth Summit", "Johannesburg, South Africa, 2002", "World Summit on Sustainable Development"],
            noteAmber: "Board 2025 asked which Earth Summit was held in Johannesburg: the second.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What is Agenda 21?",
        steps: [
          "It is the declaration signed by world leaders at the Rio Earth Summit.",
          "It aims at global sustainable development by fighting environmental damage, poverty and disease through co-operation.",
        ],
        answer: "The Rio declaration for global sustainable development in the 21st century.",
      },
      practiceSet: [
        { prompt: "In which country was the first International Earth Summit held?", answer: "Brazil (Rio de Janeiro)" },
        { prompt: "What should every local government draw up under Agenda 21?", answer: "Its own local Agenda 21" },
      ],
      pyqExampleId: "af056c0e-8cb5-4b4c-9042-c83cf3ec021e",
      traps: [
        {
          title: "Rio and Johannesburg swapped",
          body: "Rio de Janeiro hosted the first Earth Summit in 1992; Johannesburg hosted the second in 2002.",
        },
        {
          title: "Agenda 21 as a list of 21 points",
          body: "The 21 stands for the 21st century. Agenda 21 is a plan for sustainable development in this century.",
        },
      ],
    },
  ],
};
