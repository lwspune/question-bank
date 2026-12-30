import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RD_PLANNING_NOTE: SubtopicNote = {
  subtopicName: "Resource Planning",
  title: "Resource Planning",
  oneLineDefinition:
    "Resource planning is the accepted way of using resources wisely: find out what each region has, set up the means to use it and fit this into national plans.",
  whyItMatters:
    "5 questions, all from board papers. The 2024 paper asked for the definition. The 2025 papers asked why planning is needed for wise use, four times in different words, one of them with the stages.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxrd-need-planning",
      name: "Why India needs resource planning",
      intuition:
        "If one friend has all the notebooks and another all the pens, someone has to share them out before anyone can write. India's regions are like that: each holds plenty of one thing and little of another.",
      definition:
        "Resources in India are spread very unevenly, so planning is needed at national, state, regional and local levels.\n" +
        "- **Jharkhand, Chhattisgarh and Madhya Pradesh:** rich in minerals and coal.\n" +
        "- **Arunachal Pradesh:** plenty of water, poor infrastructure.\n" +
        "- **Rajasthan:** plenty of solar and wind energy, little water.\n" +
        "- **Ladakh:** rich culture, but short of water, infrastructure and some vital minerals.\n" +
        "Having resources is not enough: without matching **technology and institutions**, a rich region can stay backward.",
      formula: {
        label: "Cause and effect",
        latex: "\\text{uneven resources} \\rightarrow \\text{regional gaps} \\rightarrow \\text{need for planning}",
      },
      authoredExample: {
        prompt: "\"Availability of resources alone cannot develop a region.\" Support this with two points.",
        steps: [
          "Resources need suitable technology and institutions before they can be put to use, so without these a rich region may remain backward.",
          "Colonies had rich resources, but the colonising countries with higher technology exploited them and ruled over those regions.",
        ],
        answer: "Development also needs technology, institutions, skilled people and the right historical conditions.",
      },
      selfCheckExample: {
        prompt: "Why is the cold desert of Ladakh a case for resource planning?",
        steps: ["It is relatively isolated and has a rich cultural heritage.", "It lacks water, infrastructure and some vital minerals."],
        answer: "It is isolated and short of water, infrastructure and some vital minerals.",
      },
      practiceSet: [
        { prompt: "At which four levels does the textbook call for balanced resource planning?", answer: "National, state, regional and local" },
        { prompt: "Which desert state has strong solar and wind resources but little water?", answer: "Rajasthan" },
      ],
      pyqExampleId: "3a88210a-75b0-4674-b4b5-5735dcdd61ab",
      traps: [
        {
          title: "No state examples",
          body: "An answer on the need for planning is weak without examples. Name at least one resource rich region and one that lacks something.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxrd-stages",
      name: "The stages of resource planning",
      intuition:
        "Count what you have, arrange the tools and people to use it, then make sure it fits the bigger plan. Three verbs: list, build, match.",
      definition:
        "**Definition:** resource planning is a strategy for the judicious use of resources.\n" +
        "**Stages:**\n" +
        "- **Inventory:** identify resources region by region by surveying, mapping and measuring their quality and quantity.\n" +
        "- **Planning structure:** put in place the technology, skills and institutions that will carry out development plans.\n" +
        "- **Matching:** fit resource development plans into the overall national development plans.\n" +
        "India has worked at these goals since the **First Five Year Plan**, launched after Independence.",
      formula: {
        label: "List, build, match",
        latex: "\\text{inventory} \\rightarrow \\text{planning structure} \\rightarrow \\text{national plans}",
      },
      authoredExample: {
        prompt: "A state wants to plan the use of its ground water. Show how the three stages would apply.",
        steps: [
          "Inventory: survey and map the wells and water-bearing areas, and estimate how much water there is and how good it is.",
          "Planning structure: train people, choose pumping and recharge technology and set up a water authority.",
          "Matching: link this water plan with the farming, industry and development plans of the state and the country.",
        ],
        answer: "Survey and measure, build the means to manage, and match with wider development plans.",
      },
      selfCheckExample: {
        prompt: "Which stage of resource planning includes mapping and measurement?",
        steps: ["Mapping, surveying and measuring belong to identification and inventory, the first stage."],
        answer: "The first stage: identification and inventory",
      },
      practiceSet: [
        { prompt: "What three things should the planning structure be equipped with?", answer: "Appropriate technology, skill and an institutional set up" },
        { prompt: "With what must resource development plans be matched?", answer: "The overall national development plans" },
      ],
      pyqExampleId: "280c55c6-542a-4fdf-bab2-3ae4ef95fd62",
      traps: [
        {
          title: "Answering only half of a two-part question",
          body: "If the question asks for stages and need together, write both under separate headings. Marks are split between them.",
        },
      ],
    },
  ],
};
