import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_FW_WILDLIFE_NOTE: SubtopicNote = {
  subtopicName: "Conservation of Forest and Wildlife",
  title: "Conservation of Forest and Wildlife",
  oneLineDefinition:
    "India protects forests and wildlife through law, protected areas and special projects, to keep ecological diversity and life support systems safe.",
  whyItMatters:
    "21 questions, more than any other part of this chapter. Twenty are from board papers of 2023 to 2026: matching tiger reserves and parks with states, the Wildlife Protection Act, Project Tiger and two-point answers on conservation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxfw-why-conserve",
      name: "Why conserve forests and wildlife",
      intuition:
        "Nature is like a savings account that pays us in clean air, water, soil and new varieties of crops. Spend it all and the payments stop.",
      definition:
        "- It keeps **ecological diversity**.\n" +
        "- It keeps our **life support systems**: water, air and soil.\n" +
        "- It keeps the **genetic diversity** of plants and animals, for better growth and breeding of species.\n" +
        "- Farming still depends on traditional crop varieties, and fisheries on aquatic biodiversity.",
      formula: {
        label: "Three things saved",
        latex: "\\text{ecology} \\quad \\text{life support} \\quad \\text{genetic diversity}",
      },
      authoredExample: {
        prompt: "How does conservation help farmers and fishermen?",
        steps: [
          "Farmers still depend on traditional crop varieties, which conservation keeps alive.",
          "Fisheries depend heavily on keeping aquatic biodiversity.",
        ],
        answer: "It keeps traditional crop varieties and aquatic life on which farming and fishing depend.",
      },
      selfCheckExample: {
        prompt: "Which kind of diversity is needed for better growth of species and breeding?",
        steps: ["Conservation preserves the genetic diversity of plants and animals."],
        answer: "Genetic diversity",
      },
      practiceSet: [
        { prompt: "Name the three life support systems that conservation protects.", answer: "Water, air and soil" },
        { prompt: "On which kind of crop varieties does agriculture still depend?", answer: "Traditional crop varieties" },
      ],
      pyqExampleId: "95ad9371-c839-466a-a538-48de91ae384a",
      traps: [
        {
          title: "Only saying animals are beautiful",
          body: "Give the book's reasons: ecological diversity, water, air and soil, and genetic diversity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfw-protection-act",
      name: "Indian Wildlife (Protection) Act, 1972",
      intuition:
        "Before this law, many species had no legal shield. The Act put a list of them on paper and said: no hunting, no free trade, and keep their homes safe.",
      definition:
        "- Came after conservationists demanded a national programme in the 1960s and 1970s.\n" +
        "- Made provisions for **protecting habitats**.\n" +
        "- Published an **all India list of protected species**.\n" +
        "- **Banned hunting** of endangered species, gave legal protection to their habitats and **restricted trade** in wildlife.\n" +
        "- Central and state governments then set up **national parks and sanctuaries**.\n" +
        "- Notifications of 1980 and 1986 added several hundred butterflies, moths, beetles and one dragonfly. In 1991 plants were added, starting with six species.\n" +
        "- Forests and wildlife are on the **Concurrent List**, not the Union List.",
      formula: {
        label: "Three legal shields",
        latex: "\\text{no hunting} + \\text{safe habitat} + \\text{controlled trade}",
      },
      authoredExample: {
        prompt: "Which animals and plants were added to the protected list after the Act? Explain briefly.",
        steps: [
          "In 1980 and 1986 several hundred butterflies, moths and beetles, and one dragonfly, were added.",
          "In 1991 plants were added for the first time, beginning with six species.",
        ],
        answer: "Insects in the 1980s and plants from 1991.",
      },
      selfCheckExample: {
        prompt: "In which year were plants added to the protected list for the first time?",
        steps: ["The book gives 1991, with six species to start."],
        answer: "1991",
      },
      practiceSet: [
        { prompt: "Name two animals, other than the tiger, for which the central government announced protection projects.", answer: "Any two of one-horned rhinoceros, hangul, crocodiles and Asiatic lion" },
        { prompt: "What is the Kashmir stag also called?", answer: "Hangul" },
      ],
      pyqExampleId: "97e0dba1-cd44-4120-a4cd-fb54b215a69a",
      traps: [
        {
          title: "Putting forests on the Union List",
          body: "A statement that the Act put forests and wildlife in the Union List is wrong. They are on the Concurrent List.",
        },
        {
          title: "Wrong year",
          body: "The Act was implemented in 1972. Project Tiger came a year later, in 1973.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfw-project-tiger",
      name: "Project Tiger",
      intuition:
        "Saving the tiger means saving its whole forest, with the deer, the grass and the water. One protected animal becomes an umbrella for many others.",
      definition:
        "- Launched in **1973**, when tigers had fallen to **1,827** from an estimated **55,000** at the turn of the century.\n" +
        "- Threats: poaching, shrinking habitat, less prey, growing population, trade in skins and bones.\n" +
        "- It aims to save an endangered species and, equally, to preserve **biotypes** of sizeable size.\n" +
        "- India and Nepal hold about **two-thirds** of the world's surviving tigers.",
      formula: {
        label: "Two aims",
        latex: "\\text{save the species} + \\text{preserve its habitat}",
      },
      authoredExample: {
        prompt: "Project Tiger helps more than the tiger. Explain.",
        steps: [
          "It preserves large biotypes where the tiger lives.",
          "Other plants and animals sharing the area are protected along with it.",
        ],
        answer: "It conserves whole habitats, so many species benefit.",
      },
      selfCheckExample: {
        prompt: "About how many tigers were estimated at the turn of the 20th century, and how many remained in 1973?",
        steps: ["About 55,000 then, and 1,827 by 1973."],
        answer: "About 55,000 and 1,827",
      },
      practiceSet: [
        { prompt: "Which campaign for one animal did India launch in 1973?", answer: "Project Tiger" },
        { prompt: "What is preserved along with the tiger under the project?", answer: "Large biotypes, that is, whole habitats" },
      ],
      pyqExampleId: "2a5f71e0-f4c4-4547-9dc9-9051e6dccefb",
      traps: [
        {
          title: "Only counting tigers",
          body: "For why the project matters, add that it also protects the biotype in which the tiger lives.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxfw-reserves",
      name: "Tiger reserves and national parks by state",
      intuition:
        "Matching questions on parks and states come again and again. Six pairs cover nearly all of them.",
      definition:
        "Learn the pairs by state and check every pair in a matching question before you choose an option.",
      table: {
        columns: ["Reserve or park", "State"],
        rows: [
          { cells: ["Corbett National Park", "Uttarakhand"], noteAmber: "Asked again and again in 2024, 2025 and 2026 matching questions." },
          { cells: ["Sunderbans National Park", "West Bengal"] },
          { cells: ["Bandhavgarh National Park", "Madhya Pradesh"] },
          { cells: ["Sariska Wildlife Sanctuary", "Rajasthan"], noteAmber: "Board 2025 asked the state of Sariska Tiger Reserve." },
          { cells: ["Manas Tiger Reserve", "Assam"] },
          { cells: ["Periyar Tiger Reserve", "Kerala"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which of Corbett, Manas and Periyar is in the north-east of India?",
        steps: ["Corbett is in Uttarakhand, Periyar in Kerala and Manas in Assam."],
        answer: "Manas, in Assam",
      },
      practiceSet: [
        { prompt: "In which state is Kaziranga National Park?", answer: "Assam" },
        { prompt: "Name the tiger reserve of Kerala.", answer: "Periyar" },
      ],
      pyqExampleId: "21ecf528-299d-4e76-8811-df0b8da74fa7",
      traps: [
        {
          title: "Bandhavgarh in Rajasthan",
          body: "Bandhavgarh is in Madhya Pradesh. Rajasthan has Sariska.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfw-measures",
      name: "Measures for conserving forests and wildlife",
      intuition:
        "Protect the law, protect the place and protect with people. Any good answer picks from these three.",
      definition:
        "- **Law:** the Wildlife (Protection) Act and forest rules.\n" +
        "- **Protected places:** national parks, sanctuaries, biosphere reserves, reserved and protected forests.\n" +
        "- **Special projects:** tiger, rhino, hangul, crocodiles, Asiatic lion and, lately, elephant, black buck, great Indian bustard and snow leopard.\n" +
        "- **People:** Joint Forest Management and community action.\n" +
        "- Projects now focus on **biodiversity** as a whole, and insects find a place too.",
      formula: {
        label: "Answer plan",
        latex: "\\text{law} + \\text{protected areas} + \\text{projects} + \\text{people}",
      },
      authoredExample: {
        prompt: "Suggest three steps to stop a sanctuary's animals from being poached.",
        steps: [
          "Enforce the ban on hunting strictly, with regular patrols.",
          "Stop the trade in skins and other body parts.",
          "Involve nearby villagers in guarding the area, and share benefits with them.",
        ],
        answer: "Patrol and enforce the law, stop the trade and involve local people.",
      },
      selfCheckExample: {
        prompt: "What has the recent focus of conservation projects shifted towards?",
        steps: ["Projects now focus on biodiversity rather than on a few of its parts."],
        answer: "Biodiversity as a whole",
      },
      practiceSet: [
        { prompt: "Which three kinds of crocodiles have protection projects?", answer: "Freshwater crocodile, saltwater crocodile and gharial" },
        { prompt: "Name a bird given legal protection lately, also called godawan.", answer: "The great Indian bustard" },
      ],
      pyqExampleId: "ece3b84f-36c9-440c-8a0a-64f8e9fed34e",
      traps: [
        {
          title: "Forest and wildlife steps swapped",
          body: "Read whether the question asks about forests or wildlife. Planting trees suits forests; banning hunting suits wildlife.",
        },
      ],
    },
  ],
};
