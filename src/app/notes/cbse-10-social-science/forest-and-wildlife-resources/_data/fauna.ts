import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_FW_FAUNA_NOTE: SubtopicNote = {
  subtopicName: "Causes of Depletion of Flora and Fauna",
  title: "Causes of Depletion of Flora and Fauna",
  oneLineDefinition:
    "Forests and wildlife have shrunk through clearing in the past and, today, through poaching, loss of habitat and the pressure of a growing population.",
  whyItMatters:
    "3 questions. The 2023 paper asked two causes of forest loss in the colonial period, and the 2024 paper asked, in a passage set, two major threats to wildlife. The third is from the NCERT exercise.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxfw-colonial",
      name: "Forest loss in the colonial period",
      intuition:
        "A ruler who wants trains, ships and tax money sees a forest as timber and future fields. That is how large areas were cleared under colonial rule.",
      definition:
        "The present NCERT book does not cover the colonial causes. The 2023 paper asked them, so keep this short.\n" +
        "- **Railways:** forests were cleared for lines, and timber was cut for sleepers.\n" +
        "- **Agriculture:** clearing forest for fields was encouraged, which also raised revenue.\n" +
        "- **Commercial forestry:** one profitable kind of tree replaced mixed forest.\n" +
        "- **Mining:** forests were cut to dig out minerals.",
      formula: {
        label: "Four causes",
        latex: "\\text{railways, farming, commercial forestry, mining}",
      },
      authoredExample: {
        prompt: "How did commercial forestry harm the variety of forests?",
        steps: [
          "Mixed natural forests were replaced by plantations of a few commercially useful trees.",
          "Many plants and the animals that lived on them lost their home.",
        ],
        answer: "It replaced varied forests with single species plantations and reduced biodiversity.",
      },
      selfCheckExample: {
        prompt: "For what did the growing railways need large amounts of timber?",
        steps: ["Wood was needed for the sleepers on which rails were laid, and as fuel."],
        answer: "Sleepers for the rail tracks (and fuel)",
      },
      practiceSet: [
        { prompt: "Which colonial activity brought forest land under the plough?", answer: "Expansion of agriculture" },
        { prompt: "Name one activity under the ground that led to forest clearing.", answer: "Mining" },
      ],
      pyqExampleId: "45c20b0a-2a79-497d-ab1f-418163a35504",
      traps: [
        {
          title: "Writing present day causes",
          body: "If the question says colonial period, keep to what happened under British rule, such as railways and expansion of farming.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfw-human-threats",
      name: "Present threats from human activity",
      intuition:
        "An animal needs a home, food and to be left alone. Take away any one of the three and its numbers fall.",
      definition:
        "- **Poaching for trade:** animals are killed for skins and body parts.\n" +
        "- **Shrinking habitat:** forest is lost to other uses.\n" +
        "- **Loss of prey:** the species that big animals feed on grow fewer.\n" +
        "- **Growing human population**, pressing on land and forests.\n" +
        "- **Insensitivity** to the environment.",
      formula: {
        label: "Threat to effect",
        latex: "\\text{lost home + lost prey + hunting} \\rightarrow \\text{near extinction}",
      },
      authoredExample: {
        prompt: "Explain how loss of prey species harms a large hunter such as the tiger.",
        steps: [
          "The tiger eats animals such as deer.",
          "When these grow scarce, it cannot find enough food, so its numbers fall even without being hunted.",
        ],
        answer: "With less prey there is less food, so tiger numbers fall.",
      },
      selfCheckExample: {
        prompt: "Which trade in animal parts put the tiger at the edge of extinction?",
        steps: ["Trade in tiger skins and the use of their bones in traditional medicines, especially in Asian countries."],
        answer: "Trade in tiger skins and bones",
      },
      practiceSet: [
        { prompt: "What is illegal killing of wild animals for sale called?", answer: "Poaching" },
        { prompt: "Which two nations hold about two-thirds of the surviving tigers, making them targets for poachers?", answer: "India and Nepal" },
      ],
      pyqExampleId: "30dc7ba7-12ff-429d-a62f-bdf8b1ab9a63",
      traps: [
        {
          title: "Naming only hunting",
          body: "Give two different threats, such as poaching and shrinking habitat, not the same one in two sentences.",
        },
      ],
    },
  ],
};
