import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GE_STATES_NOTE: SubtopicNote = {
  subtopicName: "States, Cities and Places",
  title: "States, Cities and Places",
  oneLineDefinition:
    "Each state has a capital, a language and often a nickname; each famous lake, factory or power plant belongs to one state.",
  whyItMatters:
    "Sixteen questions are here, the most of any Geography page: seven EASY, eight MODERATE and one HARD. Ten are about states and cities (capitals, a language, nicknames, borders, the newest state, the state with the most tribal people) and six about places (a lake, a valley, a refinery, silk, a highway network and a nuclear plant).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6gest-states",
      name: "States, capitals and nicknames",
      intuition:
        "Learn each state as a small card: capital, language and any nickname. A nickname usually describes something real, such as where the sun rises first.",
      definition:
        "- India has **28 states** and **8 Union Territories**. The capital is **New Delhi**.\n" +
        "- **Telangana** is the newest state, made from Andhra Pradesh on **2 June 2014**.\n" +
        "- **Sikkim** borders three countries: **Nepal**, **China** and **Bhutan**.\n" +
        "- Languages: **Malayalam** (Kerala), **Tamil** (Tamil Nadu), **Kannada** (Karnataka), **Telugu** (Andhra Pradesh, Telangana), **Odia** (Odisha), **Marathi** (Maharashtra).\n" +
        "- **Madhya Pradesh** has the largest number of tribal people of any state (Census 2011).",
      table: {
        columns: ["State or city", "Capital or state", "Nickname"],
        rows: [
          { cells: ["Arunachal Pradesh", "Itanagar", "Land of the Rising Sun"] },
          { cells: ["Kerala", "Thiruvananthapuram", "God's Own Country"] },
          { cells: ["Kochi", "Kerala", "Queen of the Arabian Sea"] },
          { cells: ["Assam", "Dispur", "land of tea; Dibrugarh is its tea city"] },
          { cells: ["Chhattisgarh", "Raipur", "rice bowl of India"] },
          { cells: ["Sikkim", "Gangtok", "a small Himalayan state"] },
          { cells: ["Andaman and Nicobar Islands", "Sri Vijaya Puram (Port Blair)", "a Union Territory"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the capital of Sikkim?",
        steps: ["Read the table."],
        answer: "Gangtok",
      },
      practiceSet: [
        { prompt: "What is the capital of Arunachal Pradesh?", answer: "Itanagar" },
        { prompt: "Kannada is the language of which state?", answer: "Karnataka" },
        { prompt: "Which state is called God's Own Country?", answer: "Kerala" },
        { prompt: "What is the capital of Assam?", answer: "Dispur" },
      ],
      pyqExampleId: "7ce9d2fd-9e68-4370-aedd-47b53004b70a",
      traps: [
        {
          title: "A state is not a city",
          body: "Options sometimes mix a state into a list of cities. If the question asks for a city, a state name cannot be right.",
        },
        {
          title: "Neighbours in the north-east",
          body: "Assam, Nagaland, Arunachal Pradesh and Mizoram sit side by side. Tie each city to its own state.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6gest-places",
      name: "Lakes, industries and power plants",
      intuition:
        "Places are asked with the thing they are known for. Learn each one as place, state and reason it is famous.",
      definition:
        "- Lakes: **Chilika** (Odisha) is India's largest coastal lagoon; **Wular** (Jammu and Kashmir) is the largest freshwater lake; **Loktak** (Manipur) has floating islands; **Sambhar** (Rajasthan) is a salt lake.\n" +
        "- Farm produce: **Karnataka** leads in raw silk; **Assam** grows the most tea.\n" +
        "- The **Golden Quadrilateral** is the highway network joining India's four biggest cities.\n" +
        "- **Cumbum Valley** (Tamil Nadu) is a very fertile valley at the foot of the Western Ghats.",
      table: {
        columns: ["Place", "State", "Known for"],
        rows: [
          { cells: ["Jamnagar", "Gujarat", "Reliance's oil refinery, one of the world's largest"] },
          { cells: ["Tarapur", "Maharashtra", "India's first nuclear power plant (1969)"] },
          { cells: ["Kudankulam", "Tamil Nadu", "nuclear power plant"] },
          { cells: ["Kaiga", "Karnataka", "nuclear power plant"] },
          { cells: ["Rawatbhata", "Rajasthan", "nuclear power plant"] },
          { cells: ["Bhilai", "Chhattisgarh", "steel plant"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which state grows the most tea?",
        steps: ["Its tea gardens line the Brahmaputra."],
        answer: "Assam",
      },
      practiceSet: [
        { prompt: "Which is India's largest freshwater lake?", answer: "Wular Lake" },
        { prompt: "In which state is Loktak Lake?", answer: "Manipur" },
        { prompt: "Where was India's first nuclear power plant built?", answer: "Tarapur, Maharashtra" },
        { prompt: "What is Sambhar Lake known for?", answer: "Salt" },
      ],
      pyqExampleId: "84eec21c-0ae7-4584-8b69-4322f929bc16",
      traps: [
        {
          title: "Largest lagoon and largest freshwater lake",
          body: "Chilika is salty, joined to the sea; Wular is fresh water. Read which kind the question asks about.",
        },
        {
          title: "Nuclear plants in many states",
          body: "Plants are spread across Maharashtra, Tamil Nadu, Karnataka, Rajasthan and others. Learn each plant with its state.",
        },
      ],
    },
  ],
};
