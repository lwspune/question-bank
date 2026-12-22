import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_AI_PROBLEMS_NOTE: SubtopicNote = {
  subtopicName: "Refugees and Communal Riots",
  title: "Problems Before Free India: Refugees, Riots and Nation-Building",
  oneLineDefinition:
    "Freedom in 1947 came with Partition, which brought millions of refugees and communal riots, and the new nation also had to join the princely states, form states by language and give itself a Constitution.",
  whyItMatters:
    "1 question so far: a 2-mark answer in 2026 on the problems India faced after independence. Name at least two problems, each as its own point.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxai-problems",
      name: "The problems free India faced",
      intuition:
        "Imagine a family that gets the keys to a new house on the same day the house is split in two, half the relatives are fighting, and the furniture is scattered across 500 rooms. That was India in August 1947: free, but with a huge task ahead.",
      definition:
        "- **Partition** in **1947** split British India into India and Pakistan.\n" +
        "- **Refugees:** millions of people left their homes and crossed the new border. Hindus and Sikhs came to India from **West Pakistan** (into Punjab and Delhi) and from **East Pakistan** (into West Bengal, Assam and Tripura). They needed food, shelter, land and work, so the government set up **relief camps** and a **rehabilitation** programme.\n" +
        "- **Communal riots:** Partition was followed by killings between communities. **Gandhiji** worked for peace among communities and was killed on **30 January 1948**.\n" +
        "- **Integration of the princely states:** **more than 500** states ruled by kings had to be brought into the Indian Union.\n" +
        "- **Linguistic states:** people asked for states based on language. **Potti Sriramulu** died fasting for an Andhra state in **1952**; **Andhra** was formed in **1953**; the **States Reorganisation Act** came in **1956**. In 1956 the Kannada-speaking areas were joined into an enlarged **Mysore state**, renamed **Karnataka** in **1973**.\n" +
        "- **Others:** poverty, illiteracy, unemployment and food shortage; framing the **Constitution** (in force from **26 January 1950**) and holding the **first general elections** (1951 to 1952).",
      table: {
        columns: ["Problem", "What it meant", "How India met it"],
        rows: [
          { cells: ["Refugees", "Millions crossed the new border with nothing", "Relief camps, land, housing and jobs"] },
          { cells: ["Communal riots", "Killings between communities after Partition", "Gandhiji's peace work; firm action by government"] },
          { cells: ["Princely states", "More than 500 states outside British India", "Joined through Sardar Patel's efforts"] },
          { cells: ["Language demands", "People wanted states by language", "States Reorganisation Act, 1956"] },
          { cells: ["Building the nation", "No constitution of its own; poverty", "Constitution in 1950; elections in 1951 to 1952"] },
        ],
        caption: "Board 2026 asked for these problems as a 2-mark question: write two or more, each a separate point.",
      },
      selfCheckExample: {
        prompt: "How did the reorganisation of states on the basis of language bring the Kannada-speaking people together?",
        steps: [
          "Before 1956, Kannada areas were spread over several provinces and princely states.",
          "The States Reorganisation Act of 1956 joined these Kannada-speaking areas into one Mysore state.",
          "In 1973 Mysore state was renamed Karnataka.",
        ],
        answer: "The 1956 reorganisation brought the Kannada areas into one Mysore state, renamed Karnataka in 1973",
      },
      practiceSet: [
        { prompt: "Into which Indian states did most refugees from East Pakistan come?", answer: "West Bengal, Assam and Tripura" },
        { prompt: "Who died fasting for a separate Andhra state, and in which year?", answer: "Potti Sriramulu, in 1952" },
        { prompt: "From which date did the Constitution of India come into force?", answer: "26 January 1950" },
        { prompt: "In which year was Mysore state renamed Karnataka?", answer: "1973" },
      ],
      pyqExampleId: "e46541ec-3f28-4cc4-87fe-2906150d2d52",
      traps: [
        {
          title: "Writing only the refugee problem",
          body: "Refugees and riots are one point. For 2 marks add a second, different problem: the princely states, the demand for linguistic states or framing the Constitution.",
        },
        {
          title: "Saying Karnataka was formed under that name in 1956",
          body: "In 1956 the Kannada areas were joined as the Mysore state. The name Karnataka came in 1973.",
        },
        {
          title: "Mixing up the Constitution's dates",
          body: "The Constitution came into force on 26 January 1950, which is Republic Day. Independence came earlier, on 15 August 1947.",
        },
      ],
    },
  ],
};
