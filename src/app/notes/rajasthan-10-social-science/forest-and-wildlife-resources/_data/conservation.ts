import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_FW_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Conservation of Forest and Wildlife",
  title: "Wildlife Laws, Project Tiger and the Protected Species List",
  oneLineDefinition:
    "India guards its wildlife by law, through the Indian Wildlife (Protection) Act of 1972 and its list of protected species, and through projects such as Project Tiger, begun in 1973.",
  whyItMatters:
    "1 question: a 2025 MCQ asked in which year plants were first put on the list of protected species. Learn the steps of conservation in the order of their years.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxfw-protection-steps",
      name: "The Wildlife Protection Act and the steps that followed",
      intuition:
        "As forests shrank and animals vanished, people who cared about wildlife pushed for a plan for the whole country. First came a law, then special projects for animals in great danger, and later even insects and plants joined the protected list.",
      definition:
        "- In the **1960s and 1970s** conservationists asked for a national programme to protect wildlife.\n" +
        "- The **Indian Wildlife (Protection) Act** came into force in **1972**. It published an **all-India list of protected species**, **banned hunting** of them, gave **legal protection to their habitats** and **restricted trade** in wildlife.\n" +
        "- Central and state governments then set up **national parks** and **wildlife sanctuaries**.\n" +
        "- Projects were started for animals in grave danger: the tiger, the one-horned rhinoceros, the Kashmir stag (**hangul**), three types of crocodiles (freshwater, saltwater and the **gharial**) and the Asiatic lion.\n" +
        "- **Project Tiger** began in **1973**, when tigers had fallen to **1,827** from about **55,000** at the start of the century. **Sariska Wildlife Sanctuary** in Rajasthan is one of India's tiger reserves.\n" +
        "- Conservation now looks at **biodiversity as a whole**. Under the Act, notifications of **1980 and 1986** added several hundred butterflies, moths and beetles and one dragonfly. In **1991** plants were added for the first time, **six species** to begin with.",
      table: {
        columns: ["Year", "Step in conservation"],
        rows: [
          { cells: ["1972", "Indian Wildlife (Protection) Act put into force; all-India list of protected species"] },
          { cells: ["1973", "Project Tiger launched"] },
          { cells: ["1980 and 1986", "Butterflies, moths, beetles and one dragonfly added to the protected list"] },
          {
            cells: ["1991", "Plants added to the protected list for the first time, starting with six species"],
            noteAmber: "Board 2025 MCQ asked the year plants were first added to the list.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Write two provisions of the Indian Wildlife (Protection) Act, 1972.",
        steps: [
          "Hunting of the protected species was banned.",
          "The habitats of these species were given legal protection (trade in wildlife was also restricted).",
        ],
        answer: "A ban on hunting protected species, and legal protection for their habitats",
      },
      practiceSet: [
        { prompt: "In which year was Project Tiger launched?", answer: "1973" },
        { prompt: "Name a tiger reserve in Rajasthan.", answer: "Sariska Wildlife Sanctuary" },
        { prompt: "What is the gharial?", answer: "One of the three types of crocodiles given a protection project" },
        { prompt: "Which insects were added to the protected list in the notifications of 1980 and 1986?", answer: "Several hundred butterflies, moths and beetles, and one dragonfly" },
      ],
      pyqExampleId: "eeccef4e-b444-4611-bc06-464bded37ffc",
      traps: [
        {
          title: "The Act and Project Tiger in the same year",
          body: "The Wildlife (Protection) Act is of 1972. Project Tiger started one year later, in 1973. Keep the two years apart.",
        },
        {
          title: "Advice in place of provisions",
          body: "\"Plant more trees\" is not a provision of the Act. Its provisions are the protected species list, the ban on hunting, legal protection of habitats and limits on wildlife trade.",
        },
        {
          title: "Insects came before plants",
          body: "Animals were on the list from 1972, insects joined in the 1980s, and plants came last. Keep this order when a question asks which group was added when.",
        },
      ],
    },
  ],
};
