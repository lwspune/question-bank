import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_WR_SCARCITY_NOTE: SubtopicNote = {
  subtopicName: "Water Scarcity and its Causes",
  title: "Water Scarcity and its Causes",
  oneLineDefinition:
    "Water renews itself through the water cycle, yet shortage appears where demand, unequal access and pollution outrun what is usable.",
  whyItMatters:
    "6 questions. The 2025 papers asked for three aims of the Jal Jeevan Mission and how industry and cities have affected water supply. The other four come from the NCERT exercise, on renewability, scarcity and its causes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxwr-causes",
      name: "Water as a renewable resource and why it runs short",
      intuition:
        "A city can have heavy rain and still stand in queues for water, because too many people want it, or what is there is dirty.",
      definition:
        "- Freshwater comes from **surface run off and ground water**, renewed by the **hydrological cycle**, so water is renewable.\n" +
        "- **Water scarcity:** shortage of water in relation to demand.\n" +
        "- **Causes:** large and growing population; over-exploitation for irrigated agriculture (the largest user); unequal access among social groups; pollution by domestic and industrial wastes, pesticides and fertilisers.\n" +
        "- **Industry** uses much water and also needs hydroelectric power. **Cities** add demand; many housing societies pump ground water with their own devices.\n" +
        "- Water may be plentiful yet unfit to use.",
      formula: {
        label: "Chain of scarcity",
        latex: "\\text{more people} \\rightarrow \\text{more food and water demand} \\rightarrow \\text{over-use of ground water}",
      },
      authoredExample: {
        prompt: "Why can a region with good rainfall still suffer water scarcity? Explain in three points.",
        steps: [
          "A large population may demand more than the supply.",
          "Water may be shared unequally between social groups.",
          "Pollution by wastes and chemicals may make the water unsafe to use.",
        ],
        answer: "Heavy demand, unequal access and poor quality can cause scarcity despite good rain.",
      },
      selfCheckExample: {
        prompt: "Name the largest consumer of water, and one remedy the textbook suggests for farming.",
        steps: ["Irrigated agriculture is the largest consumer.", "Drought resistant crops and dry farming techniques are suggested."],
        answer: "Irrigated agriculture; drought resistant crops or dry farming.",
      },
      practiceSet: [
        { prompt: "What does over-use of wells and tube-wells do to ground water levels?", answer: "They fall, which can affect water availability and food security." },
        { prompt: "Which cycle keeps renewing freshwater?", answer: "The hydrological (water) cycle" },
      ],
      pyqExampleId: "fd760eae-c6e3-465d-bf0a-04d5970417d3",
      traps: [
        {
          title: "Low rainfall as the only cause",
          body: "Scarcity is often caused by over-use, unequal access and pollution, even where rain is plentiful.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxwr-jjm",
      name: "Jal Jeevan Mission and Atal Bhujal Yojana",
      intuition:
        "One scheme brings a tap to each rural home; the other teaches villages to treat ground water with care.",
      definition:
        "- **Jal Jeevan Mission:** every rural household to get assured, safe piped water at **55 litres per person per day**, regularly and long term, through working tap connections. It aims to improve quality and ease of living.\n" +
        "- **Atal Bhujal Yojana (Atal Jal):** works in water stressed gram panchayats of seven states (Gujarat, Haryana, Karnataka, Madhya Pradesh, Maharashtra, Rajasthan, Uttar Pradesh) to change habits from using up water to conserving it.",
      formula: {
        label: "JJM service level",
        latex: "55 \\text{ litres per person per day}",
      },
      authoredExample: {
        prompt: "What change in habit does Atal Bhujal Yojana want in the community? Answer in two points.",
        steps: [
          "People should move from simply using water to conserving it.",
          "They should manage it smartly, in water stressed gram panchayats.",
        ],
        answer: "A shift from consumption to conservation and smart water management.",
      },
      selfCheckExample: {
        prompt: "In how many states is Atal Jal being implemented?",
        steps: ["The book names seven states."],
        answer: "Seven",
      },
      practiceSet: [
        { prompt: "Which mission promises tap water to rural households?", answer: "Jal Jeevan Mission" },
        { prompt: "What does Atal Jal aim to change in communities besides building works?", answer: "Behaviour, from consuming water to conserving it" },
      ],
      pyqExampleId: "99e241c3-7f1b-4ff8-8293-e9183c53b83d",
      traps: [
        {
          title: "Leaving out the service level",
          body: "A strong JJM answer says safe piped water, at 55 litres per person per day, to every rural household.",
        },
      ],
    },
  ],
};
