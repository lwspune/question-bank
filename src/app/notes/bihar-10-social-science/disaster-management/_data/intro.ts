import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_DM_INTRO_NOTE: SubtopicNote = {
  subtopicName: "Natural Disasters: An Introduction",
  title: "Natural Disasters: An Introduction",
  oneLineDefinition:
    "A disaster is a sudden or slow event that causes great loss of life and property; it may be natural or man-made, and in India its management is led by the National Disaster Management Authority.",
  whyItMatters:
    "3 questions, all in the 2026 paper: a written answer naming man-made disasters, and two MCQs, the apex body for disaster management and the disaster that comes gradually. Learn the two ways of grouping disasters and the chain of authorities.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxdm-kinds",
      name: "Natural and man-made, sudden and slow disasters",
      intuition:
        "Ask two questions about any disaster. Who caused it, nature or people? And how fast did it come, in a few minutes or over months? The answers sort every disaster into its box.",
      definition:
        "- A **hazard** is a danger that may happen; it becomes a **disaster** when it strikes people and causes heavy loss of life, property and livelihood that a community cannot handle on its own.\n" +
        "- **Natural disasters** come from nature: flood, drought, earthquake, tsunami, cyclone, landslide.\n" +
        "- **Man-made disasters** come from human activity: fire, road and rail accidents, industrial accidents and gas leaks such as **Bhopal (1984)**, nuclear accidents, terrorism, riots, and pollution of air and water.\n" +
        "- **Sudden disasters** strike with little warning: earthquake, tsunami, flash flood, cyclone.\n" +
        "- **Slow disasters** build up over weeks or months: **drought** is the main example, because it grows as the rain keeps failing.",
      table: {
        columns: ["Kind", "Examples"],
        rows: [
          { cells: ["Natural, sudden", "Earthquake, tsunami, cyclone, flood"] },
          { cells: ["Natural, slow", "Drought"], pyqExampleId: "aaab812c-d5fe-4841-a5a7-b92fea7479f3", noteAmber: "Board 2026 asked which disaster comes gradually." },
          { cells: ["Man-made", "Fire, accidents, gas leaks, nuclear accidents, terrorism, riots, pollution"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is a forest fire started by careless campers a natural or a man-made disaster? Give a reason.",
        steps: [
          "Ask who caused it.",
          "The fire was started by people, not by lightning or heat.",
        ],
        answer: "Man-made, because human carelessness started it",
      },
      practiceSet: [
        { prompt: "Name two sudden natural disasters.", answer: "Earthquake and tsunami (also cyclone or flash flood)" },
        { prompt: "Give one example of an industrial disaster in India.", answer: "The Bhopal gas leak of 1984" },
        { prompt: "What turns a hazard into a disaster?", answer: "When it strikes people and causes losses they cannot cope with on their own" },
      ],
      pyqExampleId: "435d0364-fd41-46cb-8677-29acc63fa2c3",
      traps: [
        {
          title: "Flood called a slow disaster",
          body: "A flood can rise over a few days, but it is a sudden disaster compared with drought. In an MCQ on the disaster that comes gradually, drought is the answer.",
        },
        {
          title: "Only accidents listed as man-made",
          body: "Man-made disasters also include terrorism, riots and pollution. A written answer should name several kinds, not three accidents.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxdm-authorities",
      name: "Who manages disasters in India",
      intuition:
        "A disaster needs both a planner and a rescuer. The authorities at the top make the plans and rules; trained teams on the ground do the rescuing.",
      definition:
        "- The **Disaster Management Act, 2005** set up an authority at every level.\n" +
        "- **National Disaster Management Authority (NDMA):** the **apex body**, headed by the **Prime Minister**. It lays down policies, plans and guidelines.\n" +
        "- **State Disaster Management Authority:** headed by the **Chief Minister** of the state.\n" +
        "- **District Disaster Management Authority:** headed by the **District Magistrate** (Collector).\n" +
        "- **National Disaster Response Force (NDRF):** a specially trained force that does the rescue and relief work on the ground. It works under the plans the NDMA makes.",
      table: {
        columns: ["Level", "Body", "Headed by"],
        rows: [
          { cells: ["Nation", "National Disaster Management Authority", "Prime Minister"], pyqExampleId: "9b4b747b-0b10-48f3-93ba-ed7eb203e25b", noteAmber: "Board 2026 asked the apex body: the NDMA, not the NDRF." },
          { cells: ["State", "State Disaster Management Authority", "Chief Minister"] },
          { cells: ["District", "District Disaster Management Authority", "District Magistrate"] },
        ],
      },
      selfCheckExample: {
        prompt: "How does the NDRF differ from the NDMA?",
        steps: [
          "The NDMA is the authority that makes policies and plans.",
          "The NDRF is the trained force that carries out rescue and relief.",
        ],
        answer: "The NDMA plans and guides; the NDRF does the rescue work on the ground",
      },
      practiceSet: [
        { prompt: "Who heads a State Disaster Management Authority?", answer: "The Chief Minister" },
        { prompt: "Under which law were the disaster management authorities set up?", answer: "The Disaster Management Act, 2005" },
        { prompt: "Who heads disaster management in a district?", answer: "The District Magistrate (Collector)" },
      ],
      pyqExampleId: "9b4b747b-0b10-48f3-93ba-ed7eb203e25b",
      traps: [
        {
          title: "NDRF as the apex body",
          body: "The NDRF is the response force. The apex body that makes policy is the NDMA, headed by the Prime Minister.",
        },
        {
          title: "Home Minister at the head of the NDMA",
          body: "The Prime Minister heads the NDMA. The Chief Minister heads the state authority.",
        },
      ],
    },
  ],
};
